// Actions for RANTAU: trip planner persistence, saved destinations, and
// newsletter signups. The destination catalog is fixed editorial content in
// the client; everything the user creates lives here.

import {
  defineAction,
  z,
  type ActionsModule,
  type Ctx,
} from "@hatch/space-sdk";
import { asc, desc, eq, sql, type SQL } from "drizzle-orm";
import type { BatchItem } from "drizzle-orm/batch";
import * as schema from "./schema";
import {
  CATALOG_COUNTRIES,
  CATALOG_PLACES,
  countryByCode,
} from "./catalog";

// ---------------------------------------------------------------------------
// Global catalog: SQLite + Drizzle storage, FTS5 search.
//
// The catalog (server/src/catalog.ts) is seeded lazily into the SQLite
// database on first use and then persists in app.db across restarts and
// redeployments — the database file is the durable store, never the
// browser. Search runs through the FTS5 virtual table
// `destination_search` (migration 0004) with indexes on name / city /
// region / country_code; if FTS5 is unavailable in the SQLite build, the
// handler falls back to the same scoring over indexed table reads.
// ---------------------------------------------------------------------------

/** Accent- and case-insensitive normalization shared by seed + search. */
export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

interface RawDb {
  all<T = Record<string, unknown>>(query: SQL): Promise<T[]>;
  get<T = Record<string, unknown>>(query: SQL): Promise<T | undefined>;
  run(query: SQL): Promise<unknown>;
}

function rawDb(ctx: Ctx): RawDb {
  return ctx.db<typeof schema>() as unknown as RawDb;
}

let seedInFlight: Promise<void> | null = null;

async function seedCatalogNow(ctx: Ctx): Promise<void> {
  const db = ctx.db<typeof schema>();
  // Countries + regions (relational parents of destinations).
  for (const c of CATALOG_COUNTRIES) {
    await db
      .insert(schema.countries)
      .values({
        code: c.code,
        name: c.name,
        nameEn: c.nameEn,
        continent: c.continent,
        capital: c.capital,
      })
      .onConflictDoNothing();
  }
  const regionKeys = new Set<string>();
  for (const p of CATALOG_PLACES) {
    const country = countryByCode(p.countryCode);
    const key = `${p.region}|${p.countryCode}`;
    if (regionKeys.has(key)) continue;
    regionKeys.add(key);
    await db
      .insert(schema.regions)
      .values({
        name: p.region,
        countryCode: p.countryCode,
        continent: country?.continent ?? "asia",
      })
      .onConflictDoNothing();
  }
  // Destinations.
  for (const p of CATALOG_PLACES) {
    const country = countryByCode(p.countryCode);
    await db
      .insert(schema.destinations)
      .values({
        slug: p.slug,
        name: p.name,
        type: p.type,
        city: p.city,
        region: p.region,
        country: country?.name ?? p.countryCode,
        countryCode: p.countryCode,
        continent: country?.continent ?? "asia",
        lat: p.lat,
        lng: p.lng,
        description: p.note,
        popularity: p.popularity,
        featured: p.editorialSlug ? 1 : 0,
        editorialSlug: p.editorialSlug ?? null,
      })
      .onConflictDoNothing();
  }
  // Aliases + FTS index are catalog-derived only, so rebuild them when
  // their row counts drift from the catalog (first seed, catalog growth).
  const destRows = await db
    .select({ id: schema.destinations.id, slug: schema.destinations.slug })
    .from(schema.destinations);
  const bySlug = new Map(destRows.map((d) => [d.slug, d.id]));
  const expectedAliases = CATALOG_PLACES.reduce(
    (n, p) => n + p.aliases.length + 1, // +1: the English country name
    0,
  );
  const aliasRows = await db
    .select({ id: schema.destinationAliases.id })
    .from(schema.destinationAliases);
  if (aliasRows.length !== expectedAliases) {
    await db.delete(schema.destinationAliases);
    const aliasValues: { destinationId: number; alias: string; normalizedAlias: string }[] = [];
    for (const p of CATALOG_PLACES) {
      const destId = bySlug.get(p.slug);
      if (destId == null) continue;
      const country = countryByCode(p.countryCode);
      const all = [...p.aliases, ...(country ? [country.nameEn] : [])];
      for (const alias of all) {
        aliasValues.push({
          destinationId: destId,
          alias,
          normalizedAlias: normalizeText(alias),
        });
      }
    }
    for (let i = 0; i < aliasValues.length; i += 100) {
      await db
        .insert(schema.destinationAliases)
        .values(aliasValues.slice(i, i + 100));
    }
  }
  // FTS5 index rebuild (standalone FTS table, keyed by destination id).
  try {
    const raw = rawDb(ctx);
    const ftsCount = await raw.get<{ c: number }>(
      sql`SELECT COUNT(*) AS c FROM destination_search`,
    );
    if ((ftsCount?.c ?? 0) !== destRows.length) {
      await raw.run(sql`DELETE FROM destination_search`);
      for (const p of CATALOG_PLACES) {
        const destId = bySlug.get(p.slug);
        if (destId == null) continue;
        const country = countryByCode(p.countryCode);
        await raw.run(sql`
          INSERT INTO destination_search (destination_id, name, aliases, city, region, country, description)
          VALUES (${destId}, ${normalizeText(p.name)}, ${normalizeText([...p.aliases, country?.nameEn ?? ""].join(" "))}, ${normalizeText(p.city)}, ${normalizeText(p.region)}, ${normalizeText(country?.name ?? "")}, ${normalizeText(p.note)})
        `);
      }
    }
  } catch {
    // FTS5 not available in this SQLite build: search falls back to
    // scored reads over the indexed destinations/aliases tables.
  }
}

