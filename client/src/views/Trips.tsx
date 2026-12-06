import { useMemo, useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../../server/src/actions";
import {
ArrowRight,
BedDouble,
BookmarkCheck,
Bus,
CalendarDays,
Clock3,
Compass,
MapPin,
Pencil,
Plus,
Sparkles,
Trash2,
UtensilsCrossed,
Wallet,
X,
} from "lucide-react";
import { api, type ApiResponse } from "../api";
import {
CURRENCIES,
DESTINATIONS,
destinationBySlug,
formatMoney,
} from "../data";
import { placeBySlug } from "../global";
import { useLang, type DictKey } from "../i18n";
import { inputCls, labelCls, useNav, useSavedSlugs } from "../ui";

type ItemKind = TripItem["kind"];

const KIND_META: Record<ItemKind, { icon: typeof Compass; labelKey: DictKey }> = {
  activity: { icon: Compass, labelKey: "itemKindActivity" },
  transport: { icon: Bus, labelKey: "itemKindTransport" },
  stay: { icon: BedDouble, labelKey: "itemKindStay" },
  food: { icon: UtensilsCrossed, labelKey: "itemKindFood" },
};

const ITEM_KINDS = Object.keys(KIND_META) as ItemKind[];

type Trip = ApiResponse<typeof api, "listTrips">["trips"][number];
type TripItem = Trip["items"][number];

const FIELDS = actionFields<typeof Actions>();

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
];

