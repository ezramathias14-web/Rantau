import {
createContext,
useContext,
type ReactNode,
} from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowRight, Bookmark, BookmarkCheck } from "lucide-react";
import { api } from "./api";
import {
formatBudgetTier,
type CollectionKey,
type ContinentKey,
type Destination,
type ExperienceKey,
} from "./data";

export type View =
  | { kind: "home" }
  | {
      kind: "explore";
      experience?: ExperienceKey;
      area?: string;
      continent?: ContinentKey;
      collection?: CollectionKey;
      query?: string;
      country?: string;
    }
  | { kind: "destinations" }
  | { kind: "destination"; slug: string }
  | { kind: "place"; slug: string }
  | { kind: "stories" }
  | { kind: "story"; id: string }
  | { kind: "trips" };

interface NavApi {
  go: (view: View) => void;
  openSearch: () => void;
  toast: (message: string) => void;
}

export const NavContext = createContext<NavApi>({
  go: () => {},
  openSearch: () => {},
  toast: () => {},
});

export const useNav = () => useContext(NavContext);

export function useSavedSlugs() {
  return useQuery({
    queryKey: ["saved"],
    queryFn: () => api.listSaved({}),
  });
}

export function SaveButton({
  slug,
  name,
  tone = "light",
}: {
  slug: string;
  name: string;
  tone?: "light" | "dark";
}) {
  const { toast } = useNav();
  const queryClient = useQueryClient();
  const saved = useSavedSlugs();
  const isSaved = saved.data?.slugs.includes(slug) ?? false;
  const toggle = useMutation({
    mutationFn: async () => await api.toggleSaved({ slug }),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["saved"] });
      toast(
        res.saved
          ? `${name} disimpan ke koleksimu`
          : `${name} dihapus dari simpanan`,
      );
    },
    onError: (e) =>
      toast(e instanceof Error ? e.message : "Gagal menyimpan, coba lagi"),
  });
  return (
    <button
      type="button"
      aria-label={isSaved ? `Hapus ${name} dari simpanan` : `Simpan ${name}`}
      aria-pressed={isSaved}
      disabled={toggle.isPending}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle.mutate();
      }}
      className={
        tone === "light"
          ? "inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--forest)] shadow-md transition hover:scale-105 disabled:opacity-60"
          : "inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--forest)] transition hover:border-[var(--accent)] disabled:opacity-60"
      }
    >
      {isSaved ? (
        <BookmarkCheck className="h-5 w-5 text-[var(--accent)]" />
      ) : (
        <Bookmark className="h-5 w-5" />
      )}
    </button>
  );
}

export function SectionHead({
  index,
  title,
  note,
  actionLabel,
  onAction,
}: {
  index: string;
  title: string;
  note?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="mb-8 md:mb-10">
      <div className="flex items-baseline gap-3">
        <span className="meta text-[var(--accent-ink)]">No. {index}</span>
        <span className="h-px flex-1 bg-[var(--border)]" aria-hidden />
        {actionLabel && onAction ? (
          <button
            type="button"
            onClick={onAction}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-ink)] hover:underline"
          >
            {actionLabel}
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : null}
      </div>
      <h2 className="mt-4 font-display text-3xl leading-tight text-[var(--text)] md:text-4xl">
        {title}
      </h2>
      {note ? (
        <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[var(--dim)]">
          {note}
        </p>
      ) : null}
    </div>
  );
}

/** Wide editorial card: photo left/right, generous text block.
 *  The whole card is one tap target: the title button stretches its hit
 *  area over the entire article (the save button stays above it). */
export function DestinationFeature({
  dest,
  flip = false,
}: {
  dest: Destination;
  flip?: boolean;
}) {
  const { go } = useNav();
  return (
    <article className="group relative grid overflow-hidden bg-[var(--surface)] md:grid-cols-12">
      <div
        className={`relative overflow-hidden ${
          flip ? "md:order-2 md:col-span-7" : "md:col-span-7"
        }`}
      >
        <img
          src={dest.image}
          alt={dest.imageAlt}
          loading="lazy"
          className="img-zoom aspect-[4/3] w-full object-cover md:aspect-auto md:h-full md:min-h-[340px]"
        />
        <span className="meta absolute left-4 top-4 bg-[var(--forest)] px-2.5 py-1.5 text-[var(--on-forest)]">
          {dest.country} · {dest.iso}
        </span>
      </div>
      <div
        className={`flex flex-col justify-center p-6 md:col-span-5 md:p-9 ${
          flip ? "md:order-1" : ""
        }`}
      >
        <p className="meta text-[var(--olive)]">
          {dest.region} — {dest.daysMin}–{dest.daysMax} hari · Budget {formatBudgetTier(dest.budgetTier).toLowerCase()}
        </p>
        <h3 className="mt-2 font-display text-3xl text-[var(--text)]">
          <button
            type="button"
            onClick={() => go({ kind: "destination", slug: dest.slug })}
            aria-label={`Lihat detail ${dest.name}`}
            className="cursor-pointer text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          >
            {dest.name}
          </button>
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--dim)]">
          {dest.tagline}
        </p>
        <p className="mt-4 text-sm text-[var(--dim)]">
          Estimasi budget{" "}
          <span className="font-semibold text-[var(--text)]">
            {dest.budgetEstimate}
          </span>{" "}
          / orang
        </p>
        <span
          aria-hidden
          className="mt-6 inline-flex w-fit items-center gap-2 border-b-2 border-[var(--accent)] pb-1 text-sm font-semibold text-[var(--text)] transition-all group-hover:gap-3 group-hover:text-[var(--accent-ink)]"
        >
          Jelajahi {dest.name}
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
      <div className="absolute right-4 top-4 z-10">
        <SaveButton slug={dest.slug} name={dest.name} tone="dark" />
      </div>
    </article>
  );
}