async function ensureCatalogSeeded(ctx: Ctx): Promise<void> {
  const db = ctx.db<typeof schema>();
  const existing = await db
    .select({ id: schema.destinations.id })
    .from(schema.destinations)
    .limit(1);
  if (existing.length > 0) {
    const all = await db
      .select({ id: schema.destinations.id })
      .from(schema.destinations);
    if (all.length >= CATALOG_PLACES.length) return;
  }
  if (!seedInFlight) {
    seedInFlight = seedCatalogNow(ctx).finally(() => {
      seedInFlight = null;
    });
  }
  await seedInFlight;
}

const catalogPlaceShape = z.object({
  slug: z.string(),
  name: z.string(),
  type: z.string(),
  city: z.string(),
  region: z.string(),
  country: z.string(),
  countryCode: z.string(),
  continent: z.string(),
  lat: z.number(),
  lng: z.number(),
  description: z.string(),
  popularity: z.number(),
  featured: z.boolean(),
  editorialSlug: z.string().nullable(),
});

type CatalogPlaceOut = z.infer<typeof catalogPlaceShape>;

function toCatalogOut(d: typeof schema.destinations.$inferSelect): CatalogPlaceOut {
  return {
    slug: d.slug,
    name: d.name,
    type: d.type,
    city: d.city,
    region: d.region,
    country: d.country,
    countryCode: d.countryCode,
    continent: d.continent,
    lat: d.lat,
    lng: d.lng,
    description: d.description,
    popularity: d.popularity,
    featured: d.featured === 1,
    editorialSlug: d.editorialSlug,
  };
}

const CURRENCY_CODES = [
  "IDR",
  "USD",
  "EUR",
  "JPY",
  "GBP",
  "SGD",
  "AUD",
  "NZD",
  "CHF",
  "CAD",
  "KRW",
] as const;

const currencyCode = z.enum(CURRENCY_CODES);

const ITEM_KINDS = ["activity", "transport", "stay", "food"] as const;

const tripShape = z.object({
  id: z.number(),
  name: z.string(),
  destinationSlug: z.string().nullable(),
  startDate: z.string().nullable(),
  endDate: z.string().nullable(),
  budgetIdr: z.number().nullable(),
  budgetCurrency: z.string(),
  notes: z.string(),
  createdAt: z.string(),
});

const tripItemShape = z.object({
  id: z.number(),
  tripId: z.number(),
  day: z.number(),
  kind: z.enum(ITEM_KINDS),
  timeLabel: z.string(),
  title: z.string(),
  place: z.string(),
  notes: z.string(),
  position: z.number(),
});

const dateString = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Tanggal harus berformat YYYY-MM-DD");

