import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../../server/src/actions";
import { MapViewer } from "@hatch/space-sdk/map";
import {
ArrowRight,
Compass,
LayoutList,
Map as MapIcon,
Search,
SearchX,
X,
} from "lucide-react";
import { api } from "../api";
import {
COLLECTIONS,
CONTINENTS,
DESTINATIONS,
EXPERIENCES,
WORLD_MAP_IMAGE,
type CollectionKey,
type ContinentKey,
type ExperienceKey,
} from "../data";
import {
ALL_PLACES,
TYPE_LABELS,
searchPlaces,
} from "../global";
import { MONTHS, formatCoords, useLang } from "../i18n";
import { Chip, DestinationCard, PlaceCard, useNav } from "../ui";

const FIELDS = actionFields<typeof Actions>();

type SortKey = "recommended" | "popular" | "budgetAsc" | "budgetDesc";
type DurationKey = "any" | "short" | "medium" | "long";

export function ExploreView({
  initialExperience,
  initialContinent,
  initialCollection,
  initialQuery,
  initialCountry,
}: {
  initialExperience?: ExperienceKey;
  initialArea?: string;
  initialContinent?: ContinentKey;
  initialCollection?: CollectionKey;
  initialQuery?: string;
  initialCountry?: string;
}) {
  const { go } = useNav();
  const { lang, t } = useLang();
  const [query, setQuery] = useState(initialQuery ?? "");
  const [continent, setContinent] = useState<ContinentKey | "all">(
    initialContinent ?? "all",
  );
  const [country, setCountry] = useState<string>(initialCountry ?? "all");
  const [globalVisible, setGlobalVisible] = useState(12);

  useEffect(() => {
    setGlobalVisible(12);
  }, [query, country]);

  // Cross-check the query against the SQLite catalog (FTS5) on the
  // server. The client index below carries the same dataset, so the
  // page stays useful while this loads or if it fails.
  const dbSearch = useQuery({
    queryKey: ["catalog-search", query.trim()],
    queryFn: async () =>
      await api.searchDestinations({ query: query.trim(), limit: 50 }),
    enabled: query.trim().length >= 2,
    staleTime: 60_000,
    retry: 1,
  });
  const [budget, setBudget] = useState<0 | 1 | 2 | 3>(0);
  const [experience, setExperience] = useState<ExperienceKey | "all">(
    initialExperience ?? "all",
  );
  const [duration, setDuration] = useState<DurationKey>("any");
  const [month, setMonth] = useState(0);
  const [collection, setCollection] = useState<CollectionKey | "all">(
    initialCollection ?? "all",
  );
  const [sort, setSort] = useState<SortKey>("recommended");
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [mapUnavailable, setMapUnavailable] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  const countries = useMemo(() => {
    const pool =
      continent === "all"
        ? DESTINATIONS
        : DESTINATIONS.filter((d) => d.continent === continent);
    return [...new Set(pool.map((d) => d.country))].sort();
  }, [continent]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = DESTINATIONS.filter((d) => {
      if (continent !== "all" && d.continent !== continent) return false;
      if (country !== "all" && d.country !== country) return false;
      if (budget !== 0 && d.budgetTier !== budget) return false;
      if (experience !== "all" && !d.experiences.includes(experience))
        return false;
      if (collection !== "all" && !d.collections.includes(collection))
        return false;
      if (month !== 0 && !d.bestMonths.includes(month)) return false;
      if (duration === "short" && d.daysMax > 3) return false;
      if (duration === "medium" && (d.daysMin > 5 || d.daysMax < 4))
        return false;
      if (duration === "long" && d.daysMax < 5) return false;
      if (q) {
        const continentLabel =
          CONTINENTS.find((c) => c.key === d.continent)?.id ?? "";
        const continentLabelEn =
          CONTINENTS.find((c) => c.key === d.continent)?.en ?? "";
        const haystack =
          `${d.name} ${d.region} ${d.area} ${d.country} ${continentLabel} ${continentLabelEn} ${d.tagline}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
    const sorted = [...filtered];
    switch (sort) {
      case "popular":
        sorted.sort((a, b) => b.popularity - a.popularity);
        break;
      case "budgetAsc":
        sorted.sort(
          (a, b) => a.budgetTier - b.budgetTier || b.popularity - a.popularity,
        );
        break;
      case "budgetDesc":
        sorted.sort(
          (a, b) => b.budgetTier - a.budgetTier || b.popularity - a.popularity,
        );
        break;
      default:
        sorted.sort(
          (a, b) => DESTINATIONS.indexOf(a) - DESTINATIONS.indexOf(b),
        );
    }
    return sorted;
  }, [query, continent, country, budget, experience, duration, month, collection, sort]);

  // Global index results: places beyond the editorial catalog that match
  // the query (or the selected country). Editorial destinations already
  // shown above are excluded to avoid duplicates.
  const globalPlaces = useMemo(() => {
    const shownSlugs = new Set(results.map((d) => d.slug));
    if (query.trim()) {
      return searchPlaces(query, 120)
        .map((r) => r.place)
        .filter(
          (p) => !shownSlugs.has(p.slug) && !(p.editorialSlug && shownSlugs.has(p.editorialSlug)),
        );
    }
    if (country !== "all") {
      return ALL_PLACES.filter(
        (p) =>
          p.country === country &&
          !shownSlugs.has(p.slug) &&
          !(p.editorialSlug && shownSlugs.has(p.editorialSlug)),
      ).sort((a, b) => b.popularity - a.popularity);
    }
    return [];
  }, [query, country, results]);

  const hasFilters =
    query.trim() !== "" ||
    continent !== "all" ||
    country !== "all" ||
    budget !== 0 ||
    experience !== "all" ||
    duration !== "any" ||
    month !== 0 ||
    collection !== "all";

  const resetAll = () => {
    setQuery("");
    setContinent("all");
    setCountry("all");
    setBudget(0);
    setExperience("all");
    setDuration("any");
    setMonth(0);
    setCollection("all");
  };

  const selectedIndex = selectedSlug
    ? results.findIndex((d) => d.slug === selectedSlug)
    : -1;
  const selectedDest = selectedIndex >= 0 ? results[selectedIndex] : null;

  const sortOptions: { key: SortKey; label: string }[] = [
    { key: "recommended", label: t("sortRecommended") },
    { key: "popular", label: t("sortPopular") },
    { key: "budgetAsc", label: t("sortBudgetAsc") },
    { key: "budgetDesc", label: t("sortBudgetDesc") },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-24 md:px-8 md:pt-32">
      <p className="meta flex items-center gap-2 text-[var(--olive)]">
        <Compass className="h-4 w-4 text-[var(--accent)]" />
        {t("exploreKicker")}
      </p>
      <h1 className="mt-3 font-display text-4xl leading-tight text-[var(--text)] md:text-5xl">
        {lang === "id" ? (
          <>
            Ke mana <em className="text-[var(--accent-ink)]">berikutnya?</em>
          </>
        ) : (
          <>
            Where to <em className="text-[var(--accent-ink)]">next?</em>
          </>
        )}
      </h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[var(--dim)]">
        {t("exploreIntro")}
      </p>

      {/* Editorial collections */}
      <div className="mt-10 border-y border-[var(--border)] py-6">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-xl text-[var(--text)]">
            {t("collectionsTitle")}
          </h2>
          <p className="meta-sm hidden text-[var(--dim)] md:block">
            {t("collectionsNote")}
          </p>
        </div>
        <div className="mt-4 grid gap-x-8 gap-y-3 md:grid-cols-2">
          {COLLECTIONS.map((c, i) => {
            const count = DESTINATIONS.filter((d) =>
              d.collections.includes(c.key),
            ).length;
            const activeCol = collection === c.key;
            return (
              <button
                key={c.key}
                type="button"
                aria-pressed={activeCol}
                onClick={() => setCollection(activeCol ? "all" : c.key)}
                className={`group flex items-baseline gap-3 border-b border-[var(--border)] pb-3 text-left ${
                  activeCol ? "border-[var(--accent)]" : ""
                }`}
              >
                <span className="meta-sm text-[var(--accent-ink)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">
                  <span
                    className={`font-display text-lg leading-snug ${
                      activeCol
                        ? "text-[var(--accent-ink)]"
                        : "text-[var(--text)] group-hover:underline group-hover:decoration-[var(--accent)] group-hover:underline-offset-4"
                    }`}
                  >
                    {lang === "id" ? c.title : c.titleEn}
                  </span>
                  <span className="mt-0.5 block text-[13px] leading-relaxed text-[var(--dim)]">
                    {c.blurb}
                  </span>
                </span>
                <span className="meta-sm shrink-0 text-[var(--dim)]">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search */}
      <div className="mt-8 flex items-center gap-3 border border-[var(--border)] bg-[var(--surface)] px-4">
        <Search className="h-5 w-5 shrink-0 text-[var(--olive)]" />
        <label className="sr-only" htmlFor="explore-search">
          {t("searchTitle")}
        </label>
        <input
          id="explore-search"
          {...FIELDS.searchDestinations.query}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("exploreSearchPlaceholder")}
          className="w-full bg-transparent py-3 text-[15px] text-[var(--text)] placeholder:text-[var(--dim)] focus:outline-none"
        />
        {query ? (
          <button
            type="button"
            aria-label={t("clearSearch")}
            onClick={() => setQuery("")}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full hover:bg-[var(--surface-alt)]"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      {/* Filters */}
      <div className="mt-6 space-y-4">
        <FilterRow label={t("fContinent")}>
          <Chip active={continent === "all"} onClick={() => { setContinent("all"); setCountry("all"); }}>
            {t("all")}
          </Chip>
          {CONTINENTS.map((c) => (
            <Chip
              key={c.key}
              active={continent === c.key}
              onClick={() => {
                setContinent(c.key);
                setCountry("all");
              }}
            >
              {lang === "id" ? c.id : c.en}
            </Chip>
          ))}
        </FilterRow>
        <FilterRow label={t("fCountry")}>
          <Chip active={country === "all"} onClick={() => setCountry("all")}>
            {t("allCountries")}
          </Chip>
          {countries.map((c) => (
            <Chip key={c} active={country === c} onClick={() => setCountry(c)}>
              {c}
            </Chip>
          ))}
        </FilterRow>
        <FilterRow label={t("fType")}>
          <Chip active={experience === "all"} onClick={() => setExperience("all")}>
            {t("allTypes")}
          </Chip>
          {EXPERIENCES.map((e) => (
            <Chip
              key={e.key}
              active={experience === e.key}
              onClick={() => setExperience(e.key)}
            >
              {e.title}
            </Chip>
          ))}
        </FilterRow>
        <div className="flex flex-wrap gap-x-10 gap-y-4">
          <FilterRow label={t("fBudget")}>
            {(
              [
                [0, t("budgetAny")],
                [1, t("budgetLow")],
                [2, t("budgetMid")],
                [3, t("budgetHigh")],
              ] as const
            ).map(([value, label]) => (
              <Chip
                key={label}
                active={budget === value}
                onClick={() => setBudget(value)}
              >
                {label}
              </Chip>
            ))}
          </FilterRow>
          <FilterRow label={t("fDuration")}>
            {(
              [
                ["any", t("durAny")],
                ["short", t("durShort")],
                ["medium", t("durMedium")],
                ["long", t("durLong")],
              ] as const
            ).map(([value, label]) => (
              <Chip
                key={value}
                active={duration === value}
                onClick={() => setDuration(value)}
              >
                {label}
              </Chip>
            ))}
          </FilterRow>
          <div className="flex flex-wrap items-center gap-2">
            <span className="meta-sm w-28 shrink-0 text-[var(--dim)]">
              {t("fSeason")}
            </span>
            <select
              aria-label={t("fSeason")}
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2 text-sm font-medium text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
            >
              <option value={0}>{t("anyMonth")}</option>
              {MONTHS[lang].map((m, i) => (
                <option key={m} value={i + 1}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Result meta + sort + view toggle */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
        <p className="text-sm text-[var(--dim)]" role="status">
          <span className="font-semibold text-[var(--text)]">
            {results.length}
          </span>{" "}
          {t("foundSuffix")}
          {hasFilters ? (
            <button
              type="button"
              onClick={resetAll}
              className="ml-3 font-medium text-[var(--accent-ink)] hover:underline"
            >
              {t("resetFilters")}
            </button>
          ) : null}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <div
            className="flex overflow-hidden border border-[var(--border)]"
            role="group"
            aria-label={t("viewToggle")}
          >
            <button
              type="button"
              aria-pressed={viewMode === "list"}
              onClick={() => setViewMode("list")}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium ${
                viewMode === "list"
                  ? "bg-[var(--forest)] text-[var(--on-forest)]"
                  : "bg-[var(--surface)] text-[var(--text)]"
              }`}
            >
              <LayoutList className="h-4 w-4" />
              {t("viewList")}
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "map"}
              onClick={() => setViewMode("map")}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium ${
                viewMode === "map"
                  ? "bg-[var(--forest)] text-[var(--on-forest)]"
                  : "bg-[var(--surface)] text-[var(--text)]"
              }`}
            >
              <MapIcon className="h-4 w-4" />
              {t("viewMap")}
            </button>
          </div>
          <label className="flex items-center gap-2 text-sm text-[var(--dim)]">
            {t("sortLabel")}
            <select
              aria-label={t("sortLabel")}
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2 text-sm font-medium text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
            >
              {sortOptions.map((o) => (
                <option key={o.key} value={o.key}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* Results */}
      {results.length === 0 && globalPlaces.length === 0 ? (
        <div className="mt-8 border border-dashed border-[var(--border)] bg-[var(--surface)] px-6 py-16 text-center">
          <SearchX className="mx-auto h-10 w-10 text-[var(--olive)]" />
          <h2 className="mt-4 font-display text-2xl text-[var(--text)]">
            {t("emptyTitle")}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-[var(--dim)]">
            {t("emptyText")}
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-6 bg-[var(--forest)] px-5 py-2.5 text-sm font-semibold text-[var(--on-forest)] transition hover:bg-[var(--forest-deep)]"
          >
            {t("seeAll")}
          </button>
        </div>
      ) : viewMode === "map" ? (
        <div className="mt-8">
          <p className="meta-sm text-[var(--dim)]">{t("mapHint")}</p>
          <div className="mt-3 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {mapUnavailable ? (
                <figure>
                  <img
                    src={WORLD_MAP_IMAGE}
                    alt={lang === "id" ? "Peta dunia statis dengan penanda destinasi RANTAU" : "Static world map with RANTAU destination markers"}
                    className="w-full border border-[var(--border)]"
                    width={1200}
                    height={640}
                  />
                  <figcaption className="mt-2 text-[13px] text-[var(--dim)]">
                    {t("mapUnavailable")}{" "}
                    <a
                      href="https://www.facebook.com/maps/attribution_terms"
                      target="_blank"
                      rel="noopener"
                      className="underline"
                    >
                      © OpenStreetMap contributors, Map Data Legal Notices
                    </a>
                  </figcaption>
                </figure>
              ) : (
                <MapViewer
                  places={results.map((d) => ({
                    label: d.name,
                    lat: d.lat,
                    lng: d.lng,
                  }))}
                  selectedIndex={selectedIndex >= 0 ? selectedIndex : null}
                  onSelectPlace={(idx) =>
                    setSelectedSlug(
                      idx != null ? (results[idx]?.slug ?? null) : null,
                    )
                  }
                  onUnavailable={() => setMapUnavailable(true)}
                  className="w-full border border-[var(--border)]"
                  style={{ height: 480 }}
                />
              )}
              {selectedDest ? (
                <div className="mt-4 flex flex-wrap items-center gap-4 border border-[var(--border)] bg-[var(--surface)] p-4">
                  <img
                    src={selectedDest.image}
                    alt={selectedDest.imageAlt}
                    className="h-20 w-28 shrink-0 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="meta-sm text-[var(--olive)]">
                      {selectedDest.iso} · {formatCoords(selectedDest.lat, selectedDest.lng)} · {selectedDest.timezone}
                    </p>
                    <p className="mt-1 font-display text-2xl text-[var(--text)]">
                      {selectedDest.name}
                      <span className="text-[var(--dim)]"> — {selectedDest.country}</span>
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-sm text-[var(--dim)]">
                      {selectedDest.tagline}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      go({ kind: "destination", slug: selectedDest.slug })
                    }
                    className="inline-flex shrink-0 items-center gap-1.5 bg-[var(--forest)] px-4 py-2.5 text-sm font-semibold text-[var(--on-forest)] transition hover:bg-[var(--forest-deep)]"
                  >
                    {t("openGuide")}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              ) : null}
            </div>
            <ul className="max-h-[480px] space-y-1 overflow-y-auto lg:col-span-4" aria-label={t("foundSuffix")}>
              {results.map((d) => (
                <li key={d.slug}>
                  <button
                    type="button"
                    onClick={() => setSelectedSlug(d.slug)}
                    aria-pressed={selectedSlug === d.slug}
                    className={`flex w-full items-baseline gap-3 border-b border-[var(--border)] px-2 py-2.5 text-left transition ${
                      selectedSlug === d.slug
                        ? "bg-[var(--surface-alt)]"
                        : "hover:bg-[var(--surface)]"
                    }`}
                  >
                    <span className="meta-sm shrink-0 text-[var(--accent-ink)]">
                      {d.iso}
                    </span>
                    <span className="flex-1">
                      <span className="block font-display text-lg leading-snug text-[var(--text)]">
                        {d.name}
                      </span>
                      <span className="block text-[13px] text-[var(--dim)]">
                        {d.region}, {d.country}
                      </span>
                    </span>
                    <span className="meta-sm shrink-0 text-[var(--dim)]">
                      {d.daysMin}–{d.daysMax} {t("estDays")}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((d, i) =>
            i === 0 && !hasFilters ? (
              <div key={d.slug} className="sm:col-span-2 lg:col-span-3">
                <div className="grid gap-6 lg:grid-cols-3">
                  <div className="lg:col-span-2">
                    <DestinationCard dest={d} />
                  </div>
                  <div className="hidden flex-col justify-center border-l-2 border-[var(--accent)] pl-6 lg:flex">
                    <p className="font-display text-xl italic leading-relaxed text-[var(--text)]">
                      “{d.tagline}”
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        go({ kind: "destination", slug: d.slug })
                      }
                      className="mt-4 w-fit text-sm font-semibold text-[var(--accent-ink)] hover:underline"
                    >
                      {t("openGuide")} {d.name}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <DestinationCard key={d.slug} dest={d} />
            ),
          )}
        </div>
      )}

      {/* Global index results (beyond the editorial catalog) */}
      {globalPlaces.length > 0 ? (
        <section aria-label={t("globalResultsTitle")} className="mt-14 border-t-2 border-[var(--forest)] pt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-3xl text-[var(--text)]">
              {t("globalResultsTitle")}
            </h2>
            <p className="meta-sm text-[var(--dim)]">
              {globalPlaces.length} {t("foundSuffix")}
            </p>
          </div>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[var(--dim)]">
            {t("globalResultsNote")}
          </p>
          {query.trim().length >= 2 ? (
            dbSearch.isPending ? (
              <p role="status" className="meta-sm mt-4 text-[var(--dim)]">
                {t("searchingDb")}
              </p>
            ) : dbSearch.isError ? (
              <p role="status" className="mt-4 text-[13px] leading-relaxed text-[var(--accent-ink)]">
                {t("searchDbError")}
              </p>
            ) : dbSearch.data ? (
              <p className="meta-sm mt-4 text-[var(--dim)]">
                {t("dbSourceNote")} · {dbSearch.data.total}{" "}
                {t("foundSuffix")} · {dbSearch.data.engine}
              </p>
            ) : null
          ) : null}
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {globalPlaces.slice(0, globalVisible).map((p) => (
              <PlaceCard
                key={p.slug}
                place={p}
                typeLabel={TYPE_LABELS[p.type][lang]}
              />
            ))}
          </div>
          {globalPlaces.length > globalVisible ? (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setGlobalVisible((v) => v + 12)}
                className="border border-[var(--forest)] px-6 py-3 text-sm font-semibold text-[var(--forest)] transition hover:bg-[var(--surface-alt)]"
              >
                {t("loadMore")} ({globalPlaces.length - globalVisible})
              </button>
            </div>
          ) : null}
        </section>
      ) : query.trim().length >= 2 && dbSearch.isPending ? (
        <p role="status" className="meta-sm mt-10 text-[var(--dim)]">
          {t("searchingDb")}
        </p>
      ) : null}
    </div>
  );
}

function FilterRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="meta-sm w-28 shrink-0 text-[var(--dim)]">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