/** Compact vertical card used in grids and rails.
 *  The whole card is one tap target: the title button stretches its hit
 *  area over the entire article (the save button stays above it). */
export function DestinationCard({ dest }: { dest: Destination }) {
  const { go } = useNav();
  return (
    <article className="group relative flex h-full flex-col bg-[var(--surface)]">
      <div className="relative overflow-hidden">
        <img
          src={dest.image}
          alt={dest.imageAlt}
          loading="lazy"
          className="img-zoom aspect-[3/2] w-full object-cover"
        />
        <div className="absolute right-3 top-3 z-10">
          <SaveButton slug={dest.slug} name={dest.name} />
        </div>
        <span className="meta-sm absolute bottom-3 left-3 bg-[var(--bg)]/95 px-2 py-1 text-[var(--forest)]">
          {dest.country} · {dest.iso}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="meta-sm text-[var(--olive)]">{dest.region}</p>
        <h3 className="mt-1.5 font-display text-[22px] leading-snug text-[var(--text)]">
          <button
            type="button"
            onClick={() => go({ kind: "destination", slug: dest.slug })}
            aria-label={`Lihat detail ${dest.name}`}
            className="cursor-pointer text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          >
            {dest.name}
          </button>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--dim)]">
          {dest.tagline}
        </p>
        <div className="mt-auto flex items-baseline justify-between pt-4 text-[13px] text-[var(--dim)]">
          <span>
            Est.{" "}
            <span className="font-semibold text-[var(--text)]">
              {dest.budgetEstimate}
            </span>
          </span>
          <span>
            {dest.daysMin}–{dest.daysMax} hari
          </span>
        </div>
      </div>
    </article>
  );
}

/** Compact card for a catalog place from the global index. Places with a
 *  full editorial guide open the destination page; the rest open their
 *  place page. The whole card is one tap target. */
export function PlaceCard({
  place,
  typeLabel,
}: {
  place: import("./global").Place;
  typeLabel: string;
}) {
  const { go } = useNav();
  const target: View = place.editorialSlug
    ? { kind: "destination", slug: place.editorialSlug }
    : { kind: "place", slug: place.slug };
  return (
    <article className="group relative flex h-full flex-col bg-[var(--surface)]">
      <div className="relative overflow-hidden">
        <img
          src={place.image}
          alt={place.imageAlt ?? ""}
          loading="lazy"
          className="img-zoom aspect-[3/2] w-full object-cover"
        />
        <div className="absolute right-3 top-3 z-10">
          <SaveButton slug={place.slug} name={place.name} />
        </div>
        <span className="meta-sm absolute bottom-3 left-3 bg-[var(--bg)]/95 px-2 py-1 text-[var(--forest)]">
          {place.country} · {place.countryCode}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="meta-sm text-[var(--olive)]">
          {typeLabel} — {place.region}
        </p>
        <h3 className="mt-1.5 font-display text-[22px] leading-snug text-[var(--text)]">
          <button
            type="button"
            onClick={() => go(target)}
            aria-label={`Lihat ${place.name}`}
            className="cursor-pointer text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          >
            {place.name}
          </button>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--dim)]">
          {place.note}
        </p>
        <div className="mt-auto flex items-baseline justify-between pt-4 text-[13px] text-[var(--dim)]">
          <span>{place.city !== place.name ? place.city : place.region}</span>
          {place.featured ? (
            <span className="font-semibold text-[var(--accent-ink)]">
              Panduan lengkap
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function Chip({
  active,
  children,
  onClick,
  label,
}: {
  active: boolean;
  children: ReactNode;
  onClick: () => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition ${
        active
          ? "border-[var(--forest)] bg-[var(--forest)] text-[var(--on-forest)]"
          : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--olive)]"
      }`}
    >
      {children}
    </button>
  );
}

export const inputCls =
  "w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-[15px] text-[var(--text)] placeholder:text-[var(--dim)] focus:border-[var(--accent)] focus:outline-none";

export const labelCls =
  "mb-1.5 block text-[13px] font-medium text-[var(--text)]";