function fmtDate(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

function daySpan(trip: Trip): number {
  if (trip.startDate && trip.endDate) {
    const a = new Date(`${trip.startDate}T00:00:00`).getTime();
    const b = new Date(`${trip.endDate}T00:00:00`).getTime();
    if (!Number.isNaN(a) && !Number.isNaN(b) && b >= a) {
      return Math.min(60, Math.floor((b - a) / 86_400_000) + 1);
    }
  }
  return 1;
}

export function TripsView() {
  const { go } = useNav();
  const { t } = useLang();
  const trips = useQuery({
    queryKey: ["trips"],
    queryFn: () => api.listTrips({}),
  });
  const saved = useSavedSlugs();
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  const tripList: Trip[] = trips.data?.trips ?? [];
  const selected =
    tripList.find((t) => t.id === selectedId) ?? tripList[0] ?? null;
  const savedDests = (saved.data?.slugs ?? [])
    .map((s) => destinationBySlug(s))
    .filter((d): d is NonNullable<typeof d> => d != null);
  const savedPlaces = (saved.data?.slugs ?? [])
    .filter((s) => !destinationBySlug(s))
    .map((s) => placeBySlug(s))
    .filter((p): p is NonNullable<typeof p> => p != null);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-24 md:px-8 md:pt-32">
      <p className="meta flex items-center gap-2 text-[var(--olive)]">
        <Compass className="h-4 w-4 text-[var(--accent)]" />
        {t("tripsKicker")}
      </p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-4xl leading-tight text-[var(--text)] md:text-5xl">
          {t("tripsTitle")}
        </h1>
        {tripList.length > 0 ? (
          <button
            type="button"
            onClick={() => setShowCreate((v) => !v)}
            className="inline-flex items-center gap-2 bg-[var(--forest)] px-4 py-2.5 text-sm font-semibold text-[var(--on-forest)] transition hover:bg-[var(--forest-deep)]"
            aria-expanded={showCreate}
          >
            {showCreate ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {showCreate ? t("closeForm") : t("newTrip")}
          </button>
        ) : null}
      </div>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[var(--dim)]">
        {t("multiCountryNote")}
      </p>

      {showCreate ? (
        <CreateTripForm
          onDone={(id) => {
            setShowCreate(false);
            setSelectedId(id);
          }}
        />
      ) : null}

      {trips.isPending ? (
        <p className="py-16 text-center text-[15px] text-[var(--dim)]">
          Memuat perjalananmu…
        </p>
      ) : trips.isError ? (
        <div className="mt-10 border border-dashed border-[var(--border)] bg-[var(--surface)] px-6 py-14 text-center">
          <p className="text-[15px] text-[var(--dim)]">
            Gagal memuat trip. Periksa koneksimu lalu coba lagi.
          </p>
          <button
            type="button"
            onClick={() => trips.refetch()}
            className="mt-4 border border-[var(--forest)] px-4 py-2 text-sm font-semibold text-[var(--forest)]"
          >
            Coba lagi
          </button>
        </div>
      ) : tripList.length === 0 ? (
        <div className="mt-10 overflow-hidden bg-[var(--forest)]">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12">
              <Sparkles className="h-8 w-8 text-[var(--accent)]" />
              <h2 className="mt-4 font-display text-3xl leading-tight text-[var(--on-forest)]">
                Belum ada perjalanan yang direncanakan.
              </h2>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[var(--on-forest-dim)]">
                Mulai dari satu destinasi, tentukan tanggal dan budget, lalu
                susun itinerary hari demi hari. Semua tersimpan otomatis di
                sini.
              </p>
              <button
                type="button"
                onClick={() => setShowCreate(true)}
                className="mt-6 bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
              >
                Create Your First Trip
              </button>
              <button
                type="button"
                onClick={() => go({ kind: "explore" })}
                className="ml-3 mt-6 inline-flex items-center gap-1.5 px-2 py-3 text-sm font-semibold text-[var(--on-forest)] underline decoration-[var(--accent)] underline-offset-4"
              >
                Atau jelajahi destinasi dulu
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <img
              src={DESTINATIONS[4]?.image}
              alt={DESTINATIONS[4]?.imageAlt ?? ""}
              className="h-56 w-full object-cover md:h-full"
              loading="lazy"
            />
          </div>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Trip list */}
          <div className="lg:col-span-4">
            <h2 className="meta text-[var(--dim)]">
              {t("yourTrips")} ({tripList.length})
            </h2>
            <div className="mt-3 space-y-3">
              {tripList.map((t) => {
                const dest = t.destinationSlug
                  ? destinationBySlug(t.destinationSlug)
                  : undefined;
                const active = selected?.id === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedId(t.id)}
                    aria-pressed={active}
                    className={`flex w-full items-stretch gap-0 overflow-hidden border text-left transition ${
                      active
                        ? "border-[var(--accent)] bg-[var(--surface)]"
                        : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--olive)]"
                    }`}
                  >
                    {dest ? (
                      <img
                        src={dest.image}
                        alt=""
                        className="w-20 shrink-0 object-cover"
                        loading="lazy"
                      />
                    ) : null}
                    <span className="min-w-0 flex-1 px-4 py-3">
                      <span className="block truncate font-display text-lg leading-snug text-[var(--text)]">
                        {t.name}
                      </span>
                      <span className="mt-0.5 block text-[13px] text-[var(--dim)]">
                        {dest ? dest.name : "Tanpa destinasi utama"} ·{" "}
                        {t.items.length} aktivitas
                      </span>
                      <span className="block text-[13px] text-[var(--dim)]">
                        {t.startDate
                          ? `${fmtDate(t.startDate)} — ${fmtDate(t.endDate)}`
                          : "Tanggal belum ditentukan"}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Trip detail */}
          <div className="lg:col-span-8">
            {selected ? (
              <TripDetail
                key={selected.id}
                trip={selected}
                onDeleted={() => setSelectedId(null)}
              />
            ) : null}
          </div>
        </div>
      )}

      {/* Saved destinations */}
      <section aria-label="Destinasi tersimpan" className="mt-16 border-t border-[var(--border)] pt-10">
        <h2 className="flex items-center gap-2.5 font-display text-2xl text-[var(--text)]">
          <BookmarkCheck className="h-6 w-6 text-[var(--accent)]" />
          Destinasi tersimpan
        </h2>
        {saved.isPending ? (
          <p className="mt-4 text-sm text-[var(--dim)]">Memuat simpanan…</p>
        ) : savedDests.length === 0 && savedPlaces.length === 0 ? (
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[var(--dim)]">
            Belum ada destinasi yang disimpan. Ketuk ikon penanda pada
            destinasi mana pun untuk menyimpannya di sini — berguna sebagai
            daftar “suatu hari nanti”.
          </p>
        ) : (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {savedDests.map((d) => (
              <button
                key={d.slug}
                type="button"
                onClick={() => go({ kind: "destination", slug: d.slug })}
                className="group overflow-hidden bg-[var(--surface)] text-left"
                aria-label={`Lihat ${d.name}`}
              >
                <span className="block overflow-hidden">
                  <img
                    src={d.image}
                    alt={d.imageAlt}
                    loading="lazy"
                    className="img-zoom aspect-[16/10] w-full object-cover"
                  />
                </span>
                <span className="block p-4">
                  <span className="block font-display text-lg text-[var(--text)]">
                    {d.name}
                  </span>
                  <span className="mt-0.5 block text-[13px] text-[var(--dim)]">
                    {d.region}, {d.country} · {t("estLabel")} {d.budgetEstimate}
                  </span>
                </span>
              </button>
            ))}
            {savedPlaces.map((p) => (
              <button
                key={p.slug}
                type="button"
                onClick={() =>
                  go(
                    p.editorialSlug
                      ? { kind: "destination", slug: p.editorialSlug }
                      : { kind: "place", slug: p.slug },
                  )
                }
                className="group overflow-hidden bg-[var(--surface)] text-left"
                aria-label={`Lihat ${p.name}`}
              >
                <span className="flex aspect-[16/10] w-full flex-col justify-between bg-[var(--forest)] p-4">
                  <span className="meta-sm text-[var(--on-forest-dim)]">
                    {p.countryCode} · {p.country}
                  </span>
                  <span className="font-display text-2xl italic leading-tight text-[var(--on-forest)]">
                    {p.name}
                  </span>
                </span>
                <span className="block p-4">
                  <span className="block font-display text-lg text-[var(--text)]">
                    {p.name}
                  </span>
                  <span className="mt-0.5 block text-[13px] text-[var(--dim)]">
                    {p.region}, {p.country}
                  </span>
                </span>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function CreateTripForm({ onDone }: { onDone: (id: number) => void }) {
  const { toast } = useNav();
  const { t } = useLang();
  const queryClient = useQueryClient();
  const [name, setName] = useState("");
  const [destSlug, setDestSlug] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [budget, setBudget] = useState("");
  const [currency, setCurrency] = useState<string>("IDR");
  const [error, setError] = useState("");

  const pickDestination = (slug: string) => {
    setDestSlug(slug);
    const dest = slug ? destinationBySlug(slug) : undefined;
    if (dest && CURRENCIES.some((c) => c.code === dest.currency)) {
      setCurrency(dest.currency);
    }
  };

  const create = useMutation({
    mutationFn: async () =>
      await api.createTrip({
        name: name.trim(),
        destinationSlug: destSlug || null,
        startDate: startDate || null,
        endDate: endDate || null,
        budgetIdr: budget ? Number(budget) : null,
        budgetCurrency: currency as Parameters<
          typeof api.createTrip
        >[0]["budgetCurrency"],
      }),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["trips"] });
      toast(`Trip “${name.trim()}” dibuat`);
      onDone(res.id);
    },
    onError: (e) =>
      setError(e instanceof Error ? e.message : "Gagal membuat trip"),
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Nama perjalanan wajib diisi.");
      return;
    }
    if (startDate && endDate && endDate < startDate) {
      setError("Tanggal selesai tidak boleh sebelum tanggal mulai.");
      return;
    }
    if (budget && Number(budget) < 0) {
      setError("Budget tidak boleh negatif.");
      return;
    }
    setError("");
    create.mutate();
  };

  return (
    <form
      onSubmit={submit}
      className="mt-8 border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6"
      aria-label="Buat trip baru"
    >
      <h2 className="font-display text-2xl text-[var(--text)]">Trip baru</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="ct-name">
            Nama perjalanan *
          </label>
          <input
            id="ct-name"
            {...FIELDS.createTrip.name}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="mis. Liburan ke Sumba bareng kampus"
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="ct-dest">
            Destinasi utama
          </label>
          <select
            id="ct-dest"
            value={destSlug}
            onChange={(e) => pickDestination(e.target.value)}
            className={inputCls}
          >
            <option value="">— Belum ditentukan —</option>
            {DESTINATIONS.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.name} — {d.country}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor="ct-start">
            Tanggal mulai
          </label>
          <input
            id="ct-start"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="ct-end">
            Tanggal selesai
          </label>
          <input
            id="ct-end"
            type="date"
            value={endDate}
            min={startDate || undefined}
            onChange={(e) => setEndDate(e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="ct-budget">
            Budget perjalanan
          </label>
          <input
            id="ct-budget"
            {...FIELDS.createTrip.budgetIdr}
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="mis. 5000000"
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="ct-currency">
            {t("currencyLabel")}
          </label>
          <select
            id="ct-currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className={inputCls}
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      {error ? (
        <p role="alert" className="mt-4 text-sm font-medium text-[var(--accent-ink)]">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={create.isPending}
        className="mt-5 bg-[var(--forest)] px-5 py-2.5 text-sm font-semibold text-[var(--on-forest)] transition hover:bg-[var(--forest-deep)] disabled:opacity-60"
      >
        {create.isPending ? "Membuat…" : "Buat trip"}
      </button>
    </form>
  );
}

function TripDetail({
  trip,
  onDeleted,
}: {
  trip: Trip;
  onDeleted: () => void;
}) {
  const { toast } = useNav();
  const { lang, t } = useLang();
  const queryClient = useQueryClient();
  const [extraDays, setExtraDays] = useState(0);
  const [editingMeta, setEditingMeta] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [addingDay, setAddingDay] = useState<number | null>(null);
  const [editingItem, setEditingItem] = useState<TripItem | null>(null);

  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: ["trips"] });

  const deleteTrip = useMutation({
    mutationFn: async () => await api.deleteTrip({ id: trip.id }),
    onSuccess: () => {
      invalidate();
      toast(`Trip “${trip.name}” dihapus`);
      onDeleted();
    },
    onError: (e) =>
      toast(e instanceof Error ? e.message : "Gagal menghapus trip"),
  });

  const deleteItem = useMutation({
    mutationFn: async (id: number) => await api.deleteTripItem({ id }),
    onSuccess: () => {
      invalidate();
      toast("Aktivitas dihapus");
    },
    onError: (e) =>
      toast(e instanceof Error ? e.message : "Gagal menghapus aktivitas"),
  });

  const baseDays = useMemo(() => {
    const fromDates = daySpan(trip);
    const fromItems = trip.items.reduce((m, i) => Math.max(m, i.day), 0);
    return Math.max(fromDates, fromItems, 1);
  }, [trip]);
  const totalDays = baseDays + extraDays;
  const dest = trip.destinationSlug
    ? destinationBySlug(trip.destinationSlug)
    : undefined;

  return (
    <div>
      {/* Summary */}
      <div className="bg-[var(--surface)] p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="font-display text-3xl leading-tight text-[var(--text)]">
              {trip.name}
            </h2>
            <p className="mt-1 text-sm text-[var(--dim)]">
              Ringkasan perjalanan
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setEditingMeta((v) => !v)}
              className="inline-flex items-center gap-1.5 border border-[var(--border)] px-3 py-2 text-[13px] font-semibold text-[var(--text)] transition hover:border-[var(--olive)]"
              aria-expanded={editingMeta}
            >
              <Pencil className="h-4 w-4" />
              Edit trip
            </button>
            {confirmDelete ? (
              <span className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => deleteTrip.mutate()}
                  disabled={deleteTrip.isPending}
                  className="bg-[#a03d2a] px-3 py-2 text-[13px] font-semibold text-white disabled:opacity-60"
                >
                  Ya, hapus
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="border border-[var(--border)] px-3 py-2 text-[13px] font-semibold"
                >
                  Batal
                </button>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex items-center gap-1.5 border border-[var(--border)] px-3 py-2 text-[13px] font-semibold text-[#a03d2a] transition hover:border-[#a03d2a]"
                aria-label={`Hapus trip ${trip.name}`}
              >
                <Trash2 className="h-4 w-4" />
                Hapus
              </button>
            )}
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-4 text-sm md:grid-cols-4">
          <div>
            <dt className="flex items-center gap-1.5 text-[var(--dim)]">
              <MapPin className="h-4 w-4 text-[var(--accent)]" /> Destinasi
            </dt>
            <dd className="mt-1 font-semibold text-[var(--text)]">
              {dest ? dest.name : "—"}
            </dd>
          </div>
          <div>
            <dt className="flex items-center gap-1.5 text-[var(--dim)]">
              <CalendarDays className="h-4 w-4 text-[var(--accent)]" /> Tanggal
            </dt>
            <dd className="mt-1 font-semibold text-[var(--text)]">
              {trip.startDate
                ? `${fmtDate(trip.startDate)} — ${fmtDate(trip.endDate)}`
                : "Belum ditentukan"}
            </dd>
          </div>
          <div>
            <dt className="flex items-center gap-1.5 text-[var(--dim)]">
              <Wallet className="h-4 w-4 text-[var(--accent)]" /> Budget
            </dt>
            <dd className="mt-1 font-semibold text-[var(--text)]">
              {trip.budgetIdr != null
                ? formatMoney(trip.budgetIdr, trip.budgetCurrency)
                : "—"}
              <span className="block text-[12px] font-normal text-[var(--dim)]">
                {lang === "id" ? "Dalam " : "In "}
                {trip.budgetCurrency}
                {lang === "id"
                  ? " — estimasi, tanpa konversi"
                  : " — estimate, no conversion"}
                {dest
                  ? ` · ${t("estLabel")} ${dest.name}: ${dest.budgetEstimate}${t("perPerson")}`
                  : ""}
              </span>
            </dd>
          </div>
          <div>
            <dt className="flex items-center gap-1.5 text-[var(--dim)]">
              <Clock3 className="h-4 w-4 text-[var(--accent)]" /> Itinerary
            </dt>
            <dd className="mt-1 font-semibold text-[var(--text)]">
              {totalDays} hari · {trip.items.length} aktivitas
            </dd>
          </div>
        </dl>

        {editingMeta ? (
          <EditTripForm trip={trip} onDone={() => setEditingMeta(false)} />
        ) : null}
        {trip.notes ? (
          <p className="mt-4 border-t border-[var(--border)] pt-4 text-sm leading-relaxed text-[var(--dim)]">
            {trip.notes}
          </p>
        ) : null}
      </div>

      {/* Itinerary by day */}
      <div className="mt-8 space-y-8">
        {Array.from({ length: totalDays }, (_, i) => i + 1).map((day) => {
          const dayItems = trip.items.filter((it) => it.day === day);
          const dayDate =
            trip.startDate != null
              ? (() => {
                  const d = new Date(`${trip.startDate}T00:00:00`);
                  d.setDate(d.getDate() + day - 1);
                  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
                })()
              : null;
          return (
            <section
              key={day}
              aria-label={`Hari ${day}`}
              className="grid gap-4 md:grid-cols-12"
            >
              <div className="md:col-span-3">
                <p className="font-display text-2xl text-[var(--text)]">
                  Hari {day}
                </p>
                {dayDate ? (
                  <p className="mt-0.5 text-sm text-[var(--dim)]">{dayDate}</p>
                ) : null}
                {dest && day === 1 ? (
                  <p className="mt-2 text-[13px] leading-relaxed text-[var(--dim)]">
                    Berbasis di {dest.name} — {dest.bestSeasonNote}
                  </p>
                ) : null}
              </div>
              <div className="md:col-span-9">
                {dayItems.length === 0 ? (
                  <p className="border border-dashed border-[var(--border)] bg-[var(--surface)] px-4 py-4 text-sm text-[var(--dim)]">
                    Belum ada aktivitas di hari ini.
                  </p>
                ) : (
                  <ol className="relative space-y-0 border-l border-[var(--border)]">
                    {dayItems.map((item) => (
                      <li key={item.id} className="relative py-3 pl-6">
                        <span
                          className="absolute -left-[5px] top-5 h-2.5 w-2.5 rounded-full bg-[var(--accent)]"
                          aria-hidden
                        />
                        <div className="flex flex-wrap items-baseline gap-x-3">
                          {item.timeLabel ? (
                            <span className="text-[13px] font-semibold text-[var(--accent-ink)]">
                              {item.timeLabel}
                            </span>
                          ) : null}
                          <span className="font-medium text-[var(--text)]">
                            {item.title}
                          </span>
                          {(() => {
                            const meta = KIND_META[item.kind];
                            const Icon = meta.icon;
                            return (
                              <span className="meta-sm inline-flex items-center gap-1 text-[var(--olive)]">
                                <Icon className="h-3.5 w-3.5" />
                                {t(meta.labelKey)}
                              </span>
                            );
                          })()}
                          {item.place ? (
                            <span className="inline-flex items-center gap-1 text-[13px] text-[var(--dim)]">
                              <MapPin className="h-3.5 w-3.5" />
                              {item.place}
                            </span>
                          ) : null}
                          <span className="ml-auto inline-flex gap-1">
                            <button
                              type="button"
                              aria-label={`Edit aktivitas ${item.title}`}
                              onClick={() => {
                                setEditingItem(item);
                                setAddingDay(null);
                              }}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-[var(--surface-alt)]"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              aria-label={`Hapus aktivitas ${item.title}`}
                              onClick={() => deleteItem.mutate(item.id)}
                              disabled={deleteItem.isPending}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#a03d2a] hover:bg-[var(--surface-alt)] disabled:opacity-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </span>
                        </div>
                        {item.notes ? (
                          <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
                            {item.notes}
                          </p>
                        ) : null}
                      </li>
                    ))}
                  </ol>
                )}

                {editingItem && dayItems.some((i) => i.id === editingItem.id) ? (
                  <ItemForm
                    tripId={trip.id}
                    day={day}
                    item={editingItem}
                    onDone={() => setEditingItem(null)}
                  />
                ) : addingDay === day ? (
                  <ItemForm
                    tripId={trip.id}
                    day={day}
                    onDone={() => setAddingDay(null)}
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setAddingDay(day);
                      setEditingItem(null);
                    }}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-ink)] hover:underline"
                  >
                    <Plus className="h-4 w-4" />
                    Tambah aktivitas hari {day}
                  </button>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => setExtraDays((n) => n + 1)}
        className="mt-8 inline-flex items-center gap-2 border border-dashed border-[var(--olive)] px-4 py-2.5 text-sm font-semibold text-[var(--forest)] transition hover:bg-[var(--surface)]"
      >
        <Plus className="h-4 w-4" />
        Tambah hari {totalDays + 1}
      </button>
    </div>
  );
}

function EditTripForm({
  trip,
  onDone,
}: {
  trip: Trip;
  onDone: () => void;
}) {
  const { toast } = useNav();
  const { t } = useLang();
  const queryClient = useQueryClient();
  const [name, setName] = useState(trip.name);
  const [destSlug, setDestSlug] = useState(trip.destinationSlug ?? "");
  const [startDate, setStartDate] = useState(trip.startDate ?? "");
  const [endDate, setEndDate] = useState(trip.endDate ?? "");
  const [budget, setBudget] = useState(
    trip.budgetIdr != null ? String(trip.budgetIdr) : "",
  );
  const [currency, setCurrency] = useState<string>(trip.budgetCurrency);
  const [notes, setNotes] = useState(trip.notes);
  const [error, setError] = useState("");

  const update = useMutation({
    mutationFn: async () =>
      await api.updateTrip({
        id: trip.id,
        name: name.trim(),
        destinationSlug: destSlug || null,
        startDate: startDate || null,
        endDate: endDate || null,
        budgetIdr: budget ? Number(budget) : null,
        budgetCurrency: currency as Parameters<
          typeof api.updateTrip
        >[0]["budgetCurrency"],
        notes,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trips"] });
      toast("Trip diperbarui");
      onDone();
    },
    onError: (e) =>
      setError(e instanceof Error ? e.message : "Gagal memperbarui trip"),
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Nama perjalanan wajib diisi.");
      return;
    }
    if (startDate && endDate && endDate < startDate) {
      setError("Tanggal selesai tidak boleh sebelum tanggal mulai.");
      return;
    }
    setError("");
    update.mutate();
  };

  return (
    <form
      onSubmit={submit}
      className="mt-5 border-t border-[var(--border)] pt-5"
      aria-label={`Edit trip ${trip.name}`}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="et-name">
            Nama perjalanan *
          </label>
          <input
            id="et-name"
            {...FIELDS.updateTrip.name}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="et-dest">
            Destinasi utama
          </label>
          <select
            id="et-dest"
            value={destSlug}
            onChange={(e) => setDestSlug(e.target.value)}
            className={inputCls}
          >
            <option value="">— Belum ditentukan —</option>
            {DESTINATIONS.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.name} — {d.country}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor="et-start">
            Tanggal mulai
          </label>
          <input
            id="et-start"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="et-end">
            Tanggal selesai
          </label>
          <input
            id="et-end"
            type="date"
            value={endDate}
            min={startDate || undefined}
            onChange={(e) => setEndDate(e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="et-budget">
            Budget perjalanan
          </label>
          <input
            id="et-budget"
            {...FIELDS.updateTrip.budgetIdr}
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="et-currency">
            {t("currencyLabel")}
          </label>
          <select
            id="et-currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className={inputCls}
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor="et-notes">
            Catatan
          </label>
          <input
            id="et-notes"
            {...FIELDS.updateTrip.notes}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="mis. Berangkat bareng 7 orang, patungan villa"
            className={inputCls}
          />
        </div>
      </div>
      {error ? (
        <p role="alert" className="mt-3 text-sm font-medium text-[var(--accent-ink)]">
          {error}
        </p>
      ) : null}
      <div className="mt-4 flex gap-2">
        <button
          type="submit"
          disabled={update.isPending}
          className="bg-[var(--forest)] px-4 py-2.5 text-sm font-semibold text-[var(--on-forest)] disabled:opacity-60"
        >
          {update.isPending ? "Menyimpan…" : "Simpan perubahan"}
        </button>
        <button
          type="button"
          onClick={onDone}
          className="border border-[var(--border)] px-4 py-2.5 text-sm font-semibold"
        >
          Batal
        </button>
      </div>
    </form>
  );
}

function ItemForm({
  tripId,
  day,
  item,
  onDone,
}: {
  tripId: number;
  day: number;
  item?: TripItem;
  onDone: () => void;
}) {
  const { toast } = useNav();
  const { t } = useLang();
  const queryClient = useQueryClient();
  const [title, setTitle] = useState(item?.title ?? "");
  const [kind, setKind] = useState<ItemKind>(item?.kind ?? "activity");
  const [timeLabel, setTimeLabel] = useState(item?.timeLabel ?? "");
  const [place, setPlace] = useState(item?.place ?? "");
  const [notes, setNotes] = useState(item?.notes ?? "");
  const [error, setError] = useState("");

  const save = useMutation({
    mutationFn: async () =>
      item
        ? await api.updateTripItem({
            id: item.id,
            kind,
            title: title.trim(),
            timeLabel: timeLabel.trim(),
            place: place.trim(),
            notes: notes.trim(),
          })
        : await api.addTripItem({
            tripId,
            day,
            kind,
            title: title.trim(),
            timeLabel: timeLabel.trim(),
            place: place.trim(),
            notes: notes.trim(),
          }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trips"] });
      toast(item ? "Aktivitas diperbarui" : "Aktivitas ditambahkan");
      onDone();
    },
    onError: (e) =>
      setError(e instanceof Error ? e.message : "Gagal menyimpan aktivitas"),
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Nama aktivitas wajib diisi.");
      return;
    }
    setError("");
    save.mutate();
  };

  return (
    <form
      onSubmit={submit}
      className="mt-3 border border-[var(--border)] bg-[var(--surface)] p-4"
      aria-label={item ? `Edit aktivitas ${item.title}` : `Tambah aktivitas hari ${day}`}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor={`if-title-${day}-${item?.id ?? "new"}`}>
            Aktivitas *
          </label>
          <input
            id={`if-title-${day}-${item?.id ?? "new"}`}
            {...FIELDS.addTripItem.title}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="mis. Matahari terbit di Penanjakan"
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls} htmlFor={`if-kind-${day}-${item?.id ?? "new"}`}>
            {t("itemKindLabel")}
          </label>
          <select
            id={`if-kind-${day}-${item?.id ?? "new"}`}
            value={kind}
            onChange={(e) => setKind(e.target.value as ItemKind)}
            className={inputCls}
          >
            {ITEM_KINDS.map((k) => (
              <option key={k} value={k}>
                {t(KIND_META[k].labelKey)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor={`if-time-${day}-${item?.id ?? "new"}`}>
            Waktu
          </label>
          <input
            id={`if-time-${day}-${item?.id ?? "new"}`}
            {...FIELDS.addTripItem.timeLabel}
            value={timeLabel}
            onChange={(e) => setTimeLabel(e.target.value)}
            placeholder="mis. 04.30 / Pagi / Sepulang dari pantai"
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls} htmlFor={`if-place-${day}-${item?.id ?? "new"}`}>
            Tempat
          </label>
          <input
            id={`if-place-${day}-${item?.id ?? "new"}`}
            {...FIELDS.addTripItem.place}
            value={place}
            onChange={(e) => setPlace(e.target.value)}
            placeholder="mis. Penanjakan, Bromo"
            className={inputCls}
          />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor={`if-notes-${day}-${item?.id ?? "new"}`}>
            Catatan
          </label>
          <input
            id={`if-notes-${day}-${item?.id ?? "new"}`}
            {...FIELDS.addTripItem.notes}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="mis. Pesan jip sehari sebelumnya"
            className={inputCls}
          />
        </div>
      </div>
      {error ? (
        <p role="alert" className="mt-3 text-sm font-medium text-[var(--accent-ink)]">
          {error}
        </p>
      ) : null}
      <div className="mt-4 flex gap-2">
        <button
          type="submit"
          disabled={save.isPending}
          className="bg-[var(--forest)] px-4 py-2 text-sm font-semibold text-[var(--on-forest)] disabled:opacity-60"
        >
          {save.isPending ? "Menyimpan…" : item ? "Simpan" : "Tambahkan"}
        </button>
        <button
          type="button"
          onClick={onDone}
          className="border border-[var(--border)] px-4 py-2 text-sm font-semibold"
        >
          Batal
        </button>
      </div>
    </form>
  );
}
