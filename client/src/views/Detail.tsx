import { useState, type FormEvent, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../../server/src/actions";
import {
ArrowLeft,
ArrowRight,
BedDouble,
CalendarDays,
Check,
Clock3,
Compass,
Lightbulb,
MapPin,
Navigation,
Plus,
Sparkles,
UtensilsCrossed,
Wallet,
X,
} from "lucide-react";
import { api, type ApiResponse } from "../api";
import {
CONTINENTS,
CURRENCIES,
DESTINATIONS,
EXPERIENCE_LABELS,
STORIES,
destinationBySlug, type Destination
} from "../data";
import { formatCoords, useLang } from "../i18n";
import { DestinationCard, SaveButton, inputCls, labelCls, useNav } from "../ui";

type Trip = ApiResponse<typeof api, "listTrips">["trips"][number];

const FIELDS = actionFields<typeof Actions>();

export function DetailView({ slug }: { slug: string }) {
  const { go } = useNav();
  const { lang, t } = useLang();
  const dest = destinationBySlug(slug);
  const [showAdd, setShowAdd] = useState(false);

  if (!dest) {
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

  const related = STORIES.filter((s) => s.destinationSlug === slug);
  const continentLabel = CONTINENTS.find((c) => c.key === dest.continent);
  const neighbours = DESTINATIONS.filter(
    (d) => d.continent === dest.continent && d.slug !== dest.slug,
  )
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 3);

  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="relative">
        <img
          src={dest.image}
          alt={dest.imageAlt}
          className="h-[52vh] min-h-[380px] w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25"
          aria-hidden
        />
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
        <div className="absolute inset-x-0 bottom-0 mx-auto w-full max-w-6xl px-4 pb-8 md:px-8">
          <p className="meta flex items-center gap-1.5 text-white/85">
            <MapPin className="h-4 w-4 text-[var(--accent)]" />
            {dest.region} · {dest.country} · {dest.iso}
            {continentLabel
              ? ` · ${lang === "id" ? continentLabel.id : continentLabel.en}`
              : ""}
          </p>
          <h1 className="mt-2 font-display text-5xl leading-none text-white md:text-6xl">
            {dest.name}
          </h1>
          <p className="mt-3 max-w-2xl font-display text-lg italic leading-relaxed text-white/90 md:text-xl">
            {dest.tagline}
          </p>
        </div>
      </section>

      {/* Fact strip + actions */}
      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-8 gap-y-4 px-4 py-5 md:px-8">
          <Fact
            icon={<Wallet className="h-5 w-5" />}
            label={t("factBudget")}
            value={`${dest.budgetEstimate} ${t("perPerson")}`}
          />
          <Fact
            icon={<Clock3 className="h-5 w-5" />}
            label={t("factDuration")}
            value={`${dest.daysMin}–${dest.daysMax} ${t("estDays")}`}
          />
          <Fact
            icon={<CalendarDays className="h-5 w-5" />}
            label={t("factBestTime")}
            value={dest.bestSeason}
          />
          <Fact
            icon={<Sparkles className="h-5 w-5" />}
            label={t("factCurrency")}
            value={dest.currency}
          />
          <Fact
            icon={<Compass className="h-5 w-5" />}
            label={t("factTimezone")}
            value={dest.timezone}
          />
          <div className="ml-auto flex items-center gap-2.5">
            <SaveButton slug={dest.slug} name={dest.name} tone="dark" />
            <button
              type="button"
              onClick={() => setShowAdd(true)}
              className="inline-flex items-center gap-2 bg-[var(--forest)] px-4 py-2.5 text-sm font-semibold text-[var(--on-forest)] transition hover:bg-[var(--forest-deep)]"
            >
              <Plus className="h-4 w-4" />
              Add to My Trip
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 pt-10 md:px-8 lg:grid-cols-12">
        {/* Main column */}
        <div className="lg:col-span-8">
          <section aria-label="Tentang destinasi">
            {dest.description.map((para, i) => (
              <p
                key={i}
                className={`leading-[1.85] text-[var(--text)] ${
                  i === 0
                    ? "text-lg first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-[var(--accent)]"
                    : "mt-5 text-[16px]"
                }`}
              >
                {para}
              </p>
            ))}
            <div className="mt-6 flex flex-wrap gap-2">
              {dest.experiences.map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => go({ kind: "explore", experience: e })}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[13px] font-medium text-[var(--text)] transition hover:border-[var(--accent)]"
                >
                  {EXPERIENCE_LABELS[e]}
                </button>
              ))}
            </div>
          </section>

          {/* Culture */}
          <section aria-label={t("cultureTitle")} className="mt-12 border-l-2 border-[var(--accent)] bg-[var(--surface)] p-6 md:p-7">
            <p className="meta text-[var(--olive)]">
              {dest.iso} · {dest.country}
            </p>
            <h2 className="mt-2 font-display text-2xl text-[var(--text)]">
              {t("cultureTitle")}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.85] text-[var(--text)]">
              {dest.cultureNote}
            </p>
          </section>

          {/* Highlights */}
          <section aria-label="Highlight" className="mt-12">
            <h2 className="font-display text-3xl text-[var(--text)]">
              {t("highlightsTitle")}
            </h2>
            <div className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {dest.highlights.map((h, i) => (
                <div key={h.title} className="border-t border-[var(--border)] pt-4">
                  <p className="meta-sm text-[var(--accent-ink)]">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 font-display text-xl text-[var(--text)]">
                    {h.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--dim)]">
                    {h.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Activities */}
          <section aria-label="Aktivitas" className="mt-12">
            <h2 className="flex items-center gap-2.5 font-display text-3xl text-[var(--text)]">
              <Compass className="h-6 w-6 text-[var(--accent)]" />
              {t("activitiesTitle")}
            </h2>
            <ul className="mt-5 space-y-3">
              {dest.activities.map((a) => (
                <li key={a} className="flex items-start gap-3 text-[15px] leading-relaxed">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-[var(--olive)]" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Gallery */}
          <section aria-label="Galeri" className="mt-12">
            <h2 className="font-display text-3xl text-[var(--text)]">{t("galleryTitle")}</h2>
            <div
              className={`mt-6 grid gap-4 ${
                dest.gallery.length > 2 ? "sm:grid-cols-2" : "sm:grid-cols-2"
              }`}
            >
              {dest.gallery.map((g, i) => (
                <figure
                  key={g.caption}
                  className={i === 0 ? "sm:col-span-2" : ""}
                >
                  <span className="block overflow-hidden">
                    <img
                      src={g.src}
                      alt={g.alt}
                      loading="lazy"
                      className={`img-zoom w-full object-cover ${
                        i === 0 ? "aspect-[16/8]" : "aspect-[4/3]"
                      }`}
                    />
                  </span>
                  <figcaption className="mt-2 text-[13px] italic text-[var(--dim)]">
                    {g.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          {/* Stays & food */}
          <section aria-label="Menginap dan kuliner" className="mt-12 grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="flex items-center gap-2.5 font-display text-2xl text-[var(--text)]">
                <BedDouble className="h-6 w-6 text-[var(--accent)]" />
                {t("staysTitle")}
              </h2>
              <div className="mt-5 space-y-5">
                {dest.stays.map((s) => (
                  <div key={s.name} className="border-l-2 border-[var(--olive)] pl-4">
                    <p className="font-semibold text-[var(--text)]">{s.name}</p>
                    <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[var(--olive)]">
                      {s.kind}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
                      {s.note}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[var(--accent-ink)]">
                      {s.priceLabel}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[13px] leading-relaxed text-[var(--dim)]">
                {t("staysDisclaimer")}
              </p>
            </div>
            <div>
              <h2 className="flex items-center gap-2.5 font-display text-2xl text-[var(--text)]">
                <UtensilsCrossed className="h-6 w-6 text-[var(--accent)]" />
                {t("foodsTitle")}
              </h2>
              <div className="mt-5 space-y-5">
                {dest.foods.map((f) => (
                  <div key={f.name} className="border-l-2 border-[var(--olive)] pl-4">
                    <p className="font-semibold text-[var(--text)]">{f.name}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
                      {f.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {related.length > 0 ? (
            <section aria-label="Cerita terkait" className="mt-12">
              <h2 className="font-display text-3xl text-[var(--text)]">
                {t("relatedStoryTitle")}
              </h2>
              <div className="mt-5 space-y-4">
                {related.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => go({ kind: "story", id: s.id })}
                    className="group flex w-full items-center gap-4 border border-[var(--border)] bg-[var(--surface)] p-3 text-left transition hover:border-[var(--accent)]"
                  >
                    <img
                      src={s.image}
                      alt={s.imageAlt}
                      loading="lazy"
                      className="h-20 w-28 shrink-0 object-cover"
                    />
                    <span>
                      <span className="block font-display text-lg leading-snug text-[var(--text)] group-hover:underline group-hover:decoration-[var(--accent)] group-hover:underline-offset-4">
                        {s.title}
                      </span>
                      <span className="mt-1 block text-[13px] text-[var(--dim)]">
                        {s.author} · {s.readMinutes} {t("readMinutes")}
                      </span>
                    </span>
                    <ArrowRight className="ml-auto h-5 w-5 shrink-0 text-[var(--accent)]" />
                  </button>
                ))}
              </div>
            </section>
          ) : null}
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4">
          <div className="space-y-8 lg:sticky lg:top-24">
            <section
              aria-label={t("locationTitle")}
              className="border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <h2 className="font-display text-xl text-[var(--text)]">{t("locationTitle")}</h2>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-[var(--dim)]">
                <MapPin className="h-4 w-4 text-[var(--accent)]" />
                {dest.region}, {dest.country}
              </p>
              <p className="meta-sm mt-2 text-[var(--dim)]">
                {formatCoords(dest.lat, dest.lng)}
              </p>
              <p className="meta-sm mt-1 text-[var(--dim)]">
                {dest.timezone} · {dest.currency}
              </p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${dest.lat},${dest.lng}`}
                target="_blank"
                rel="noreferrer"
                className="mt-4 flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-[var(--forest)] text-[var(--on-forest)] transition hover:bg-[var(--forest-deep)]"
                aria-label={`${t("openMaps")}: ${dest.name}`}
              >
                <Navigation className="h-7 w-7" />
                <span className="text-sm font-semibold">{t("openMaps")}</span>
                <span className="px-4 text-center text-xs text-[var(--on-forest-dim)]">
                  {dest.name}, {dest.region}
                </span>
              </a>
              <p className="mt-4 text-sm leading-relaxed text-[var(--dim)]">
                <span className="font-semibold text-[var(--text)]">{t("gettingThereLabel")}</span>
                {dest.gettingThere}
              </p>
            </section>

            <section
              aria-label={t("whenTitle")}
              className="border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <h2 className="font-display text-xl text-[var(--text)]">
                {t("whenTitle")}
              </h2>
              <p className="mt-2 font-display text-2xl text-[var(--accent-ink)]">
                {dest.bestSeason}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
                {dest.bestSeasonNote}
              </p>
              <div className="mt-4 border-t border-[var(--border)] pt-4">
                <p className="text-sm text-[var(--dim)]">
                  {t("budgetOverall")}{" "}
                  <span className="font-semibold text-[var(--text)]">
                    {dest.budgetEstimate}
                  </span>
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-[var(--dim)]">
                  {dest.budgetNote}. {t("budgetDisclaimer")}
                </p>
              </div>
            </section>

            <section
              aria-label={t("tipsTitle")}
              className="bg-[var(--surface-alt)] p-5"
            >
              <h2 className="flex items-center gap-2 font-display text-xl text-[var(--text)]">
                <Lightbulb className="h-5 w-5 text-[var(--accent)]" />
                {t("tipsTitle")}
              </h2>
              <ul className="mt-4 space-y-3.5">
                {dest.tips.map((t) => (
                  <li
                    key={t}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text)]"
                  >
                    <span
                      className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      aria-hidden
                    />
                    {t}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </aside>
      </div>

      {/* Nearby destinations in the same continent */}
      {neighbours.length > 0 ? (
        <section className="mx-auto mt-16 w-full max-w-6xl px-4 md:px-8">
          <p className="meta mb-1 text-[var(--olive)]">
            {t("continueReading")}
            {continentLabel
              ? ` — ${lang === "id" ? continentLabel.id : continentLabel.en}`
              : ""}
          </p>
          <h2 className="mb-6 font-display text-3xl text-[var(--text)]">
            {t("nearbyTitle")}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {neighbours.map((n) => (
              <DestinationCard key={n.slug} dest={n} />
            ))}
          </div>
        </section>
      ) : null}

      {showAdd ? (
        <AddToTripModal dest={dest} onClose={() => setShowAdd(false)} />
      ) : null}
    </div>
  );
}

function Fact({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[var(--accent)]">{icon}</span>
      <span>
        <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--dim)]">
          {label}
        </span>
        <span className="block text-[15px] font-semibold text-[var(--text)]">
          {value}
        </span>
      </span>
    </div>
  );
}

export function AddToTripModal({
  dest,
  onClose,
}: {
  dest: Destination;
  onClose: () => void;
}) {
  const { go, toast } = useNav();
  const queryClient = useQueryClient();
  const trips = useQuery({
    queryKey: ["trips"],
    queryFn: () => api.listTrips({}),
  });
  const [selectedTrip, setSelectedTrip] = useState<number | null>(null);
  const [day, setDay] = useState(1);
  const [newName, setNewName] = useState(`Perjalanan ke ${dest.name}`);
  const [error, setError] = useState("");

  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: ["trips"] });

  const addItem = useMutation({
    mutationFn: async (args: { tripId: number; day: number }) =>
      await api.addTripItem({
        tripId: args.tripId,
        day: args.day,
        title: `Menjelajahi ${dest.name}`,
        place: dest.region,
        notes: dest.tagline,
      }),
    onSuccess: () => {
      invalidate();
      toast(`${dest.name} ditambahkan ke itinerary`);
      onClose();
    },
    onError: (e) =>
      setError(e instanceof Error ? e.message : "Gagal menambahkan, coba lagi"),
  });

  const createAndAdd = useMutation({
    mutationFn: async () => {
      const supportedCurrency = (
        CURRENCIES.map((c) => c.code) as string[]
      ).includes(dest.currency)
        ? (dest.currency as Parameters<
            typeof api.createTrip
          >[0]["budgetCurrency"])
        : undefined;
      const created = await api.createTrip({
        name: newName.trim(),
        destinationSlug: dest.slug,
        budgetCurrency: supportedCurrency,
      });
      return await api.addTripItem({
        tripId: created.id,
        day: 1,
        title: `Menjelajahi ${dest.name}`,
        place: dest.region,
        notes: dest.tagline,
      });
    },
    onSuccess: () => {
      invalidate();
      toast(`Trip baru dibuat dan ${dest.name} ditambahkan`);
      onClose();
      go({ kind: "trips" });
    },
    onError: (e) =>
      setError(e instanceof Error ? e.message : "Gagal membuat trip, coba lagi"),
  });

  const submitExisting = (e: FormEvent) => {
    e.preventDefault();
    if (selectedTrip == null) {
      setError("Pilih dulu trip yang sudah ada, atau buat trip baru di bawah.");
      return;
    }
    setError("");
    addItem.mutate({ tripId: selectedTrip, day });
  };

  const tripList: Trip[] = trips.data?.trips ?? [];

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/55 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Tambahkan ${dest.name} ke trip`}
      onClick={onClose}
    >
      <div
        className="max-h-[88vh] w-full max-w-lg overflow-y-auto bg-[var(--bg)] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl text-[var(--text)]">
              Add to My Trip
            </h2>
            <p className="mt-1 text-sm text-[var(--dim)]">
              Masukkan <span className="font-semibold text-[var(--text)]">{dest.name}</span>{" "}
              sebagai aktivitas di salah satu perjalananmu.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-[var(--surface-alt)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {trips.isPending ? (
          <p className="py-8 text-center text-sm text-[var(--dim)]">
            Memuat trip kamu…
          </p>
        ) : tripList.length > 0 ? (
          <form onSubmit={submitExisting} className="mt-5">
            <fieldset>
              <legend className={labelCls}>Pilih trip</legend>
              <div className="space-y-2">
                {tripList.map((t) => (
                  <label
                    key={t.id}
                    className={`flex cursor-pointer items-center gap-3 border px-3.5 py-3 transition ${
                      selectedTrip === t.id
                        ? "border-[var(--accent)] bg-[var(--surface)]"
                        : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--olive)]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="trip"
                      checked={selectedTrip === t.id}
                      onChange={() => setSelectedTrip(t.id)}
                      className="h-4 w-4 accent-[#b96f50]"
                    />
                    <span className="min-w-0">
                      <span className="block truncate font-medium text-[var(--text)]">
                        {t.name}
                      </span>
                      <span className="block text-[13px] text-[var(--dim)]">
                        {t.items.length} aktivitas
                        {t.startDate ? ` · mulai ${t.startDate}` : ""}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="mt-4 max-w-[160px]">
              <label className={labelCls} htmlFor="add-day">
                Pada hari ke-
              </label>
              <input
                id="add-day"
                {...FIELDS.addTripItem.day}
                value={day}
                onChange={(e) => setDay(Number(e.target.value) || 1)}
                className={inputCls}
              />
            </div>
            {error ? (
              <p role="alert" className="mt-3 text-sm font-medium text-[var(--accent-ink)]">
                {error}
              </p>
            ) : null}
            <button
              type="submit"
              disabled={addItem.isPending}
              className="mt-5 w-full bg-[var(--forest)] px-5 py-3 text-sm font-semibold text-[var(--on-forest)] transition hover:bg-[var(--forest-deep)] disabled:opacity-60"
            >
              {addItem.isPending ? "Menambahkan…" : "Tambahkan ke trip"}
            </button>
          </form>
        ) : (
          <p className="mt-5 border border-dashed border-[var(--border)] bg-[var(--surface)] px-4 py-5 text-center text-sm leading-relaxed text-[var(--dim)]">
            Kamu belum punya trip. Buat yang pertama di bawah —{" "}
            {dest.name} langsung masuk sebagai aktivitas hari pertama.
          </p>
        )}

        <div className="mt-6 border-t border-[var(--border)] pt-5">
          <label className={labelCls} htmlFor="new-trip-name">
            Atau buat trip baru
          </label>
          <div className="flex gap-2">
            <input
              id="new-trip-name"
              {...FIELDS.createTrip.name}
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className={inputCls}
            />
            <button
              type="button"
              disabled={createAndAdd.isPending || !newName.trim()}
              onClick={() => {
                if (!newName.trim()) {
                  setError("Nama trip baru wajib diisi.");
                  return;
                }
                setError("");
                createAndAdd.mutate();
              }}
              className="shrink-0 border border-[var(--forest)] px-4 py-2.5 text-sm font-semibold text-[var(--forest)] transition hover:bg-[var(--surface-alt)] disabled:opacity-50"
            >
              {createAndAdd.isPending ? "Membuat…" : "Buat & tambahkan"}
            </button>
          </div>
          {tripList.length === 0 && error ? (
            <p role="alert" className="mt-3 text-sm font-medium text-[var(--accent-ink)]">
              {error}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
