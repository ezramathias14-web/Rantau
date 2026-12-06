import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Globe2,
  MapPin,
  Navigation,
  Plane,
} from "lucide-react";
import { api } from "../api";
import { CONTINENTS } from "../data";
import {
  TYPE_LABELS,
  placeBySlug,
  placesInCountry,
  type Place,
} from "../global";
import { formatCoords, useLang } from "../i18n";
import { PlaceCard, SaveButton, useNav } from "../ui";

/** Place page for a catalog record from the global index that does not
 *  (yet) have a full editorial guide: real geographic data — type,
 *  region, country, coordinates — plus everything else RANTAU knows
 *  about its country. Nothing here invents prices or schedules. */
export function PlaceView({ slug }: { slug: string }) {
  const { go, toast } = useNav();
  const { lang, t } = useLang();
  const queryClient = useQueryClient();
  const place = placeBySlug(slug);

  const createTrip = useMutation({
    mutationFn: async (p: Place) =>
      await api.createTripWithItem({
        name: lang === "id" ? `Perjalanan ke ${p.name}` : `Trip to ${p.name}`,
        destinationSlug: p.slug,
        itemTitle: `${lang === "id" ? "Menjelajahi" : "Explore"} ${p.name}`,
        itemPlace: p.region,
        itemNotes: p.note,
      }),
    onSuccess: (_res, p) => {
      queryClient.invalidateQueries({ queryKey: ["trips"] });
      toast(
        lang === "id"
          ? `Trip ke ${p.name} dibuat`
          : `Trip to ${p.name} created`,
      );
      go({ kind: "trips" });
    },
    onError: (e) =>
      toast(e instanceof Error ? e.message : t("newsletterFail")),
  });

  if (!place) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 pb-20 pt-32 text-center">
        <h1 className="font-display text-3xl text-[var(--text)]">
          {t("notFoundTitle")}
        </h1>
        <p className="mt-3 text-[15px] text-[var(--dim)]">
          {t("notFoundText")}
        </p>
        <button
          type="button"
          onClick={() => go({ kind: "explore" })}
          className="mt-6 bg-[var(--forest)] px-5 py-2.5 text-sm font-semibold text-[var(--on-forest)]"
        >
          {t("exploreOthers")}
        </button>
      </div>
    );
  }

  const typeLabel = TYPE_LABELS[place.type][lang];
  const continentLabel = CONTINENTS.find((c) => c.key === place.continent);
  const siblings = placesInCountry(place.countryCode)
    .filter((p) => p.slug !== place.slug)
    .slice(0, 6);

  return (
    <div className="pb-20">
      {/* Header band */}
      <section className="relative bg-[var(--forest-deep)]">
        {place.image ? (
          <>
            <img
              src={place.image}
              alt={place.imageAlt ?? ""}
              className="h-[46vh] min-h-[340px] w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25"
              aria-hidden
            />
          </>
        ) : null}
        <div className="absolute inset-x-0 top-0 mx-auto w-full max-w-6xl px-4 pt-20 md:px-8 md:pt-24">
          <button
            type="button"
            onClick={() => go({ kind: "explore" })}
            className="inline-flex items-center gap-2 bg-[var(--bg)]/90 px-3 py-2 text-sm font-medium text-[var(--forest)] backdrop-blur transition hover:bg-[var(--bg)]"
          >
            <ArrowLeft className="h-4 w-4" />
            {t("backToAll")}
          </button>
        </div>
        <div
          className={`mx-auto w-full max-w-6xl px-4 md:px-8 ${
            place.image
              ? "absolute inset-x-0 bottom-0 pb-8"
              : "pb-10 pt-32 md:pt-36"
          }`}
        >
          <p className="meta flex items-center gap-1.5 text-white/85">
            <MapPin className="h-4 w-4 text-[var(--accent)]" />
            {place.region} · {place.country} · {place.countryCode}
            {continentLabel
              ? ` · ${lang === "id" ? continentLabel.id : continentLabel.en}`
              : ""}
          </p>
          <h1 className="mt-2 font-display text-5xl leading-none text-white md:text-6xl">
            {place.name}
          </h1>
          <p className="mt-3 max-w-2xl font-display text-lg italic leading-relaxed text-white/90 md:text-xl">
            {typeLabel} — {place.country}
          </p>
        </div>
      </section>

      {/* Fact strip + actions */}
      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-8 gap-y-4 px-4 py-5 md:px-8">
          <div className="flex items-center gap-3">
            <span className="text-[var(--accent)]">
              <Compass className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--dim)]">
                {lang === "id" ? "Tipe destinasi" : "Destination type"}
              </span>
              <span className="block text-[15px] font-semibold text-[var(--text)]">
                {typeLabel}
              </span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[var(--accent)]">
              <Globe2 className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--dim)]">
                {lang === "id" ? "Koordinat" : "Coordinates"}
              </span>
              <span className="block text-[15px] font-semibold text-[var(--text)]">
                {formatCoords(place.lat, place.lng)}
              </span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[var(--accent)]">
              <MapPin className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--dim)]">
                {lang === "id" ? "Kota / basis terdekat" : "City / nearest base"}
              </span>
              <span className="block text-[15px] font-semibold text-[var(--text)]">
                {place.city}
              </span>
            </span>
          </div>
          <div className="ml-auto flex items-center gap-2.5">
            <SaveButton slug={place.slug} name={place.name} tone="dark" />
            <button
              type="button"
              disabled={createTrip.isPending}
              onClick={() => createTrip.mutate(place)}
              className="inline-flex items-center gap-2 bg-[var(--forest)] px-4 py-2.5 text-sm font-semibold text-[var(--on-forest)] transition hover:bg-[var(--forest-deep)] disabled:opacity-60"
            >
              <Plane className="h-4 w-4" />
              {lang === "id" ? "Buat trip ke sini" : "Start a trip here"}
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 pt-10 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <section aria-label={lang === "id" ? "Tentang tempat ini" : "About this place"}>
            <p className="text-lg leading-[1.85] text-[var(--text)]">
              {place.note}
            </p>
            <p className="mt-5 text-[16px] leading-[1.85] text-[var(--text)]">
              {lang === "id"
                ? `${place.name} tercatat dalam indeks destinasi global RANTAU sebagai ${typeLabel.toLowerCase()} di ${place.region}, ${place.country}. Halaman ini adalah catatan indeks — panduan editorial lengkap dengan highlight, aktivitas, dan tips lapangan tersedia untuk destinasi pilihan yang ditandai “Panduan lengkap”.`
                : `${place.name} is recorded in RANTAU's global destination index as a ${typeLabel.toLowerCase()} in ${place.region}, ${place.country}. This page is an index record — full editorial guides with highlights, activities, and field tips are available for featured destinations marked “Full guide”.`}
            </p>
            {place.aliases.length > 0 ? (
              <p className="mt-5 text-sm leading-relaxed text-[var(--dim)]">
                <span className="font-semibold text-[var(--text)]">
                  {lang === "id" ? "Nama lain: " : "Also known as: "}
                </span>
                {place.aliases.join(" · ")}
              </p>
            ) : null}
          </section>

          {siblings.length > 0 ? (
            <section
              aria-label={lang === "id" ? "Destinasi lain di negara ini" : "More in this country"}
              className="mt-12"
            >
              <h2 className="font-display text-3xl text-[var(--text)]">
                {lang === "id"
                  ? `Lainnya di ${place.country}`
                  : `More in ${place.countryEn}`}
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {siblings.slice(0, 4).map((p) => (
                  <PlaceCard
                    key={p.slug}
                    place={p}
                    typeLabel={TYPE_LABELS[p.type][lang]}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() =>
                  go({ kind: "explore", country: place.country })
                }
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-ink)] hover:underline"
              >
                {lang === "id"
                  ? `Semua destinasi di ${place.country}`
                  : `All destinations in ${place.countryEn}`}
                <ArrowRight className="h-4 w-4" />
              </button>
            </section>
          ) : null}
        </div>

        <aside className="lg:col-span-4">
          <div className="space-y-8 lg:sticky lg:top-24">
            <section
              aria-label={t("locationTitle")}
              className="border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <h2 className="font-display text-xl text-[var(--text)]">
                {t("locationTitle")}
              </h2>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-[var(--dim)]">
                <MapPin className="h-4 w-4 text-[var(--accent)]" />
                {place.region}, {place.country}
              </p>
              <p className="meta-sm mt-2 text-[var(--dim)]">
                {formatCoords(place.lat, place.lng)}
              </p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`}
                target="_blank"
                rel="noreferrer"
                className="mt-4 flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-[var(--forest)] text-[var(--on-forest)] transition hover:bg-[var(--forest-deep)]"
                aria-label={`${t("openMaps")}: ${place.name}`}
              >
                <Navigation className="h-7 w-7" />
                <span className="text-sm font-semibold">{t("openMaps")}</span>
                <span className="px-4 text-center text-xs text-[var(--on-forest-dim)]">
                  {place.name}, {place.region}
                </span>
              </a>
            </section>
          </div>
        </aside>
      </div>
    </div>
  );
}
