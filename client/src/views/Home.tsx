import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
ArrowRight,
ArrowUpRight,
CalendarDays,
ChevronLeft,
ChevronRight,
Clock3,
MapPin,
Search,
Sparkles,
Wallet,
} from "lucide-react";
import {
CONTINENTS,
DESTINATIONS,
EXPERIENCES,
INSPIRATION,
STORIES,
destinationBySlug,
} from "../data";
import { formatCoords, useLang } from "../i18n";
import {
DestinationCard,
DestinationFeature,
SectionHead,
useNav,
} from "../ui";

const HERO_SLUGS = ["dolomites", "lofoten", "kyoto", "patagonia", "raja-ampat"];

export function HomeView() {
  const { go } = useNav();
  const { lang, t } = useLang();
  const [query, setQuery] = useState("");
  const [slide, setSlide] = useState(0);
  const slides = HERO_SLUGS.map((s) => destinationBySlug(s)).filter(
    (d): d is NonNullable<typeof d> => d != null,
  );
  const active = slides[slide] ?? slides[0];

  useEffect(() => {
    if (slides.length < 2) return;
    const id = setInterval(
      () => setSlide((s) => (s + 1) % slides.length),
      6500,
    );
    return () => clearInterval(id);
  }, [slides.length]);

  const featured = [...DESTINATIONS]
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 5);
  const lead = featured[0];
  const second = featured[1];
  const rest = featured.slice(2);

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    go({ kind: "explore", query: query.trim() || undefined });
  };

  return (
    <div>
      {/* ---------- HERO ---------- */}
      <section className="relative">
        <div className="relative min-h-[560px] overflow-hidden md:min-h-[660px]">
          {slides.map((d, i) => (
            <img
              key={d.slug}
              src={d.image}
              alt={i === slide ? d.imageAlt : ""}
              aria-hidden={i !== slide}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms] ${
                i === slide ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10"
            aria-hidden
          />
          {active ? (
            <div className="absolute right-4 top-20 text-right md:right-10 md:top-24">
              <p className="meta text-white/85">
                {t("heroPhotoOf")} · {String(slide + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
              </p>
              <button
                type="button"
                onClick={() => go({ kind: "destination", slug: active.slug })}
                className="mt-1.5 block text-right"
                aria-label={`${active.name}, ${active.country}`}
              >
                <span className="block font-display text-xl italic leading-tight text-white md:text-2xl">
                  {active.name}, {active.country}.
                </span>
                <span className="meta-sm mt-1 block text-white/70">
                  {active.iso} · {formatCoords(active.lat, active.lng)}
                </span>
              </button>
              <div className="mt-3 flex items-center justify-end gap-1.5">
                <button
                  type="button"
                  aria-label="Foto sebelumnya"
                  onClick={() =>
                    setSlide((s) => (s - 1 + slides.length) % slides.length)
                  }
                  className="inline-flex h-8 w-8 items-center justify-center border border-white/40 text-white transition hover:bg-white/15"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Foto berikutnya"
                  onClick={() => setSlide((s) => (s + 1) % slides.length)}
                  className="inline-flex h-8 w-8 items-center justify-center border border-white/40 text-white transition hover:bg-white/15"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : null}
          <div className="relative mx-auto flex min-h-[560px] w-full max-w-6xl flex-col justify-end px-4 pb-24 pt-28 md:min-h-[660px] md:px-8 md:pb-28">
            <p className="meta mb-4 flex items-center gap-2 text-white/85">
              <span className="inline-block h-px w-10 bg-[var(--accent)]" aria-hidden />
              {t("heroKicker")}
            </p>
            <h1 className="max-w-3xl font-display text-[44px] leading-[1.04] text-white md:text-7xl">
              Somewhere out there, your{" "}
              <em className="text-[var(--accent)]">next story</em> begins.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
              {t("heroSub")}
            </p>
          </div>
        </div>

        {/* Search overlapping the hero — a quiet editorial line over the
            photograph, not a boxed form. */}
        <div className="relative z-10 mx-auto -mt-16 w-full max-w-6xl px-4 md:-mt-20 md:px-8">
          <form
            onSubmit={submitSearch}
            role="search"
            className="flex items-center gap-3 border-b border-white/35 bg-[var(--forest-deep)]/45 px-1 pb-3 pt-1 backdrop-blur-md transition-colors focus-within:border-[var(--accent)] md:gap-5 md:px-2"
          >
            <label className="flex min-w-0 flex-1 items-center gap-3 md:gap-4">
              <Search className="h-5 w-5 shrink-0 text-white/70" />
              <span className="sr-only">{t("searchAria")}</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("heroSearchPlaceholder")}
                className="w-full min-w-0 bg-transparent py-2 font-display text-xl italic text-white placeholder:text-white/55 focus:outline-none md:text-2xl"
              />
            </label>
            <button
              type="submit"
              className="group inline-flex shrink-0 items-center gap-2 border-b border-transparent pb-0.5 text-white transition hover:border-[var(--accent)]"
            >
              <span className="meta text-white transition group-hover:text-[var(--accent)]">
                {t("heroSearchBtn")}
              </span>
              <ArrowRight className="h-4 w-4 text-[var(--accent)] transition-transform group-hover:translate-x-0.5" />
            </button>
          </form>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 px-1">
            <span className="meta text-[var(--olive)]">
              {t("trendingLabel")}
            </span>
            {["Dolomites", "Kyoto", "Lofoten", "Raja Ampat"].map(
              (name, i, arr) => (
                <span key={name} className="inline-flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => go({ kind: "explore", query: name })}
                    className="font-display text-[17px] italic leading-none text-[var(--text)] underline decoration-[var(--border)] underline-offset-4 transition hover:text-[var(--accent-ink)] hover:decoration-[var(--accent)]"
                  >
                    {name}
                  </button>
                  {i < arr.length - 1 ? (
                    <span
                      aria-hidden
                      className="h-3 w-px bg-[var(--border)]"
                    />
                  ) : null}
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ---------- FEATURED DESTINATIONS ---------- */}
      <section className="mx-auto w-full max-w-6xl px-4 pt-16 md:px-8 md:pt-24">
        <SectionHead
          index="01"
          title={t("featuredTitle")}
          note={t("featuredNote")}
          actionLabel={t("allDestinations")}
          onAction={() => go({ kind: "destinations" })}
        />
        <div className="space-y-6 md:space-y-10">
          {lead ? <DestinationFeature dest={lead} /> : null}
          {second ? <DestinationFeature dest={second} flip /> : null}
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 md:mt-10 lg:grid-cols-3">
          {rest.map((d) => (
            <DestinationCard key={d.slug} dest={d} />
          ))}
        </div>
      </section>

      {/* ---------- EXPLORE BY CONTINENT ---------- */}
      <section className="mx-auto w-full max-w-6xl px-4 pt-16 md:px-8 md:pt-24">
        <SectionHead
          index="02"
          title={t("continentsTitle")}
          note={t("continentsNote")}
          actionLabel={t("allDestinations")}
          onAction={() => go({ kind: "destinations" })}
        />
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {CONTINENTS.map((c, i) => {
            const inContinent = DESTINATIONS.filter(
              (d) => d.continent === c.key,
            );
            const countryCount = new Set(inContinent.map((d) => d.iso)).size;
            return (
              <button
                key={c.key}
                type="button"
                onClick={() => go({ kind: "explore", continent: c.key })}
                className={`group text-left ${i % 3 === 1 ? "lg:mt-10" : ""}`}
                aria-label={`${lang === "id" ? c.id : c.en} — ${inContinent.length} ${t("destinationsCount")}`}
              >
                <span className="relative block overflow-hidden">
                  <img
                    src={c.image}
                    alt={c.imageAlt}
                    loading="lazy"
                    className={`img-zoom w-full object-cover ${
                      i % 3 === 1 ? "aspect-[4/5] sm:aspect-[3/4]" : "aspect-[4/3]"
                    }`}
                  />
                  <span className="meta-sm absolute bottom-3 left-3 bg-[var(--bg)]/95 px-2 py-1 text-[var(--forest)]">
                    {inContinent.length} {t("destinationsCount")} · {countryCount} {t("countriesCount")}
                  </span>
                </span>
                <span className="mt-4 flex items-baseline justify-between gap-3">
                  <span className="font-display text-2xl text-[var(--text)]">
                    {lang === "id" ? c.id : c.en}
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--accent)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-[var(--dim)]">
                  {inContinent
                    .slice(0, 3)
                    .map((d) => d.name)
                    .join(" · ")}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ---------- EXPLORE BY EXPERIENCE ---------- */}
      <section className="mt-16 bg-[var(--forest)] py-14 md:mt-24 md:py-20">
        <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
          <div className="mb-10">
            <div className="flex items-baseline gap-3">
              <span className="meta text-[var(--accent)]">No. 03</span>
              <span className="h-px flex-1 bg-white/20" aria-hidden />
            </div>
            <h2 className="mt-4 font-display text-3xl leading-tight text-[var(--on-forest)] md:text-4xl">
              {t("experienceTitle")}
            </h2>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[var(--on-forest-dim)]">
              {t("experienceNote")}
            </p>
          </div>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {EXPERIENCES.map((exp, i) => (
              <button
                key={exp.key}
                type="button"
                onClick={() => go({ kind: "explore", experience: exp.key })}
                className="group text-left"
                aria-label={`Jelajahi pengalaman ${exp.title}`}
              >
                <span className="block overflow-hidden">
                  <img
                    src={exp.image}
                    alt={exp.imageAlt}
                    loading="lazy"
                    className={`img-zoom w-full object-cover ${
                      i % 3 === 1 ? "aspect-[4/5] sm:aspect-[3/4]" : "aspect-[4/3]"
                    }`}
                  />
                </span>
                <span className="mt-4 flex items-baseline justify-between gap-3">
                  <span className="font-display text-[22px] text-[var(--on-forest)]">
                    {exp.title}
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--accent)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-[var(--on-forest-dim)]">
                  {exp.blurb}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- TRAVEL STORIES ---------- */}
      <section className="mx-auto w-full max-w-6xl px-4 pt-16 md:px-8 md:pt-24">
        <SectionHead
          index="04"
          title={t("storiesTitle")}
          note={t("storiesNote")}
          actionLabel={t("allStories")}
          onAction={() => go({ kind: "stories" })}
        />
        <div className="grid gap-10 md:grid-cols-12">
          {STORIES.map((story, i) => (
            <article
              key={story.id}
              className={
                i === 0
                  ? "md:col-span-7"
                  : i === 1
                    ? "md:col-span-5"
                    : "md:col-span-12"
              }
            >
              <button
                type="button"
                onClick={() => go({ kind: "story", id: story.id })}
                className="group block w-full text-left"
                aria-label={`Baca cerita ${story.title}`}
              >
                <span
                  className={`block overflow-hidden ${
                    i === 2 ? "md:aspect-[21/8]" : ""
                  }`}
                >
                  <img
                    src={story.image}
                    alt={story.imageAlt}
                    loading="lazy"
                    className={`img-zoom w-full object-cover ${
                      i === 2 ? "aspect-[16/9] md:h-full" : "aspect-[16/10]"
                    }`}
                  />
                </span>
                <span className="meta-sm mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[var(--olive)]">
                  <span className="text-[var(--accent-ink)]">{story.category}</span>
                  <span aria-hidden>·</span>
                  <span>{story.date}</span>
                  <span aria-hidden>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock3 className="h-3.5 w-3.5" /> {story.readMinutes} {t("readMinutes")}
                  </span>
                </span>
                <span className="mt-2 block font-display text-2xl leading-snug text-[var(--text)] group-hover:underline group-hover:decoration-[var(--accent)] group-hover:underline-offset-4 md:text-[28px]">
                  {story.title}
                </span>
                <span className="mt-2 block max-w-2xl text-[15px] leading-relaxed text-[var(--dim)]">
                  {story.excerpt}
                </span>
                <span className="mt-2 block text-sm text-[var(--dim)]">
                  {t("byAuthor")} <span className="font-medium text-[var(--text)]">{story.author}</span>
                </span>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- TRAVEL INSPIRATION ---------- */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-20 pt-16 md:px-8 md:pt-24">
        <SectionHead
          index="05"
          title={t("inspirationTitle")}
          note={t("inspirationNote")}
        />
        <div className="grid gap-10 lg:grid-cols-3">
          <InspirationColumn
            icon={<Wallet className="h-5 w-5" />}
            heading={t("byBudget")}
            groups={INSPIRATION.byBudget.map((g) => ({
              label: g.label,
              note: g.note,
              slugs: g.slugs,
            }))}
          />
          <InspirationColumn
            icon={<CalendarDays className="h-5 w-5" />}
            heading={t("byDuration")}
            groups={INSPIRATION.byDuration.map((g) => ({
              label: g.label,
              note: g.note,
              slugs: g.slugs,
            }))}
          />
          <InspirationColumn
            icon={<Sparkles className="h-5 w-5" />}
            heading={t("bySeason")}
            groups={INSPIRATION.bySeason.map((g) => ({
              label: g.label,
              note: g.note,
              slugs: g.slugs,
            }))}
          />
        </div>
      </section>
    </div>
  );
}

function InspirationColumn({
  icon,
  heading,
  groups,
}: {
  icon: ReactNode;
  heading: string;
  groups: { label: string; note: string; slugs: string[] }[];
}) {
  const { go } = useNav();
  return (
    <div className="border-t-2 border-[var(--forest)] pt-5">
      <h3 className="flex items-center gap-2.5 font-display text-xl text-[var(--text)]">
        <span className="text-[var(--accent)]">{icon}</span>
        {heading}
      </h3>
      <div className="mt-5 space-y-6">
        {groups.map((g) => (
          <div key={g.label}>
            <p className="text-sm font-semibold text-[var(--text)]">{g.label}</p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
              {g.note}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5">
              {g.slugs.map((slug) => {
                const d = destinationBySlug(slug);
                if (!d) return null;
                return (
                  <button
                    key={slug}
                    type="button"
                    onClick={() => go({ kind: "destination", slug })}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent-ink)] hover:underline"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    {d.name}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
