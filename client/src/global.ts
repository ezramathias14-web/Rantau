// RANTAU global discovery index (client mirror of the server catalog).
//
// The canonical dataset lives in server/src/catalog.ts and is seeded
// into SQLite, where FTS5 search runs (see server actions). This module
// builds the same index in the client from that one source of truth so
// suggestions are instant while typing; the Explore page cross-checks
// queries against the database through the searchDestinations action.
//
// Featured (editorial) destinations are a subset: a place with an
// editorialSlug has a full RANTAU guide; every place in the catalog —
// editorial or not — carries a real photograph of the place itself
// (see place-images.ts), plus coordinates, type, and region data.

import {
  CATALOG_COUNTRIES,
  CATALOG_PLACES,
  countryByCode,
  type CatalogCountry,
  type PlaceType,
} from "../../server/src/catalog";
import { DESTINATIONS, destinationBySlug, type ContinentKey } from "./data";
import { PLACE_IMAGES } from "./place-images";

export type { PlaceType };
export type { CatalogCountry };

export interface Place {
  slug: string;
  name: string;
  type: PlaceType;
  city: string;
  region: string;
  country: string;
  countryEn: string;
  countryCode: string;
  continent: ContinentKey;
  lat: number;
  lng: number;
  popularity: number;
  aliases: string[];
  note: string;
  editorialSlug?: string;
  image?: string;
  imageAlt?: string;
  featured: boolean;
}

export const TYPE_LABELS: Record<PlaceType, { id: string; en: string }> = {
  city: { id: "Kota", en: "City" },
  town: { id: "Kota kecil", en: "Town" },
  island: { id: "Pulau", en: "Island" },
  region: { id: "Kawasan", en: "Region" },
  mountain: { id: "Pegunungan", en: "Mountain" },
  beach: { id: "Pantai", en: "Beach" },
  "national-park": { id: "Taman Nasional", en: "National Park" },
  landmark: { id: "Landmark", en: "Landmark" },
  cultural: { id: "Destinasi Budaya", en: "Cultural Destination" },
  nature: { id: "Alam", en: "Nature" },
};

export const ALL_PLACES: Place[] = CATALOG_PLACES.map((p) => {
  const country = countryByCode(p.countryCode);
  const editorial = p.editorialSlug
    ? destinationBySlug(p.editorialSlug)
    : undefined;
  return {
    slug: p.slug,
    name: p.name,
    type: p.type,
    city: p.city,
    region: p.region,
    country: country?.name ?? p.countryCode,
    countryEn: country?.nameEn ?? p.countryCode,
    countryCode: p.countryCode,
    continent: (country?.continent ?? "asia") as ContinentKey,
    lat: p.lat,
    lng: p.lng,
    popularity: p.popularity,
    aliases: p.aliases,
    note: p.note,
    editorialSlug: p.editorialSlug,
    image: editorial?.image ?? PLACE_IMAGES[p.slug],
    imageAlt:
      editorial?.imageAlt ??
      `${p.name} — ${p.region}, ${country?.name ?? p.countryCode}`,
    featured: Boolean(editorial),
  };
});

export const placeBySlug = (slug: string): Place | undefined =>
  ALL_PLACES.find((p) => p.slug === slug);

export const placesInCountry = (countryCode: string): Place[] =>
  ALL_PLACES.filter((p) => p.countryCode === countryCode).sort(
    (a, b) => b.popularity - a.popularity,
  );

export const COUNTRIES_WITH_COUNTS = CATALOG_COUNTRIES.map((c) => ({
  ...c,
  placeCount: ALL_PLACES.filter((p) => p.countryCode === c.code).length,
})).sort((a, b) => a.name.localeCompare(b.name));

export const EDITORIAL_COUNT = DESTINATIONS.length;

/** Accent- and case-insensitive normalization (São Paulo -> sao paulo). */
export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function editDistance(a: string, b: string): number {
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
}

export interface CountryMatch {
  country: CatalogCountry;
  placeCount: number;
}

export function searchCountries(query: string): CountryMatch[] {
  const q = normalizeText(query);
  if (!q) return [];
  return CATALOG_COUNTRIES.map((c) => {
    const names = [normalizeText(c.name), normalizeText(c.nameEn), normalizeText(c.capital)];
    let score = 0;
    if (names.some((n) => n === q)) score = 1000;
    else if (names.some((n) => n.startsWith(q))) score = 800;
    else if (names.some((n) => n.includes(q))) score = 600;
    return { country: c, score };
  })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((s) => ({
      country: s.country,
      placeCount: ALL_PLACES.filter((p) => p.countryCode === s.country.code).length,
    }));
}

export interface PlaceSearchResult {
  place: Place;
  score: number;
}

/**
 * Ranked search over the whole global index: exact name matches first,
 * then prefix/partial matches, then alias and location matches, then
 * destinations in a matched country, then fuzzy matches for small
 * spelling mistakes.
 */
export function searchPlaces(query: string, limit = 24): PlaceSearchResult[] {
  const q = normalizeText(query);
  if (!q) return [];
  const tokens = q.split(" ").filter(Boolean);
  const matchedCountryCodes = new Set(
    searchCountries(query).map((m) => m.country.code),
  );

  const scored = ALL_PLACES.map((p) => {
    const name = normalizeText(p.name);
    const aliases = p.aliases.map(normalizeText);
    const city = normalizeText(p.city);
    const region = normalizeText(p.region);
    const country = normalizeText(p.country);
    const countryEn = normalizeText(p.countryEn);
    let score = 0;

    if (name === q) score = 1000;
    else if (aliases.some((a) => a === q)) score = 950;
    else if (name.startsWith(q)) score = 820;
    else if (aliases.some((a) => a.startsWith(q))) score = 780;
    else if (name.includes(q)) score = 680;
    else if (aliases.some((a) => a.includes(q))) score = 640;
    else if (city.includes(q) || region.includes(q)) score = 480;
    else if (country === q || countryEn === q) score = 460;
    else if (matchedCountryCodes.has(p.countryCode)) score = 430;
    else if (
      tokens.length > 1 &&
      tokens.every(
        (tok) =>
          name.includes(tok) ||
          aliases.some((a) => a.includes(tok)) ||
          city.includes(tok) ||
          region.includes(tok),
      )
    )
      score = 520;
    else if (
      q.length >= 4 &&
      name.split(/[\s-]+/).some((w) => editDistance(w, q) <= 2)
    )
      score = 320;
    else if (
      tokens.length === 1 &&
      q.length >= 4 &&
      aliases.some((a) =>
        a.split(/[\s-]+/).some((w) => editDistance(w, q) <= 2),
      )
    )
      score = 300;

    return { place: p, score };
  })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score || b.place.popularity - a.place.popularity);

  return scored.slice(0, limit);
}
