import {
useCallback,
useEffect,
useMemo,
useRef,
useState,
type FormEvent,
type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { useMutation } from "@tanstack/react-query";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import {
BookmarkCheck,
Check,
Compass,
Menu,
PenLine,
Plane,
Search,
X,
} from "lucide-react";
import { api } from "./api";
import { DESTINATIONS } from "./data";
import {
  TYPE_LABELS,
  searchCountries,
  searchPlaces,
  type Place,
} from "./global";
import { LangProvider, formatCoords, useLang } from "./i18n";
import { NavContext, useNav, type View } from "./ui";
import { HomeView } from "./views/Home";
import { ExploreView } from "./views/Explore";
import { DestinationsView } from "./views/Destinations";
import { DetailView } from "./views/Detail";
import { PlaceView } from "./views/Place";
import { StoriesView, StoryReaderView } from "./views/Stories";
import { TripsView } from "./views/Trips";

const FIELDS = actionFields<typeof Actions>();

export function App() {
  return (
    <LangProvider>
      <Shell />
    </LangProvider>
  );
}

function Shell() {
  const { lang, setLang, t } = useLang();
  const NAV_ITEMS: { label: string; view: View; match: View["kind"][] }[] = [
    { label: t("navExplore"), view: { kind: "explore" }, match: ["explore", "destination"] },
    { label: t("navDestinations"), view: { kind: "destinations" }, match: ["destinations"] },
    { label: t("navStories"), view: { kind: "stories" }, match: ["stories", "story"] },
    { label: t("navTrips"), view: { kind: "trips" }, match: ["trips"] },
  ];
  const [view, setView] = useState<View>({ kind: "home" });
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const toast = useCallback((message: string) => {
    setToastMsg(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(null), 3200);
  }, []);

  const go = useCallback((next: View) => {
    setView(next);
    setMenuOpen(false);
    setSearchOpen(false);
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    });
  }, []);

  const openSearch = useCallback(() => {
    setSearchOpen(true);
    setMenuOpen(false);
  }, []);

  const navApi = useMemo(
    () => ({ go, openSearch, toast }),
    [go, openSearch, toast],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isHome = view.kind === "home";

  return (
    <NavContext.Provider value={navApi}>
      <div className="min-h-screen bg-[var(--bg)] font-sans text-[var(--text)]">
        {/* ---------- HEADER ---------- */}
        <header
          className={`fixed inset-x-0 top-0 z-50 transition ${
            isHome
              ? "bg-gradient-to-b from-black/45 to-transparent"
              : "border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur"
          }`}
        >
          <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] md:px-8">
            <button
              type="button"
              onClick={() => go({ kind: "home" })}
              className={`font-display text-[26px] tracking-[0.08em] ${
                isHome ? "text-white" : "text-[var(--forest)]"
              }`}
              aria-label={t("backHome")}
            >
              RANTAU
            </button>
            <span
              className={`meta hidden lg:block ${
                isHome ? "text-white/70" : "text-[var(--dim)]"
              }`}
            >
              {t("tagline")}
            </span>

            <nav
              className="ml-auto hidden items-center gap-7 md:flex"
              aria-label={t("mainNav")}
            >
              {NAV_ITEMS.map((item) => {
                const active = item.match.includes(view.kind);
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => go(item.view)}
                    aria-current={active ? "page" : undefined}
                    className={`text-sm font-medium transition ${
                      isHome
                        ? "text-white/90 hover:text-white"
                        : "text-[var(--text)] hover:text-[var(--accent-ink)]"
                    } ${active ? "underline decoration-[var(--accent)] decoration-2 underline-offset-8" : ""}`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="ml-auto flex items-center gap-1.5 md:ml-6">
              <div
                className={`meta-sm mr-1 hidden items-center overflow-hidden border sm:flex ${
                  isHome
                    ? "border-white/35 text-white"
                    : "border-[var(--border)] text-[var(--dim)]"
                }`}
                role="group"
                aria-label={t("langLabel")}
              >
                {(["id", "en"] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLang(l)}
                    aria-pressed={lang === l}
                    className={`px-2 py-1.5 transition ${
                      lang === l
                        ? "bg-[var(--accent)] text-white"
                        : "hover:text-[var(--accent-ink)]"
                    }`}
                  >
                    {l === "id" ? "ID" : "EN"}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={openSearch}
                aria-label={t("searchAria")}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition ${
                  isHome
                    ? "text-white hover:bg-white/15"
                    : "text-[var(--text)] hover:bg-[var(--surface-alt)]"
                }`}
              >
                <Search className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => go({ kind: "explore" })}
                className="hidden bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 md:block"
              >
                {t("exploreNow")}
              </button>
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
                aria-expanded={menuOpen}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition md:hidden ${
                  isHome
                    ? "text-white hover:bg-white/15"
                    : "text-[var(--text)] hover:bg-[var(--surface-alt)]"
                }`}
              >
                {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {menuOpen ? (
            <nav
              className="border-t border-[var(--border)] bg-[var(--bg)] px-4 pb-5 pt-2 md:hidden"
              aria-label={t("mobileNav")}
            >
              {[
                { label: t("navHome"), view: { kind: "home" } as View },
                ...NAV_ITEMS.map((i) => ({ label: i.label, view: i.view })),
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => go(item.view)}
                  className="flex w-full items-center justify-between border-b border-[var(--border)] py-3.5 text-left font-display text-xl text-[var(--text)]"
                >
                  {item.label}
                </button>
              ))}
              <div
                className="meta-sm mt-4 flex items-center gap-2 text-[var(--dim)]"
                role="group"
                aria-label={t("langLabel")}
              >
                {(["id", "en"] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLang(l)}
                    aria-pressed={lang === l}
                    className={`border px-3 py-2 ${
                      lang === l
                        ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                        : "border-[var(--border)]"
                    }`}
                  >
                    {l === "id" ? "Bahasa Indonesia" : "English"}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => go({ kind: "explore" })}
                className="mt-4 w-full bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white"
              >
                {t("exploreNow")}
              </button>
            </nav>
          ) : null}
        </header>

        {/* ---------- SEARCH OVERLAY ---------- */}
        {searchOpen ? <SearchOverlay onClose={() => setSearchOpen(false)} /> : null}

        {/* ---------- MAIN ---------- */}
        <main key={JSON.stringify(view)} className="view-enter">
          {view.kind === "home" ? <HomeView /> : null}
          {view.kind === "explore" ? (
            <ExploreView
              key={`${view.experience ?? ""}|${view.area ?? ""}|${view.continent ?? ""}|${view.collection ?? ""}|${view.query ?? ""}|${view.country ?? ""}`}
              initialExperience={view.experience}
              initialArea={view.area}
              initialContinent={view.continent}
              initialCollection={view.collection}
              initialQuery={view.query}
              initialCountry={view.country}
            />
          ) : null}
          {view.kind === "destinations" ? <DestinationsView /> : null}
          {view.kind === "destination" ? <DetailView slug={view.slug} /> : null}
          {view.kind === "place" ? <PlaceView slug={view.slug} /> : null}
          {view.kind === "stories" ? <StoriesView /> : null}
          {view.kind === "story" ? <StoryReaderView id={view.id} /> : null}
          {view.kind === "trips" ? <TripsView /> : null}
        </main>

        <Footer />

        {/* ---------- TOAST ---------- */}
        {toastMsg ? (
          <div
            role="status"
            className="toast-enter fixed inset-x-0 bottom-6 z-[80] flex justify-center px-4"
          >
            <p className="inline-flex items-center gap-2 bg-[var(--forest)] px-4 py-3 text-sm font-medium text-[var(--on-forest)] shadow-xl">
              <Check className="h-4 w-4 text-[var(--accent)]" />
              {toastMsg}
            </p>
          </div>
        ) : null}
      </div>
    </NavContext.Provider>
  );
}

type OverlayItem =
  | { kind: "country"; code: string; name: string; nameEn: string; placeCount: number }
  | { kind: "place"; place: Place };

function SearchOverlay({ onClose }: { onClose: () => void }) {
  const nav = useNav();
  const { lang, t } = useLang();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const items = useMemo<OverlayItem[]>(() => {
    if (!q.trim()) return [];
    const countryItems: OverlayItem[] = searchCountries(q)
      .slice(0, 2)
      .map((m) => ({
        kind: "country" as const,
        code: m.country.code,
        name: m.country.name,
        nameEn: m.country.nameEn,
        placeCount: m.placeCount,
      }));
    const placeItems: OverlayItem[] = searchPlaces(q, 7).map((r) => ({
      kind: "place" as const,
      place: r.place,
    }));
    return [...countryItems, ...placeItems];
  }, [q]);

  useEffect(() => {
    setActive(0);
  }, [q]);

  const openItem = (item: OverlayItem) => {
    if (item.kind === "country") {
      nav.go({ kind: "explore", country: item.name });
    } else if (item.place.editorialSlug) {
      nav.go({ kind: "destination", slug: item.place.editorialSlug });
    } else {
      nav.go({ kind: "place", slug: item.place.slug });
    }
  };

  const onKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, items.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && items.length > 0 && q.trim()) {
      const item = items[active];
      if (item) {
        e.preventDefault();
        openItem(item);
      }
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    nav.go({ kind: "explore", query: q.trim() || undefined });
  };

  return (
    <div
      className="fixed inset-0 z-[60] bg-[var(--forest-deep)]/97 pt-[max(1rem,env(safe-area-inset-top))]"
      role="dialog"
      aria-modal="true"
      aria-label={t("searchDialog")}
    >
      <div className="mx-auto w-full max-w-3xl px-4 md:px-8">
        <div className="flex items-center justify-between">
          <p className="font-display text-xl tracking-[0.08em] text-[var(--on-forest)]">
            RANTAU
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("closeSearch")}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--on-forest)] hover:bg-white/10"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        <form onSubmit={submit} role="search" className="mt-10">
          <label
            htmlFor="overlay-search"
            className="meta text-[var(--on-forest-dim)]"
          >
            {t("searchTitle")}
          </label>
          <div className="mt-2 flex items-center gap-3 border-b-2 border-[var(--accent)] pb-3">
            <Search className="h-6 w-6 shrink-0 text-[var(--accent)]" />
            <input
              id="overlay-search"
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder={t("searchPlaceholderBig")}
              role="combobox"
              aria-expanded={items.length > 0}
              aria-controls="overlay-results"
              aria-activedescendant={
                items.length > 0 ? `overlay-item-${active}` : undefined
              }
              className="w-full bg-transparent font-display text-3xl text-[var(--on-forest)] placeholder:text-[var(--on-forest-dim)] focus:outline-none md:text-4xl"
            />
          </div>
        </form>

        {q.trim() ? (
          items.length > 0 ? (
            <>
              <ul
                id="overlay-results"
                role="listbox"
                aria-label={t("searchTitle")}
                className="mt-6 max-h-[55vh] divide-y divide-white/10 overflow-y-auto"
              >
                {items.map((item, i) => (
                  <li
                    key={
                      item.kind === "country"
                        ? `country-${item.code}`
                        : item.place.slug
                    }
                    id={`overlay-item-${i}`}
                    role="option"
                    aria-selected={i === active}
                  >
                    <button
                      type="button"
                      onClick={() => openItem(item)}
                      onMouseEnter={() => setActive(i)}
                      className={`flex w-full items-center gap-4 px-2 py-3.5 text-left transition ${
                        i === active ? "bg-white/10" : ""
                      }`}
                    >
                      {item.kind === "country" ? (
                        <>
                          <span className="meta flex h-14 w-20 shrink-0 items-center justify-center bg-[var(--accent)] text-white">
                            {item.code}
                          </span>
                          <span>
                            <span className="block font-display text-xl text-[var(--on-forest)]">
                              {lang === "id" ? item.name : item.nameEn}
                            </span>
                            <span className="block text-sm text-[var(--on-forest-dim)]">
                              {lang === "id" ? "Negara" : "Country"} ·{" "}
                              {item.placeCount} {t("destinationsCount")}
                            </span>
                            <span className="meta-sm mt-1 block text-[var(--on-forest-dim)]">
                              {item.code}
                            </span>
                          </span>
                        </>
                      ) : (
                        <>
                          {item.place.image ? (
                            <img
                              src={item.place.image}
                              alt=""
                              className="h-14 w-20 shrink-0 object-cover"
                            />
                          ) : (
                            <span className="meta-sm flex h-14 w-20 shrink-0 items-center justify-center bg-white/10 text-[var(--on-forest)]">
                              {item.place.countryCode}
                            </span>
                          )}
                          <span>
                            <span className="block font-display text-xl text-[var(--on-forest)]">
                              {item.place.name}
                              {item.place.featured ? (
                                <span className="meta-sm ml-3 align-middle text-[var(--accent)]">
                                  {t("fullGuideBadge")}
                                </span>
                              ) : null}
                            </span>
                            <span className="block text-sm text-[var(--on-forest-dim)]">
                              {lang === "id"
                                ? item.place.country
                                : item.place.countryEn}{" "}
                              · {TYPE_LABELS[item.place.type][lang]}
                              {item.place.city !== item.place.name
                                ? ` · ${item.place.city}`
                                : ""}
                            </span>
                            <span className="meta-sm mt-1 block text-[var(--on-forest-dim)]">
                              {item.place.countryCode} ·{" "}
                              {formatCoords(item.place.lat, item.place.lng)}
                            </span>
                          </span>
                        </>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() =>
                  nav.go({ kind: "explore", query: q.trim() })
                }
                className="meta mt-4 text-[var(--accent)] hover:underline"
              >
                {t("seeAllResults")} — “{q.trim()}”
              </button>
            </>
          ) : (
            <p className="mt-8 text-[15px] leading-relaxed text-[var(--on-forest-dim)]">
              {lang === "id"
                ? `Tidak ada destinasi yang cocok dengan “${q}”. `
                : `No destination matches “${q}”. `}
              {t("searchNoResult")}
            </p>
          )
        ) : (
          <div className="mt-8">
            <p className="meta text-[var(--on-forest-dim)]">
              {t("popularDestinations")}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {[...DESTINATIONS]
                .sort((a, b) => b.popularity - a.popularity)
                .slice(0, 5)
                .map((d) => (
                  <button
                    key={d.slug}
                    type="button"
                    onClick={() => nav.go({ kind: "destination", slug: d.slug })}
                    className="border border-white/25 px-3.5 py-2 text-sm font-medium text-[var(--on-forest)] transition hover:border-[var(--accent)]"
                  >
                    {d.name}
                  </button>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Footer() {
  const { go } = useNav();
  const { t } = useLang();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState<null | "new" | "already">(null);
  const countryCount = new Set(DESTINATIONS.map((d) => d.iso)).size;

  const subscribe = useMutation({
    mutationFn: async () => await api.subscribeNewsletter({ email: email.trim() }),
    onSuccess: (res) => {
      setDone(res.already ? "already" : "new");
      setError("");
    },
    onError: (e) =>
      setError(e instanceof Error ? e.message : t("newsletterFail")),
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t("newsletterInvalid"));
      return;
    }
    setError("");
    subscribe.mutate();
  };

  return (
    <footer className="bg-[var(--forest-deep)] text-[var(--on-forest)]">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <p className="font-display text-3xl tracking-[0.08em]">RANTAU</p>
          <p className="mt-1 font-display text-base italic text-[var(--on-forest-dim)]">
            Find your own way out.
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--on-forest-dim)]">
            {t("footerAbout")}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              { label: "Instagram", href: "https://www.instagram.com" },
              { label: "X / Twitter", href: "https://x.com" },
              { label: "YouTube", href: "https://www.youtube.com" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`RANTAU di ${s.label}`}
                className="border border-white/25 px-3.5 py-2 text-[13px] font-medium transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <nav className="md:col-span-2" aria-label="Footer">
          <p className="meta text-[var(--on-forest-dim)]">
            {t("footerExplore")}
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <button type="button" onClick={() => go({ kind: "explore" })} className="hover:text-[var(--accent)]">
                {t("navExplore")}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go({ kind: "destinations" })} className="hover:text-[var(--accent)]">
                {t("navDestinations")}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go({ kind: "stories" })} className="hover:text-[var(--accent)]">
                {t("navStories")}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go({ kind: "trips" })} className="hover:text-[var(--accent)]">
                {t("navTrips")}
              </button>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-2">
          <p className="meta text-[var(--on-forest-dim)]">
            {t("footerDestinations")}
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[...DESTINATIONS]
              .sort((a, b) => b.popularity - a.popularity)
              .slice(0, 5)
              .map((d) => (
              <li key={d.slug}>
                <button
                  type="button"
                  onClick={() => go({ kind: "destination", slug: d.slug })}
                  className="hover:text-[var(--accent)]"
                >
                  {d.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="meta flex items-center gap-2 text-[var(--on-forest-dim)]">
            <PenLine className="h-4 w-4" />
            {t("newsletterTitle")}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[var(--on-forest-dim)]">
            {t("newsletterText")}
          </p>
          {done ? (
            <p role="status" className="mt-4 inline-flex items-start gap-2 border border-[var(--accent)] px-3.5 py-3 text-sm leading-relaxed">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
              {done === "new" ? t("newsletterThanks") : t("newsletterAlready")}
            </p>
          ) : (
            <form onSubmit={submit} className="mt-4" noValidate>
              <label htmlFor="newsletter-email" className="sr-only">
                {t("newsletterEmailLabel")}
              </label>
              <div className="flex">
                <input
                  id="newsletter-email"
                  {...FIELDS.subscribeNewsletter.email}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alamat@email.com"
                  className="w-full min-w-0 border border-white/25 bg-transparent px-3 py-2.5 text-sm text-[var(--on-forest)] placeholder:text-[var(--on-forest-dim)] focus:border-[var(--accent)] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={subscribe.isPending}
                  className="shrink-0 bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
                >
                  {subscribe.isPending ? "…" : t("newsletterBtn")}
                </button>
              </div>
              {error ? (
                <p role="alert" className="mt-2 text-[13px] font-medium text-[#e8a58c]">
                  {error}
                </p>
              ) : null}
            </form>
          )}
          <p className="meta-sm mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[var(--on-forest-dim)]">
            <span className="inline-flex items-center gap-1.5">
              <Compass className="h-4 w-4" /> {DESTINATIONS.length} {t("statDestinations")}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Plane className="h-4 w-4" /> {countryCount} {t("statCountries")}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BookmarkCheck className="h-4 w-4" /> {t("statGuides")}
            </span>
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-[13px] text-[var(--on-forest-dim)] md:px-8">
          <p>{t("footerRights")}</p>
          <p>{t("footerEstimate")}</p>
        </div>
      </div>
    </footer>
  );
}
