import { Compass } from "lucide-react";
import { CONTINENTS, DESTINATIONS } from "../data";
import { ALL_PLACES, COUNTRIES_WITH_COUNTS } from "../global";
import { useLang } from "../i18n";
import { DestinationCard, useNav } from "../ui";

/** The destination index: every destination RANTAU covers, grouped by
 *  continent. This is what the "Destinasi" nav item opens — distinct from
 *  Jelajahi (Explore), which is the filter / map discovery page. */
export function DestinationsView() {
  const { go } = useNav();
  const { lang, t } = useLang();

  const popular = [...DESTINATIONS]
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 6);
  const countryCount = new Set(DESTINATIONS.map((d) => d.iso)).size;

  const jumpTo = (key: string) => {
    document
      .getElementById(`destinations-${key}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-24 md:px-8 md:pt-32">
      <p className="meta flex items-center gap-2 text-[var(--olive)]">
        <Compass className="h-4 w-4 text-[var(--accent)]" />
        {t("destKicker")}
      </p>
      <h1 className="mt-3 font-display text-4xl leading-tight text-[var(--text)] md:text-5xl">
        {lang === "id" ? (
          <>
            Semua <em className="text-[var(--accent-ink)]">destinasi</em> kami.
          </>
        ) : (
          <>
            Every <em className="text-[var(--accent-ink)]">destination</em> we
            cover.
          </>
        )}
      </h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[var(--dim)]">
        {t("destIntro")}
      </p>
      <p className="meta-sm mt-5 text-[var(--dim)]">
        {DESTINATIONS.length} {t("destinationsCount")} · {countryCount}{" "}
        {t("countriesCount")} · {CONTINENTS.length}{" "}
        {lang === "id" ? "benua" : "continents"} · {ALL_PLACES.length}{" "}
        {lang === "id" ? "tempat di indeks global" : "places in the global index"}
      </p>

      {/* Continent jump links */}
      <div className="mt-8 flex flex-wrap items-center gap-2 border-y border-[var(--border)] py-4">
        <span className="meta-sm mr-2 text-[var(--dim)]">
          {t("destJumpTo")}
        </span>
        {CONTINENTS.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => jumpTo(c.key)}
            className="border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-[13px] font-medium text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent-ink)]"
          >
            {lang === "id" ? c.id : c.en}
          </button>
        ))}
      </div>

      {/* Most popular — numbered editorial index */}
      <section aria-label={t("destPopular")} className="mt-12">
        <div className="flex items-baseline gap-3">
          <span className="meta text-[var(--accent-ink)]">No. 01</span>
          <span className="h-px flex-1 bg-[var(--border)]" aria-hidden />
        </div>
        <h2 className="mt-4 font-display text-3xl leading-tight text-[var(--text)]">
          {t("destPopular")}
        </h2>
        <ol className="mt-6 grid gap-x-10 md:grid-cols-2">
          {popular.map((d, i) => (
            <li key={d.slug}>
              <button
                type="button"
                onClick={() => go({ kind: "destination", slug: d.slug })}
                className="group flex w-full items-baseline gap-4 border-b border-[var(--border)] py-3.5 text-left"
              >
                <span className="meta-sm shrink-0 text-[var(--accent-ink)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">
                  <span className="font-display text-xl leading-snug text-[var(--text)] group-hover:underline group-hover:decoration-[var(--accent)] group-hover:underline-offset-4">
                    {d.name}
                  </span>
                  <span className="mt-0.5 block text-[13px] text-[var(--dim)]">
                    {d.region}, {d.country} · {d.daysMin}–{d.daysMax}{" "}
                    {t("estDays")} · {t("estLabel")} {d.budgetEstimate}
                  </span>
                </span>
                <span className="meta-sm shrink-0 text-[var(--dim)]">
                  {d.iso}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </section>

      {/* Browse by country — the global index */}
      <section aria-label={t("browseCountriesTitle")} className="mt-16">
        <div className="flex items-baseline gap-3">
          <span className="meta text-[var(--accent-ink)]">No. 02</span>
          <span className="h-px flex-1 bg-[var(--border)]" aria-hidden />
          <span className="meta-sm text-[var(--dim)]">
            {COUNTRIES_WITH_COUNTS.length} {t("countriesCount")}
          </span>
        </div>
        <h2 className="mt-4 font-display text-3xl leading-tight text-[var(--text)]">
          {t("browseCountriesTitle")}
        </h2>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[var(--dim)]">
          {t("browseCountriesNote")}
        </p>
        <div className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {COUNTRIES_WITH_COUNTS.map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => go({ kind: "explore", country: c.name })}
              className="group flex items-baseline gap-3 border-b border-[var(--border)] py-3 text-left"
            >
              <span className="meta-sm shrink-0 text-[var(--accent-ink)]">
                {c.code}
              </span>
              <span className="flex-1">
                <span className="font-display text-lg leading-snug text-[var(--text)] group-hover:underline group-hover:decoration-[var(--accent)] group-hover:underline-offset-4">
                  {lang === "id" ? c.name : c.nameEn}
                </span>
                <span className="block text-[13px] text-[var(--dim)]">
                  {t("capitalLabel")}: {c.capital}
                </span>
              </span>
              <span className="meta-sm shrink-0 text-[var(--dim)]">
                {c.placeCount} {t("destinationsCount")}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Full index, grouped by continent */}
      {CONTINENTS.map((c, ci) => {
        const inContinent = DESTINATIONS.filter((d) => d.continent === c.key);
        if (inContinent.length === 0) return null;
        return (
          <section
            key={c.key}
            id={`destinations-${c.key}`}
            aria-label={lang === "id" ? c.id : c.en}
            className="mt-16 scroll-mt-28"
          >
            <div className="flex items-baseline gap-3">
              <span className="meta text-[var(--accent-ink)]">
                No. {String(ci + 3).padStart(2, "0")}
              </span>
              <span className="h-px flex-1 bg-[var(--border)]" aria-hidden />
              <span className="meta-sm text-[var(--dim)]">
                {inContinent.length} {t("destinationsCount")}
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl leading-tight text-[var(--text)]">
              {lang === "id" ? c.id : c.en}
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {inContinent.map((d) => (
                <DestinationCard key={d.slug} dest={d} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
