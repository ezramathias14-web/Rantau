// RANTAU language support: Indonesian is the default voice of the
// publication; English is a full UI alternative. Editorial long-form
// content (destination essays, stories) is authored in Indonesian; all
// interface chrome — navigation, buttons, labels, forms, search, footer —
// switches with the toggle in the header.

import {
createContext,
useContext,
useEffect,
useState,
type ReactNode,
} from "react";

export type Lang = "id" | "en";

const DICT = {
  // Navigation & chrome
  navExplore: { id: "Jelajahi", en: "Explore" },
  navDestinations: { id: "Destinasi", en: "Destinations" },
  navStories: { id: "Cerita Perjalanan", en: "Travel Stories" },
  navTrips: { id: "Trip Saya", en: "My Trips" },
  navHome: { id: "Beranda", en: "Home" },
  exploreNow: { id: "Jelajahi Sekarang", en: "Explore Now" },
  tagline: { id: "Find your own way out", en: "Find your own way out" },
  searchAria: { id: "Cari destinasi", en: "Search destinations" },
  openMenu: { id: "Buka menu", en: "Open menu" },
  closeMenu: { id: "Tutup menu", en: "Close menu" },
  backHome: { id: "RANTAU — kembali ke beranda", en: "RANTAU — back to home" },
  mainNav: { id: "Navigasi utama", en: "Main navigation" },
  mobileNav: { id: "Menu seluler", en: "Mobile menu" },
  langLabel: { id: "Bahasa", en: "Language" },

  // Search overlay
  searchTitle: { id: "Cari destinasi", en: "Search destinations" },
  searchPlaceholderBig: { id: "Ketik nama tempat…", en: "Type a place name…" },
  searchNoResult: {
    id: "Tidak ada destinasi yang cocok. Tekan Enter untuk melihat hasil pencarian lengkap, atau coba kata lain.",
    en: "No destination matches. Press Enter to see the full search results, or try another word.",
  },
  popularDestinations: { id: "Destinasi populer", en: "Popular destinations" },
  closeSearch: { id: "Tutup pencarian", en: "Close search" },
  searchDialog: { id: "Pencarian destinasi", en: "Destination search" },
  estDays: { id: "hari", en: "days" },

  // Hero
  heroKicker: {
    id: "Jurnal perjalanan dunia · Edisi 2026",
    en: "A world travel journal · 2026 edition",
  },
  heroSub: {
    id: "Temukan tempat-tempat paling luar biasa di dunia, perjalanan yang tak terduga, dan cerita yang layak ditempuh.",
    en: "Discover the world's extraordinary places, unexpected journeys, and stories worth traveling for.",
  },
  heroSearchPlaceholder: {
    id: "Mau pergi ke mana berikutnya?",
    en: "Where do you want to go next?",
  },
  heroSearchBtn: { id: "Cari", en: "Search" },
  heroExploreBtn: { id: "Jelajahi Destinasi", en: "Explore Destinations" },
  trending: { id: "Sedang dicari:", en: "Trending:" },
  heroPhotoOf: { id: "Foto", en: "Photo" },

  // Home sections
  featuredTitle: { id: "Destinasi Pilihan", en: "Featured Destinations" },
  featuredNote: {
    id: "Pilihan editor dari enam benua — dari kepulauan karst di Pasifik sampai punggungan Dolomites. Setiap destinasi dilengkapi panduan lengkap: highlight, aktivitas, budaya, tips, dan estimasi budget yang jujur.",
    en: "Editors' picks from six continents — from karst archipelagos in the Pacific to the ridgelines of the Dolomites. Every destination comes with a full guide: highlights, activities, culture, tips, and honest budget estimates.",
  },
  allDestinations: { id: "Semua destinasi", en: "All destinations" },
  continentsTitle: { id: "Jelajahi berdasarkan Benua", en: "Explore by Continent" },
  continentsNote: {
    id: "Dunia terlalu besar untuk satu daftar. Mulai dari benua — lalu biarkan rasa penasaran yang memilih sisanya.",
    en: "The world is too big for one list. Start with a continent — then let curiosity choose the rest.",
  },
  destinationsCount: { id: "destinasi", en: "destinations" },
  countriesCount: { id: "negara", en: "countries" },
  experienceTitle: { id: "Jelajahi berdasarkan Pengalaman", en: "Explore by Experience" },
  experienceNote: {
    id: "Mulai bukan dari peta, melainkan dari perasaan yang ingin kamu bawa pulang.",
    en: "Start not from a map, but from the feeling you want to bring home.",
  },
  storiesTitle: { id: "Cerita Perjalanan", en: "Travel Stories" },
  storiesNote: {
    id: "Catatan lapangan dari perjalanan sungguhan — ditulis pelan-pelan, seperti perjalanannya.",
    en: "Field notes from real journeys — written slowly, like the journeys themselves.",
  },
  allStories: { id: "Semua cerita", en: "All stories" },
  inspirationTitle: { id: "Inspirasi Perjalanan", en: "Travel Inspiration" },
  inspirationNote: {
    id: "Belum tahu mau ke mana? Mulai dari batas yang kamu punya — budget, waktu, atau musim.",
    en: "Not sure where to go? Start from the limits you have — budget, time, or season.",
  },
  byBudget: { id: "Berdasarkan budget", en: "By budget" },
  byDuration: { id: "Berdasarkan durasi", en: "By duration" },
  bySeason: { id: "Berdasarkan musim", en: "By season" },
  readMinutes: { id: "menit", en: "min read" },
  byAuthor: { id: "oleh", en: "by" },

  // Explore
  exploreKicker: { id: "Jelajahi Dunia", en: "Explore the World" },
  exploreTitle: { id: "Ke mana berikutnya?", en: "Where to next?" },
  exploreIntro: {
    id: "Empat puluh lima destinasi pilihan dengan panduan lengkap, ditambah indeks global berisi ratusan kota, pulau, pegunungan, dan landmark dari lebih dari seratus negara. Saring berdasarkan benua, negara, musim, budget, tipe perjalanan, dan durasi — atau temukan lewat peta dunia dan pencarian.",
    en: "Forty-five featured destinations with full guides, plus a global index of hundreds of cities, islands, mountains, and landmarks from over a hundred countries. Filter by continent, country, season, budget, travel style, and duration — or discover them on the world map and through search.",
  },
  exploreSearchPlaceholder: {
    id: "Cari nama destinasi, negara, kota, atau kata kunci…",
    en: "Search a destination, country, city, or keyword…",
  },
  clearSearch: { id: "Hapus pencarian", en: "Clear search" },
  fContinent: { id: "Benua", en: "Continent" },
  fCountry: { id: "Negara", en: "Country" },
  fType: { id: "Tipe perjalanan", en: "Travel style" },
  fBudget: { id: "Budget", en: "Budget" },
  fDuration: { id: "Durasi", en: "Duration" },
  fSeason: { id: "Musim / bulan", en: "Season / month" },
  all: { id: "Semua", en: "All" },
  allTypes: { id: "Semua tipe", en: "All styles" },
  allCountries: { id: "Semua negara", en: "All countries" },
  anyMonth: { id: "Bulan apa pun", en: "Any month" },
  budgetAny: { id: "Semua", en: "Any" },
  budgetLow: { id: "Hemat", en: "Budget" },
  budgetMid: { id: "Menengah", en: "Mid-range" },
  budgetHigh: { id: "Premium", en: "Premium" },
  durAny: { id: "Bebas", en: "Any" },
  durShort: { id: "2–3 hari", en: "2–3 days" },
  durMedium: { id: "4–5 hari", en: "4–5 days" },
  durLong: { id: "5+ hari", en: "5+ days" },
  sortLabel: { id: "Urutkan", en: "Sort" },
  sortRecommended: { id: "Rekomendasi editor", en: "Editor's picks" },
  sortPopular: { id: "Paling populer", en: "Most popular" },
  sortBudgetAsc: { id: "Budget terendah", en: "Lowest budget" },
  sortBudgetDesc: { id: "Budget tertinggi", en: "Highest budget" },
  foundSuffix: { id: "destinasi ditemukan", en: "destinations found" },
  resetFilters: { id: "Atur ulang filter", en: "Reset filters" },
  emptyTitle: { id: "Tidak ada destinasi yang cocok", en: "No destinations match" },
  emptyText: {
    id: "Kombinasi filtermu terlalu sempit. Coba longgarkan satu-dua filter — atau jelajahi semua destinasi tanpa filter.",
    en: "Your filter combination is too narrow. Loosen one or two filters — or browse all destinations unfiltered.",
  },
  seeAll: { id: "Lihat semua destinasi", en: "See all destinations" },
  viewList: { id: "Daftar", en: "List" },
  viewMap: { id: "Peta", en: "Map" },
  viewToggle: { id: "Tampilan hasil", en: "Results view" },
  collectionsTitle: { id: "Koleksi editor", en: "Editorial collections" },
  collectionsNote: {
    id: "Daftar tematik yang disusun seperti bab dalam majalah — bukan sekadar filter.",
    en: "Thematic lists composed like magazine chapters — not just another filter.",
  },
  mapHint: {
    id: "Pilih penanda di peta untuk melihat destinasi, atau pilih dari daftar di samping.",
    en: "Select a marker on the map to preview a destination, or pick from the list beside it.",
  },
  mapUnavailable: {
    id: "Peta tidak dapat dimuat di perangkat ini — daftar destinasi tetap lengkap di bawah.",
    en: "The map could not load on this device — the full destination list is below.",
  },
  openGuide: { id: "Baca panduan", en: "Read the guide" },
  trendingLabel: { id: "Trending Destinations", en: "Trending Destinations" },
  globalResultsTitle: { id: "Hasil dari Indeks Global", en: "From the Global Index" },
  globalResultsNote: {
    id: "Indeks global RANTAU mencatat ratusan kota, pulau, pegunungan, taman nasional, dan landmark di seluruh dunia. Yang bertanda “Panduan lengkap” memiliki panduan editorial penuh; sisanya adalah catatan indeks dengan data lokasi terverifikasi.",
    en: "RANTAU's global index records hundreds of cities, islands, mountains, national parks, and landmarks worldwide. Entries marked “Full guide” have a complete editorial guide; the rest are index records with verified location data.",
  },
  loadMore: { id: "Muat lebih banyak", en: "Load more" },
  searchingDb: { id: "Mencari di database…", en: "Searching the database…" },
  searchDbError: {
    id: "Pencarian database tidak merespons — hasil di bawah berasal dari indeks lokal dengan data yang sama.",
    en: "The database search did not respond — results below come from the local index with the same data.",
  },
  dbSourceNote: {
    id: "Hasil pencarian database (SQLite · FTS5)",
    en: "Database search results (SQLite · FTS5)",
  },
  browseCountriesTitle: { id: "Jelajahi berdasarkan Negara", en: "Browse by Country" },
  browseCountriesNote: {
    id: "Setiap negara dalam indeks global, dengan ibu kota dan jumlah destinasi yang tercatat. Pilih negara untuk melihat semua tempat di dalamnya.",
    en: "Every country in the global index, with its capital and number of recorded destinations. Pick a country to see every place in it.",
  },
  capitalLabel: { id: "Ibu kota", en: "Capital" },
  fullGuideBadge: { id: "Panduan lengkap", en: "Full guide" },
  indexRecordBadge: { id: "Catatan indeks", en: "Index record" },
  seeAllResults: { id: "Lihat semua hasil", en: "See all results" },
  inCountry: { id: "di", en: "in" },

  // Destinations index
  destKicker: { id: "Daftar Destinasi", en: "Destination Index" },
  destIntro: {
    id: "Indeks lengkap semua destinasi yang kami liput — dikelompokkan per benua, dari yang paling sering dikunjungi sampai yang paling jarang terdengar. Pilih satu untuk membaca panduan lengkapnya.",
    en: "The complete index of every destination we cover — grouped by continent, from the most visited to the least heard of. Pick one to read its full guide.",
  },
  destPopular: { id: "Paling populer", en: "Most popular" },
  destJumpTo: { id: "Lompat ke benua", en: "Jump to a continent" },
  perPerson: { id: "/ orang", en: "/ person" },
  estLabel: { id: "Est.", en: "Est." },

  // Detail
  backToAll: { id: "Semua destinasi", en: "All destinations" },
  factBudget: { id: "Estimasi budget", en: "Estimated budget" },
  factDuration: { id: "Durasi ideal", en: "Ideal duration" },
  factBestTime: { id: "Waktu terbaik", en: "Best time" },
  factTier: { id: "Kategori budget", en: "Budget tier" },
  factCurrency: { id: "Mata uang lokal", en: "Local currency" },
  factTimezone: { id: "Zona waktu", en: "Time zone" },
  addToTrip: { id: "Add to My Trip", en: "Add to My Trip" },
  highlightsTitle: { id: "Yang tidak boleh dilewatkan", en: "Not to be missed" },
  activitiesTitle: { id: "Aktivitas", en: "Things to do" },
  galleryTitle: { id: "Galeri", en: "Gallery" },
  cultureTitle: { id: "Budaya & kehidupan lokal", en: "Culture & local life" },
  staysTitle: { id: "Contoh penginapan", en: "Where to stay — examples" },
  foodsTitle: { id: "Yang wajib dicoba", en: "What to taste" },
  staysDisclaimer: {
    id: "Contoh tipe penginapan dan kisaran harga untuk perencanaan — bukan daftar ketersediaan real-time.",
    en: "Example stay types and price ranges for planning — not a real-time availability listing.",
  },
  locationTitle: { id: "Lokasi", en: "Location" },
  openMaps: { id: "Buka di Google Maps", en: "Open in Google Maps" },
  gettingThereLabel: { id: "Menuju ke sana: ", en: "Getting there: " },
  whenTitle: { id: "Kapan berkunjung", en: "When to go" },
  budgetOverall: { id: "Estimasi budget keseluruhan", en: "Overall budget estimate" },
  budgetDisclaimer: {
    id: "Estimasi editorial untuk perencanaan, bukan harga pasti atau data real-time.",
    en: "An editorial estimate for planning, not a fixed price or real-time data.",
  },
  tipsTitle: { id: "Tips dari lapangan", en: "Field tips" },
  relatedStoryTitle: { id: "Baca ceritanya", en: "Read the story" },
  nearbyTitle: { id: "Destinasi lain di kawasan ini", en: "More in this region" },
  continueReading: { id: "Lanjutkan menjelajah", en: "Keep exploring" },
  notFoundTitle: { id: "Destinasi tidak ditemukan", en: "Destination not found" },
  notFoundText: {
    id: "Tautan ini tidak mengarah ke destinasi mana pun di katalog kami.",
    en: "This link does not lead to any destination in our catalog.",
  },
  exploreOthers: { id: "Jelajahi destinasi lain", en: "Explore other destinations" },

  // Trips
  tripsKicker: { id: "Trip Saya", en: "My Trips" },
  tripsTitle: { id: "Rencana perjalananmu", en: "Your travel plans" },
  newTrip: { id: "Trip baru", en: "New trip" },
  closeForm: { id: "Tutup formulir", en: "Close form" },
  yourTrips: { id: "Trip kamu", en: "Your trips" },
  currencyLabel: { id: "Mata uang budget", en: "Budget currency" },
  itemKindActivity: { id: "Aktivitas", en: "Activity" },
  itemKindTransport: { id: "Transportasi", en: "Transport" },
  itemKindStay: { id: "Menginap", en: "Stay" },
  itemKindFood: { id: "Kuliner", en: "Food" },
  itemKindLabel: { id: "Jenis", en: "Type" },
  multiCountryNote: {
    id: "Satu trip bisa lintas negara — tambahkan destinasi lain dari halaman detailnya, dan catat perpindahan antar kota sebagai aktivitas transportasi.",
    en: "One trip can span countries — add other destinations from their detail pages, and record moves between cities as transport activities.",
  },

  // Footer
  footerAbout: {
    id: "Jurnal perjalanan independen tentang dunia — panduan destinasi yang ditulis dari lapangan, cerita perjalanan, dan perencana perjalanan sederhana untuk menyusunnya jadi nyata.",
    en: "An independent travel journal of the world — destination guides written from the field, travel stories, and a simple trip planner to make them real.",
  },
  footerExplore: { id: "Jelajahi", en: "Explore" },
  footerDestinations: { id: "Destinasi", en: "Destinations" },
  newsletterTitle: { id: "Surat dari perjalanan", en: "Letters from the road" },
  newsletterText: {
    id: "Satu email sebulan: destinasi baru, cerita terbaru, dan catatan musim terbaik. Tanpa spam.",
    en: "One email a month: new destinations, the latest stories, and best-season notes. No spam.",
  },
  newsletterBtn: { id: "Daftar", en: "Subscribe" },
  newsletterThanks: {
    id: "Terima kasih — kamu sudah terdaftar. Sampai jumpa di edisi berikutnya.",
    en: "Thank you — you're subscribed. See you in the next edition.",
  },
  newsletterAlready: {
    id: "Email ini sudah terdaftar sebelumnya. Kamu tetap akan menerima edisi berikutnya.",
    en: "This email was already subscribed. You'll still receive the next edition.",
  },
  newsletterInvalid: {
    id: "Masukkan alamat email yang valid.",
    en: "Please enter a valid email address.",
  },
  newsletterFail: {
    id: "Gagal berlangganan, coba lagi",
    en: "Subscription failed, please try again",
  },
  newsletterEmailLabel: {
    id: "Alamat email untuk newsletter",
    en: "Email address for the newsletter",
  },
  footerRights: {
    id: "© 2026 RANTAU — Jurnal perjalanan dunia.",
    en: "© 2026 RANTAU — A world travel journal.",
  },
  footerEstimate: {
    id: "Estimasi budget bersifat editorial untuk perencanaan; harga di lapangan dapat berubah.",
    en: "Budget figures are editorial estimates for planning; prices on the ground may change.",
  },
  statDestinations: { id: "destinasi", en: "destinations" },
  statCountries: { id: "negara", en: "countries" },
  statGuides: { id: "Panduan lapangan", en: "Field guides" },
} as const;

export type DictKey = keyof typeof DICT;

export const MONTHS: Record<Lang, string[]> = {
  id: [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember",
  ],
  en: [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ],
};

interface LangApi {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: DictKey) => string;
}

const LangContext = createContext<LangApi>({
  lang: "id",
  setLang: () => {},
  t: (key) => DICT[key].id,
});

export const useLang = () => useContext(LangContext);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return window.localStorage.getItem("rantau-lang") === "en"
        ? "en"
        : "id";
    } catch {
      return "id";
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem("rantau-lang", lang);
    } catch {
      // storage unavailable; language simply won't persist
    }
    document.documentElement.lang = lang === "id" ? "id" : "en";
  }, [lang]);

  const setLang = (l: Lang) => setLangState(l);
  const t = (key: DictKey) => DICT[key][lang];

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

/** Format decimal coordinates the editorial way: 46.5560° N, 11.7520° E. */
export function formatCoords(lat: number, lng: number): string {
  const la = `${Math.abs(lat).toFixed(4)}° ${lat >= 0 ? "N" : "S"}`;
  const lo = `${Math.abs(lng).toFixed(4)}° ${lng >= 0 ? "E" : "W"}`;
  return `${la} · ${lo}`;
}