export const Actions = {
  listTrips: defineAction({
    description:
      "Lists all of the user's trips with their itinerary items, newest trip first.",
    request: z.object({}),
    response: z.object({
      trips: z.array(
        tripShape.extend({ items: z.array(tripItemShape) }),
      ),
    }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const tripRows = await db
        .select()
        .from(schema.trips)
        .orderBy(desc(schema.trips.id));
      const itemRows = await db
        .select()
        .from(schema.tripItems)
        .orderBy(
          asc(schema.tripItems.day),
          asc(schema.tripItems.position),
          asc(schema.tripItems.id),
        );
      return {
        trips: tripRows.map((t) => ({
          id: t.id,
          name: t.name,
          destinationSlug: t.destinationSlug,
          startDate: t.startDate,
          endDate: t.endDate,
          budgetIdr: t.budgetIdr,
          budgetCurrency: t.budgetCurrency,
          notes: t.notes,
          createdAt: t.createdAt.toISOString(),
          items: itemRows
            .filter((i) => i.tripId === t.id)
            .map((i) => ({
              id: i.id,
              tripId: i.tripId,
              day: i.day,
              kind: i.kind,
              timeLabel: i.timeLabel,
              title: i.title,
              place: i.place,
              notes: i.notes,
              position: i.position,
            })),
        })),
      };
    },
  }),

  createTrip: defineAction({
    description: "Creates a new trip and returns its id.",
    request: z.object({
      name: z.string().trim().min(1, "Nama perjalanan wajib diisi").max(120),
      destinationSlug: z.string().max(80).nullable().optional(),
      startDate: dateString.nullable().optional(),
      endDate: dateString.nullable().optional(),
      budgetIdr: z.number().int().min(0).max(10_000_000_000).nullable().optional(),
      budgetCurrency: currencyCode.optional(),
    }),
    response: z.object({ id: z.number() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const result = await db
        .insert(schema.trips)
        .values({
          name: args.name,
          destinationSlug: args.destinationSlug ?? null,
          startDate: args.startDate ?? null,
          endDate: args.endDate ?? null,
          budgetIdr: args.budgetIdr ?? null,
          budgetCurrency: args.budgetCurrency ?? "IDR",
        })
        .returning({ id: schema.trips.id });
      const inserted = result[0];
      if (!inserted) throw new Error("createTrip: insert returned no rows");
      ctx.invalidateQueries();
      return { id: inserted.id };
    },
  }),

  updateTrip: defineAction({
    description: "Updates a trip's name, destination, dates, budget, or notes.",
    request: z.object({
      id: z.number().int().positive(),
      name: z.string().trim().min(1, "Nama perjalanan wajib diisi").max(120).optional(),
      destinationSlug: z.string().max(80).nullable().optional(),
      startDate: dateString.nullable().optional(),
      endDate: dateString.nullable().optional(),
      budgetIdr: z.number().int().min(0).max(10_000_000_000).nullable().optional(),
      budgetCurrency: currencyCode.optional(),
      notes: z.string().max(2000).optional(),
    }),
    response: z.object({ ok: z.literal(true) }),
    async handler(ctx, args): Promise<{ ok: true }> {
      const db = ctx.db<typeof schema>();
      const { id, ...fields } = args;
      const patch: Partial<typeof schema.trips.$inferInsert> = {};
      if (fields.name !== undefined) patch.name = fields.name;
      if (fields.destinationSlug !== undefined)
        patch.destinationSlug = fields.destinationSlug;
      if (fields.startDate !== undefined) patch.startDate = fields.startDate;
      if (fields.endDate !== undefined) patch.endDate = fields.endDate;
      if (fields.budgetIdr !== undefined) patch.budgetIdr = fields.budgetIdr;
      if (fields.budgetCurrency !== undefined)
        patch.budgetCurrency = fields.budgetCurrency;
      if (fields.notes !== undefined) patch.notes = fields.notes;
      if (Object.keys(patch).length > 0) {
        await db
          .update(schema.trips)
          .set(patch)
          .where(eq(schema.trips.id, id));
      }
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  deleteTrip: defineAction({
    description: "Deletes a trip and all of its itinerary items.",
    request: z.object({ id: z.number().int().positive() }),
    response: z.object({ ok: z.literal(true) }),
    async handler(ctx, args): Promise<{ ok: true }> {
      const db = ctx.db<typeof schema>();
      // Atomic: the trip and its items are removed in one batch so a
      // failure can never leave orphaned itinerary items behind.
      const statements: BatchItem<"sqlite">[] = [
        db.delete(schema.tripItems).where(eq(schema.tripItems.tripId, args.id)),
        db.delete(schema.trips).where(eq(schema.trips.id, args.id)),
      ];
      const [first, ...rest] = statements;
      if (first) await db.batch([first, ...rest]);
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  createTripWithItem: defineAction({
    description:
      "Creates a trip and its first itinerary item together; if the item cannot be added, the trip is rolled back.",
    request: z.object({
      name: z.string().trim().min(1, "Nama perjalanan wajib diisi").max(120),
      destinationSlug: z.string().max(80).nullable().optional(),
      budgetCurrency: currencyCode.optional(),
      itemTitle: z.string().trim().min(1, "Aktivitas wajib diisi").max(160),
      itemPlace: z.string().trim().max(160).optional(),
      itemNotes: z.string().trim().max(500).optional(),
    }),
    response: z.object({ id: z.number() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const result = await db
        .insert(schema.trips)
        .values({
          name: args.name,
          destinationSlug: args.destinationSlug ?? null,
          budgetCurrency: args.budgetCurrency ?? "IDR",
        })
        .returning({ id: schema.trips.id });
      const inserted = result[0];
      if (!inserted) throw new Error("createTripWithItem: insert returned no rows");
      try {
        await db.insert(schema.tripItems).values({
          tripId: inserted.id,
          day: 1,
          kind: "activity",
          title: args.itemTitle,
          place: args.itemPlace ?? "",
          notes: args.itemNotes ?? "",
          position: 0,
        });
      } catch (e) {
        // Compensating rollback: never leave a trip whose first item failed.
        await db
          .delete(schema.trips)
          .where(eq(schema.trips.id, inserted.id));
        throw e;
      }
      ctx.invalidateQueries();
      return { id: inserted.id };
    },
  }),

  addTripItem: defineAction({
    description: "Adds one itinerary activity to a day of a trip.",
    request: z.object({
      tripId: z.number().int().positive(),
      day: z.number().int().min(1).max(60),
      kind: z.enum(ITEM_KINDS).optional(),
      title: z.string().trim().min(1, "Aktivitas wajib diisi").max(160),
      timeLabel: z.string().trim().max(40).optional(),
      place: z.string().trim().max(160).optional(),
      notes: z.string().trim().max(500).optional(),
    }),
    response: z.object({ id: z.number() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const siblings = await db
        .select({ id: schema.tripItems.id })
        .from(schema.tripItems)
        .where(eq(schema.tripItems.tripId, args.tripId));
      const result = await db
        .insert(schema.tripItems)
        .values({
          tripId: args.tripId,
          day: args.day,
          kind: args.kind ?? "activity",
          title: args.title,
          timeLabel: args.timeLabel ?? "",
          place: args.place ?? "",
          notes: args.notes ?? "",
          position: siblings.length,
        })
        .returning({ id: schema.tripItems.id });
      const inserted = result[0];
      if (!inserted) throw new Error("addTripItem: insert returned no rows");
      ctx.invalidateQueries();
      return { id: inserted.id };
    },
  }),

  updateTripItem: defineAction({
    description: "Edits one itinerary activity (day, time, title, place, notes).",
    request: z.object({
      id: z.number().int().positive(),
      day: z.number().int().min(1).max(60).optional(),
      kind: z.enum(ITEM_KINDS).optional(),
      title: z.string().trim().min(1, "Aktivitas wajib diisi").max(160).optional(),
      timeLabel: z.string().trim().max(40).optional(),
      place: z.string().trim().max(160).optional(),
      notes: z.string().trim().max(500).optional(),
    }),
    response: z.object({ ok: z.literal(true) }),
    async handler(ctx, args): Promise<{ ok: true }> {
      const db = ctx.db<typeof schema>();
      const { id, ...fields } = args;
      const patch: Partial<typeof schema.tripItems.$inferInsert> = {};
      if (fields.day !== undefined) patch.day = fields.day;
      if (fields.kind !== undefined) patch.kind = fields.kind;
      if (fields.title !== undefined) patch.title = fields.title;
      if (fields.timeLabel !== undefined) patch.timeLabel = fields.timeLabel;
      if (fields.place !== undefined) patch.place = fields.place;
      if (fields.notes !== undefined) patch.notes = fields.notes;
      if (Object.keys(patch).length > 0) {
        await db
          .update(schema.tripItems)
          .set(patch)
          .where(eq(schema.tripItems.id, id));
      }
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  deleteTripItem: defineAction({
    description: "Removes one itinerary activity from a trip.",
    request: z.object({ id: z.number().int().positive() }),
    response: z.object({ ok: z.literal(true) }),
    async handler(ctx, args): Promise<{ ok: true }> {
      const db = ctx.db<typeof schema>();
      await db
        .delete(schema.tripItems)
        .where(eq(schema.tripItems.id, args.id));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  listSaved: defineAction({
    description: "Lists the slugs of destinations the user has saved.",
    request: z.object({}),
    response: z.object({ slugs: z.array(z.string()) }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const rows = await db
        .select({ slug: schema.savedDestinations.slug })
        .from(schema.savedDestinations)
        .orderBy(desc(schema.savedDestinations.createdAt));
      return { slugs: rows.map((r) => r.slug) };
    },
  }),

  toggleSaved: defineAction({
    description:
      "Saves a destination if it is not saved yet, or removes it if it is. Returns the new saved state.",
    request: z.object({ slug: z.string().min(1).max(80) }),
    response: z.object({ saved: z.boolean() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const existing = await db
        .select({ slug: schema.savedDestinations.slug })
        .from(schema.savedDestinations)
        .where(eq(schema.savedDestinations.slug, args.slug));
      if (existing.length > 0) {
        await db
          .delete(schema.savedDestinations)
          .where(eq(schema.savedDestinations.slug, args.slug));
        ctx.invalidateQueries();
        return { saved: false };
      }
      await db
        .insert(schema.savedDestinations)
        .values({ slug: args.slug })
        .onConflictDoNothing();
      ctx.invalidateQueries();
      return { saved: true };
    },
  }),

  subscribeNewsletter: defineAction({
    description:
      "Subscribes an email address to the RANTAU newsletter. Reports whether the address was already subscribed.",
    request: z.object({
      email: z
        .string()
        .trim()
        .email("Alamat email tidak valid")
        .max(254),
    }),
    response: z.object({ ok: z.literal(true), already: z.boolean() }),
    async handler(ctx, args): Promise<{ ok: true; already: boolean }> {
      const db = ctx.db<typeof schema>();
      const existing = await db
        .select({ id: schema.newsletterSubscribers.id })
        .from(schema.newsletterSubscribers)
        .where(eq(schema.newsletterSubscribers.email, args.email));
      if (existing.length > 0) return { ok: true, already: true };
      await db
        .insert(schema.newsletterSubscribers)
        .values({ email: args.email })
        .onConflictDoNothing();
      return { ok: true, already: false };
    },
  }),

  ensureCatalog: defineAction({
    description:
      "Seeds the global destination catalog (countries, regions, destinations, aliases, FTS5 index) into SQLite if it is missing, and reports catalog counts.",
    request: z.object({}),
    response: z.object({
      destinations: z.number(),
      countries: z.number(),
      aliases: z.number(),
    }),
    async handler(ctx) {
      await ensureCatalogSeeded(ctx);
      const db = ctx.db<typeof schema>();
      const [d, c, a] = await Promise.all([
        db.select({ id: schema.destinations.id }).from(schema.destinations),
        db.select({ id: schema.countries.id }).from(schema.countries),
        db
          .select({ id: schema.destinationAliases.id })
          .from(schema.destinationAliases),
      ]);
      return { destinations: d.length, countries: c.length, aliases: a.length };
    },
  }),

  searchDestinations: defineAction({
    description:
      "Searches the global destination catalog stored in SQLite (FTS5 full-text index with alias support, scored table-read fallback). Returns ranked places plus matching countries.",
    request: z.object({
      query: z.string().trim().max(120),
      limit: z.number().int().min(1).max(50).optional(),
      offset: z.number().int().min(0).max(500).optional(),
    }),
    response: z.object({
      results: z.array(catalogPlaceShape),
      total: z.number(),
      countries: z.array(
        z.object({
          code: z.string(),
          name: z.string(),
          nameEn: z.string(),
          continent: z.string(),
          capital: z.string(),
          placeCount: z.number(),
        }),
      ),
      engine: z.string(),
    }),
    async handler(ctx, args) {
      await ensureCatalogSeeded(ctx);
      const db = ctx.db<typeof schema>();
      const limit = args.limit ?? 12;
      const offset = args.offset ?? 0;
      const q = normalizeText(args.query);
      const allDests = await db.select().from(schema.destinations);
      const aliasRows = await db.select().from(schema.destinationAliases);
      const aliasesByDest = new Map<number, string[]>();
      for (const a of aliasRows) {
        const list = aliasesByDest.get(a.destinationId) ?? [];
        list.push(a.normalizedAlias);
        aliasesByDest.set(a.destinationId, list);
      }
      const countryRows = await db.select().from(schema.countries);
      const placeCountByCountry = new Map<string, number>();
      for (const d of allDests) {
        placeCountByCountry.set(
          d.countryCode,
          (placeCountByCountry.get(d.countryCode) ?? 0) + 1,
        );
      }
      const matchedCountries = countryRows
        .filter((c) => {
          if (!q) return false;
          const hay = `${normalizeText(c.name)} ${normalizeText(c.nameEn)} ${normalizeText(c.capital)}`;
          return q
            .split(" ")
            .every((tok) => hay.split(" ").some((w) => w.startsWith(tok)) || hay.includes(tok));
        })
        .map((c) => ({
          code: c.code,
          name: c.name,
          nameEn: c.nameEn,
          continent: c.continent,
          capital: c.capital,
          placeCount: placeCountByCountry.get(c.code) ?? 0,
        }))
        .sort((a, b) => b.placeCount - a.placeCount)
        .slice(0, 4);

      if (!q) {
        const sorted = [...allDests].sort((a, b) => b.popularity - a.popularity);
        return {
          results: sorted.slice(offset, offset + limit).map(toCatalogOut),
          total: sorted.length,
          countries: matchedCountries,
          engine: "sqlite-index",
        };
      }

      // Primary path: FTS5 MATCH over the destination_search table.
      let engine = "sqlite-fts5";
      let orderedIds: number[] | null = null;
      try {
        const tokens = q.split(" ").filter((t) => t.length >= 2);
        if (tokens.length > 0) {
          const matchExpr = tokens.map((t) => `"${t}"*`).join(" OR ");
          const rows = await rawDb(ctx).all<{ destination_id: number }>(
            sql`SELECT destination_id FROM destination_search WHERE destination_search MATCH ${matchExpr} ORDER BY rank`,
          );
          if (rows.length > 0) {
            orderedIds = rows.map((r) => Number(r.destination_id));
          }
        }
      } catch {
        engine = "sqlite-index";
      }

      const byId = new Map(allDests.map((d) => [d.id, d]));
      let ranked: (typeof allDests)[number][];
      if (orderedIds && engine === "sqlite-fts5") {
        const seen = new Set<number>();
        ranked = [];
        for (const id of orderedIds) {
          const d = byId.get(id);
          if (d && !seen.has(id)) {
            seen.add(id);
            ranked.push(d);
          }
        }
        // Country matches pull in the country's top destinations as
        // related results (e.g. "Japan" -> Tokyo, Kyoto, Osaka...).
        const countryCodes = new Set(matchedCountries.map((c) => c.code));
        const related = allDests
          .filter((d) => countryCodes.has(d.countryCode) && !seen.has(d.id))
          .sort((a, b) => b.popularity - a.popularity);
        ranked = [...ranked, ...related];
        // An exact country-name query reads best as a country listing:
        // its destinations ordered by popularity, not FTS rank.
        const exactCountry = matchedCountries.some(
          (c) => normalizeText(c.name) === q || normalizeText(c.nameEn) === q,
        );
        if (exactCountry) {
          ranked = [...ranked].sort((a, b) => b.popularity - a.popularity);
        }
      } else {
        // Fallback scoring over indexed reads: exact > prefix > contains
        // > alias > country/region > fuzzy (edit distance <= 2).
        const editDistance = (a: string, b: string): number => {
          const m = a.length;
          const n = b.length;
          if (Math.abs(m - n) > 2) return 99;
          const row: number[] = Array.from({ length: n + 1 }, (_, i) => i);
          for (let i = 1; i <= m; i++) {
            let prev = row[0] ?? 0;
            row[0] = i;
            for (let j = 1; j <= n; j++) {
              const cur = row[j] ?? 0;
              row[j] = Math.min(
                (row[j] ?? 0) + 1,
                (row[j - 1] ?? 0) + 1,
                prev + (a[i - 1] === b[j - 1] ? 0 : 1),
              );
              prev = cur;
            }
          }
          return row[n] ?? 99;
        };
        const scored = allDests
          .map((d) => {
            const name = normalizeText(d.name);
            const aliases = aliasesByDest.get(d.id) ?? [];
            let score = 0;
            if (name === q) score = 1000;
            else if (name.startsWith(q)) score = 800;
            else if (name.includes(q)) score = 650;
            else if (aliases.some((a) => a === q)) score = 780;
            else if (aliases.some((a) => a.startsWith(q) || a.includes(q))) score = 620;
            else if (
              normalizeText(d.country) === q ||
              normalizeText(d.city).includes(q) ||
              normalizeText(d.region).includes(q)
            )
              score = 420;
            else if (
              q.length >= 4 &&
              name.split(" ").some((w) => editDistance(w, q) <= 2)
            )
              score = 300;
            return { d, score };
          })
          .filter((s) => s.score > 0)
          .sort((a, b) => b.score - a.score || b.d.popularity - a.d.popularity);
        ranked = scored.map((s) => s.d);
      }

      return {
        results: ranked.slice(offset, offset + limit).map(toCatalogOut),
        total: ranked.length,
        countries: matchedCountries,
        engine,
      };
    },
  }),

  listCatalogDestinations: defineAction({
    description:
      "Lists catalog destinations from SQLite with optional country, continent, or type filters and limit/offset pagination, most popular first.",
    request: z.object({
      countryCode: z.string().max(2).optional(),
      continent: z.string().max(20).optional(),
      type: z.string().max(20).optional(),
      limit: z.number().int().min(1).max(100).optional(),
      offset: z.number().int().min(0).max(2000).optional(),
    }),
    response: z.object({
      results: z.array(catalogPlaceShape),
      total: z.number(),
    }),
    async handler(ctx, args) {
      await ensureCatalogSeeded(ctx);
      const db = ctx.db<typeof schema>();
      const all = await db
        .select()
        .from(schema.destinations)
        .orderBy(desc(schema.destinations.popularity));
      const filtered = all.filter((d) => {
        if (args.countryCode && d.countryCode !== args.countryCode) return false;
        if (args.continent && d.continent !== args.continent) return false;
        if (args.type && d.type !== args.type) return false;
        return true;
      });
      const limit = args.limit ?? 24;
      const offset = args.offset ?? 0;
      return {
        results: filtered.slice(offset, offset + limit).map(toCatalogOut),
        total: filtered.length,
      };
    },
  }),

  listCatalogCountries: defineAction({
    description:
      "Lists every country in the catalog with its continent, capital, and number of catalogued destinations.",
    request: z.object({}),
    response: z.object({
      countries: z.array(
        z.object({
          code: z.string(),
          name: z.string(),
          nameEn: z.string(),
          continent: z.string(),
          capital: z.string(),
          placeCount: z.number(),
        }),
      ),
    }),
    async handler(ctx) {
      await ensureCatalogSeeded(ctx);
      const db = ctx.db<typeof schema>();
      const [countryRows, destRows] = await Promise.all([
        db.select().from(schema.countries),
        db
          .select({ countryCode: schema.destinations.countryCode })
          .from(schema.destinations),
      ]);
      const counts = new Map<string, number>();
      for (const d of destRows) {
        counts.set(d.countryCode, (counts.get(d.countryCode) ?? 0) + 1);
      }
      return {
        countries: countryRows
          .map((c) => ({
            code: c.code,
            name: c.name,
            nameEn: c.nameEn,
            continent: c.continent,
            capital: c.capital,
            placeCount: counts.get(c.code) ?? 0,
          }))
          .sort((a, b) => a.name.localeCompare(b.name)),
      };
    },
  }),

  getDbHealth: defineAction({
    description:
      "Reports the health of the SQLite database: row counts per table, whether the FTS5 search index is available, and the default user row.",
    request: z.object({}),
    response: z.object({
      ok: z.boolean(),
      engine: z.string(),
      fts5Available: z.boolean(),
      destinations: z.number(),
      countries: z.number(),
      regions: z.number(),
      aliases: z.number(),
      trips: z.number(),
      tripItems: z.number(),
      savedDestinations: z.number(),
      users: z.number(),
    }),
    async handler(ctx) {
      await ensureCatalogSeeded(ctx);
      const db = ctx.db<typeof schema>();
      let fts5Available = false;
      try {
        const row = await rawDb(ctx).get<{ c: number }>(
          sql`SELECT COUNT(*) AS c FROM destination_search`,
        );
        fts5Available = typeof row?.c === "number";
      } catch {
        fts5Available = false;
      }
      const [d, c, r, a, t, ti, s, u] = await Promise.all([
        db.select({ id: schema.destinations.id }).from(schema.destinations),
        db.select({ id: schema.countries.id }).from(schema.countries),
        db.select({ id: schema.regions.id }).from(schema.regions),
        db
          .select({ id: schema.destinationAliases.id })
          .from(schema.destinationAliases),
        db.select({ id: schema.trips.id }).from(schema.trips),
        db.select({ id: schema.tripItems.id }).from(schema.tripItems),
        db
          .select({ slug: schema.savedDestinations.slug })
          .from(schema.savedDestinations),
        db.select({ id: schema.users.id }).from(schema.users),
      ]);
      return {
        ok: true,
        engine: "SQLite (app.db) via Drizzle ORM",
        fts5Available,
        destinations: d.length,
        countries: c.length,
        regions: r.length,
        aliases: a.length,
        trips: t.length,
        tripItems: ti.length,
        savedDestinations: s.length,
        users: u.length,
      };
    },
  }),

  exportBackup: defineAction({
    description:
      "Exports the user's own data (trips with itinerary items and saved destination slugs) as a JSON backup document that restoreBackup can re-import.",
    request: z.object({}),
    response: z.object({
      version: z.number(),
      exportedAt: z.string(),
      trips: z.array(
        tripShape.extend({ items: z.array(tripItemShape) }),
      ),
      savedSlugs: z.array(z.string()),
    }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const tripRows = await db
        .select()
        .from(schema.trips)
        .orderBy(desc(schema.trips.id));
      const itemRows = await db.select().from(schema.tripItems);
      const savedRows = await db
        .select({ slug: schema.savedDestinations.slug })
        .from(schema.savedDestinations);
      return {
        version: 1,
        exportedAt: new Date().toISOString(),
        trips: tripRows.map((t) => ({
          id: t.id,
          name: t.name,
          destinationSlug: t.destinationSlug,
          startDate: t.startDate,
          endDate: t.endDate,
          budgetIdr: t.budgetIdr,
          budgetCurrency: t.budgetCurrency,
          notes: t.notes,
          createdAt: t.createdAt.toISOString(),
          items: itemRows
            .filter((i) => i.tripId === t.id)
            .map((i) => ({
              id: i.id,
              tripId: i.tripId,
              day: i.day,
              kind: i.kind,
              timeLabel: i.timeLabel,
              title: i.title,
              place: i.place,
              notes: i.notes,
              position: i.position,
            })),
        })),
        savedSlugs: savedRows.map((r) => r.slug),
      };
    },
  }),

  restoreBackup: defineAction({
    description:
      "Restores a backup produced by exportBackup: saved slugs are merged (no duplicates) and each trip is recreated with its items in a single batch. Existing trips are kept; restored trips are added as new trips.",
    request: z.object({
      savedSlugs: z.array(z.string().min(1).max(80)).max(500),
      trips: z
        .array(
          z.object({
            name: z.string().trim().min(1).max(120),
            destinationSlug: z.string().max(80).nullable().optional(),
            startDate: dateString.nullable().optional(),
            endDate: dateString.nullable().optional(),
            budgetIdr: z.number().int().min(0).max(10_000_000_000).nullable().optional(),
            budgetCurrency: currencyCode.optional(),
            notes: z.string().max(2000).optional(),
            items: z
              .array(
                z.object({
                  day: z.number().int().min(1).max(60),
                  kind: z.enum(ITEM_KINDS).optional(),
                  timeLabel: z.string().max(40).optional(),
                  title: z.string().trim().min(1).max(160),
                  place: z.string().max(160).optional(),
                  notes: z.string().max(500).optional(),
                  position: z.number().int().min(0).max(1000).optional(),
                }),
              )
              .max(200)
              .optional(),
          }),
        )
        .max(100),
    }),
    response: z.object({ ok: z.literal(true), tripsRestored: z.number() }),
    async handler(ctx, args): Promise<{ ok: true; tripsRestored: number }> {
      const db = ctx.db<typeof schema>();
      for (const slug of args.savedSlugs) {
        await db
          .insert(schema.savedDestinations)
          .values({ slug })
          .onConflictDoNothing();
      }
      let restored = 0;
      for (const trip of args.trips) {
        const created = await db
          .insert(schema.trips)
          .values({
            name: trip.name,
            destinationSlug: trip.destinationSlug ?? null,
            startDate: trip.startDate ?? null,
            endDate: trip.endDate ?? null,
            budgetIdr: trip.budgetIdr ?? null,
            budgetCurrency: trip.budgetCurrency ?? "IDR",
            notes: trip.notes ?? "",
          })
          .returning({ id: schema.trips.id });
        const newTrip = created[0];
        if (!newTrip) continue;
        restored++;
        const items = trip.items ?? [];
        if (items.length > 0) {
          const statements: BatchItem<"sqlite">[] = items.map((item, i) =>
            db.insert(schema.tripItems).values({
              tripId: newTrip.id,
              day: item.day,
              kind: item.kind ?? "activity",
              timeLabel: item.timeLabel ?? "",
              title: item.title,
              place: item.place ?? "",
              notes: item.notes ?? "",
              position: item.position ?? i,
            }),
          );
          const [first, ...rest] = statements;
          if (first) await db.batch([first, ...rest]);
        }
      }
      ctx.invalidateQueries();
      return { ok: true, tripsRestored: restored };
    },
  }),
} satisfies ActionsModule;
