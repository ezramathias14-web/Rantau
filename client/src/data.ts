// RANTAU editorial catalog — fixed content authored for this publication.
// Budget figures are editorial estimates for planning, always labeled as
// "estimasi" in the UI; stays and food picks are examples ("contoh"), not
// live listings. Nothing here claims real-time prices or availability.

import heroImg from "./assets/hero.jpg";
import rajaAmpatImg from "./assets/raja-ampat.jpg";
import labuanBajoImg from "./assets/labuan-bajo.jpg";
import bromoImg from "./assets/bromo.jpg";
import ubudImg from "./assets/ubud.webp";
import wakatobiImg from "./assets/wakatobi.jpg";
import yogyakartaImg from "./assets/yogyakarta.webp";
import sumbaImg from "./assets/sumba.webp";
import torajaImg from "./assets/toraja.jpg";
import expBeachImg from "./assets/exp-beach.webp";
import expMountainImg from "./assets/exp-mountain.jpg";
import expCulturalImg from "./assets/exp-cultural.webp";
import expHiddenImg from "./assets/exp-hidden.jpg";
import expNatureImg from "./assets/exp-nature.jpg";
import expFoodImg from "./assets/exp-food.webp";
import komodoImg from "./assets/komodo.jpg";
import luwakImg from "./assets/luwak.jpg";
import kyotoImg from "./assets/kyoto.jpg";
import seoulImg from "./assets/seoul.jpg";
import halongImg from "./assets/halong.jpg";
import dolomitesImg from "./assets/dolomites.jpg";
import zermattImg from "./assets/zermatt.jpg";
import santoriniImg from "./assets/santorini.jpg";
import lofotenImg from "./assets/lofoten.jpg";
import icelandImg from "./assets/iceland.jpg";
import marrakechImg from "./assets/marrakech.jpg";
import capetownImg from "./assets/capetown.jpg";
import banffImg from "./assets/banff.jpg";
import machuPicchuImg from "./assets/machu-picchu.jpg";
import patagoniaImg from "./assets/patagonia.jpg";
import queenstownImg from "./assets/queenstown.jpg";
import chiangMaiImg from "./assets/chiang-mai.jpg";
import palawanImg from "./assets/palawan.jpg";
import jaipurImg from "./assets/jaipur.jpg";
import pokharaImg from "./assets/pokhara.jpg";
import singaporeImg from "./assets/singapore.jpg";
import zhangjiajieImg from "./assets/zhangjiajie.jpg";
import parisImg from "./assets/paris.jpg";
import edinburghImg from "./assets/edinburgh.jpg";
import lisbonImg from "./assets/lisbon.jpg";
import amsterdamImg from "./assets/amsterdam.jpg";
import barcelonaImg from "./assets/barcelona.jpg";
import cairoImg from "./assets/cairo.jpg";
import serengetiImg from "./assets/serengeti.jpg";
import maasaiMaraImg from "./assets/maasai-mara.jpg";
import sossusvleiImg from "./assets/sossusvlei.jpg";
import grandCanyonImg from "./assets/grand-canyon.jpg";
import oaxacaImg from "./assets/oaxaca.jpg";
import arenalImg from "./assets/arenal.jpg";
import rioImg from "./assets/rio.jpg";
import peritoMorenoImg from "./assets/perito-moreno.jpg";
import cartagenaImg from "./assets/cartagena.jpg";
import greatBarrierReefImg from "./assets/great-barrier-reef.jpg";
import fijiImg from "./assets/fiji.jpg";
import worldMapImg from "./assets/world-map.jpg";

export const WORLD_MAP_IMAGE = worldMapImg;

export const HERO_IMAGE = heroImg;

export type ExperienceKey =
  | "beach"
  | "mountain"
  | "culture"
  | "hidden"
  | "nature"
  | "food";

export interface Highlight {
  title: string;
  text: string;
}

export interface StayPick {
  name: string;
  kind: string;
  note: string;
  priceLabel: string;
}

export interface FoodPick {
  name: string;
  note: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export type ContinentKey =
  | "asia"
  | "europe"
  | "africa"
  | "north-america"
  | "south-america"
  | "oceania";

export type CollectionKey =
  | "islands"
  | "quiet-europe"
  | "off-trail"
  | "asia-local"
  | "mountains"
  | "slow";

export interface Destination {
  slug: string;
  name: string;
  region: string; // display label, e.g. "Papua Barat Daya"
  area: string; // filter group
  country: string; // e.g. "Indonesia", "Italia"
  iso: string; // ISO 3166-1 alpha-2, e.g. "ID"
  continent: ContinentKey;
  currency: string; // ISO 4217 code, e.g. "IDR", "EUR", "JPY"
  timezone: string; // display label, e.g. "WITA · UTC+8"
  bestMonths: number[]; // 1–12, months inside the best season
  collections: CollectionKey[];
  cultureNote: string; // local culture, one short paragraph
  tagline: string;
  description: string[];
  image: string;
  imageAlt: string;
  experiences: ExperienceKey[];
  budgetTier: 1 | 2 | 3;
  budgetEstimate: string;
  budgetNote: string;
  daysMin: number;
  daysMax: number;
  popularity: number; // editorial score for sorting
  bestSeason: string;
  bestSeasonNote: string;
  gettingThere: string;
  lat: number;
  lng: number;
  highlights: Highlight[];
  activities: string[];
  tips: string[];
  stays: StayPick[];
  foods: FoodPick[];
  gallery: GalleryImage[];
}

export const AREAS = ["Bali", "Jawa", "Nusa Tenggara", "Sulawesi", "Papua"] as const;

export const EXPERIENCES: {
  key: ExperienceKey;
  title: string;
  blurb: string;
  image: string;
  imageAlt: string;
}[] = [
  {
    key: "beach",
    title: "Beach Escape",
    blurb:
      "Pasir yang belum ramai, air sebening kaca, dan hari-hari yang berjalan tanpa jadwal.",
    image: expBeachImg,
    imageAlt: "Pantai Diamond Beach di Nusa Penida dengan tebing kapur dan air toska",
  },
  {
    key: "mountain",
    title: "Mountain Adventure",
    blurb:
      "Jalur pendakian, kaldera berasap, dan matahari terbit yang layak diperjuangkan sejak dini hari.",
    image: expMountainImg,
    imageAlt: "Pendaki memandang Danau Segara Anak dari bibir kaldera Rinjani",
  },
  {
    key: "culture",
    title: "Cultural Journey",
    blurb:
      "Upacara, rumah adat, dan kota-kota yang menjaga ceritanya selama berabad-abad.",
    image: expCulturalImg,
    imageAlt: "Keluarga Bali membawa sesaji dalam upacara di depan gerbang pura",
  },
  {
    key: "hidden",
    title: "Hidden Gems",
    blurb:
      "Tempat-tempat yang belum masuk brosur — jauh, sunyi, dan justru karena itu berkesan.",
    image: expHiddenImg,
    imageAlt: "Air terjun tersembunyi di ngarai hutan yang rimbun",
  },
  {
    key: "nature",
    title: "Nature Retreat",
    blurb:
      "Menginap di tengah hutan, bangun oleh suara sungai, dan tidak mengejar apa-apa.",
    image: expNatureImg,
    imageAlt: "Paviliun bambu terbuka di atas aliran sungai di hutan Ubud",
  },
  {
    key: "food",
    title: "Food & Local Life",
    blurb:
      "Angkringan tengah malam, pasar pagi, dan resep yang diwariskan tanpa pernah ditulis.",
    image: expFoodImg,
    imageAlt: "Suasana kuliner malam Yogyakarta dengan gerobak angkringan yang terang",
  },
];

export const EXPERIENCE_LABELS: Record<ExperienceKey, string> = {
  beach: "Beach Escape",
  mountain: "Mountain Adventure",
  culture: "Cultural Journey",
  hidden: "Hidden Gems",
  nature: "Nature Retreat",
  food: "Food & Local Life",
};

type BaseDestination = Omit<
  Destination,
  | "country"
  | "iso"
  | "continent"
  | "currency"
  | "timezone"
  | "bestMonths"
  | "collections"
  | "cultureNote"
>;

const BASE_DESTINATIONS: BaseDestination[] = [
  {
    slug: "raja-ampat",
    name: "Raja Ampat",
    region: "Papua Barat Daya",
    area: "Papua",
    tagline: "Kepulauan karst di ujung timur, tempat laut terasa belum selesai diciptakan.",
    description: [
      "Raja Ampat adalah kepulauan di lepas pantai barat laut Papua — lebih dari 1.500 pulau kecil, atol, dan gosong pasir yang tersebar di pertemuan Samudra Pasifik dan Laut Seram. Di titik pandang Piaynemo dan Wayag, gugusan karst berbalut hutan tampak mengapung di atas air yang berubah warna dari pirus ke biru tua dalam hitungan meter.",
      "Di bawah permukaan, kawasan ini dikenal sebagai salah satu perairan dengan keanekaragaman hayati laut terkaya di dunia. Sebagian besar pengunjung tinggal di homestay milik warga di pulau-pulau seperti Kri, Gam, dan Arborek, dan hari-hari berjalan mengikuti pasang surut: snorkeling pagi, tidur siang, dan matahari terbenam dari dermaga kayu.",
    ],
    image: heroImg,
    imageAlt: "Pemandangan udara gugusan pulau karst Raja Ampat dengan air toska",
    experiences: ["beach", "nature", "hidden"],
    budgetTier: 3,
    budgetEstimate: "Rp8–15 jt",
    budgetNote: "per orang untuk 5 hari, termasuk penerbangan ke Sorong dan kapal ke pulau",
    daysMin: 4,
    daysMax: 6,
    popularity: 98,
    bestSeason: "Oktober – April",
    bestSeasonNote:
      "Laut paling tenang dan jarak pandang bawah air terbaik. Di luar musim ini angin selatan membuat penyeberangan lebih berombak.",
    gettingThere:
      "Terbang ke Sorong (SOQ), lanjut kapal cepat sekitar 2 jam ke Waisai, lalu perahu ke pulau tempat menginap. Sebagian besar homestay menjemput di pelabuhan.",
    lat: -0.4312,
    lng: 130.8285,
    highlights: [
      {
        title: "Piaynemo",
        text: "Titik pandang di atas gugusan karst berbentuk bintang — foto paling ikonik dari Raja Ampat, dicapai lewat tangga kayu singkat.",
      },
      {
        title: "Desa Arborek",
        text: "Desa kecil di pulau mungil dengan dermaga yang dikelilingi kawanan ikan; pusat kerajinan anyaman warga.",
      },
      {
        title: "Teluk Kabui",
        text: "Labirin pulau karst yang tenang, cocok dijelajahi dengan kayak menyusuri hutan bakau dan gua laut.",
      },
      {
        title: "Manta Sandy",
        text: "Gosong pasir dangkal tempat pari manta datang membersihkan diri — bisa diamati sambil snorkeling.",
      },
    ],
    activities: [
      "Snorkeling di terumbu sekitar Pulau Kri dan Gam",
      "Mendaki titik pandang Piaynemo dan Wayag",
      "Berkayak di Teluk Kabui",
      "Mengamati burung cenderawasih di Desa Sawinggrai",
      "Menjelajah desa dan homestay di Arborek",
    ],
    tips: [
      "Bawa uang tunai secukupnya — ATM hanya ada di Waisai dan sinyal di pulau terbatas.",
      "Siapkan dry bag; penyeberangan antar pulau hampir selalu basah oleh cipratan.",
      "Hormati aturan kawasan konservasi dan jangan menyentuh karang atau biota laut.",
      "Pesan homestay jauh-jauh hari pada musim puncak (Desember–Januari).",
    ],
    stays: [
      {
        name: "Homestay keluarga di Pulau Kri",
        kind: "Homestay tepi pantai",
        note: "Bungalo kayu sederhana di atas pasir, makan tiga kali sehari dari dapur keluarga.",
        priceLabel: "Contoh kisaran: Rp350–600 rb/malam termasuk makan",
      },
      {
        name: "Eco-resort di Pulau Gam",
        kind: "Resor ramah lingkungan",
        note: "Bungalo di atas air dengan pusat selam kecil dan dermaga pribadi.",
        priceLabel: "Contoh kisaran: Rp1,5–3 jt/malam",
      },
    ],
    foods: [
      {
        name: "Ikan bakar dan papeda",
        note: "Ikan segar tangkapan hari itu dibakar sederhana, disantap dengan papeda dan kuah kuning.",
      },
      {
        name: "Sagu dan keladi bakar",
        note: "Makanan pokok lokal yang biasa disajikan homestay sebagai pendamping lauk laut.",
      },
    ],
    gallery: [
      {
        src: heroImg,
        alt: "Gugusan pulau karst Raja Ampat dari udara",
        caption: "Gugusan karst Wayag dan sekitarnya dari udara",
      },
      {
        src: rajaAmpatImg,
        alt: "Pulau-pulau karst Raja Ampat dengan terumbu dangkal berwarna toska",
        caption: "Terumbu dangkal mengelilingi setiap pulau karst",
      },
      {
        src: wakatobiImg,
        alt: "Penyelam di dinding karang penuh kipas laut",
        caption: "Dinding karang dan kipas laut di perairan Raja Ampat",
      },
    ],
  },
  {
    slug: "labuan-bajo",
    name: "Labuan Bajo",
    region: "Nusa Tenggara Timur",
    area: "Nusa Tenggara",
    tagline: "Kota pelabuhan kecil yang menjadi pintu gerbang ke dunia komodo.",
    description: [
      "Labuan Bajo dulunya kota nelayan yang sepi di ujung barat Pulau Flores. Kini dermaganya dipenuhi kapal pinisi yang setiap pagi berlayar ke Taman Nasional Komodo — taman laut yang melindungi komodo, pari manta, dan beberapa pantai terbaik di Indonesia.",
      "Kotanya sendiri cukup dijelajahi dalam sehari: pasar ikan di sore hari, deretan kafe menghadap pelabuhan, dan bukit-bukit kering yang berubah keemasan menjelang matahari terbenam. Sisanya adalah urusan laut — berlayar dari pulau ke pulau selama dua sampai empat hari.",
    ],
    image: labuanBajoImg,
    imageAlt: "Pantai Pink di Pulau Komodo dengan pasir kemerahan dan air jernih",
    experiences: ["beach", "nature"],
    budgetTier: 3,
    budgetEstimate: "Rp6–12 jt",
    budgetNote: "per orang untuk 4 hari, termasuk open trip berlayar 3 hari 2 malam",
    daysMin: 3,
    daysMax: 5,
    popularity: 95,
    bestSeason: "April – Juni & September – November",
    bestSeasonNote:
      "Laut tenang dan langit cerah. Juli–Agustus paling ramai; Januari–Februari berisiko gelombang tinggi.",
    gettingThere:
      "Penerbangan langsung dari Jakarta, Bali, dan Surabaya ke Bandara Komodo (LBJ). Pelabuhan dan pusat kota hanya 10–15 menit dari bandara.",
    lat: -8.4969,
    lng: 119.8877,
    highlights: [
      {
        title: "Pulau Padar",
        text: "Pendakian singkat ke punggungan dengan pemandangan tiga teluk berbentuk sabit dalam tiga warna pasir berbeda.",
      },
      {
        title: "Pantai Pink",
        text: "Salah satu dari sedikit pantai berpasir merah muda di dunia, dari serpihan karang merah yang hancur.",
      },
      {
        title: "Pulau Rinca & Komodo",
        text: "Trek bersama ranger untuk melihat komodo di habitat aslinya — savana kering dan hutan lontar.",
      },
      {
        title: "Manta Point",
        text: "Arus kaya plankton tempat pari manta berkumpul; snorkeling di sini sering jadi momen terbaik perjalanan.",
      },
    ],
    activities: [
      "Berlayar 3 hari 2 malam dengan kapal pinisi",
      "Trek melihat komodo bersama ranger",
      "Snorkeling di Manta Point dan Taka Makassar",
      "Mendaki Pulau Padar saat matahari terbit",
      "Menikmati senja dari Bukit Amelia atau dermaga kota",
    ],
    tips: [
      "Bandingkan operator kapal dengan teliti — periksa kapasitas, kabin, dan apa saja yang termasuk sebelum membayar.",
      "Bawa tabir surya ramah karang dan pakaian renang cadangan; hampir semua hari adalah hari basah.",
      "Komodo hanya boleh didekati bersama ranger — ikuti jarak aman yang diarahkan.",
      "Sisihkan satu hari cadangan; jadwal kapal bisa bergeser karena cuaca.",
    ],
    stays: [
      {
        name: "Kabin kapal pinisi (open trip)",
        kind: "Menginap di kapal",
        note: "Cara paling masuk akal menjelajah taman nasional — bangun tidur sudah di pulau berikutnya.",
        priceLabel: "Contoh kisaran: Rp2,5–4 jt/orang untuk 3 hari 2 malam",
      },
      {
        name: "Hotel di sekitar pelabuhan",
        kind: "Hotel kota",
        note: "Praktis untuk malam sebelum dan sesudah berlayar, dekat kafe dan agen perjalanan.",
        priceLabel: "Contoh kisaran: Rp400–900 rb/malam",
      },
    ],
    foods: [
      {
        name: "Ikan bakar di pasar malam Kampung Ujung",
        note: "Pilih ikan langsung dari lapak, dibakar di tempat, disantap dengan sambal dan plecing kangkung.",
      },
      {
        name: "Se'i sapi",
        note: "Daging asap khas NTT dengan aroma kayu bakar, disajikan bersama sambal lu'at yang pedas segar.",
      },
    ],
    gallery: [
      {
        src: labuanBajoImg,
        alt: "Pantai Pink dengan air toska dan bukit kering di kejauhan",
        caption: "Pantai Pink, Pulau Komodo",
      },
      {
        src: komodoImg,
        alt: "Komodo berjalan di padang rumput Pulau Rinca",
        caption: "Komodo di savana Pulau Rinca",
      },
      {
        src: expBeachImg,
        alt: "Pantai bertebing dengan air toska dilihat dari atas",
        caption: "Teluk-teluk di sekitar Taman Nasional Komodo",
      },
    ],
  },
  {
    slug: "bromo",
    name: "Bromo",
    region: "Jawa Timur",
    area: "Jawa",
    tagline: "Kaldera raksasa yang paling indah justru sebelum matahari terbit.",
    description: [
      "Gunung Bromo bukan gunung tertinggi di Jawa, tetapi kaldera Tengger yang mengelilinginya adalah salah satu lanskap paling dramatis di Indonesia: lautan pasir seluas 10 kilometer, kerucut Batok yang berlipat rapi, dan Semeru yang mengepulkan asap di kejauhan.",
      "Ritualnya selalu sama dan selalu berhasil: berangkat jam tiga pagi dengan jip, menunggu langit berubah warna di Penanjakan, lalu turun menyeberangi lautan pasir menuju kawah yang masih aktif. Dinginnya menusuk, ramainya nyata — dan tetap saja, semua orang terdiam saat cahaya pertama menyentuh kaldera.",
    ],
    image: bromoImg,
    imageAlt: "Matahari terbit di atas kaldera Tengger dengan Bromo, Batok, dan Semeru",
    experiences: ["mountain", "nature"],
    budgetTier: 1,
    budgetEstimate: "Rp1,5–3 jt",
    budgetNote: "per orang untuk 2 hari dari Malang atau Surabaya, termasuk jip dan penginapan",
    daysMin: 2,
    daysMax: 3,
    popularity: 93,
    bestSeason: "April – Oktober",
    bestSeasonNote:
      "Musim kemarau memberi peluang langit cerah terbesar. Pada musim hujan, kabut sering menutup kaldera hingga pagi.",
    gettingThere:
      "Basis paling umum adalah Malang atau Surabaya, lanjut kendaraan 2,5–3,5 jam ke Cemoro Lawang atau Tosari. Jip sewaan mengantar hingga titik pandang dan lautan pasir.",
    lat: -7.9425,
    lng: 112.953,
    highlights: [
      {
        title: "Penanjakan",
        text: "Titik pandang utama di bibir kaldera — datang lebih awal untuk mendapat tempat di pagar paling depan.",
      },
      {
        title: "Kawah Bromo",
        text: "250 anak tangga menuju bibir kawah aktif yang berasap; suara gemuruhnya terdengar dari kejauhan.",
      },
      {
        title: "Lautan Pasir",
        text: "Dataran abu vulkanik luas yang terasa seperti permukaan planet lain, terutama saat kabut tipis menyelimutinya.",
      },
      {
        title: "Pura Luhur Poten",
        text: "Pura masyarakat Tengger di tengah lautan pasir, pusat upacara Kasada setiap tahun.",
      },
    ],
    activities: [
      "Berburu matahari terbit di Penanjakan",
      "Mendaki bibir kawah Bromo",
      "Berkuda atau berjalan kaki menyeberangi lautan pasir",
      "Mengunjungi desa-desa Tengger di Cemoro Lawang",
      "Melanjutkan ke Kawah Ijen untuk api biru",
    ],
    tips: [
      "Suhu sebelum fajar bisa mendekati 3–5°C — bawa jaket tebal, sarung tangan, dan penutup kepala, atau sewa di desa.",
      "Hindari akhir pekan dan libur nasional bila memungkinkan; titik pandang sangat padat.",
      "Gunakan masker di sekitar kawah karena gas belerang bisa menusuk.",
      "Pesan jip dan penginapan lewat satu pintu agar penjemputan dini hari tidak membingungkan.",
    ],
    stays: [
      {
        name: "Penginapan di Cemoro Lawang",
        kind: "Guesthouse desa",
        note: "Berada persis di bibir kaldera — keluar kamar, kaldera sudah terlihat.",
        priceLabel: "Contoh kisaran: Rp300–700 rb/malam",
      },
      {
        name: "Hotel di Malang",
        kind: "Hotel kota",
        note: "Lebih nyaman dan banyak pilihan kuliner, dengan konsekuensi berangkat lebih awal (sekitar jam 00.30).",
        priceLabel: "Contoh kisaran: Rp350–800 rb/malam",
      },
    ],
    foods: [
      {
        name: "Bakso dan mie instan di warung Penanjakan",
        note: "Kedengarannya biasa, tetapi semangkuk panas di suhu 5°C setelah menunggu fajar terasa luar biasa.",
      },
      {
        name: "Sate dan rawon di Malang",
        note: "Isi perut sebelum naik — rawon Malang adalah penutup yang pantas untuk pagi yang dingin.",
      },
    ],
    gallery: [
      {
        src: bromoImg,
        alt: "Kaldera Tengger diterangi cahaya fajar keemasan",
        caption: "Cahaya pertama di atas kaldera Tengger",
      },
      {
        src: expMountainImg,
        alt: "Pendaki di bibir kaldera gunung berapi",
        caption: "Bibir kaldera dan danau kawah di pegunungan Jawa–Nusa Tenggara",
      },
    ],
  },
  {
    slug: "ubud",
    name: "Ubud",
    region: "Bali",
    area: "Bali",
    tagline: "Kota kecil di perbukitan Bali tempat hari berjalan lebih pelan — dan memang seharusnya begitu.",
    description: [
      "Ubud berada satu jam dari pantai, di antara ngarai sungai dan terasering sawah. Selama hampir seabad kota ini menarik seniman, penulis, dan pejalan yang mencari Bali yang berbeda: bukan pesta pantai, melainkan upacara pagi, gamelan dari balai banjar, dan kabut yang turun ke sawah sebelum sarapan.",
      "Pusatnya memang ramai — Jalan Monkey Forest dan pasar seni tidak pernah benar-benar sepi. Tetapi berjalanlah sepuluh menit ke Pengosekan, Nyuh Kuning, atau Penestanan, dan Ubud kembali ke ritme aslinya: desa, sawah, dan pura di setiap tikungan.",
    ],
    image: ubudImg,
    imageAlt: "Terasering sawah Ubud di pagi berkabut dengan pura di kejauhan",
    experiences: ["culture", "nature", "food"],
    budgetTier: 2,
    budgetEstimate: "Rp3–6 jt",
    budgetNote: "per orang untuk 4 hari, termasuk penginapan dan sopir harian untuk wisata sekitar",
    daysMin: 3,
    daysMax: 5,
    popularity: 96,
    bestSeason: "April – Oktober",
    bestSeasonNote:
      "Musim kemarau paling nyaman untuk berjalan kaki dan bersepeda. Sawah justru paling hijau di akhir musim hujan (Februari–Maret).",
    gettingThere:
      "Dari Bandara Ngurah Rai sekitar 1–1,5 jam berkendara, tergantung lalu lintas. Banyak penginapan menyediakan penjemputan berbayar.",
    lat: -8.5069,
    lng: 115.2625,
    highlights: [
      {
        title: "Terasering Tegalalang",
        text: "Lembah sawah bertingkat yang dipahat selama berabad-abad oleh sistem irigasi subak — datang sebelum jam sembilan pagi.",
      },
      {
        title: "Campuhan Ridge Walk",
        text: "Jalur punggungan rumput sepanjang dua kilometer, paling indah di pagi hari atau menjelang senja.",
      },
      {
        title: "Puri Saren & Pasar Seni",
        text: "Istana Ubud dan pasar di seberangnya — pusat kota lama, dengan pertunjukan tari hampir setiap malam.",
      },
      {
        title: "Mandala Suci Wenara Wana",
        text: "Hutan keramat berisi ratusan kera ekor panjang dan pura kuno berlumut di tengah kota.",
      },
    ],
    activities: [
      "Berjalan pagi di Campuhan Ridge dan terasering Tegalalang",
      "Mengikuti kelas memasak Bali yang diawali belanja di pasar pagi",
      "Bersepeda menyusuri desa Penglipuran atau desa sekitar Ubud",
      "Menonton tari Legong atau Kecak di pura desa",
      "Yoga dan pijat di studio-studio di Nyuh Kuning dan Penestanan",
    ],
    tips: [
      "Berjalan kaki adalah cara terbaik di pusat Ubud — trotoar sempit, tetapi jaraknya pendek.",
      "Hormati upacara: jangan menginjak sesaji (canang) di trotoar dan kenakan sarung saat masuk pura.",
      "Tukar uang hanya di money changer resmi dan hitung kembali di tempat.",
      "Pesan sopir harian untuk Tegalalang, Tirta Empul, dan Gunung Kawi dalam satu rute.",
    ],
    stays: [
      {
        name: "Homestay keluarga di Penestanan",
        kind: "Homestay desa",
        note: "Kampung seniman yang tenang, 15 menit jalan kaki dari pusat, dikelilingi sawah dan kafe kecil.",
        priceLabel: "Contoh kisaran: Rp250–500 rb/malam termasuk sarapan",
      },
      {
        name: "Resor tepi ngarai Ayung",
        kind: "Resor butik",
        note: "Vila dengan kolam pribadi menghadap ngarai — untuk hari-hari yang memang tidak ingin ke mana-mana.",
        priceLabel: "Contoh kisaran: Rp1,5–4 jt/malam",
      },
    ],
    foods: [
      {
        name: "Babi guling",
        note: "Hidangan perayaan Bali yang kini jadi sarapan favorit — daging panggang utuh dengan lawar dan sambal matah.",
      },
      {
        name: "Bebek betutu",
        note: "Bebek berbumbu base gede yang dimasak perlahan hingga empuk; pesan sehari sebelumnya di beberapa tempat.",
      },
    ],
    gallery: [
      {
        src: ubudImg,
        alt: "Terasering sawah berkabut di pagi hari",
        caption: "Pagi berkabut di terasering sawah Ubud",
      },
      {
        src: luwakImg,
        alt: "Musang luwak di antara pohon kopi berbuah merah",
        caption: "Kebun kopi luwak di perbukitan sekitar Ubud",
      },
      {
        src: expCulturalImg,
        alt: "Keluarga Bali membawa sesaji di depan gerbang pura",
        caption: "Pagi upacara di sebuah pura desa",
      },
      {
        src: expNatureImg,
        alt: "Paviliun bambu di atas sungai di tengah hutan",
        caption: "Sudut tenang di tepi sungai Ayung",
      },
    ],
  },
  {
    slug: "wakatobi",
    name: "Wakatobi",
    region: "Sulawesi Tenggara",
    area: "Sulawesi",
    tagline: "Taman nasional laut yang namanya adalah singkatan dari empat pulau: Wangi-Wangi, Kaledupa, Tomia, Binongko.",
    description: [
      "Wakatobi adalah taman nasional laut di ujung tenggara Sulawesi, jauh dari rute wisata biasa. Perairannya melindungi ratusan spesies karang dan ribuan spesies ikan, dengan dinding karang yang jatuh tegak lurus ke biru gelap hanya beberapa menit dari dermaga.",
      "Tidak seperti destinasi selam yang ramai, Wakatobi masih terasa seperti milik penyelam dan warga Bajo — suku laut yang membangun kampung di atas air. Datanglah untuk menyelam, dan tinggallah lebih lama untuk keheningannya.",
    ],
    image: wakatobiImg,
    imageAlt: "Penyelam di atas taman karang Wakatobi yang penuh warna",
    experiences: ["beach", "nature", "hidden"],
    budgetTier: 3,
    budgetEstimate: "Rp7–13 jt",
    budgetNote: "per orang untuk 5 hari, termasuk penerbangan lanjutan dan paket menyelam",
    daysMin: 4,
    daysMax: 6,
    popularity: 88,
    bestSeason: "Maret – Juni & September – Desember",
    bestSeasonNote:
      "Dua jendela musim tenang dalam setahun. Hindari Januari–Februari saat angin barat membuat laut bergejolak.",
    gettingThere:
      "Terbang ke Kendari atau Bau-Bau, lanjut penerbangan perintis atau kapal ke Wangi-Wangi (Wakatobi). Sebagian resor mengatur penjemputan penuh dari Kendari.",
    lat: -5.3189,
    lng: 123.5947,
    highlights: [
      {
        title: "Dinding karang Tomia",
        text: "Wall diving kelas dunia — kipas laut raksasa, penyu, dan kawanan ikan yang tidak ada habisnya.",
      },
      {
        title: "Kampung Bajo di Sampela",
        text: "Permukiman suku Bajo di atas laut, dihubungkan jembatan kayu panjang; anak-anak berenang di antara rumah.",
      },
      {
        title: "Pulau Hoga",
        text: "Pulau kecil dekat Kaledupa dengan pantai pasir putih dan house reef yang bisa dicapai berenang dari pantai.",
      },
      {
        title: "Danau Sombano",
        text: "Danau air asin di Kaledupa yang dikelilingi hutan bakau dan dipercaya warga sebagai tempat keramat.",
      },
    ],
    activities: [
      "Menyelam di dinding karang Tomia dan Binongko",
      "Snorkeling di house reef Pulau Hoga",
      "Mengunjungi kampung Bajo bersama pemandu lokal",
      "Island hopping ke pulau-pulau kecil tak berpenghuni",
      "Mengamati matahari terbenam dari dermaga Wangi-Wangi",
    ],
    tips: [
      "Rencanakan logistik dengan matang — jadwal kapal dan pesawat perintis terbatas, pesan jauh hari.",
      "Penyelam: bawa kartu sertifikasi dan logbook; beberapa titik memiliki arus yang menuntut pengalaman.",
      "Bawa uang tunai dan kebutuhan pribadi dari kota; pilihan toko di pulau sangat terbatas.",
      "Gunakan jasa pemandu lokal untuk kunjungan ke kampung Bajo agar kunjungan terasa pantas dan terarah.",
    ],
    stays: [
      {
        name: "Dive resort di Wangi-Wangi",
        kind: "Resor selam",
        note: "Paket menyelam harian dengan perahu dan pemandu; makan dan peralatan biasanya sudah termasuk.",
        priceLabel: "Contoh kisaran: Rp1–2 jt/malam paket selam",
      },
      {
        name: "Bungalo tepi pantai di Pulau Hoga",
        kind: "Penginapan sederhana",
        note: "Listrik terbatas di malam hari, house reef tepat di depan pintu — pertukaran yang adil.",
        priceLabel: "Contoh kisaran: Rp300–600 rb/malam termasuk makan",
      },
    ],
    foods: [
      {
        name: "Kasuami dan ikan bakar",
        note: "Kasuami — olahan singkong parut khas Wakatobi — disantap dengan ikan bakar segar dan colo-colo.",
      },
      {
        name: "Parende",
        note: "Sup ikan kuah kuning asam segar yang menjadi hidangan rumahan paling umum di kepulauan ini.",
      },
    ],
    gallery: [
      {
        src: wakatobiImg,
        alt: "Penyelam melayang di atas taman karang yang sehat",
        caption: "Taman karang di perairan Wakatobi",
      },
      {
        src: heroImg,
        alt: "Kepulauan karst dan laguna toska dari udara",
        caption: "Laguna dan gosong pasir di kawasan taman nasional",
      },
    ],
  },
  {
    slug: "yogyakarta",
    name: "Yogyakarta",
    region: "DI Yogyakarta",
    area: "Jawa",
    tagline: "Kota pelajar, kota budaya, dan rumah bagi dua candi terbesar di Jawa.",
    description: [
      "Yogyakarta adalah kota yang hidup dalam dua zaman sekaligus: keraton yang masih berfungsi sebagai pusat kebudayaan Jawa, dan jalanan Malioboro yang tidak pernah tidur. Satu jam ke barat laut, Borobudur berdiri di atas dataran Kedu; empat puluh menit ke timur, menara-menara Prambanan menjulang dari dataran yang sama.",
      "Yang membuat orang kembali bukan hanya candinya. Melainkan angkringan jam sebelas malam, becak yang tahu semua jalan pintas, batik yang digambar tangan di kampung-kampung kerajinan, dan harga-harga yang membuat perjalanan terasa ringan dari awal sampai akhir.",
    ],
    image: yogyakartaImg,
    imageAlt: "Stupa Borobudur dan patung Buddha saat matahari terbit keemasan",
    experiences: ["culture", "food"],
    budgetTier: 1,
    budgetEstimate: "Rp1,5–3,5 jt",
    budgetNote: "per orang untuk 3 hari, termasuk penginapan, sewa motor, dan wisata candi",
    daysMin: 3,
    daysMax: 4,
    popularity: 94,
    bestSeason: "April – Oktober",
    bestSeasonNote:
      "Musim kemarau membuat kunjungan candi dan wisata luar ruang paling nyaman. Borobudur berkabut indah justru di awal musim hujan.",
    gettingThere:
      "Bandara Internasional Yogyakarta (YIA) di Kulon Progo terhubung kereta bandara ke pusat kota (sekitar 40 menit). Stasiun Tugu melayani kereta dari Jakarta, Bandung, dan Surabaya.",
    lat: -7.7956,
    lng: 110.3695,
    highlights: [
      {
        title: "Borobudur",
        text: "Candi Buddha terbesar di dunia dari abad ke-9 — naiklah pagi-pagi dan baca reliefnya searah jarum jam seperti peziarah dahulu.",
      },
      {
        title: "Prambanan",
        text: "Kompleks candi Hindu dengan menara setinggi 47 meter; paling dramatis menjelang senja saat batu berubah keemasan.",
      },
      {
        title: "Keraton & Taman Sari",
        text: "Istana Sultan yang masih dihuni dan bekas taman air kerajaan — dua wajah Yogyakarta lama dalam satu kawasan.",
      },
      {
        title: "Malioboro & kampung batik",
        text: "Jalan paling terkenal di kota, dan di gang-gang di belakangnya, pengrajin batik tulis bekerja seperti berabad lalu.",
      },
    ],
    activities: [
      "Matahari terbit di Borobudur, dilanjutkan sarapan di desa sekitar candi",
      "Menonton sendratari Ramayana di panggung terbuka Prambanan",
      "Berburu kuliner malam: gudeg, sate klathak, dan kopi joss",
      "Belajar membatik atau membuat gerabah di Kasongan",
      "Menyusuri pantai-pantai Gunungkidul dalam perjalanan sehari",
    ],
    tips: [
      "Datang ke Borobudur pada sesi pagi pertama — lebih sejuk, lebih sepi, dan cahaya terbaik.",
      "Sewa motor adalah cara paling luwes berkeliling; selalu bawa SIM dan gunakan helm.",
      "Tawar harga becak dan andong sebelum naik untuk menghindari salah paham.",
      "Sisihkan satu hari tanpa agenda — Yogyakarta paling enak dinikmati tanpa rencana.",
    ],
    stays: [
      {
        name: "Penginapan di Prawirotaman",
        kind: "Kawasan penginapan",
        note: "Gang tenang di selatan keraton, penuh losmen keluarga, kafe, dan agen wisata sejak era backpacker 90-an.",
        priceLabel: "Contoh kisaran: Rp200–500 rb/malam",
      },
      {
        name: "Hotel warisan dekat Malioboro",
        kind: "Hotel bersejarah",
        note: "Bangunan kolonial yang dirawat baik, berjalan kaki ke stasiun dan Malioboro.",
        priceLabel: "Contoh kisaran: Rp600 rb–1,2 jt/malam",
      },
    ],
    foods: [
      {
        name: "Gudeg",
        note: "Nangka muda dimasak santan selama berjam-jam hingga manis dan cokelat — santap dengan krecek pedas dan ayam kampung.",
      },
      {
        name: "Kopi joss",
        note: "Kopi tubruk yang dicelup arang membara di angkringan sekitar Stasiun Tugu. Bunyinya 'joss', rasanya smokey.",
      },
    ],
    gallery: [
      {
        src: yogyakartaImg,
        alt: "Stupa berlubang Borobudur dengan patung Buddha di dalamnya saat fajar",
        caption: "Fajar di tingkat atas Borobudur",
      },
      {
        src: expFoodImg,
        alt: "Suasana kuliner malam dengan gerobak angkringan",
        caption: "Kuliner malam di sekitar Malioboro",
      },
      {
        src: expCulturalImg,
        alt: "Upacara adat di depan gerbang candi",
        caption: "Upacara di kawasan candi",
      },
    ],
  },
  {
    slug: "sumba",
    name: "Sumba",
    region: "Nusa Tenggara Timur",
    area: "Nusa Tenggara",
    tagline: "Pulau sabana, kuda liar, dan desa-desa berbatu megalitik yang menolak terburu-buru.",
    description: [
      "Sumba tidak seperti Bali dan tidak berusaha menjadi Bali. Lanskapnya adalah sabana bergelombang yang menguning di musim kemarau, desa-desa dengan rumah beratap menara dan kubur batu megalitik di tengah kampung, dan pantai-pantai panjang yang sebagian besar masih kosong.",
      "Budaya Marapu — kepercayaan leluhur masyarakat Sumba — masih hidup dalam keseharian: pasola, ritual lempar lembing berkuda setiap awal tahun; kain ikat yang ditenun berbulan-bulan; dan rumah adat yang atapnya menjulang seperti perahu terbalik. Jarak antar tempat jauh dan jalan tidak selalu mulus, tetapi justru perjalanan daratnya yang menjadi cerita.",
    ],
    image: sumbaImg,
    imageAlt: "Kawanan kuda berlari di pantai Sumba dengan ombak dan perbukitan hijau",
    experiences: ["beach", "culture", "hidden"],
    budgetTier: 2,
    budgetEstimate: "Rp4–8 jt",
    budgetNote: "per orang untuk 5 hari, termasuk sewa mobil dengan sopir untuk menjelajah pulau",
    daysMin: 4,
    daysMax: 6,
    popularity: 90,
    bestSeason: "April – Oktober",
    bestSeasonNote:
      "Musim kemarau: sabana menguning dan jalan antar desa paling bisa dilalui. Pasola biasanya digelar Februari–Maret di Sumba Barat.",
    gettingThere:
      "Dua pintu masuk: Waingapu (Sumba Timur) dan Tambolaka (Sumba Barat Daya), keduanya terhubung penerbangan dari Bali dan Kupang. Menjelajah pulau hampir selalu berarti menyewa mobil dengan sopir.",
    lat: -9.4326,
    lng: 119.2321,
    highlights: [
      {
        title: "Bukit Wairinding",
        text: "Punggungan sabana berlapis-lapis di Sumba Timur — hijau menyala setelah hujan, keemasan di kemarau.",
      },
      {
        title: "Kampung Ratenggaro",
        text: "Desa adat di tebing tepi laut Sumba Barat Daya dengan atap menara tertinggi dan kubur batu menghadap samudra.",
      },
      {
        title: "Danau Weekuri",
        text: "Laguna air asin berwarna pirus yang dipisahkan karang dari laut lepas — berenanglah saat air pasang.",
      },
      {
        title: "Pantai Walakiri",
        text: "Pantai dekat Waingapu dengan pohon bakau kerdil yang siluetnya menari saat matahari terbenam.",
      },
    ],
    activities: [
      "Road trip lintas pulau dari Waingapu ke Tambolaka",
      "Mengunjungi desa adat dan melihat proses tenun ikat",
      "Berenang di Danau Weekuri dan air terjun Tanggedu",
      "Menikmati senja di Walakiri dan Bukit Wairinding",
      "Berkuda di pantai bersama pemandu lokal",
    ],
    tips: [
      "Sewa mobil dengan sopir adalah keharusan praktis — jarak jauh, sinyal hilang-timbul, dan papan petunjuk jarang.",
      "Selalu minta izin dan didampingi warga saat memasuki desa adat; beberapa kampung memungut donasi resmi.",
      "Bawa tabir surya, topi, dan air minum cukup — matahari sabana tidak main-main.",
      "Beli tenun ikat langsung dari penenun bila memungkinkan; harganya pantas untuk kerja berbulan-bulan.",
    ],
    stays: [
      {
        name: "Penginapan keluarga di Waingapu",
        kind: "Kota basis timur",
        note: "Titik awal untuk Wairinding, Walakiri, dan desa-desa tenun Sumba Timur.",
        priceLabel: "Contoh kisaran: Rp300–600 rb/malam",
      },
      {
        name: "Resor pantai di Sumba Barat",
        kind: "Resor tepi pantai",
        note: "Pantai pribadi dan akses mudah ke Weekuri serta Ratenggaro — untuk mengakhiri perjalanan dengan pelan.",
        priceLabel: "Contoh kisaran: Rp1–3 jt/malam",
      },
    ],
    foods: [
      {
        name: "Jagung bose",
        note: "Jagung pipil yang dimasak dengan santan dan kacang-kacangan — makanan pokok yang mengenyangkan khas NTT.",
      },
      {
        name: "Ikan kuah asam",
        note: "Ikan segar dalam kuah asam belimbing yang ringan, pasangan wajib nasi dan sambal di pesisir Sumba.",
      },
    ],
    gallery: [
      {
        src: sumbaImg,
        alt: "Kuda-kuda berlari di sepanjang garis pantai",
        caption: "Kuda-kuda di pantai Sumba Barat",
      },
      {
        src: expHiddenImg,
        alt: "Air terjun di ngarai hijau",
        caption: "Salah satu air terjun di pedalaman Sumba",
      },
    ],
  },
  {
    slug: "tana-toraja",
    name: "Tana Toraja",
    region: "Sulawesi Selatan",
    area: "Sulawesi",
    tagline: "Pegunungan berkabut tempat rumah berbentuk perahu dan upacara menjadi pusat kehidupan.",
    description: [
      "Delapan jam perjalanan darat dari Makassar, jalan mulai berkelok naik ke pegunungan — dan Tana Toraja muncul di antara sawah dan hutan bambu. Rumah adat tongkonan berdiri berderet dengan atap melengkung seperti perahu, dinding berukir merah-hitam, dan tanduk kerbau berjejer di tiang depan sebagai catatan upacara keluarga.",
      "Toraja dikenal dunia karena upacara pemakamannya yang besar — Rambu Solo — di mana keluarga berkumpul berhari-hari dan tamu diterima sebagai bagian dari acara. Tetapi Toraja sehari-hari sama menariknya: pasar hewan di Bolu, kubur gantung di tebing Lemo, dan kopi arabika yang tumbuh di kebun-kebun di atas 1.400 meter.",
    ],
    image: torajaImg,
    imageAlt: "Deretan rumah adat tongkonan di desa Kete Kesu, Tana Toraja",
    experiences: ["culture", "mountain", "hidden"],
    budgetTier: 2,
    budgetEstimate: "Rp3,5–7 jt",
    budgetNote: "per orang untuk 4 hari dari Makassar, termasuk transportasi darat dan pemandu lokal",
    daysMin: 3,
    daysMax: 5,
    popularity: 86,
    bestSeason: "Juni – September",
    bestSeasonNote:
      "Musim kemarau dan musim upacara — Rambu Solo paling banyak digelar sekitar Juli–Agustus. Jalan pegunungan paling aman di musim ini.",
    gettingThere:
      "Bus malam atau mobil sewaan dari Makassar sekitar 8 jam ke Rantepao. Penerbangan perintis ke Bandara Toraja tersedia terbatas dari Makassar — periksa jadwal terbaru sebelum merencanakan.",
    lat: -3.0753,
    lng: 119.8305,
    highlights: [
      {
        title: "Kete Kesu",
        text: "Desa tongkonan paling utuh dengan kubur gantung kuno di tebing di belakang kampung.",
      },
      {
        title: "Lemo & Londa",
        text: "Tebing pemakaman berisi tau-tau — patung kayu penjaga makam — dan gua kubur yang dijelajahi dengan lampu petromaks.",
      },
      {
        title: "Pasar Bolu",
        text: "Pasar hewan enam harian tempat kerbau belang (tedong bonga) diperjualbelikan dengan harga yang bisa menyaingi mobil.",
      },
      {
        title: "Batutumonga",
        text: "Kampung di lereng Gunung Sesean dengan pemandangan lembah Rantepao dan hamparan sawah sejauh mata memandang.",
      },
    ],
    activities: [
      "Mengunjungi desa tongkonan dan situs pemakaman tebing bersama pemandu lokal",
      "Menghadiri upacara Rambu Solo bila sedang berlangsung (dengan pemandu dan pakaian sopan)",
      "Trekking ringan antar kampung di sekitar Batutumonga",
      "Mencicipi kopi Toraja langsung di kebun dan sanggar sangrai lokal",
      "Berburu kerajinan ukiran dan kain di pasar seni Rantepao",
    ],
    tips: [
      "Gunakan pemandu lokal untuk kunjungan upacara dan situs pemakaman — ada tata cara yang perlu dihormati.",
      "Bawa pakaian sopan berwarna gelap bila berencana menghadiri upacara pemakaman.",
      "Siapkan fisik dan waktu untuk perjalanan darat Makassar–Rantepao yang panjang dan berkelok.",
      "Musim upacara tidak terjadwal publik secara pasti — tanyakan ke pemandu atau penginapan beberapa hari sebelumnya.",
    ],
    stays: [
      {
        name: "Hotel keluarga di Rantepao",
        kind: "Kota basis",
        note: "Semua tur berangkat dari sini; banyak pilihan makan dan agen pemandu di jalan utama.",
        priceLabel: "Contoh kisaran: Rp250–600 rb/malam",
      },
      {
        name: "Lodge di Batutumonga",
        kind: "Penginapan pegunungan",
        note: "Bangun dengan kabut dan pemandangan lembah; cocok untuk satu malam melambat di tengah perjalanan.",
        priceLabel: "Contoh kisaran: Rp400–900 rb/malam termasuk makan malam",
      },
    ],
    foods: [
      {
        name: "Pa'piong",
        note: "Daging dan sayur yang dimasak di dalam bambu dengan bumbu khas Toraja — hidangan upacara yang kini bisa ditemukan di rumah makan lokal.",
      },
      {
        name: "Kopi arabika Toraja",
        note: "Salah satu kopi tertua di Indonesia, ditanam di dataran tinggi Sapan dan Pulu-Pulu; cicipi di sanggar sangrai Rantepao.",
      },
    ],
    gallery: [
      {
        src: torajaImg,
        alt: "Deretan tongkonan dengan atap melengkung di Kete Kesu",
        caption: "Tongkonan berderet di Kete Kesu",
      },
      {
        src: expMountainImg,
        alt: "Pendaki memandang danau kaldera dari punggungan gunung",
        caption: "Punggungan pegunungan Sulawesi dan Jawa dari ketinggian",
      },
    ],
  },
];

// Metadata for the original Indonesian catalog: country/continent are the
// same for all eight; season, timezone, collections, and culture differ.
const ID_META: Record<
  string,
  Pick<
    Destination,
    "timezone" | "bestMonths" | "collections" | "cultureNote"
  >
> = {
  "raja-ampat": {
    timezone: "WIT · UTC+9",
    bestMonths: [10, 11, 12, 1, 2, 3, 4],
    collections: ["islands", "off-trail"],
    cultureNote:
      "Kepulauan ini rumah bagi suku-suku pesisir Papua yang hidup dari laut selama bergenerasi. Banyak homestay dikelola keluarga lokal, dan sebagian wilayah menerapkan sasi — larangan adat mengambil hasil laut pada periode tertentu demi pemulihan ekosistem.",
  },
  "labuan-bajo": {
    timezone: "WITA · UTC+8",
    bestMonths: [4, 5, 6, 7, 8, 9, 10],
    collections: ["islands"],
    cultureNote:
      "Labuan Bajo adalah kota pelabuhan masyarakat Manggarai di ujung barat Flores. Di pedalaman, desa-desa masih memelihara rumah adat mbaru niang dan tarian caci — ritual cambuk yang menjadi bagian dari perayaan panen dan pernikahan.",
  },
  bromo: {
    timezone: "WIB · UTC+7",
    bestMonths: [4, 5, 6, 7, 8, 9, 10],
    collections: ["mountains"],
    cultureNote:
      "Kaldera Tengger adalah rumah masyarakat Tengger, penganut Hindu Jawa kuno yang memandang Bromo sebagai gunung suci. Setiap tahun pada bulan Kasada, mereka melemparkan hasil bumi ke kawah sebagai persembahan — datanglah sebagai penonton yang menghormati, bukan sekadar pemburu foto.",
  },
  ubud: {
    timezone: "WITA · UTC+8",
    bestMonths: [4, 5, 6, 7, 8, 9, 10],
    collections: ["asia-local", "slow"],
    cultureNote:
      "Kehidupan Ubud berputar pada kalender upacara Hindu Bali: canang sari di setiap ambang pintu, gamelan latihan di bale banjar, dan pura desa yang tidak pernah sepi. Sistem irigasi subak yang mengatur sawahnya telah diakui UNESCO sebagai warisan budaya dunia.",
  },
  wakatobi: {
    timezone: "WITA · UTC+8",
    bestMonths: [3, 4, 5, 9, 10, 11],
    collections: ["islands", "off-trail"],
    cultureNote:
      "Di kepulauan ini tinggal suku Bajo, pengembara laut yang membangun kampung di atas air di Pulau Tomia dan sekitarnya. Tradisi melaut mereka — membaca arus, bintang, dan musim — diwariskan lisan dari perahu ke perahu.",
  },
  yogyakarta: {
    timezone: "WIB · UTC+7",
    bestMonths: [4, 5, 6, 7, 8, 9, 10],
    collections: ["asia-local"],
    cultureNote:
      "Yogyakarta adalah kota keraton yang masih berfungsi: Sultan memerintah sebagai gubernur, abdi dalem menjaga tradisi istana, dan sumbu filosofis kota membentang dari Merapi ke Laut Selatan. Di luar tembok keraton, kampung-kampung batik dan angkringan menjaga kota tetap membumi.",
  },
  sumba: {
    timezone: "WITA · UTC+8",
    bestMonths: [4, 5, 6, 7, 8, 9, 10],
    collections: ["off-trail", "slow"],
    cultureNote:
      "Sumba memelihara kepercayaan Marapu — penghormatan kepada leluhur yang hadir dalam rumah adat beratap tinggi, kubur batu megalitik, dan kain ikat yang ditenun berbulan-bulan. Pasola, perang ritual berkuda, menandai musim tanam setiap awal tahun.",
  },
  "tana-toraja": {
    timezone: "WITA · UTC+8",
    bestMonths: [5, 6, 7, 8, 9],
    collections: ["off-trail", "asia-local"],
    cultureNote:
      "Bagi masyarakat Toraja, kematian adalah perjalanan panjang yang dirayakan lewat Rambu Solo' — upacara pemakaman berhari-hari dengan pengorbanan kerbau dan pertemuan ratusan kerabat. Rumah tongkonan dan tau-tau, patung penjaga di tebing makam, adalah arsip silsilah yang dibangun dari kayu dan batu.",
  },
};

const GLOBAL_DESTINATIONS: Destination[] = [
  {
    slug: "kyoto",
    name: "Kyoto",
    region: "Kansai, Honshu",
    area: "Jepang",
    country: "Jepang",
    iso: "JP",
    continent: "asia",
    currency: "JPY",
    timezone: "JST · UTC+9",
    bestMonths: [3, 4, 10, 11],
    collections: ["asia-local", "slow"],
    cultureNote:
      "Kyoto adalah ibu kota kekaisaran Jepang selama lebih dari seribu tahun, dan ritmenya masih diatur kuil Zen, rumah teh di Gion, dan kalender festival yang padat. Di balik gang-gang machiya, pengrajin mewarisi pekerjaan yang sama selama belasan generasi — dari pembuat kipas sampai penempa pisau.",
    tagline: "Ibu kota tua Jepang, tempat seribu kuil berbagi kota dengan kehidupan yang tetap berjalan pelan.",
    description: [
      "Kyoto tidak berusaha memukau dalam sekali pandang. Keindahannya muncul berlapis: gerbang vermilion Fushimi Inari yang menaiki gunung, hutan bambu Arashiyama di pagi buta, dan gang batu Higashiyama yang menuju Pagoda Yasaka — seperti foto yang kami pakai di halaman ini, diambil sebelum toko-toko buka dan jalanan masih milik warga.",
      "Kota ini paling baik dijelajahi dengan berjalan kaki dan tanpa jadwal ketat. Beri satu distrik untuk satu pagi: kuil di timur, pasar Nishiki untuk makan siang, lalu menyusuri Sungai Kamo saat penduduk lokal menggelar piknik di tepiannya menjelang senja.",
    ],
    image: kyotoImg,
    imageAlt: "Gang batu tradisional Higashiyama di Kyoto menuju Pagoda Yasaka",
    experiences: ["culture", "food", "hidden"],
    budgetTier: 2,
    budgetEstimate: "¥68.000–110.000",
    budgetNote: "per orang untuk 5 hari, di luar penerbangan internasional",
    daysMin: 4,
    daysMax: 6,
    popularity: 95,
    bestSeason: "Maret – April & Oktober – November",
    bestSeasonNote:
      "Sakura mekar akhir Maret–awal April; momiji memerah pertengahan November. Kedua musim sangat ramai — pesan penginapan jauh hari, dan kunjungi kuil populer sebelum jam 8 pagi.",
    gettingThere:
      "Terbang ke Kansai (KIX) lalu kereta ekspres sekitar 75 menit ke Stasiun Kyoto, atau dari Tokyo naik Shinkansen sekitar 2 jam 15 menit. Di dalam kota, bus kota dan jalan kaki adalah kombinasi terbaik.",
    lat: 35.0116,
    lng: 135.7681,
    highlights: [
      {
        title: "Fushimi Inari Taisha",
        text: "Ribuan gerbang torii mendaki Gunung Inari. Lewati kerumunan di gerbang bawah dan terus naik — di atas, jalur sepi dan pemandangan kota terbuka.",
      },
      {
        title: "Higashiyama & Pagoda Yasaka",
        text: "Distrik terawat terbaik di Kyoto: gang batu Sannenzaka dan Ninenzaka, rumah kayu machiya, dan pagoda lima tingkat yang menjadi penanda kawasan.",
      },
      {
        title: "Arashiyama",
        text: "Hutan bambu, Kuil Tenryu-ji, dan jembatan Togetsukyo di atas Sungai Katsura — datanglah sebelum jam 9 untuk menikmatinya tanpa rombongan.",
      },
      {
        title: "Gion di senja hari",
        text: "Distrik geiko (geisha) dengan rumah teh berusia ratusan tahun. Berjalanlah pelan di Hanamikoji dan hormati aturan fotografi di gang privat.",
      },
    ],
    activities: [
      "Menyusuri ribuan torii di Fushimi Inari hingga titik pandang Yotsutsuji",
      "Sarapan dan jajan di Pasar Nishiki, 'dapur Kyoto'",
      "Berjalan di Philosopher's Path dari Ginkaku-ji ke Nanzen-ji",
      "Upacara minum teh di rumah teh tradisional",
      "Bersepeda menyusuri Sungai Kamo",
    ],
    tips: [
      "Beli kartu IC (ICOCA) — bus kota Kyoto memakai tarif datar dan sangat praktis.",
      "Kuil paling populer buka sejak pagi; jam 7–9 adalah jendela paling tenang.",
      "Musim sakura dan momiji menaikkan harga penginapan secara signifikan — pesan 3–6 bulan sebelumnya.",
      "Di Gion, jangan memotret geiko dari dekat atau menghalangi jalan mereka; beberapa gang kini tertutup untuk foto.",
    ],
    stays: [
      {
        name: "Machiya townhouse di Higashiyama",
        kind: "Rumah kota tradisional",
        note: "Rumah kayu berusia seabad yang direnovasi: tatami, taman kecil, dan gang batu tepat di depan pintu.",
        priceLabel: "Contoh kisaran: ¥12.000–25.000/malam",
      },
      {
        name: "Ryokan keluarga dekat Sungai Kamo",
        kind: "Penginapan tradisional",
        note: "Kamar tatami, pemandian bersama, dan sarapan kaiseki sederhana dari dapur pemiliknya.",
        priceLabel: "Contoh kisaran: ¥15.000–30.000/malam termasuk sarapan",
      },
    ],
    foods: [
      {
        name: "Kaiseki & obanzai",
        note: "Kaiseki adalah jamuan multi-hidangan musiman; versi rumahan Kyoto disebut obanzai — lebih sederhana, lebih terjangkau, sama perhatiannya pada musim.",
      },
      {
        name: "Yudofu",
        note: "Tahu rebus kuah bening khas kuil-kuil Nanzen-ji — hidangan vegetarian para biksu yang kini jadi ikon kuliner kota.",
      },
      {
        name: "Matcha segala rupa",
        note: "Dari usucha di rumah teh sampai parfait matcha di Gion; mampir juga ke Uji, kota teh hijau 20 menit ke selatan.",
      },
    ],
    gallery: [
      {
        src: kyotoImg,
        alt: "Gang Higashiyama menuju Pagoda Yasaka di pagi hari",
        caption: "Higashiyama sebelum toko-toko buka",
      },
      {
        src: expCulturalImg,
        alt: "Upacara adat dengan sesaji di depan gerbang pura",
        caption: "Ritual dan musim mengatur kalender kota-kota tua Asia",
      },
    ],
  },
  {
    slug: "seoul",
    name: "Seoul",
    region: "Ibu kota, Korea Selatan",
    area: "Korea Selatan",
    country: "Korea Selatan",
    iso: "KR",
    continent: "asia",
    currency: "KRW",
    timezone: "KST · UTC+9",
    bestMonths: [4, 5, 9, 10],
    collections: ["asia-local"],
    cultureNote:
      "Seoul adalah kota yang hidup dalam dua kecepatan: istana Joseon dan kuil Buddha berdiri di antara menara kaca, sementara warga berpindah dari rapat ke pasar malam tanpa jeda. Budaya ppalli-ppalli ('cepat-cepat') berjalan berdampingan dengan tradisi minum teh dan mendaki gunung di akhir pekan.",
    tagline: "Istana enam abad, pasar malam, dan pegunungan yang mengelilingi ibu kota paling berenergi di Asia Timur.",
    description: [
      "Seoul mengejutkan pengunjung pertamanya dengan skala dan energinya — lalu memenangkannya lewat detail: aula singgasana Gyeongbokgung dengan latar pegunungan Bugaksan, gang-gang hanok di Bukchon, dan sungai Cheonggyecheon yang mengalir tenang di bawah jalan-jalan pusat kota.",
      "Susun hari seperti warga lokal: pagi di istana (sewa hanbok membuat masuknya gratis di banyak situs), siang di pasar tradisional, sore mendaki satu dari banyak bukit kota, dan malam di antara kios-kios makanan yang tidak pernah benar-benar tutup.",
    ],
    image: seoulImg,
    imageAlt: "Aula Geunjeongjeon di Istana Gyeongbokgung, Seoul, dengan latar pegunungan",
    experiences: ["culture", "food"],
    budgetTier: 2,
    budgetEstimate: "₩720.000–1.150.000",
    budgetNote: "per orang untuk 4 hari, di luar penerbangan internasional",
    daysMin: 3,
    daysMax: 5,
    popularity: 83,
    bestSeason: "April – Mei & September – Oktober",
    bestSeasonNote:
      "Musim semi membawa sakura dan cuaca sejuk; musim gugur membawa warna dedaunan di pegunungan sekitar kota. Musim dingin sangat dingin dan musim panas lembap dengan hujan monsun.",
    gettingThere:
      "Terbang ke Incheon (ICN), lanjut kereta bandara AREX sekitar 45–60 menit ke pusat kota. Subway Seoul adalah salah satu yang terbaik di dunia — kartu T-money menjawab hampir semua kebutuhan bergerak.",
    lat: 37.5665,
    lng: 126.978,
    highlights: [
      {
        title: "Gyeongbokgung",
        text: "Istana utama dinasti Joseon (1395) dengan aula singgasana dan paviliun di atas kolam. Upacara pergantian penjaga berlangsung dua kali sehari.",
      },
      {
        title: "Bukchon Hanok Village",
        text: "Kampung rumah tradisional hanok di antara dua istana — berjalanlah pagi hari dan jaga ketenangan, ini kawasan hunian sungguhan.",
      },
      {
        title: "Pasar Gwangjang",
        text: "Pasar makanan tertua di kota: bindaetteok, mayak gimbap, dan tteokbokki di bangku-bangku yang selalu penuh.",
      },
      {
        title: "Namsan & Menara Seoul",
        text: "Bukit di jantung kota dengan jalur jalan kaki dan pemandangan 360 derajat — paling baik menjelang matahari terbenam.",
      },
    ],
    activities: [
      "Menyewa hanbok dan masuk istana secara gratis",
      "Mendaki Inwangsan menyusuri tembok kota kuno",
      "Jajan malam di Pasar Gwangjang dan Myeongdong",
      "Berjalan menyusuri Sungai Cheonggyecheon",
      "Sehari ke DMZ dengan tur resmi berizin",
    ],
    tips: [
      "Unduh peta subway dan kartu T-money sejak di bandara; taksi jarang diperlukan.",
      "Istana tutup bergantian (Gyeongbokgung tutup Selasa) — cek hari sebelum berangkat.",
      "Musim dingin bisa mencapai -10°C; lapisi pakaian dan siapkan sarung tangan untuk jalur pendakian kota.",
    ],
    stays: [
      {
        name: "Hanok stay di Bukchon",
        kind: "Rumah tradisional",
        note: "Tidur di ondol (lantai berpemanas) dalam rumah beratap genteng di gang bersejarah.",
        priceLabel: "Contoh kisaran: ₩90.000–180.000/malam",
      },
      {
        name: "Hotel bisnis di Myeongdong",
        kind: "Hotel kota",
        note: "Basis praktis di tengah jaringan subway dan kawasan belanja.",
        priceLabel: "Contoh kisaran: ₩80.000–160.000/malam",
      },
    ],
    foods: [
      {
        name: "Bibimbap & banchan",
        note: "Nasi campur dengan belasan lauk pendamping gratis — cara paling cepat memahami dapur Korea.",
      },
      {
        name: "Samgyeopsal",
        note: "Perut babi panggang di meja sendiri, dibungkus selada dengan bawang putih dan ssamjang.",
      },
      {
        name: "Tteokbokki pasar",
        note: "Kue beras pedas dari gerobak pasar — murah, panas, dan selalu jadi antrean terpanjang.",
      },
    ],
    gallery: [
      {
        src: seoulImg,
        alt: "Aula singgasana Gyeongbokgung dengan latar gunung",
        caption: "Gyeongbokgung di bawah Bugaksan",
      },
      {
        src: expFoodImg,
        alt: "Suasana kuliner malam dengan gerobak makanan yang terang",
        caption: "Malam di pasar-pasar Asia tidak pernah benar-benar selesai",
      },
    ],
  },
  {
    slug: "ha-long-bay",
    name: "Ha Long Bay",
    region: "Quang Ninh, Vietnam Utara",
    area: "Vietnam",
    country: "Vietnam",
    iso: "VN",
    continent: "asia",
    currency: "VND",
    timezone: "ICT · UTC+7",
    bestMonths: [3, 4, 10, 11],
    collections: ["islands", "asia-local"],
    cultureNote:
      "Teluk ini — 'tempat naga turun' dalam legenda Vietnam — adalah rumah bagi desa-desa terapung yang hidup dari perikanan dan budidaya mutiara selama bergenerasi. Sebagian warga kini bekerja di kapal-kapal wisata, tetapi kampung seperti Cua Van masih mempertahankan cara hidup di atas air.",
    tagline: "Ribuan pulau kapur menjulang dari laut hijau zamrud — teluk yang paling baik dilihat dari dek kapal yang melambat.",
    description: [
      "Ha Long Bay adalah lanskap laut seluas 1.500 km² dengan sekitar 1.600 pulau dan karst kapur yang menjulang lurus dari air. Cara klasik menikmatinya adalah berlayar semalam: berangkat siang, berkayak ke laguna tersembunyi sore hari, dan bangun dengan kabut yang menggantung di antara menara-menara batu.",
      "Teluk ini ramai di rute-rute utama; kapal yang mengambil jalur Lan Ha atau Bai Tu Long di sisi selatan dan timur menawarkan air yang sama dengan keramaian yang jauh lebih sedikit.",
    ],
    image: halongImg,
    imageAlt: "Kapal-kapal berlayar di antara karst kapur Ha Long Bay",
    experiences: ["beach", "nature", "hidden"],
    budgetTier: 1,
    budgetEstimate: "₫6,5–11 juta",
    budgetNote: "per orang untuk 3 hari termasuk cruise semalam, dari Hanoi",
    daysMin: 2,
    daysMax: 4,
    popularity: 82,
    bestSeason: "Maret – April & Oktober – November",
    bestSeasonNote:
      "Langit paling jernih dan laut paling tenang di musim peralihan. Juni–September membawa hujan dan risiko badai yang dapat membatalkan pelayaran; musim dingin berkabut tetapi atmosferik.",
    gettingThere:
      "Dari Hanoi, shuttle bus cruise menempuh sekitar 2,5 jam lewat jalan tol ke pelabuhan Tuan Chau atau Ha Long. Sebagian besar paket cruise sudah termasuk antar-jemput ini.",
    lat: 20.9101,
    lng: 107.1839,
    highlights: [
      {
        title: "Cruise semalam",
        text: "Format terbaik untuk teluk ini: matahari terbenam dari dek, tai chi saat fajar, dan sarapan menghadap karst yang berkabut.",
      },
      {
        title: "Gua Sung Sot",
        text: "'Gua Kejutan' — ruang bawah tanah raksasa di Pulau Bo Hon dengan stalaktit yang diterangi lampu warna.",
      },
      {
        title: "Laguna Luon & kayak",
        text: "Gerbang gua rendah membuka ke laguna tersembunyi yang hanya bisa dimasuki kayak atau perahu bambu — monyet liar sering terlihat di tebingnya.",
      },
      {
        title: "Desa terapung Cua Van",
        text: "Kampung nelayan di antara karst, dengan sekolah terapung dan rumah-rumah yang terikat rakit.",
      },
    ],
    activities: [
      "Berlayar 2 hari 1 malam (atau 3 hari 2 malam untuk jalur lebih jauh)",
      "Berkayak ke laguna dan gua laut",
      "Berenang dan naik titik pandang Pulau Titov",
      "Mengunjungi desa terapung dan peternakan mutiara",
      "Kelas memasak singkat di dek kapal",
    ],
    tips: [
      "Pilih cruise 3 hari 2 malam bila bisa — hari kedua mencapai bagian teluk yang jauh lebih sepi.",
      "Bandingkan operator dengan teliti; harga murah sering berarti kapal padat dan rute paling ramai.",
      "Bawa jaket tipis di musim dingin — angin teluk lebih dingin dari Hanoi.",
    ],
    stays: [
      {
        name: "Kapal cruise kelas menengah",
        kind: "Menginap di atas air",
        note: "Kabin beranda, makan termasuk, aktivitas terjadwal — penginapan sekaligus transportasi.",
        priceLabel: "Contoh kisaran: ₫2,5–4,5 juta/malam termasuk makan",
      },
      {
        name: "Hotel di Bai Chay, Ha Long",
        kind: "Hotel kota pesisir",
        note: "Basis darat bila ingin cruise harian saja dan menjelajah kota Ha Long.",
        priceLabel: "Contoh kisaran: ₫600 rb–1,2 juta/malam",
      },
    ],
    foods: [
      {
        name: "Cha muc Ha Long",
        note: "Perkedel cumi tumbuk khas teluk ini — kenyal, gurih, disajikan dengan nasi ketan atau bun cha ca.",
      },
      {
        name: "Seafood di atas kapal",
        note: "Kepiting, kerang, dan ikan hasil tangkapan teluk dimasak sederhana: kukus jahe atau bakar garam.",
      },
    ],
    gallery: [
      {
        src: halongImg,
        alt: "Karst kapur dan kapal wisata di Ha Long Bay",
        caption: "Pagi di antara menara kapur",
      },
      {
        src: expBeachImg,
        alt: "Pantai dengan tebing kapur dan air toska",
        caption: "Karst dan air jernih — bahasa lanskap Asia Tenggara",
      },
    ],
  },
  {
    slug: "dolomites",
    name: "Dolomites",
    region: "South Tyrol & Trentino, Italia Utara",
    area: "Italia",
    country: "Italia",
    iso: "IT",
    continent: "europe",
    currency: "EUR",
    timezone: "CET · UTC+1",
    bestMonths: [6, 7, 8, 9],
    collections: ["mountains", "quiet-europe"],
    cultureNote:
      "Dolomites adalah tanah orang Ladin — komunitas berbahasa retoromanik yang lebih tua dari Italia sendiri — yang hidup berdampingan dengan budaya Austria di South Tyrol. Hasilnya dwibahasa di setiap papan jalan, dan dapur yang memadukan dumpling Tyrolean dengan pasta Italia.",
    tagline: "Menara batu pucat yang menyala merah muda saat senja — pegunungan paling teatrikal di Eropa.",
    description: [
      "Dolomites bukan pegunungan yang halus. Batuan dolomitnya naik sebagai dinding dan menara vertikal dari padang rumput hijau, dan pada jam-jam tertentu — fenomena enrosadira — seluruh massif menyala oranye dan merah muda. Punggungan Seceda di Val Gardena, seperti di foto halaman ini, adalah contoh paling mudah dijangkau dari lanskap itu.",
      "Cara terbaik menjelajahinya adalah rifugio ke rifugio: pondok gunung yang menyajikan makan siang serius di ketinggian 2.000 meter, dihubungkan jalur yang terawat dan gondola. Pilih satu lembah sebagai basis — Val Gardena, Alta Badia, atau Cortina — dan biarkan sisanya untuk kunjungan berikutnya.",
    ],
    image: dolomitesImg,
    imageAlt: "Punggungan Seceda di Dolomites dengan menara batu Odle dan padang rumput hijau",
    experiences: ["mountain", "nature"],
    budgetTier: 3,
    budgetEstimate: "€480–820",
    budgetNote: "per orang untuk 4 hari, di luar perjalanan ke Italia",
    daysMin: 3,
    daysMax: 6,
    popularity: 96,
    bestSeason: "Juni – September",
    bestSeasonNote:
      "Musim rifugio dan gondola berjalan penuh dari pertengahan Juni sampai akhir September. Di luar itu banyak fasilitas tutup; musim dingin adalah musim ski dengan karakter berbeda.",
    gettingThere:
      "Pintu masuk utama: Bolzano (kereta dari Verona/Munich), lalu bus atau mobil sewaan ke lembah-lembah. Bandara terdekat Venice dan Innsbruck, masing-masing sekitar 2–3 jam berkendara.",
    lat: 46.556,
    lng: 11.752,
    highlights: [
      {
        title: "Seceda, Val Gardena",
        text: "Gondola dari Ortisei membuka ke punggungan rumput dengan dinding Odle yang runtuh vertikal — jalur datar di atasnya adalah salah satu jalan kaki terbaik di Alpen.",
      },
      {
        title: "Lago di Braies",
        text: "Danau zamrud dengan rumah perahu kayu yang ikonik. Datang sebelum jam 9 atau setelah jam 5 sore untuk menghindari keramaian puncak hari.",
      },
      {
        title: "Tre Cime di Lavaredo",
        text: "Tiga menara batu yang menjadi lambang Dolomites; jalur lingkar di kakinya melewati rifugio-rifugio klasik.",
      },
      {
        title: "Alpe di Siusi",
        text: "Padang rumput alpen terluas di Eropa — hamparan hijau lembut dengan latar massif Sciliar, cocok untuk hari yang santai.",
      },
    ],
    activities: [
      "Hiking antar-rifugio dengan makan siang di pondok gunung",
      "Mendaki jalur Seceda–Pieralongia",
      "Bersepeda di jalur lembah Val Gardena",
      "Via ferrata pemula bersama pemandu lokal",
      "Berkeliling danau-danau alpen: Braies, Carezza, Sorapis",
    ],
    tips: [
      "Cuaca gunung berubah cepat — selalu bawa lapisan hangat dan jas hujan, bahkan di Agustus.",
      "Pesan rifugio populer jauh hari untuk musim Juli–Agustus.",
      "Kartu mobilitas tamu dari banyak penginapan membuat bus lembah gratis — tanyakan saat check-in.",
      "Banyak gondola berhenti beroperasi di jeda musim (Oktober–November, April–Mei); cek kalender sebelum merencanakan.",
    ],
    stays: [
      {
        name: "Hotel keluarga di Ortisei",
        kind: "Hotel alpen",
        note: "Basis terbaik untuk Seceda dan Alpe di Siusi, dengan sauna dan makan malam Tyrolean.",
        priceLabel: "Contoh kisaran: €110–220/malam termasuk sarapan",
      },
      {
        name: "Rifugio di ketinggian",
        kind: "Pondok gunung",
        note: "Tidur di atas 2.000 m dan mulai hiking sebelum pengunjung harian tiba.",
        priceLabel: "Contoh kisaran: €55–95/malam termasuk makan malam",
      },
    ],
    foods: [
      {
        name: "Canederli (knödel)",
        note: "Dumpling roti dengan speck atau keju, disajikan dalam kaldu atau mentega sage — bahan bakar resmi para pendaki South Tyrol.",
      },
      {
        name: "Speck & apfelstrudel",
        note: "Ham asap khas kawasan dan strudel apel untuk menutup makan; keduanya muncul di hampir setiap menu rifugio.",
      },
    ],
    gallery: [
      {
        src: dolomitesImg,
        alt: "Punggungan Seceda dan kelompok Odle, Dolomites",
        caption: "Seceda — punggungan paling fotogenik di Val Gardena",
      },
      {
        src: expMountainImg,
        alt: "Pendaki memandang danau kaldera dari punggungan gunung",
        caption: "Hari-hari di ketinggian, di benua mana pun",
      },
    ],
  },
  {
    slug: "zermatt",
    name: "Zermatt & Matterhorn",
    region: "Valais, Swiss",
    area: "Swiss",
    country: "Swiss",
    iso: "CH",
    continent: "europe",
    currency: "CHF",
    timezone: "CET · UTC+1",
    bestMonths: [12, 1, 2, 7, 8],
    collections: ["mountains", "quiet-europe"],
    cultureNote:
      "Zermatt adalah desa Walser berbahasa Jerman yang menutup pintunya untuk mobil sejak lama — kendaraan listrik kecil dan kereta kuda adalah satu-satunya lalu lintas. Di atas desa berdiri Matterhorn, gunung yang siluetnya menjadi definisi kata 'gunung' bagi separuh dunia.",
    tagline: "Desa tanpa mobil di kaki piramida batu paling terkenal di planet ini.",
    description: [
      "Ada gunung yang lebih tinggi dan lebih sulit, tetapi tidak ada yang lebih dikenal: Matterhorn naik sendirian di atas Zermatt dengan empat wajah yang nyaris simetris. Desa di bawahnya menjaga skala manusia — jalan utama berbatu, chalet kayu tua di Hinterdorf, dan tidak ada bunyi klakson sama sekali.",
      "Naik kereta roda gigi Gornergrat untuk panorama gletser, berjalan di jalur-jalur di atas desa, dan cadangkan satu pagi tanpa rencana hanya untuk duduk memandang gunung yang berubah warna setiap jam.",
    ],
    image: zermattImg,
    imageAlt: "Desa Zermatt menyala saat senja dengan Matterhorn bersalju di latar",
    experiences: ["mountain", "nature"],
    budgetTier: 3,
    budgetEstimate: "CHF 620–1.050",
    budgetNote: "per orang untuk 3 hari — Swiss adalah destinasi mahal, estimasi ini konservatif",
    daysMin: 2,
    daysMax: 4,
    popularity: 89,
    bestSeason: "Desember – Februari & Juli – Agustus",
    bestSeasonNote:
      "Musim dingin untuk ski dan desa bersalju; musim panas untuk hiking dan peluang langit cerah terbaik memandang Matterhorn. Gunung ini sering tertutup awan — beri dirimu lebih dari satu hari.",
    gettingThere:
      "Hanya kereta: dari Visp atau Brig naik Matterhorn Gotthard Bahn sekitar 1 jam ke stasiun Zermatt. Mobil pribadi berhenti di Täsch, 5 km sebelum desa, lanjut kereta shuttle.",
    lat: 46.0207,
    lng: 7.7491,
    highlights: [
      {
        title: "Gornergrat",
        text: "Kereta roda gigi ke 3.089 m dengan panorama Gletser Gorner — gletser terbesar kedua di Alpen — dan deretan puncak 4.000 m.",
      },
      {
        title: "Hinterdorf",
        text: "Kuartal tertua Zermatt: lumbung dan rumah kayu abad ke-16 di atas tiang batu dengan cakram anti-tikus.",
      },
      {
        title: "Jalur 5-Seenweg",
        text: "'Jalur lima danau' — Matterhorn terpantul di lima danau gunung dalam satu jalan kaki setengah hari.",
      },
      {
        title: "Matterhorn Glacier Paradise",
        text: "Gondola tertinggi di Eropa ke 3.883 m: istana es, dek pandang, dan ski sepanjang tahun.",
      },
    ],
    activities: [
      "Naik Gornergrat Railway saat fajar",
      "Hiking 5-Seenweg dari Blauherd",
      "Ski atau snowboard di kawasan Matterhorn Ski Paradise",
      "Mengunjungi Museum Matterhorn tentang pendakian pertama 1865",
      "Makan malam fondue di restoran desa tua",
    ],
    tips: [
      "Swiss Travel Pass dan kartu diskon kereta membuat perbedaan besar pada total biaya — hitung sebelum berangkat.",
      "Matterhorn pemalu: cek webcam dan ramalan per jam, dan serang hari cerah pertama yang kamu dapat.",
      "Harga makanan tinggi; apartemen dengan dapur kecil adalah strategi hemat klasik di Zermatt.",
    ],
    stays: [
      {
        name: "Chalet apartemen di desa",
        kind: "Apartemen alpen",
        note: "Dapur sendiri, balkon menghadap Matterhorn bila beruntung, dan kebebasan mengatur ritme.",
        priceLabel: "Contoh kisaran: CHF 150–280/malam",
      },
      {
        name: "Hotel alpen keluarga",
        kind: "Hotel tradisional",
        note: "Setengah papan (sarapan + makan malam) sering lebih masuk akal daripada makan di luar setiap malam.",
        priceLabel: "Contoh kisaran: CHF 220–420/malam",
      },
    ],
    foods: [
      {
        name: "Fondue keju",
        note: "Campuran Gruyère dan Vacheron yang meleleh, dicelup roti dan kentang — ritual malam pertama di Valais.",
      },
      {
        name: "Raclette",
        note: "Keju setengah roda dipanaskan dan dikerok ke piring; berasal dari kanton yang sama.",
      },
    ],
    gallery: [
      {
        src: zermattImg,
        alt: "Zermatt dan Matterhorn pada jam biru",
        caption: "Jam biru di atas desa tanpa mobil",
      },
      {
        src: expMountainImg,
        alt: "Pendaki di punggungan gunung tinggi",
        caption: "Di atas garis pohon, di mana jalur dimulai",
      },
    ],
  },
  {
    slug: "santorini",
    name: "Santorini",
    region: "Cyclades, Laut Aegea",
    area: "Yunani",
    country: "Yunani",
    iso: "GR",
    continent: "europe",
    currency: "EUR",
    timezone: "EET · UTC+2",
    bestMonths: [5, 6, 9, 10],
    collections: ["islands", "quiet-europe"],
    cultureNote:
      "Santorini dibangun di atas letusan: kaldera yang ada sekarang adalah sisa ledakan Zaman Perunggu yang juga mengubur kota Akrotiri — 'Pompeii-nya Aegea'. Anggur Assyrtiko masih ditanam dengan teknik kuno, tanaman merambat digulung menjadi keranjang di tanah vulkanik agar tahan angin.",
    tagline: "Desa putih di bibir kaldera vulkanik, dengan matahari terbenam yang menjadi ritual setiap malam.",
    description: [
      "Santorini adalah pulau berbentuk bulan sabit mengelilingi laguna kaldera sedalam 300 meter. Desa-desa Fira, Oia, dan Imerovigli menempel di tebingnya — rumah gua putih, kubah gereja biru, dan gang marmer yang turun ke arah laut.",
      "Pulau ini menderita oleh popularitasnya sendiri di siang hari musim panas, ketika kapal pesiar membanjiri Fira dan Oia. Rahasianya sederhana: menginaplah di pulau (bukan kunjungan harian), jelajahi desa-desa selatan yang lebih sepi seperti Megalochori dan Pyrgos, dan simpan Oia untuk pagi hari.",
    ],
    image: santoriniImg,
    imageAlt: "Kaldera Santorini dengan tebing berlapis dan desa putih di kejauhan",
    experiences: ["beach", "culture", "hidden"],
    budgetTier: 3,
    budgetEstimate: "€450–780",
    budgetNote: "per orang untuk 4 hari di musim bahu (Mei/September)",
    daysMin: 3,
    daysMax: 5,
    popularity: 93,
    bestSeason: "Mei – Juni & September – Oktober",
    bestSeasonNote:
      "Musim bahu memberi cuaca hangat, laut yang bisa direnangi, dan keramaian yang masuk akal. Juli–Agustus paling panas dan padat; banyak usaha tutup di musim dingin.",
    gettingThere:
      "Feri dari Athena (Piraeus) 5–8 jam atau feri cepat sekitar 4 jam; penerbangan domestik dari Athena sekitar 45 menit. Bus lokal menghubungkan Fira dengan semua desa utama.",
    lat: 36.4618,
    lng: 25.3753,
    highlights: [
      {
        title: "Jalur kaldera Fira–Oia",
        text: "Jalan kaki 10 km di bibir tebing melewati Imerovigli dan Skaros Rock — cara terbaik memahami geografi pulau, sekitar 3–4 jam.",
      },
      {
        title: "Akrotiri",
        text: "Kota Zaman Perunggu yang terawetkan abu vulkanik: rumah bertingkat, lukisan dinding, dan jalan beraspal dari 3.600 tahun lalu.",
      },
      {
        title: "Imerovigli & Skaros",
        text: "Desa tertinggi di bibir kaldera — lebih tenang dari Oia, dengan benteng Venesia di atas batu yang menjorok ke laut.",
      },
      {
        title: "Pantai vulkanik",
        text: "Pasir hitam di Kamari dan Perissa, dan tebing merah di Red Beach — pantai-pantai yang terbentuk dari letusan itu sendiri.",
      },
    ],
    activities: [
      "Hiking jalur kaldera Fira ke Oia",
      "Berlayar katamaran senja mengelilingi kaldera dan mata air panas",
      "Mencicipi Assyrtiko di kilang anggur Santo Wines atau Venetsanos",
      "Mengunjungi Akrotiri dan museum di Fira",
      "Berenang di Ammoudi Bay dan makan di taverna pelabuhannya",
    ],
    tips: [
      "Menginap di Imerovigli atau Firostefani memberi pemandangan kaldera yang sama dengan keramaian jauh lebih sedikit daripada Oia.",
      "Matahari terbenam Oia adalah kerumunan — tonton dari jalur kaldera atau dari air dengan perahu.",
      "Bawa sepatu jalan yang serius; gang-gang desa adalah tangga batu yang licin.",
    ],
    stays: [
      {
        name: "Hotel gua di Imerovigli",
        kind: "Cave suite kaldera",
        note: "Kamar yang digali ke tebing dengan teras pandang pribadi — pengalaman Santorini yang sesungguhnya.",
        priceLabel: "Contoh kisaran: €160–380/malam di musim bahu",
      },
      {
        name: "Penginapan keluarga di Karterados",
        kind: "Guesthouse desa",
        note: "15 menit jalan kaki dari Fira, harga jauh lebih ramah, suasana kampung sungguhan.",
        priceLabel: "Contoh kisaran: €60–120/malam",
      },
    ],
    foods: [
      {
        name: "Fava & tomatokeftedes",
        note: "Pure kacang fava dan gorengan tomat dari tomat vulkanik pulau — dua hidangan yang hanya ada di sini.",
      },
      {
        name: "Assyrtiko",
        note: "Anggur putih kering dari tanaman merambat berbentuk keranjang; kering, mineral, dan lahir dari abu vulkanik.",
      },
    ],
    gallery: [
      {
        src: santoriniImg,
        alt: "Tebing kaldera Santorini dan Laut Aegea",
        caption: "Kaldera dari jalur Fira–Oia",
      },
      {
        src: expBeachImg,
        alt: "Pantai tebing dengan air toska",
        caption: "Pantai-pantai vulkanik di sisi luar pulau",
      },
    ],
  },
  {
    slug: "lofoten",
    name: "Lofoten",
    region: "Nordland, Norwegia Utara",
    area: "Norwegia",
    country: "Norwegia",
    iso: "NO",
    continent: "europe",
    currency: "NOK",
    timezone: "CET · UTC+1",
    bestMonths: [2, 3, 6, 7, 9],
    collections: ["quiet-europe", "off-trail"],
    cultureNote:
      "Lofoten hidup dari ikan kod selama seribu tahun: rak-rak kayu pengering ikan (hjell) masih memenuhi setiap desa setiap musim dingin, dan kabin nelayan merah — rorbu — kini disewakan ke pengunjung. Warna merahnya dulu adalah cat termurah, dibuat dari minyak ikan dan oker.",
    tagline: "Kabin nelayan merah, puncak yang naik lurus dari laut Arktik, dan langit yang tidak pernah benar-benar gelap — atau tidak pernah terang.",
    description: [
      "Lofoten adalah gugusan pulau di atas Lingkar Arktik tempat pegunungan granit naik langsung dari laut dan desa-desa nelayan kecil berjejer di teluk-teluknya. Jalan E10 menghubungkan semuanya dalam satu perjalanan darat yang tidak pernah membosankan.",
      "Kawasan ini punya dua musim yang sama kuatnya: musim dingin untuk aurora borealis dan stokfish, musim panas untuk matahari tengah malam dan hiking. Keduanya menuntut pakaian yang serius dan jadwal yang fleksibel mengikuti cuaca.",
    ],
    image: lofotenImg,
    imageAlt: "Kabin rorbu merah di tepi fjord Lofoten dengan pegunungan bersalju",
    experiences: ["nature", "hidden", "mountain"],
    budgetTier: 3,
    budgetEstimate: "kr 7.500–12.000",
    budgetNote: "per orang untuk 5 hari termasuk mobil sewaan — Norwegia mahal, memasak sendiri membantu",
    daysMin: 4,
    daysMax: 7,
    popularity: 91,
    bestSeason: "Februari – Maret & Juni – Juli, September",
    bestSeasonNote:
      "Februari–Maret: aurora, salju, dan musim kod. Juni–Juli: matahari tengah malam. September menyeimbangkan keduanya — aurora kembali, warna musim gugur, keramaian hilang.",
    gettingThere:
      "Terbang ke Bodø lalu feri 3 jam ke Moskenes, atau terbang ke Evenes/Leknes via Oslo dan menyetir masuk. Mobil sewaan hampir wajib — transportasi umum antar desa sangat jarang.",
    lat: 67.9324,
    lng: 13.0875,
    highlights: [
      {
        title: "Reine & Reinebringen",
        text: "Desa di ujung jalan dengan tangga batu Sherpa ke titik pandang paling terkenal di Norwegia utara.",
      },
      {
        title: "Henningsvær",
        text: "Desa nelayan yang tersebar di pulau-pulau kecil, dengan lapangan sepak bola di atas karang dan galeri seni yang serius.",
      },
      {
        title: "Rak pengering ikan",
        text: "Ribuan kepala dan badan kod mengering di rak kayu setiap Februari–Mei — pemandangan (dan aroma) yang mendefinisikan musim dingin Lofoten.",
      },
      {
        title: "Pantai-pantai Arktik",
        text: "Uttakleiv, Haukland, dan Kvalvika — pasir putih dan air pirus pada garis lintang 68° utara.",
      },
    ],
    activities: [
      "Berburu aurora borealis dengan pemandu atau sendiri dari dermaga desa",
      "Hiking Reinebringen dan jalur-jalur pesisir",
      "Berkayak di Reinefjorden",
      "Tur perahu RIB melihat elang laut di Trollfjorden",
      "Menginap dan memasak di rorbu tradisional",
    ],
    tips: [
      "Aurora tidak pernah dijamin — beri minimal 3–4 malam dan pantau ramalan aktivitas serta awan setiap hari.",
      "Masak sendiri: supermarket (bukan restoran) adalah kunci menekan biaya di Norwegia.",
      "Cuaca berubah dalam hitungan menit; pakaian lapis tahan angin lebih penting daripada pakaian tebal tunggal.",
      "Isi bahan bakar dan belanja di kota besar — jarak antar layanan panjang di ujung kepulauan.",
    ],
    stays: [
      {
        name: "Rorbu nelayan di Reine/Hamnøy",
        kind: "Kabin tradisional",
        note: "Kabin kayu merah di atas tiang di tepi air, dapur lengkap, jendela menghadap fjord.",
        priceLabel: "Contoh kisaran: kr 1.400–2.600/malam",
      },
      {
        name: "Hotel di Svolvær",
        kind: "Hotel kota kecil",
        note: "Basis paling praktis di timur kepulauan dengan restoran dan tur harian.",
        priceLabel: "Contoh kisaran: kr 1.200–2.200/malam",
      },
    ],
    foods: [
      {
        name: "Skrei & stokfish",
        note: "Kod Arktik musiman dan versi keringnya yang telah diekspor dari sini selama seribu tahun — coba dalam sup krim atau panggang.",
      },
      {
        name: "Brunost & waffle",
        note: "Keju cokelat karamel Norwegia di atas wafel jantung dengan selai — ritual kopi sore di kabin.",
      },
    ],
    gallery: [
      {
        src: lofotenImg,
        alt: "Rorbu merah dan fjord di Lofoten",
        caption: "Rorbu di tepi fjord, ujung barat Lofoten",
      },
      {
        src: expNatureImg,
        alt: "Penginapan di tengah alam yang rimbun",
        caption: "Menginap pelan di tepi air",
      },
    ],
  },
  {
    slug: "iceland-south",
    name: "Islandia — Kirkjufell & Pantai Selatan",
    region: "Snæfellsnes & Pantai Selatan",
    area: "Islandia",
    country: "Islandia",
    iso: "IS",
    continent: "europe",
    currency: "ISK",
    timezone: "GMT · UTC+0",
    bestMonths: [6, 7, 8, 9],
    collections: ["off-trail", "mountains"],
    cultureNote:
      "Islandia adalah negara kepulauan berpenduduk 380 ribu orang yang menulis saga — kisah-kisah pendiri dari abad ke-13 yang masih dibaca di sekolah. Bahasa mereka nyaris tidak berubah seribu tahun, dan kepercayaan pada 'huldufólk' (kaum tersembunyi) masih cukup kuat untuk mengalihkan proyek jalan.",
    tagline: "Gunung paling banyak difoto di Islandia, air terjun yang bisa dijelajahi dari belakang, dan pantai pasir hitam yang menuntut hormat.",
    description: [
      "Dua kawasan dalam satu perjalanan: Semenanjung Snæfellsnes di barat — 'Islandia mini' dengan gunung kerucut Kirkjufell dan air terjunnya yang berlapis — dan Pantai Selatan dengan air terjun Skógafoss dan Seljalandsfoss serta pantai vulkanik Reynisfjara.",
      "Semuanya terhubung oleh Jalan Lingkar (Route 1) dan bisa dijalani dalam 4–5 hari dari Reykjavík. Lanskapnya berubah setiap 20 menit: ladang lava berlumut, gletser, sungai braided, dan tebing burung laut.",
    ],
    image: icelandImg,
    imageAlt: "Gunung Kirkjufell dan air terjun Kirkjufellsfoss di Islandia",
    experiences: ["nature", "mountain", "hidden"],
    budgetTier: 3,
    budgetEstimate: "ISK 95.000–160.000",
    budgetNote: "per orang untuk 5 hari termasuk mobil sewaan dan bahan bakar",
    daysMin: 4,
    daysMax: 6,
    popularity: 88,
    bestSeason: "Juni – September",
    bestSeasonNote:
      "Musim panas memberi hari yang sangat panjang dan semua jalan terbuka. Musim dingin (Oktober–April) adalah musim aurora dan gua es, tetapi badai sering menutup jalan — fleksibilitas wajib.",
    gettingThere:
      "Terbang ke Keflavík (KEF), sewa mobil di bandara. Kirkjufell sekitar 2,5 jam ke barat; Pantai Selatan mulai 1,5 jam ke timur dari Reykjavík. Tidak ada transportasi umum yang realistis untuk rute ini.",
    lat: 64.9417,
    lng: -23.3069,
    highlights: [
      {
        title: "Kirkjufell & Kirkjufellsfoss",
        text: "Gunung kerucut berlapis dan air terjun bertingkat di depannya — komposisi paling ikonik Islandia, terbaik saat senja atau di bawah aurora.",
      },
      {
        title: "Skógafoss & Seljalandsfoss",
        text: "Dua air terjun raksasa Pantai Selatan: satu menghasilkan pelangi abadi, satu lagi punya jalur berjalan di belakang tirai airnya.",
      },
      {
        title: "Reynisfjara",
        text: "Pantai pasir hitam dengan kolom basal dan tumpukan laut Reynisdrangar. Sangat indah dan sungguh berbahaya — jangan pernah membelakangi ombaknya.",
      },
      {
        title: "Tebing Dyrhólaey",
        text: "Busur batu raksasa di atas laut dan koloni puffin di musim panas.",
      },
    ],
    activities: [
      "Road trip Jalan Lingkar dengan pemberhentian air terjun",
      "Hiking ke titik pandang di atas Skógafoss (jalur Waterfall Way)",
      "Berendam di kolam air panas alami dan laguna geotermal",
      "Berburu aurora di musim dingin",
      "Tur gletser berpemandu di Sólheimajökull",
    ],
    tips: [
      "Periksa road.is dan vedur.is setiap pagi — penutupan jalan karena cuaca adalah hal biasa, bukan pengecualian.",
      "Di Reynisfjara, 'sneaker waves' telah menelan korban; jaga jarak besar dari garis air.",
      "Isi bahan bakar setiap ada kesempatan di rute panjang; kartu kredit memerlukan PIN di pompa swalayan.",
      "Air keran Islandia adalah yang terbaik di dunia — bawa botol isi ulang dan jangan beli air kemasan.",
    ],
    stays: [
      {
        name: "Guesthouse pertanian dekat Vík",
        kind: "Penginapan pedesaan",
        note: "Kamar sederhana di peternakan yang masih berjalan, langit gelap untuk aurora, sarapan rumahan.",
        priceLabel: "Contoh kisaran: ISK 18.000–30.000/malam",
      },
      {
        name: "Hotel di Grundarfjörður",
        kind: "Hotel desa nelayan",
        note: "Basis Snæfellsnes dengan Kirkjufell terlihat dari pelabuhan.",
        priceLabel: "Contoh kisaran: ISK 20.000–35.000/malam",
      },
    ],
    foods: [
      {
        name: "Sup domba (kjötsúpa)",
        note: "Sup daging domba dan sayur akar — penghangat resmi setelah hari yang berangin.",
      },
      {
        name: "Hot dog pylsur",
        note: "Kedengarannya sepele, tetapi hot dog domba Islandia dengan bawang goreng dan remoulade adalah institusi nasional.",
      },
    ],
    gallery: [
      {
        src: icelandImg,
        alt: "Kirkjufell dan Kirkjufellsfoss di bawah langit mendung",
        caption: "Kirkjufell — gunung yang paling banyak difoto di Islandia",
      },
      {
        src: expHiddenImg,
        alt: "Air terjun tersembunyi di ngarai hijau",
        caption: "Air terjun adalah bahasa sehari-hari di Islandia",
      },
    ],
  },
  {
    slug: "marrakech",
    name: "Marrakech",
    region: "Marrakech-Safi, Maroko",
    area: "Maroko",
    country: "Maroko",
    iso: "MA",
    continent: "africa",
    currency: "MAD",
    timezone: "WET · UTC+1",
    bestMonths: [3, 4, 10, 11],
    collections: ["off-trail"],
    cultureNote:
      "Marrakech didirikan pada 1070 dan masih berfungsi seperti medina abad pertengahan: souk tersusun menurut serikat pengrajin — penyamak kulit, penempa logam, penenun — dan kehidupan berputar di sekitar panggilan salat dan teh mint. Tawar-menawar bukan konflik; itu percakapan, dan ia diharapkan.",
    tagline: "Kota merah di kaki Atlas: labirin souk, halaman riad yang sejuk, dan alun-alun yang berubah menjadi restoran terbuka terbesar setiap malam.",
    description: [
      "Marrakech adalah serangan yang menyenangkan bagi semua indra: warna rempah, bunyi tempa logam, aroma kulit dan kayu cedar, dan menara Koutoubia yang terlihat dari hampir setiap atap. Medina-nya adalah labirin yang memang dirancang untuk membuatmu tersesat — terimalah itu sebagai bagian dari program.",
      "Seimbangkan intensitas medina dengan sisi kota yang lambat: taman Majorelle di pagi hari, teh di atap riad saat senja, dan satu hari ke Pegunungan Atlas untuk melihat dari mana kota ini mengambil air dan bebatuannya.",
    ],
    image: marrakechImg,
    imageAlt: "Lorong souk di medina Marrakech dengan rempah dan kerajinan kulit",
    experiences: ["culture", "food"],
    budgetTier: 1,
    budgetEstimate: "MAD 3.800–6.500",
    budgetNote: "per orang untuk 4 hari, di luar penerbangan internasional",
    daysMin: 3,
    daysMax: 5,
    popularity: 85,
    bestSeason: "Maret – April & Oktober – November",
    bestSeasonNote:
      "Suhu paling nyaman di musim peralihan. Musim panas bisa melewati 40°C di siang hari; musim dingin sejuk dan jernih dengan Atlas bersalju sebagai latar.",
    gettingThere:
      "Terbang ke Marrakech Menara (RAK); taksi resmi ke medina sekitar 15–20 menit — sepakati tarif atau gunakan konter tarif tetap di bandara. Di dalam medina, semua berjalan kaki.",
    lat: 31.6295,
    lng: -7.9811,
    highlights: [
      {
        title: "Jemaa el-Fnaa",
        text: "Alun-alun yang sejak seribu tahun menjadi panggung: penutur cerita dan musisi di siang hari, seratus kios panggangan berasap di malam hari.",
      },
      {
        title: "Souk-souk medina",
        text: "Labirin belanja menurut keahlian: lampu logam di Souk Haddadine, kulit di Souk Semmarine, karpet di Souk Zrabi.",
      },
      {
        title: "Istana Bahia & Makam Saadian",
        text: "Arsitektur Maroko pada puncaknya: ubin zellige, kayu cedar berukir, dan plester yang dikerjakan seperti renda.",
      },
      {
        title: "Jardin Majorelle",
        text: "Taman biru kobalt ciptaan Jacques Majorelle, diselamatkan oleh Yves Saint Laurent — datanglah pada jam buka.",
      },
    ],
    activities: [
      "Tersesat (dengan sengaja) di souk dan menawar dengan senyum",
      "Makan malam di kios-kios Jemaa el-Fnaa",
      "Teh mint di atap riad saat panggilan magrib",
      "Kelas memasak tagine dan kunjungan pasar bersama koki lokal",
      "Perjalanan sehari ke desa Berber di Atlas dan Lembah Ourika",
    ],
    tips: [
      "Tawar-menawar dimulai sekitar sepertiga harga pembuka dan berjalan santai — pergi dengan sopan adalah bagian dari permainan.",
      "Gunakan taksi resmi bertarif tetap dari bandara; di kota, minta argo (compteur) dinyalakan.",
      "Medina paling nyaman dijelajahi pagi dan sore; siang untuk museum ber-AC dan halaman riad yang teduh.",
      "Minta izin sebelum memotret orang, terutama pengrajin di souk.",
    ],
    stays: [
      {
        name: "Riad di medina",
        kind: "Rumah halaman tradisional",
        note: "Di balik pintu kayu sederhana: halaman berubin dengan kolam, pohon jeruk, dan sarapan di atap.",
        priceLabel: "Contoh kisaran: MAD 600–1.500/malam termasuk sarapan",
      },
      {
        name: "Hotel di Guéliz/Hivernage",
        kind: "Hotel kota modern",
        note: "Kota baru yang lebih lapang dengan kolam renang — penyeimbang setelah hari-hari di labirin medina.",
        priceLabel: "Contoh kisaran: MAD 800–1.800/malam",
      },
    ],
    foods: [
      {
        name: "Tagine & tangia",
        note: "Tagine adalah rebusan slow-cooked segala rupa; tangia khas Marrakech — daging sapi dimasak semalaman dalam kendi di abu hammam.",
      },
      {
        name: "Harira & msemen",
        note: "Sup tomat-kacang untuk berbuka dan roti pipih berlapis yang digoreng di wajan pasar — sarapan jalanan yang sempurna.",
      },
      {
        name: "Teh mint",
        note: "Dituang tinggi-tinggi dari teko perak, manis sekali, dan ditawarkan di mana-mana — menolaknya hampir tidak sopan.",
      },
    ],
    gallery: [
      {
        src: marrakechImg,
        alt: "Souk Marrakech dengan rempah warna-warni",
        caption: "Di dalam souk, di antara rempah dan kulit",
      },
      {
        src: expFoodImg,
        alt: "Suasana pasar malam dengan gerobak makanan",
        caption: "Malam di Jemaa el-Fnaa adalah jamuan terbuka",
      },
    ],
  },
  {
    slug: "cape-town",
    name: "Cape Town",
    region: "Western Cape, Afrika Selatan",
    area: "Afrika Selatan",
    country: "Afrika Selatan",
    iso: "ZA",
    continent: "africa",
    currency: "ZAR",
    timezone: "SAST · UTC+2",
    bestMonths: [11, 12, 1, 2, 3],
    collections: [],
    cultureNote:
      "Cape Town adalah kota tertua di Afrika Selatan dengan warisan berlapis: masyarakat Khoisan pertama, warisan Melayu Cape yang terlihat di rumah-rumah warna-warni Bo-Kaap dan dapur berempahnya, serta sejarah apartheid yang dihadirkan dengan jujur di District Six Museum dan Robben Island.",
    tagline: "Kota yang terjepit di antara gunung meja raksasa dan dua samudra — dengan perjalanan darat pesisir terbaik di Afrika.",
    description: [
      "Sedikit kota di dunia yang geografinya sedramatis Cape Town: Table Mountain berdiri vertikal di belakang pusat kota, dan semenanjungnya membentang 50 km ke selatan sampai Tanjung Harapan di antara Samudra Atlantik dan Teluk False.",
      "Susun perjalanan dalam tiga babak: kota dan gunungnya, semenanjung dalam satu hari penuh menyetir, dan satu hari ke Winelands di Stellenbosch dan Franschhoek. Sisakan ruang untuk cuaca — 'Cape Doctor', angin tenggara, mengatur apa yang mungkin dilakukan setiap hari.",
    ],
    image: capetownImg,
    imageAlt: "Panorama udara Cape Town dengan Table Mountain dan Lion's Head saat senja",
    experiences: ["nature", "culture", "food"],
    budgetTier: 2,
    budgetEstimate: "R7.500–13.000",
    budgetNote: "per orang untuk 5 hari termasuk mobil sewaan",
    daysMin: 4,
    daysMax: 7,
    popularity: 84,
    bestSeason: "November – Maret",
    bestSeasonNote:
      "Musim panas belahan selatan: kering, cerah, dan hari yang panjang. Musim dingin (Juni–Agustus) membawa hujan dan laut bergelombang, tetapi juga musim paus dan harga yang lebih rendah.",
    gettingThere:
      "Terbang ke Cape Town International (CPT). Mobil sewaan adalah cara terbaik menjelajah semenanjung; di dalam kota, bus MyCiTi dan taksi daring mencukupi. Kereta gantung Table Mountain sangat tergantung cuaca — naiklah pada hari cerah pertama.",
    lat: -33.9249,
    lng: 18.4241,
    highlights: [
      {
        title: "Table Mountain",
        text: "Naik kereta gantung berputar atau mendaki Platteklip Gorge; di atas, jalur-jalur datar melewati protea dan titik pandang ke segala arah.",
      },
      {
        title: "Chapman's Peak Drive",
        text: "Jalan pesisir yang dipahat di tebing antara Hout Bay dan Noordhoek — salah satu perjalanan darat paling indah di dunia.",
      },
      {
        title: "Penguin di Boulders Beach",
        text: "Koloni penguin Afrika yang bisa diamati dari jalan papan di antara batu-batu granit Simon's Town.",
      },
      {
        title: "Bo-Kaap & District Six",
        text: "Rumah-rumah warna permen di kaki Signal Hill dan museum yang menjaga ingatan kawasan yang dihancurkan apartheid.",
      },
    ],
    activities: [
      "Mendaki Lion's Head saat matahari terbit",
      "Perjalanan sehari penuh Semenanjung: Hout Bay, Cape Point, Simon's Town",
      "Tur feri ke Robben Island (pesan jauh hari)",
      "Mencicipi anggur di Stellenbosch dan Franschhoek",
      "Berselancar pemula di Muizenberg",
    ],
    tips: [
      "Pesan Robben Island dan kereta gantung jauh hari; keduanya habis di musim puncak dan batal saat cuaca buruk.",
      "Keamanan kota menuntut kesadaran biasa kota besar: jangan tampilkan barang berharga, dan tanyakan area yang aman berjalan malam hari.",
      "Load shedding (pemadaman bergilir) masih terjadi — unduh jadwalnya dan pilih penginapan dengan cadangan daya.",
    ],
    stays: [
      {
        name: "Guesthouse di Sea Point",
        kind: "Penginapan pesisir kota",
        note: "Promenade tepi laut untuk lari pagi, restoran melimpah, dan bus MyCiTi di depan pintu.",
        priceLabel: "Contoh kisaran: R900–1.800/malam",
      },
      {
        name: "Boutique hotel di Gardens",
        kind: "Hotel kota di kaki gunung",
        note: "Di bawah Table Mountain, dekat museum dan Kloof Street yang hidup.",
        priceLabel: "Contoh kisaran: R1.400–3.000/malam",
      },
    ],
    foods: [
      {
        name: "Masakan Melayu Cape",
        note: "Kari ringan, bobotie, dan koesister — dapur yang lahir dari sejarah Bo-Kaap.",
      },
      {
        name: "Braai & seafood Atlantik",
        note: "Barbekyu Afrika Selatan dan ikan hasil tangkapan hari itu di pelabuhan Kalk Bay dan Hout Bay.",
      },
    ],
    gallery: [
      {
        src: capetownImg,
        alt: "Cape Town, Table Mountain, dan stadion dari udara",
        caption: "Kota di antara gunung dan dua samudra",
      },
      {
        src: expNatureImg,
        alt: "Penginapan terbuka di tengah alam",
        caption: "Fynbos dan protea — vegetasi yang hanya ada di sini",
      },
    ],
  },
  {
    slug: "banff",
    name: "Banff & Moraine Lake",
    region: "Alberta Rockies, Kanada",
    area: "Kanada",
    country: "Kanada",
    iso: "CA",
    continent: "north-america",
    currency: "CAD",
    timezone: "MST · UTC-7",
    bestMonths: [6, 7, 8, 9],
    collections: ["mountains"],
    cultureNote:
      "Banff adalah kota taman nasional pertama Kanada, dibangun di tanah tradisional masyarakat Stoney Nakoda, Blackfoot, dan Tsuut'ina. Kehidupan kota berputar pada musim: staf ski di musim dingin berganti pemandu sungai dan pendaki di musim panas.",
    tagline: "Danau glasial berwarna susu toska di bawah menara-menara Rockies — taman nasional tertua di Kanada.",
    description: [
      "Warna danau-danau di sekitar Banff tidak terlihat nyata sampai kamu berdiri di tepinya: tepung batuan gletser yang tersuspensi mengubah Moraine Lake dan Lake Louise menjadi pita toska yang menyala. Di foto halaman ini, Moraine Lake dilihat dari tumpukan batu di ujungnya — titik pandang yang dicapai dengan pendakian 15 menit.",
      "Kota Banff sendiri adalah basis yang nyaman dan mahal; strategi klasiknya adalah menginap di Canmore di luar gerbang taman, bangun sangat pagi untuk danau-danau populer, dan menyimpan jalur-jalur panjang untuk hari kerja.",
    ],
    image: banffImg,
    imageAlt: "Danau Moraine berwarna toska dengan puncak Rockies bersalju dan hutan cemara",
    experiences: ["mountain", "nature"],
    budgetTier: 3,
    budgetEstimate: "CA$780–1.300",
    budgetNote: "per orang untuk 4 hari termasuk mobil sewaan dan pass taman",
    daysMin: 3,
    daysMax: 5,
    popularity: 87,
    bestSeason: "Juni – September",
    bestSeasonNote:
      "Jalan Moraine Lake hanya buka sekitar Juni–pertengahan Oktober, dan danau mencapai warna puncaknya Juli–Agustus. Musim dingin adalah dunia ski yang berbeda (Sunshine, Lake Louise, Norquay).",
    gettingThere:
      "Terbang ke Calgary (YYC), lalu menyetir 1,5 jam ke barat lewat Trans-Canada Highway. Akses Moraine Lake kini hanya dengan shuttle resmi atau tur — mobil pribadi tidak lagi diizinkan; reservasi shuttle dibuka musim semi dan cepat habis.",
    lat: 51.1784,
    lng: -115.5708,
    highlights: [
      {
        title: "Moraine Lake & Rockpile",
        text: "Naiki tumpukan batu di ujung danau untuk pemandangan klasik Lembah Sepuluh Puncak — datang saat fajar untuk cahaya dan ketenangan.",
      },
      {
        title: "Lake Louise",
        text: "Danau glasial di bawah Gletser Victoria; berjalanlah ke ujung danau dan naik ke rumah teh Lake Agnes untuk lepas dari keramaian tepi.",
      },
      {
        title: "Johnston Canyon",
        text: "Jalan papan menempel di dinding ngarai menuju air terjun bawah dan atas — mudah, dramatis, dan selalu ramai setelah jam 10.",
      },
      {
        title: "Icefields Parkway",
        text: "Rute 230 km ke Jasper melewati gletser Athabasca dan danau-danau Peyto dan Bow — kandidat perjalanan darat terbaik di dunia.",
      },
    ],
    activities: [
      "Mendaki ke Larch Valley dan Sentinel Pass dari Moraine Lake",
      "Berkano di Lake Louise atau Moraine Lake",
      "Menyetir Icefields Parkway dengan pemberhentian danau",
      "Berendam di Banff Upper Hot Springs",
      "Mengamati satwa liar saat fajar dan senja di Bow Valley",
    ],
    tips: [
      "Reservasi shuttle Moraine Lake dan pass taman (Parks Canada) jauh hari — keduanya wajib dan terbatas.",
      "Ini negara beruang: bawa bear spray (sewa di kota), buat suara di jalur, dan jangan pernah mendekati elk.",
      "Parkir Lake Louise penuh sebelum jam 8 di musim puncak; shuttle adalah jawaban yang tidak membuat stres.",
    ],
    stays: [
      {
        name: "Lodge di Canmore",
        kind: "Penginapan kota gunung",
        note: "20 menit di luar taman, harga lebih masuk akal, pemandangan Three Sisters.",
        priceLabel: "Contoh kisaran: CA$150–280/malam",
      },
      {
        name: "Hotel di Banff Avenue",
        kind: "Hotel kota taman",
        note: "Di jantung kota taman, berjalan kaki ke restoran dan terminal shuttle.",
        priceLabel: "Contoh kisaran: CA$220–450/malam di musim puncak",
      },
    ],
    foods: [
      {
        name: "Daging Alberta & bison",
        note: "Steakhouse adalah institusi di sini; burger bison dan daging rusa muncul di banyak menu pegunungan.",
      },
      {
        name: "BeaverTails & kopi pagi",
        note: "Pastri goreng pipih dengan kayu manis dari kedai asal Ottawa ini — bekal klasik sebelum jalur pagi.",
      },
    ],
    gallery: [
      {
        src: banffImg,
        alt: "Danau Moraine dari Rockpile dengan hutan cemara",
        caption: "Moraine Lake dari Rockpile, pagi hari",
      },
      {
        src: expMountainImg,
        alt: "Pendaki memandang danau dari bibir kaldera",
        caption: "Danau-danau tinggi menuntut pendakian singkat",
      },
    ],
  },
  {
    slug: "machu-picchu",
    name: "Machu Picchu & Cusco",
    region: "Andes, Peru",
    area: "Peru",
    country: "Peru",
    iso: "PE",
    continent: "south-america",
    currency: "PEN",
    timezone: "PET · UTC-5",
    bestMonths: [5, 6, 7, 8, 9],
    collections: ["mountains"],
    cultureNote:
      "Cusco adalah ibu kota kekaisaran Inca, dan fondasi batu mereka masih menopang bangunan kolonial Spanyol di seluruh kota. Bahasa Quechua hidup di pasar dan desa-desa Lembah Suci, dan kalender festival — Inti Raymi di bulan Juni yang terbesar — memadukan tradisi Andes dan Katolik.",
    tagline: "Kota batu Inca di punggungan awan, dan ibu kota kekaisaran yang masih hidup di bawahnya.",
    description: [
      "Machu Picchu lebih kecil dari bayangan kebanyakan orang dan lebih mengagumkan: teras-teras, kuil, dan rumah batu yang disusun tanpa semen di punggungan sempit 2.430 m, dengan puncak Huayna Picchu menjaga di belakangnya seperti di foto halaman ini.",
      "Kesalahan klasik adalah menjadikannya perjalanan sehari yang terburu-buru. Beri Cusco dua hari untuk aklimatisasi dan kota itu sendiri, Lembah Suci satu hari, dan masuki situs pagi-pagi dari Aguas Calientes — atau tiba lewat gerbang matahari Inti Punku setelah berhari-hari di Inca Trail.",
    ],
    image: machuPicchuImg,
    imageAlt: "Reruntuhan Machu Picchu dengan puncak Huayna Picchu dan awan Andes",
    experiences: ["culture", "mountain"],
    budgetTier: 2,
    budgetEstimate: "S/1.900–3.200",
    budgetNote: "per orang untuk 4 hari termasuk kereta dan tiket situs — aturan tiket berubah, selalu cek kanal resmi",
    daysMin: 3,
    daysMax: 5,
    popularity: 92,
    bestSeason: "Mei – September",
    bestSeasonNote:
      "Musim kering Andes: langit jernih dan jalur kering, dengan malam yang dingin. Musim hujan (November–Maret) membuat situs berkabut dan licin; Inca Trail tutup setiap Februari untuk pemeliharaan.",
    gettingThere:
      "Terbang ke Cusco (CUZ) via Lima. Dari Cusco, kereta dari Poroy atau Ollantaytambo ke Aguas Calientes (sekitar 3,5 jam total), lalu bus 25 menit naik ke gerbang situs. Tiket masuk berbasis sirkuit dan jam — beli resmi jauh hari, terutama musim Juni–Agustus.",
    lat: -13.1631,
    lng: -72.545,
    highlights: [
      {
        title: "Machu Picchu",
        text: "Kota abad ke-15 Pachacuti: Kuil Matahari, batu Intihuatana, dan teras pertanian yang menempel di punggungan. Sirkuit atas memberi foto klasik; sirkuit bawah masuk ke antara bangunan.",
      },
      {
        title: "Cusco & Qorikancha",
        text: "Kuil Matahari Inca yang dilapisi biara Spanyol — dua peradaban dalam satu dinding. Plaza de Armas dan kuartal pengrajin San Blas melengkapinya.",
      },
      {
        title: "Lembah Suci",
        text: "Benteng Ollantaytambo, teras melingkar Moray, dan tambak garam Maras yang masih dipanen keluarga-keluarga lokal.",
      },
      {
        title: "Sacsayhuamán",
        text: "Benteng zigzag di atas Cusco dengan balok-balok batu seberat seratus ton yang dipasang tanpa celah pisau.",
      },
    ],
    activities: [
      "Menjelajahi Machu Picchu dengan pemandu resmi di sirkuit pilihanmu",
      "Mendaki Huayna Picchu (izin terbatas, pesan bersama tiket utama)",
      "Tur Lembah Suci: Pisac, Ollantaytambo, Maras & Moray",
      "Berbelanja tekstil alpaka di pasar Pisac dan koperasi penenun",
      "Kelas memasak Peru di Cusco: ceviche dan pisco sour",
    ],
    tips: [
      "Ketinggian itu nyata: Cusco 3.400 m. Ambil 2 hari ringan pertama, minum teh coca, dan jangan langsung mendaki.",
      "Tiket Machu Picchu dan kereta habis berminggu-minggu sebelumnya di musim kering — pesan segera setelah tanggal pasti.",
      "Aturan situs ketat dan berubah: tas besar, tripod, dan makanan tidak diizinkan; patuhi sirkuit yang tertera di tiketmu.",
    ],
    stays: [
      {
        name: "Hotel butik di San Blas, Cusco",
        kind: "Hotel kuartal pengrajin",
        note: "Halaman kolonial di gang berbatu di atas Plaza de Armas, dengan teh coca selalu tersedia.",
        priceLabel: "Contoh kisaran: S/220–450/malam",
      },
      {
        name: "Hotel di Aguas Calientes",
        kind: "Hotel kota gerbang",
        note: "Tidur di kaki situs untuk masuk pada slot pagi pertama — kota ini fungsional, bukan indah.",
        priceLabel: "Contoh kisaran: S/180–400/malam",
      },
    ],
    foods: [
      {
        name: "Ceviche & pisco sour",
        note: "Ikan mentah 'dimasak' jeruk nipis dengan bawang merah dan cabai ají — dan koktail nasional untuk menemaninya di Lima atau Cusco.",
      },
      {
        name: "Lomo saltado & sopa",
        note: "Tumis daging ala Chifa (Peru-Tionghoa) dan sup quinoa Andes — dua wajah dapur Peru dalam satu hari.",
      },
    ],
    gallery: [
      {
        src: machuPicchuImg,
        alt: "Machu Picchu dan Huayna Picchu di bawah awan",
        caption: "Kota di punggungan, dari rumah penjaga",
      },
      {
        src: expCulturalImg,
        alt: "Upacara adat dengan sesaji di depan gerbang pura",
        caption: "Festival dan ritual masih mengatur tahun Andes",
      },
    ],
  },
  {
    slug: "patagonia",
    name: "Patagonia — Torres del Paine",
    region: "Magallanes, Chile",
    area: "Chile",
    country: "Chile",
    iso: "CL",
    continent: "south-america",
    currency: "CLP",
    timezone: "CLT · UTC-3",
    bestMonths: [11, 12, 1, 2, 3],
    collections: ["mountains", "off-trail"],
    cultureNote:
      "Patagonia adalah tanah estancia — peternakan domba raksasa yang didirikan imigran Eropa di atas tanah masyarakat Aonikenk dan Kawésqar. Budaya gaucho (baqueano) masih hidup di peternakan-peternakan yang kini juga menerima tamu, dan Puerto Natales tetap kota perbatasan yang kasar dan ramah.",
    tagline: "Menara granit, danau biru susu, dan angin yang menjadi karakter utama perjalanan.",
    description: [
      "Torres del Paine adalah taman nasional yang terasa seperti rangkuman seluruh Patagonia dalam 2.400 km²: menara granit yang menyala merah saat fajar (foto halaman ini), danau berwarna susu glasial, stepa keemasan dengan guanaco dan ñandú, dan cuaca yang bisa berganti empat musim sebelum makan siang.",
      "Pendaki memilih antara trek W (4–5 hari) dan sirkuit O (7–9 hari); pelancong yang lebih santai menjelajah dengan mobil dan jalan kaki harian dari Puerto Natales atau penginapan di dalam taman. Keduanya menuntut pemesanan jauh-jauh hari — kuota dan refugio terbatas.",
    ],
    image: patagoniaImg,
    imageAlt: "Massif Torres del Paine menyala keemasan saat fajar di atas danau toska",
    experiences: ["mountain", "nature", "hidden"],
    budgetTier: 3,
    budgetEstimate: "CLP 520.000–890.000",
    budgetNote: "per orang untuk 5 hari termasuk refugio/camping dan bus dari Puerto Natales",
    daysMin: 4,
    daysMax: 8,
    popularity: 90,
    bestSeason: "November – Maret",
    bestSeasonNote:
      "Musim panas austral: hari panjang dan semua layanan berjalan. Bahu musim (Oktober, April) lebih sepi dengan warna musim gugur, tetapi sebagian refugio tutup. Angin terkuat biasanya Desember–Februari.",
    gettingThere:
      "Terbang ke Puerto Natales (musiman) atau Punta Arenas, lalu bus 3 jam ke Puerto Natales dan 2 jam lagi ke gerbang taman. Reservasi masuk taman dan semua refugio/camping wajib diatur daring sebelumnya.",
    lat: -50.9423,
    lng: -72.9489,
    highlights: [
      {
        title: "Base of the Towers",
        text: "Pendakian ikonik ke laguna di kaki tiga menara granit — berangkat gelap untuk melihatnya menyala merah saat fajar.",
      },
      {
        title: "Lembah Prancis (French Valley)",
        text: "Amfiteater gletser yang bergemuruh dengan longsoran es, jantung dari trek W.",
      },
      {
        title: "Danau Pehoé & Cuernos",
        text: "Tanduk hitam-putih Cuernos terpantul di danau biru paling terang di taman — titik pandang Salto Grande di dekatnya.",
      },
      {
        title: "Gletser Grey",
        text: "Dinding es yang bermuara ke danau berisi gunung es; dekati dengan perahu atau kayak.",
      },
    ],
    activities: [
      "Trek W 4–5 hari antar-refugio",
      "Pendakian fajar ke Base of the Towers",
      "Berlayar ke Gletser Grey dan berjalan di pantai gunung esnya",
      "Menunggang kuda di estancia di luar taman",
      "Mengamati guanaco, rubah, dan kondor Andes",
    ],
    tips: [
      "Semua akomodasi di dalam taman — refugio, camping, hotel — harus dipesan berbulan-bulan sebelumnya untuk musim puncak.",
      "Angin Patagonia bukan metafora: kacamata, lapisan tahan angin, dan tenda yang terpasang benar adalah kebutuhan dasar.",
      "Tidak ada ATM dan sinyal terbatas di dalam taman; bawa uang tunai peso dan unduh peta luring.",
    ],
    stays: [
      {
        name: "Refugio & camping trek W",
        kind: "Akomodasi taman",
        note: "Ranjang susun, makan bersama pendaki sedunia, dan lokasi yang tidak tergantikan.",
        priceLabel: "Contoh kisaran: CLP 55.000–110.000/malam termasuk makan",
      },
      {
        name: "Hosteria tepi Danau Pehoé",
        kind: "Lodge taman",
        note: "Kamar hangat dengan jendela penuh menghadap Cuernos — kemewahan terbesar adalah lokasinya.",
        priceLabel: "Contoh kisaran: CLP 180.000–350.000/malam",
      },
    ],
    foods: [
      {
        name: "Cordero al palo",
        note: "Domba utuh dipanggang perlahan di atas api terbuka — hidangan perayaan estancia Magallanes.",
      },
      {
        name: "Calafate sour & berry",
        note: "Koktail pisco dengan buah calafate; legenda setempat bilang siapa yang memakannya akan kembali ke Patagonia.",
      },
    ],
    gallery: [
      {
        src: patagoniaImg,
        alt: "Torres del Paine saat fajar keemasan",
        caption: "Fajar di atas Danau Pehoé dan massif Paine",
      },
      {
        src: expNatureImg,
        alt: "Penginapan terbuka di alam liar",
        caption: "Stepa, angin, dan jarak yang luas",
      },
    ],
  },
  {
    slug: "queenstown",
    name: "Queenstown",
    region: "Otago, Selandia Baru",
    area: "Selandia Baru",
    country: "Selandia Baru",
    iso: "NZ",
    continent: "oceania",
    currency: "NZD",
    timezone: "NZST · UTC+12",
    bestMonths: [12, 1, 2, 3],
    collections: ["mountains", "slow"],
    cultureNote:
      "Queenstown lahir dari demam emas 1860-an di tanah iwi Ngāi Tahu, dan kini menyebut dirinya ibu kota petualangan dunia — bungee jumping komersial pertama dimulai di Jembatan Kawarau di sini. Di balik adrenalinnya, kawasan ini adalah kota danau kecil dengan budaya kafe dan anggur pinot noir dari Central Otago.",
    tagline: "Kota danau di bawah The Remarkables — ibu kota petualangan yang juga tahu cara melambat.",
    description: [
      "Queenstown menempati lengkungan Danau Wakatipu yang berbentuk petir, dengan barisan pegunungan The Remarkables naik lurus dari seberang air — salah satu dari sedikit pegunungan di dunia yang membentang tepat utara-selatan. Foto halaman ini menunjukkan kota dan danaunya dari ketinggian di musim gugur.",
      "Bagi hari-harimu: satu hari untuk danau dan kota, satu hari menyetir ke Glenorchy di ujung danau, satu hari untuk lembah anggur Gibbston, dan — bila cuaca mengizinkan — perjalanan panjang ke Milford Sound. Petualangan berbayarnya terkenal, tetapi jalan kaki gratisnya sama baiknya.",
    ],
    image: queenstownImg,
    imageAlt: "Queenstown dan Danau Wakatipu dengan The Remarkables bersalju",
    experiences: ["mountain", "nature"],
    budgetTier: 3,
    budgetEstimate: "NZ$950–1.600",
    budgetNote: "per orang untuk 5 hari termasuk mobil sewaan; aktivitas petualangan menambah cepat",
    daysMin: 4,
    daysMax: 6,
    popularity: 86,
    bestSeason: "Desember – Maret",
    bestSeasonNote:
      "Musim panas untuk hiking dan danau; musim dingin (Juli–Agustus) untuk ski di Coronet Peak dan The Remarkables. Musim gugur (April) memberi warna emas pohon poplar dan keramaian yang hilang.",
    gettingThere:
      "Terbang ke Queenstown (ZQN) dengan pendekatan di antara pegunungan yang spektakuler. Sewa mobil untuk Glenorchy dan Milford Sound; kota intinya sendiri bisa dijalan-kaki.",
    lat: -45.0312,
    lng: 168.6626,
    highlights: [
      {
        title: "Danau Wakatipu & The Remarkables",
        text: "Gondola Skyline ke Bob's Peak memberi panorama penuh: danau, kota, dan barisan Remarkables dalam satu bingkai.",
      },
      {
        title: "Glenorchy & Paradise",
        text: "Jalan tepi danau 45 menit ke desa kecil di ujung danau — gerbang ke lembah Dart dan lokasi banyak film.",
      },
      {
        title: "Arrowtown",
        text: "Kota demam emas yang terawat dengan jalan utama abad ke-19 dan warna musim gugur terbaik di kawasan.",
      },
      {
        title: "Gibbston Valley",
        text: "Lembah anggur pinot noir paling selatan di dunia, 25 menit dari kota, dengan gua anggur dan jalur sepeda di atas Sungai Kawarau.",
      },
    ],
    activities: [
      "Naik gondola dan luge di Skyline Queenstown",
      "Menyetir rute Glenorchy–Paradise",
      "Jet boat di Sungai Shotover atau Kawarau",
      "Bersepeda jalur Queenstown Trail ke Arrowtown",
      "Perjalanan sehari/bus ke Milford Sound dengan cruise di fjord",
    ],
    tips: [
      "Cuaca pegunungan berubah cepat; hari Milford Sound sebaiknya fleksibel mengikuti ramalan.",
      "Aktivitas populer (bungee, jet boat, cruise) sebaiknya dipesan daring — lebih murah dan pasti dapat tempat.",
      "Selandia Baru menyetir di kiri dan jalan pegunungannya sempit; beri waktu lebih dari perkiraan peta.",
    ],
    stays: [
      {
        name: "Hotel tepi danau di pusat kota",
        kind: "Hotel danau",
        note: "Bangun menghadap Wakatipu dan berjalan kaki ke semua restoran di kota.",
        priceLabel: "Contoh kisaran: NZ$220–420/malam",
      },
      {
        name: "Apartemen di Frankton",
        kind: "Apartemen mandiri",
        note: "Dekat bandara dan jalur danau, lebih tenang dan lebih murah daripada pusat kota.",
        priceLabel: "Contoh kisaran: NZ$160–300/malam",
      },
    ],
    foods: [
      {
        name: "Fergburger",
        note: "Burger raksasa yang antreannya menjadi atraksi sendiri — datang di jam-jam aneh untuk menghindarinya.",
      },
      {
        name: "Pinot noir Central Otago",
        note: "Anggur merah dari kebun-kebun anggur paling selatan di dunia; cicipi di Gibbston.",
      },
    ],
    gallery: [
      {
        src: queenstownImg,
        alt: "Queenstown, Danau Wakatipu, dan The Remarkables",
        caption: "Kota danau dari ketinggian",
      },
      {
        src: expNatureImg,
        alt: "Penginapan terbuka di tepi alam",
        caption: "Pagi yang lambat di tepi danau",
      },
    ],
  },
  {
    slug: "chiang-mai",
    name: "Chiang Mai",
    region: "Thailand Utara",
    area: "Thailand",
    country: "Thailand",
    iso: "TH",
    continent: "asia",
    currency: "THB",
    timezone: "ICT · UTC+7",
    bestMonths: [11, 12, 1, 2],
    collections: ["asia-local", "slow"],
    cultureNote:
      "Chiang Mai adalah ibu kota kerajaan Lanna yang berdiri sendiri selama lima abad sebelum bergabung dengan Siam. Pengaruhnya hidup dalam arsitektur kuil berlapis emas, dialek utara, dan masakan yang lebih herbal dan pedas dibanding Bangkok.",
    tagline: "Kota kuil Lanna di kaki pegunungan — lebih pelan, lebih hijau, dan lebih murah dari ibu kota.",
    description: [
      "Di dalam parit dan tembok kota tua Chiang Mai, lebih dari seratus kuil berbagi ruang dengan kafe, pasar pagi, dan bengkel perajin. Wat Chedi Luang — chedi bata raksasa yang sebagian runtuh oleh gempa abad ke-16, seperti di foto halaman ini — adalah pusat spiritualnya.",
      "Kota ini bekerja paling baik sebagai basis: pagi di kuil, siang memasak bersama warga di kelas masak rumahan, dan akhir pekan naik ke Doi Suthep atau desa-desa pegunungan di sekitarnya.",
    ],
    image: chiangMaiImg,
    imageAlt: "Chedi bata kuno Wat Chedi Luang di Chiang Mai di bawah langit biru",
    experiences: ["culture", "food", "nature"],
    budgetTier: 1,
    budgetEstimate: "฿9.500–16.000",
    budgetNote: "per orang untuk 5 hari, di luar penerbangan internasional",
    daysMin: 3,
    daysMax: 5,
    popularity: 84,
    bestSeason: "November – Februari",
    bestSeasonNote:
      "Musim sejuk dan kering; pegunungan berkabut indah di pagi hari. Hindari Maret–April saat asap kebakaran lahan menutupi lembah.",
    gettingThere:
      "Penerbangan domestik dari Bangkok sekitar 1 jam, atau kereta malam dari ibu kota. Kota tua cukup kecil untuk dijelajahi dengan berjalan kaki dan songthaew.",
    lat: 18.7883,
    lng: 98.9853,
    highlights: [
      {
        title: "Wat Chedi Luang",
        text: "Chedi setinggi 82 meter pada masanya, kini sebagian runtuh namun tetap monumental — datang sore hari saat batu bata berwarna keemasan.",
      },
      {
        title: "Wat Phra Singh",
        text: "Kuil terpenting kota tua dengan vihara berukiran Lanna dan naskah daun lontar berabad-abad.",
      },
      {
        title: "Doi Suthep",
        text: "Kuil di puncak gunung 15 km dari kota: 306 anak tangga naga dan teras pandang ke seluruh lembah Chiang Mai.",
      },
    ],
    activities: [
      "Ikut kelas memasak masakan Thailand utara di rumah warga",
      "Berburu sarapan di Pasar Warorot bersama warga lokal",
      "Mendaki jalur biksu (Monk's Trail) menuju Wat Pha Lat",
      "Mengunjungi pusat konservasi gajah yang etis di lembah Mae Sa",
    ],
    tips: [
      "Berpakaian sopan di kuil: bahu dan lutut tertutup, lepas alas kaki sebelum masuk vihara.",
      "Sunday Walking Street di Jalan Ratchadamnoen adalah pasar malam terbaik — datang sebelum jam 17.00.",
      "Musim asap (Maret–April) bisa membatalkan rencana luar ruang; cek kualitas udara sebelum memesan.",
    ],
    stays: [
      {
        name: "Guesthouse keluarga di kota tua",
        kind: "Penginapan rumahan",
        note: "Kamar sederhana dengan halaman tropis, sarapan pisang goreng, dan sepeda gratis.",
        priceLabel: "Contoh kisaran: ฿700–1.500/malam",
      },
      {
        name: "Boutique hotel bergaya Lanna",
        kind: "Hotel butik",
        note: "Kayu jati, kolam kecil, dan spa herbal — di gang tenang lima menit dari Tha Phae Gate.",
        priceLabel: "Contoh kisaran: ฿2.500–5.000/malam",
      },
    ],
    foods: [
      {
        name: "Khao soi",
        note: "Mi kari kelapa khas utara dengan ayam atau sapi, ditaburi mi goreng renyah — hidangan yang wajib dicari pertama kali.",
      },
      {
        name: "Sai ua & nam prik noom",
        note: "Sosis herbal panggang dan sambal cabai hijau muda, dimakan dengan ketan dan sayuran rebus di pasar.",
      },
    ],
    gallery: [
      {
        src: chiangMaiImg,
        alt: "Wat Chedi Luang, Chiang Mai",
        caption: "Chedi Luang — runtuh sebagian, tetap berdiri paling tinggi di kota tua",
      },
      {
        src: expFoodImg,
        alt: "Hidangan lokal disajikan di meja kayu",
        caption: "Dapur utara Thailand: herbal, pedas, dan selalu dengan ketan",
      },
    ],
  },
  {
    slug: "palawan",
    name: "El Nido & Palawan",
    region: "Palawan, Mimaropa",
    area: "Filipina",
    country: "Filipina",
    iso: "PH",
    continent: "asia",
    currency: "PHP",
    timezone: "PHT · UTC+8",
    bestMonths: [11, 12, 1, 2, 3, 4, 5],
    collections: ["islands", "off-trail"],
    cultureNote:
      "Palawan adalah rumah bagi masyarakat adat Tagbanua, Batak, dan Pala'wan jauh sebelum menjadi destinasi. Di El Nido, kehidupan berputar pada jadwal perahu bangka, tangkapan pagi, dan aturan taman laut yang dijaga bersama oleh warga dan operator lokal.",
    tagline: "Laguna zamrud di antara menara karst — kepulauan terakhir Filipina yang masih terasa liar.",
    description: [
      "Kepulauan Bacuit di lepas El Nido adalah labirin menara batu kapur yang menjulang dari laut biru-hijau. Big Lagoon — seperti di foto udara halaman ini — hanya bisa dimasuki kayak lewat celah sempit, dan di dalamnya air berubah warna dari navy ke toska pucat.",
      "Palawan berulang kali disebut pulau terindah di dunia oleh majalah perjalanan, tetapi logistiknya tetap sederhana: satu jalan utama, perahu kayu, dan sinyal yang hilang begitu Anda meninggalkan kota — justru itu daya tariknya.",
    ],
    image: palawanImg,
    imageAlt: "Foto udara Big Lagoon El Nido dengan perahu bangka di antara tebing karst",
    experiences: ["beach", "nature", "hidden"],
    budgetTier: 2,
    budgetEstimate: "₱38.000–64.000",
    budgetNote: "per orang untuk 6 hari, di luar penerbangan internasional",
    daysMin: 4,
    daysMax: 7,
    popularity: 90,
    bestSeason: "November – Mei",
    bestSeasonNote:
      "Musim kering dengan laut tenang untuk island hopping. Juni–Oktober adalah musim hujan dan topan — jadwal perahu sering dibatalkan.",
    gettingThere:
      "Terbang ke Puerto Princesa lalu van sekitar 5 jam ke El Nido, atau penerbangan langsung terbatas ke Bandara El Nido (ENI). Antar-pulau ditempuh dengan perahu bangka.",
    lat: 11.1797,
    lng: 119.391,
    highlights: [
      {
        title: "Big Lagoon & Small Lagoon",
        text: "Dua laguna di Pulau Miniloc yang dijelajahi dengan kayak — air sebening kaca di antara dinding karst setinggi gedung bertingkat.",
      },
      {
        title: "Nacpan Beach",
        text: "Hamparan pasir kembar 4 km di utara El Nido, jauh lebih sepi dari pantai kota, dengan warung-warung kecil di bawah pohon kelapa.",
      },
      {
        title: "Taraw Cliff",
        text: "Tebing karst di belakang kota El Nido; pendakian via ferrata-nya memberi panorama seluruh Teluk Bacuit.",
      },
    ],
    activities: [
      "Island hopping Tour A dan C: laguna, pantai rahasia, dan snorkeling di terumbu dangkal",
      "Berkayak menyusuri Big Lagoon saat air surut pagi",
      "Snorkeling bersama penyu di sekitar Pulau Shimizu",
      "Menonton matahari terbenam dari Pantai Las Cabañas dan zipline ke Pulau Depeldet",
    ],
    tips: [
      "Bawa uang tunai — ATM di El Nido terbatas dan sering kosong di musim ramai.",
      "Siapkan dry bag dan sandal air; Anda akan turun dari perahu ke air setinggi lutut berkali-kali.",
      "Pesan tur laguna sehari sebelumnya; jumlah pengunjung Big Lagoon dibatasi per hari.",
    ],
    stays: [
      {
        name: "Beachfront inn di Corong-Corong",
        kind: "Penginapan tepi pantai",
        note: "Lima menit dari keramaian El Nido, menghadap langsung ke matahari terbenam Teluk Bacuit.",
        priceLabel: "Contoh kisaran: ₱2.500–5.000/malam",
      },
      {
        name: "Eco-resort pulau pribadi",
        kind: "Resor pulau",
        note: "Vila di atas air atau di tebing karst dengan laguna pribadi — untuk perjalanan sekali seumur hidup.",
        priceLabel: "Contoh kisaran: ₱15.000–35.000/malam",
      },
    ],
    foods: [
      {
        name: "Seafood bakar di tepi pantai",
        note: "Ikan, cumi, dan kerang hasil tangkapan pagi dibakar arang dan dimakan dengan nasi dan saus calamansi.",
      },
      {
        name: "Kinilaw",
        note: "Ikan mentah 'dimasak' cuka dan santan — ceviche versi Filipina yang segar dan asam.",
      },
    ],
    gallery: [
      {
        src: palawanImg,
        alt: "Big Lagoon El Nido dari udara",
        caption: "Big Lagoon — masuk dengan kayak, keluar dengan enggan",
      },
      {
        src: expBeachImg,
        alt: "Pantai tropis dengan air jernih",
        caption: "Warna air Bacuit berubah mengikuti kedalaman karang",
      },
    ],
  },
  {
    slug: "jaipur",
    name: "Jaipur",
    region: "Rajasthan",
    area: "India",
    country: "India",
    iso: "IN",
    continent: "asia",
    currency: "INR",
    timezone: "IST · UTC+5:30",
    bestMonths: [10, 11, 2, 3],
    collections: ["asia-local"],
    cultureNote:
      "Jaipur adalah kota terencana pertama di India, dibangun 1727 oleh Maharaja Jai Singh II berdasarkan prinsip Vastu Shastra. Seluruh kota tua dicat merah muda terakota sejak kunjungan Pangeran Wales 1876 — peraturan yang masih dipertahankan sampai sekarang.",
    tagline: "Kota Merah Muda: istana berukir, benteng di bukit, dan bazar yang tidak pernah pelan.",
    description: [
      "Fasad Hawa Mahal — istana lima lantai dengan 953 jendela kecil berukir, seperti di foto halaman ini — dibangun agar perempuan istana bisa menonton jalanan tanpa terlihat. Ia adalah ringkasan Jaipur: megah, terencana, dan penuh detail yang baru terlihat dari dekat.",
      "Berikan kota ini setidaknya tiga hari: satu untuk benteng Amber di bukit, satu untuk kota tua dan bazarnya, dan satu untuk berjalan tanpa tujuan di antara toko kain, penjual lassi, dan bengkel batu permata.",
    ],
    image: jaipurImg,
    imageAlt: "Fasad Hawa Mahal di Jaipur diterangi matahari pagi",
    experiences: ["culture", "food"],
    budgetTier: 1,
    budgetEstimate: "₹21.000–36.000",
    budgetNote: "per orang untuk 5 hari, di luar penerbangan internasional",
    daysMin: 3,
    daysMax: 5,
    popularity: 82,
    bestSeason: "Oktober – Maret",
    bestSeasonNote:
      "Musim sejuk India utara; siang hangat, malam bisa dingin. Hindari Mei–Juni saat suhu menembus 40°C.",
    gettingThere:
      "Penerbangan domestik dari Delhi sekitar 1 jam atau kereta ekspres 4–5 jam. Di dalam kota, metro, auto-rickshaw, dan aplikasi taksi daring adalah kombinasi termudah.",
    lat: 26.9124,
    lng: 75.7873,
    highlights: [
      {
        title: "Hawa Mahal",
        text: "Palace of Winds 1799 — paling indah dari seberang jalan saat matahari pagi menyentuh batu pasir merah mudanya.",
      },
      {
        title: "Benteng Amber",
        text: "Kompleks istana-benteng di atas bukit dengan Sheesh Mahal, aula yang dindingnya bertatahkan ribuan cermin kecil.",
      },
      {
        title: "City Palace & Jantar Mantar",
        text: "Istana yang masih dihuni keluarga kerajaan, bersebelahan dengan observatorium astronomi batu abad ke-18 yang menjadi Situs Warisan Dunia UNESCO.",
      },
    ],
    activities: [
      "Menyusuri bazar kota tua: Johari untuk perhiasan, Bapu untuk kain dan mojari",
      "Naik ke Benteng Nahargarh untuk matahari terbenam di atas kota",
      "Belajar block printing tradisional di desa Sanganer",
      "Mencicipi pyaaz kachori dan lassi di kedai legendaris kota tua",
    ],
    tips: [
      "Tawar harga di bazar adalah norma — mulai dari separuh harga pertama dan berjalanlah pelan.",
      "Beli tiket terusan (composite ticket) bila berencana mengunjungi banyak situs dalam dua hari.",
      "Lalu lintas dan klakson adalah bagian dari pengalaman; beri jeda waktu ekstra untuk setiap perpindahan.",
    ],
    stays: [
      {
        name: "Haveli warisan di kota tua",
        kind: "Hotel warisan",
        note: "Rumah saudagar berusia 200 tahun dengan halaman dalam dan lukisan dinding yang dipugar.",
        priceLabel: "Contoh kisaran: ₹3.000–7.000/malam",
      },
      {
        name: "Guesthouse keluarga di Bani Park",
        kind: "Penginapan rumahan",
        note: "Kawasan tenang para pelancong lama: taman, masakan rumah, dan atap untuk yoga pagi.",
        priceLabel: "Contoh kisaran: ₹1.200–2.500/malam",
      },
    ],
    foods: [
      {
        name: "Laal maas",
        note: "Kari kambing merah membara khas Rajasthan — pedasnya serius, pendampingnya roti bajra dan raita dingin.",
      },
      {
        name: "Thali Rajasthan",
        note: "Sepiring besar berisi dal baati churma, gatte ki sabzi, dan roti-roti gurun — cara tercepat memahami dapur daerah ini.",
      },
    ],
    gallery: [
      {
        src: jaipurImg,
        alt: "Hawa Mahal saat matahari terbit",
        caption: "953 jendela untuk menonton kota tanpa terlihat",
      },
      {
        src: expCulturalImg,
        alt: "Ritual dan perayaan di Asia",
        caption: "Kalender Jaipur dipenuhi festival — dari layang-layang sampai gajah",
      },
    ],
  },
  {
    slug: "pokhara",
    name: "Pokhara",
    region: "Provinsi Gandaki",
    area: "Nepal",
    country: "Nepal",
    iso: "NP",
    continent: "asia",
    currency: "NPR",
    timezone: "NPT · UTC+5:45",
    bestMonths: [10, 11, 3, 4],
    collections: ["mountains", "off-trail", "slow"],
    cultureNote:
      "Pokhara adalah kota Gurung dan Magar, dua kelompok yang putra-putranya terkenal sebagai prajurit Gurkha. Ritme kota diatur danau dan gunung: nelayan Phewa berangkat sebelum fajar, dan seluruh kota berhenti bekerja saat Machhapuchhre muncul bersih di sore hari.",
    tagline: "Kota danau di kaki Annapurna — gerbang trekking Himalaya yang paling bersahaja.",
    description: [
      "Ada kota yang dinikmati dari kafe tepi danaunya, dan Pokhara adalah juaranya. Dari Lakeside, barisan Annapurna dan puncak ekor ikan Machhapuchhre (6.993 m) terpantul di Danau Phewa — seperti di foto halaman ini — pada pagi yang jernih.",
      "Pokhara juga titik nol trekking Nepal: Annapurna Base Camp, Poon Hill, dan Mardi Himal semuanya berangkat dari sini. Beri kota ini hari jeda sebelum dan sesudah trek; ia memang dirancang untuk memulihkan kaki.",
    ],
    image: pokharaImg,
    imageAlt: "Danau Phewa di Pokhara memantulkan barisan Annapurna bersalju",
    experiences: ["mountain", "nature"],
    budgetTier: 1,
    budgetEstimate: "रू 38.000–65.000",
    budgetNote: "per orang untuk 6 hari, di luar penerbangan internasional dan izin trekking",
    daysMin: 4,
    daysMax: 7,
    popularity: 81,
    bestSeason: "Oktober – November & Maret – April",
    bestSeasonNote:
      "Langit paling jernih setelah musim hujan; rhododendron mekar di jalur trekking pada Maret–April. Musim hujan (Juni–September) membawa awan dan lintah di jalur rendah.",
    gettingThere:
      "Penerbangan 25 menit dari Kathmandu atau bus wisata 6–8 jam lewat jalan pegunungan. Bandara internasional Pokhara melayani beberapa rute regional.",
    lat: 28.2096,
    lng: 83.9856,
    highlights: [
      {
        title: "Danau Phewa & Tal Barahi",
        text: "Sewa perahu dayung ke kuil pulau di tengah danau, lalu lanjutkan ke tepi seberang untuk jalur naik ke Pagoda Perdamaian Dunia.",
      },
      {
        title: "Sarangkot",
        text: "Bukit pandang klasik untuk matahari terbit di atas Annapurna — juga titik lepas landas paralayang tandem.",
      },
      {
        title: "Gua Mahendra & Air Terjun Devi",
        text: "Formasi gua kapur dan air terjun yang menghilang ke sungai bawah tanah, di sisi selatan kota.",
      },
    ],
    activities: [
      "Trekking Poon Hill 3–4 hari untuk panorama Dhaulagiri dan Annapurna",
      "Paralayang tandem dari Sarangkot mendarat di tepi danau",
      "Mendayung kayak di Phewa saat pagi paling tenang",
      "Mengunjungi International Mountain Museum dan kamp pengungsi Tibet",
    ],
    tips: [
      "Izin trekking (ACAP dan TIMS) bisa diurus di kantor NTB Lakeside — bawa foto pas dan salinan paspor.",
      "Jangan trekking sendirian di jalur besar; sewa pemandu lokal berlisensi, terutama di musim bahu.",
      "Ketinggian bekerja perlahan: naik bertahap dan dengarkan tubuh Anda di atas 3.000 meter.",
    ],
    stays: [
      {
        name: "Hotel tepi danau di Lakeside",
        kind: "Hotel",
        note: "Balkon menghadap Phewa dan barisan Annapurna — minta kamar lantai atas di sisi danau.",
        priceLabel: "Contoh kisaran: रू 4.000–9.000/malam",
      },
      {
        name: "Teahouse di jalur trekking",
        kind: "Penginapan gunung",
        note: "Kamar sederhana, ruang makan bersama berpendaratan kayu bakar, dan dal bhat tanpa batas isi ulang.",
        priceLabel: "Contoh kisaran: रू 800–2.000/malam",
      },
    ],
    foods: [
      {
        name: "Dal bhat",
        note: "Nasi, sup lentil, kari sayur, dan acar — bahan bakar resmi trekking Nepal, diisi ulang sampai Anda menyerah.",
      },
      {
        name: "Momo",
        note: "Pangsit kukus atau goreng berisi kerbau atau sayuran, dicocol saus wijen-tomat; setiap warung punya versi kebanggaannya.",
      },
    ],
    gallery: [
      {
        src: pokharaImg,
        alt: "Phewa dan Annapurna di pagi hari",
        caption: "Machhapuchhre terpantul di Phewa sebelum angin pagi datang",
      },
      {
        src: expMountainImg,
        alt: "Jalur pendakian pegunungan tinggi",
        caption: "Semua jalur Annapurna berawal dari kota danau ini",
      },
    ],
  },
  {
    slug: "singapore",
    name: "Singapura",
    region: "Kota-negara, Asia Tenggara",
    area: "Singapura",
    country: "Singapura",
    iso: "SG",
    continent: "asia",
    currency: "SGD",
    timezone: "SGT · UTC+8",
    bestMonths: [2, 3, 4, 6, 7],
    collections: ["asia-local", "slow"],
    cultureNote:
      "Singapura adalah kota pelabuhan tempat budaya Melayu, Tionghoa, India, dan Peranakan bertumpuk dalam radius yang bisa dijelajahi dengan MRT. Identitasnya paling terasa bukan di menara kacanya, melainkan di hawker centre — pusat jajanan yang diakui UNESCO sebagai warisan budaya takbenda.",
    tagline: "Kota taman tropis: hawker legendaris, kampung warisan, dan skyline yang menyala di atas teluk.",
    description: [
      "Marina Bay di malam hari — Marina Bay Sands, ArtScience Museum berbentuk lotus, dan menara-menara CBD terpantul di air, seperti di foto halaman ini — adalah wajah Singapura yang paling dikenal dunia. Tetapi kota ini memberi lebih banyak pada yang berjalan pelan.",
      "Susun hari per kampung: pagi di Tiong Bahru dengan kopitiam tuanya, siang di Little India dan Kampong Glam, sore di taman-taman raksasa Gardens by the Bay, dan malam selalu berakhir di hawker centre.",
    ],
    image: singaporeImg,
    imageAlt: "Skyline Marina Bay Singapura menyala di malam hari terpantul di teluk",
    experiences: ["culture", "food"],
    budgetTier: 3,
    budgetEstimate: "S$620–1.050",
    budgetNote: "per orang untuk 4 hari, di luar penerbangan internasional",
    daysMin: 3,
    daysMax: 4,
    popularity: 90,
    bestSeason: "Februari – April",
    bestSeasonNote:
      "Relatif paling kering; Singapura tropis sepanjang tahun dengan hujan sore yang singkat. Kabut asap regional kadang muncul di musim kemarau panjang.",
    gettingThere:
      "Bandara Changi terhubung MRT langsung ke pusat kota. Di dalam kota, MRT dan bus menjangkau hampir semua tempat; taksi daring mudah didapat.",
    lat: 1.3521,
    lng: 103.8198,
    highlights: [
      {
        title: "Marina Bay & Gardens by the Bay",
        text: "Supertree Grove, dua kubah konservatori raksasa, dan promenade teluk — datang sore agar dapat siang dan malam sekaligus.",
      },
      {
        title: "Kampong Glam & Haji Lane",
        text: "Masjid Sultan berkubah emas, toko parfum Arab, dan gang sempit penuh butik independen serta mural.",
      },
      {
        title: "Tiong Bahru",
        text: "Lingkungan art deco tertua di Singapura: pasar basah legendaris, toko roti tua, dan kafe di antara blok apartemen 1930-an.",
      },
    ],
    activities: [
      "Tur makan hawker: nasi ayam Hainan, laksa, dan roti prata dalam satu siang",
      "Berjalan di Southern Ridges dari Henderson Waves ke Mount Faber",
      "Menyelusuri Museum Nasional dan Galeri Nasional untuk konteks kota",
      "Naik perahu bumboat menyusuri Sungai Singapura dari Clarke Quay",
    ],
    tips: [
      "Kartu EZ-Link atau kartu bank contactless cukup untuk semua transportasi umum.",
      "Hawker terbaik antre panjang di jam makan siang warga — datang jam 11.00 atau 14.00.",
      "Air keran aman diminum; botol isi ulang menghemat banyak di kota semahal ini.",
    ],
    stays: [
      {
        name: "Hotel butik di shophouse Kampong Glam",
        kind: "Hotel butik",
        note: "Bangunan warisan Peranakan dengan halaman dalam, dua menit dari Haji Lane.",
        priceLabel: "Contoh kisaran: S$150–280/malam",
      },
      {
        name: "Hostel kapsul di Chinatown",
        kind: "Hostel",
        note: "Cara paling masuk akal menikmati Singapura dengan anggaran terbatas tanpa mengorbankan lokasi.",
        priceLabel: "Contoh kisaran: S$45–80/malam",
      },
    ],
    foods: [
      {
        name: "Nasi ayam Hainan",
        note: "Ayam rebus lembut, nasi berminyak wangi jahe, dan tiga saus wajib — hidangan nasional tidak resmi Singapura.",
      },
      {
        name: "Laksa & kaya toast",
        note: "Laksa kuah santan pedas untuk makan berat; roti bakar srikaya dengan kopi dan telur setengah matang untuk sarapan kopitiam.",
      },
    ],
    gallery: [
      {
        src: singaporeImg,
        alt: "Marina Bay Singapura di malam hari",
        caption: "Teluk yang menyala — wajah kota yang paling dikenal",
      },
      {
        src: expFoodImg,
        alt: "Meja penuh hidangan di pusat jajanan",
        caption: "Hawker centre: ruang makan bersama seluruh kota",
      },
    ],
  },
  {
    slug: "zhangjiajie",
    name: "Zhangjiajie",
    region: "Hunan",
    area: "Tiongkok",
    country: "Tiongkok",
    iso: "CN",
    continent: "asia",
    currency: "CNY",
    timezone: "CST · UTC+8",
    bestMonths: [4, 5, 9, 10],
    collections: ["mountains", "off-trail"],
    cultureNote:
      "Zhangjiajie adalah tanah masyarakat Tujia, Bai, dan Miao di Hunan barat laut. Pilar-pilar batu pasir kuarsitnya terbentuk 380 juta tahun lalu; bagi warga setempat pegunungan ini bukan latar film, melainkan rumah para dewa dan sumber tanaman obat.",
    tagline: "Tiga ribu pilar batu menjulang dari hutan — lanskap yang menginspirasi gunung melayang Avatar.",
    description: [
      "Di Taman Hutan Nasional Zhangjiajie, lebih dari 3.000 pilar batu pasir naik vertikal dari dasar lembah berhutan, puncaknya ditumbuhi pinus yang mencengkeram celah batu — seperti di foto halaman ini. Saat kabut masuk di antara pilar, seluruh lanskap terasa melayang.",
      "Taman ini besar dan berlapis: sisihkan dua sampai tiga hari penuh, masuki gerbang yang berbeda tiap hari, dan biarkan satu pagi hanya untuk berdiri di titik pandang Yuanjiajie saat kabut belum terangkat.",
    ],
    image: zhangjiajieImg,
    imageAlt: "Pilar-pilar batu pasir Zhangjiajie menjulang dari hutan berkabut",
    experiences: ["mountain", "nature"],
    budgetTier: 2,
    budgetEstimate: "¥2.600–4.400",
    budgetNote: "per orang untuk 5 hari, di luar penerbangan internasional",
    daysMin: 3,
    daysMax: 5,
    popularity: 80,
    bestSeason: "April – Mei & September – Oktober",
    bestSeasonNote:
      "Kabut pegunungan paling dramatis setelah hujan musim semi; musim gugur memberi langit jernih dan warna daun. Hindari pekan libur nasional Tiongkok.",
    gettingThere:
      "Penerbangan domestik ke Zhangjiajie Hehua (DYG) atau kereta cepat dari Changsha sekitar 2–3 jam. Menginaplah di Wulingyuan, kota gerbang taman, bukan pusat kota Zhangjiajie.",
    lat: 29.3153,
    lng: 110.4341,
    highlights: [
      {
        title: "Yuanjiajie & Pilar Hallelujah",
        text: "Sektor paling terkenal taman ini, termasuk pilar setinggi 150 meter yang menjadi model gunung melayang di film Avatar.",
      },
      {
        title: "Gunung Tianmen",
        text: "Gerbang batu raksasa alami di puncak gunung, dicapai dengan kereta gantung 7,5 km dan 999 anak tangga.",
      },
      {
        title: "Jembatan Kaca Grand Canyon",
        text: "Jembatan kaca 430 meter di atas ngarai — untuk yang ingin menguji nyali setelah dua hari memandangi pilar.",
      },
    ],
    activities: [
      "Naik Lift Bailong, lift luar ruang tertinggi di dunia, menempel di dinding pilar",
      "Berjalan di jalur tepi tebing Tianzi Shan saat kabut pagi",
      "Menyusuri sungai Golden Whip Stream di dasar lembah yang sepi",
      "Menonton pertunjukan budaya Tujia di Wulingyuan pada malam hari",
    ],
    tips: [
      "Tiket taman berlaku beberapa hari dan mencakup bus antar-sektor — jangan buang tiket Anda.",
      "Monyet-monyet di jalur wisata terbiasa merebut makanan; jangan membuka tas berisi camilan di dekat mereka.",
      "Unduh peta dan aplikasi pembayaran Tiongkok sebelum berangkat; sinyal di dalam taman tidak selalu stabil.",
    ],
    stays: [
      {
        name: "Hotel di gerbang Wulingyuan",
        kind: "Hotel",
        note: "Berjalan kaki ke pintu masuk taman; sarapan awal tersedia untuk pemburu kabut pagi.",
        priceLabel: "Contoh kisaran: ¥300–600/malam",
      },
      {
        name: "Homestay Tujia di desa tepi taman",
        kind: "Penginapan rumahan",
        note: "Rumah kayu tradisional, masakan Hunan rumahan, dan tuan rumah yang tahu jalur sepi.",
        priceLabel: "Contoh kisaran: ¥150–300/malam",
      },
    ],
    foods: [
      {
        name: "Sanxiaguo",
        note: "Hotpot kering khas Zhangjiajie berisi tiga bahan pilihan — jeroan, daging asap, atau tahu — dimasak pedas ala Hunan.",
      },
      {
        name: "Daging asap Tujia & kudzu",
        note: "Daging babi asap gantung di atas tungku kayu, disajikan dengan sayuran gunung dan sup akar kudzu.",
      },
    ],
    gallery: [
      {
        src: zhangjiajieImg,
        alt: "Pilar batu Zhangjiajie di antara kabut",
        caption: "Tiga ribu pilar, satu lautan kabut",
      },
      {
        src: expMountainImg,
        alt: "Jalur pegunungan di ketinggian",
        caption: "Jalur tepi tebing menghubungkan titik-titik pandang utama",
      },
    ],
  },
  {
    slug: "paris",
    name: "Paris",
    region: "Île-de-France",
    area: "Prancis",
    country: "Prancis",
    iso: "FR",
    continent: "europe",
    currency: "EUR",
    timezone: "CET · UTC+1",
    bestMonths: [4, 5, 6, 9, 10],
    collections: ["quiet-europe", "slow"],
    cultureNote:
      "Paris dibangun dari 20 arrondissement yang masing-masing berfungsi seperti kota kecil dengan pasar, kafe, dan ritmenya sendiri. Warga Paris menjaga ritualnya — baguette pagi, apéro sore, pasar mingguan — dengan keseriusan yang membuat kota ini terasa hidup, bukan museum.",
    tagline: "Kota cahaya yang paling baik dinikmati seperti warganya: per arrondissement, per kafe, per pasar.",
    description: [
      "Menara Eiffel di tepi Seine saat senja — seperti di foto halaman ini — hanyalah pintu masuk. Paris yang sesungguhnya ada di lapisan keduanya: kanal Saint-Martin, perbukitan Montmartre, pasar Aligre, dan deretan kafe tempat satu kopi bisa menemani satu bab buku.",
      "Jangan mencoba 'menyelesaikan' Paris. Pilih dua arrondissement per hari, berjalanlah di antara keduanya, dan biarkan satu sore hilang di taman atau di tepi sungai tanpa agenda.",
    ],
    image: parisImg,
    imageAlt: "Menara Eiffel di tepi Sungai Seine saat senja",
    experiences: ["culture", "food"],
    budgetTier: 3,
    budgetEstimate: "€780–1.300",
    budgetNote: "per orang untuk 5 hari, di luar penerbangan internasional",
    daysMin: 4,
    daysMax: 6,
    popularity: 94,
    bestSeason: "April – Juni & September – Oktober",
    bestSeasonNote:
      "Musim semi dan awal gugur memberi cahaya terbaik dan keramaian yang masih terkendali. Agustus terasa kosong — banyak toko lokal tutup libur musim panas.",
    gettingThere:
      "Bandara Charles de Gaulle dan Orly terhubung kereta RER dan bus ke pusat kota. Di dalam kota, Métro dan berjalan kaki adalah kombinasi terbaik; kartu Navigo Easy menyederhanakan tarif.",
    lat: 48.8566,
    lng: 2.3522,
    highlights: [
      {
        title: "Menara Eiffel & Trocadéro",
        text: "Ikon 1889 setinggi 330 meter — pemandangan terbaik justru dari seberang sungai di Trocadéro, terutama saat senja dan lampu menara mulai berkelip tiap jam.",
      },
      {
        title: "Montmartre & Sacré-Cœur",
        text: "Bukit desa di dalam kota: basilika putih, studio pelukis tua, dan tangga-tangga yang menghindari kerumunan Place du Tertre.",
      },
      {
        title: "Le Marais",
        text: "Kuartal Yahudi dan aristokrat sekaligus: Place des Vosges, museum Picasso, dan falafel legendaris di Rue des Rosiers.",
      },
    ],
    activities: [
      "Piknik senja di Champ de Mars atau tepi Canal Saint-Martin",
      "Berburu buku di bouquinistes, kios buku hijau di sepanjang Seine",
      "Mengunjungi Musée de l'Orangerie untuk lukisan Water Lilies Monet",
      "Pasar pagi di Marché d'Aligre dan sarapan di bar kopi sebelahnya",
    ],
    tips: [
      "Museum besar tutup bergiliran (Louvre Selasa, Orsay Senin) — susun jadwal mengelilingi hari tutup.",
      "Sapa dengan 'bonjour' sebelum bertanya apa pun; sopan santun kecil ini membuka banyak pintu di Paris.",
      "Waspadai penipuan klasik di sekitar situs wisata — gelang persahabatan dan petisi palsu; cukup berjalan terus.",
    ],
    stays: [
      {
        name: "Apartemen di Le Marais",
        kind: "Apartemen kota",
        note: "Bangunan abad ke-17 dengan balok kayu, dua menit dari Place des Vosges dan stasiun Métro.",
        priceLabel: "Contoh kisaran: €130–240/malam",
      },
      {
        name: "Hotel keluarga di Quartier Latin",
        kind: "Hotel",
        note: "Kamar kecil, tangga sempit, dan sarapan croissant yang serius — Paris klasik di tepi kiri Seine.",
        priceLabel: "Contoh kisaran: €110–200/malam",
      },
    ],
    foods: [
      {
        name: "Croissant & boulangerie pagi",
        note: "Croissant au beurre dari boulangerie yang memanggang di tempat; antrean warga lokal adalah penanda kualitas terbaik.",
      },
      {
        name: "Bistro klasik",
        note: "Steak frites, soupe à l'oignon, dan crème brûlée di bistro lingkungan — cari menu chalkboard dan jam makan warga, bukan turis.",
      },
    ],
    gallery: [
      {
        src: parisImg,
        alt: "Menara Eiffel dan Seine saat senja",
        caption: "Jam biru di atas Seine",
      },
      {
        src: expCulturalImg,
        alt: "Perayaan budaya di jalanan kota tua",
        caption: "Paris hidup di jalan, kafe, dan pasarnya",
      },
    ],
  },
  {
    slug: "edinburgh",
    name: "Edinburgh",
    region: "Skotlandia",
    area: "Britania Raya",
    country: "Britania Raya",
    iso: "GB",
    continent: "europe",
    currency: "GBP",
    timezone: "GMT · UTC+0",
    bestMonths: [5, 6, 7, 8, 9],
    collections: ["quiet-europe"],
    cultureNote:
      "Edinburgh adalah kota ganda: Old Town abad pertengahan yang bertumpuk vertikal di punggung batu vulkanik, dan New Town Georgia yang terencana rapi — keduanya Situs Warisan Dunia UNESCO. Kota ini melahirkan Pencerahan Skotlandia dan, berabad kemudian, Harry Potter.",
    tagline: "Kastel di atas batu vulkanik, gang-gang berbatu, dan ibu kota festival dunia.",
    description: [
      "Kastel Edinburgh berdiri di atas leher gunung berapi yang padam, mengawasi Royal Mile yang menurun ke Istana Holyrood — seperti di foto halaman ini. Seluruh kota tua terasa seperti latar novel: closes (gang sempit) bercabang dari jalan utama menuju halaman-halaman tersembunyi.",
      "Di luar Agustus yang meledak oleh festival, Edinburgh adalah kota yang tenang dan bisa dijelajahi kaki: naik Arthur's Seat untuk panorama, turun ke Dean Village yang seperti desa dongeng, dan tutup hari di pub dengan musik folk.",
    ],
    image: edinburghImg,
    imageAlt: "Kastel Edinburgh di atas batu vulkanik dilihat dari Royal Mile",
    experiences: ["culture", "hidden"],
    budgetTier: 3,
    budgetEstimate: "£620–1.050",
    budgetNote: "per orang untuk 4 hari, di luar penerbangan internasional",
    daysMin: 3,
    daysMax: 5,
    popularity: 85,
    bestSeason: "Mei – September",
    bestSeasonNote:
      "Hari panjang dan cuaca paling bersahabat; Agustus adalah bulan festival (Fringe terbesar di dunia) — kota penuh dan harga penginapan melonjak, pesan jauh hari atau hindari.",
    gettingThere:
      "Kereta dari London King's Cross sekitar 4,5 jam melintasi pantai timur, atau penerbangan ke Bandara Edinburgh lalu trem langsung ke pusat kota.",
    lat: 55.9533,
    lng: -3.1883,
    highlights: [
      {
        title: "Kastel Edinburgh",
        text: "Benteng kerajaan di atas Castle Rock: Permata Mahkota Skotlandia, Stone of Destiny, dan meriam jam satu siang yang masih ditembakkan setiap hari.",
      },
      {
        title: "Arthur's Seat",
        text: "Gunung berapi padam setinggi 251 meter di tengah kota — pendakian satu jam untuk panorama 360 derajat Edinburgh dan Firth of Forth.",
      },
      {
        title: "Royal Mile & closes-nya",
        text: "Jalan utama kota tua sepanjang satu mil Skotlandia; menyelinaplah ke gang-gang seperti Mary King's Close untuk kota bawah tanah abad ke-17.",
      },
    ],
    activities: [
      "Berjalan menyusuri Water of Leith dari Dean Village ke Leith",
      "Tur wiski di salah satu penyulingan kota atau bar wiski klasik Grassmarket",
      "Mengunjungi Galeri Nasional Skotlandia (gratis) di The Mound",
      "Mencari makam Greyfriars Bobby dan cerita hantu kota tua dalam tur malam",
    ],
    tips: [
      "Cuaca Skotlandia berubah empat kali sehari — bawa lapisan dan jaket hujan kapan pun musimnya.",
      "Banyak museum nasional di Edinburgh gratis; sisihkan sumbangan sukarela bila mampu.",
      "Selama Fringe (Agustus), pesan pertunjukan populer dan penginapan berbulan-bulan sebelumnya.",
    ],
    stays: [
      {
        name: "Townhouse Georgia di New Town",
        kind: "Hotel butik",
        note: "Langit-langit tinggi, jendela sash raksasa, dan sarapan Skotlandia lengkap termasuk haggis.",
        priceLabel: "Contoh kisaran: £130–240/malam",
      },
      {
        name: "Apartemen di Grassmarket",
        kind: "Apartemen kota",
        note: "Menghadap langsung ke kastel, dikelilingi pub tertua kota — ramai sampai larut, dengan cara yang baik.",
        priceLabel: "Contoh kisaran: £100–180/malam",
      },
    ],
    foods: [
      {
        name: "Haggis, neeps & tatties",
        note: "Hidangan nasional Skotlandia — cicipi versi modern di restoran Skotlandia kontemporer sebelum menghakimi.",
      },
      {
        name: "Cullen skink & wiski",
        note: "Sup ikan asap kental dari timur laut Skotlandia, ditutup segelas single malt dari Speyside atau Islay.",
      },
    ],
    gallery: [
      {
        src: edinburghImg,
        alt: "Kastel Edinburgh dari esplanade",
        caption: "Kastel di atas batu — pusat gravitasi kota tua",
      },
      {
        src: expHiddenImg,
        alt: "Sudut kota tua yang jarang dikunjungi",
        caption: "Setiap close di Royal Mile menyimpan satu cerita",
      },
    ],
  },
  {
    slug: "lisbon",
    name: "Lisbon",
    region: "Lisboa, tepi Sungai Tagus",
    area: "Portugal",
    country: "Portugal",
    iso: "PT",
    continent: "europe",
    currency: "EUR",
    timezone: "WET · UTC+0",
    bestMonths: [3, 4, 5, 6, 9, 10],
    collections: ["quiet-europe", "slow"],
    cultureNote:
      "Lisbon adalah kota saudade — kerinduan melankolis yang dinyanyikan musik fado di tavern Alfama. Dibangun kembali setelah gempa dahsyat 1755, kota ini memadukan grid Pombaline yang rasional dengan labirin Moor di Alfama yang selamat dari bencana.",
    tagline: "Tujuh bukit, trem kuning, dan cahaya Atlantik yang membuat semua orang memotret lebih pelan.",
    description: [
      "Trem 28 menaiki gang-gang Alfama yang curam — seperti di foto halaman ini, dengan Kastel São Jorge menunggu di puncak — melewati katedral, miradouro, dan jemuran warga dalam satu perjalanan berguncang sejauh 7 km. Tidak ada tur kota yang lebih jujur dari trem ini.",
      "Lisbon memberi hadiah pada pengembara tanpa rencana: naik ke titik pandang mana pun saat senja, makan di tasca keluarga yang menunya ditulis tangan, dan biarkan satu malam untuk fado di Alfama.",
    ],
    image: lisbonImg,
    imageAlt: "Trem kuning Lisbon menaiki jalan berbatu menuju Kastel São Jorge",
    experiences: ["culture", "food"],
    budgetTier: 2,
    budgetEstimate: "€520–880",
    budgetNote: "per orang untuk 5 hari, di luar penerbangan internasional",
    daysMin: 3,
    daysMax: 5,
    popularity: 87,
    bestSeason: "Maret – Juni & September – Oktober",
    bestSeasonNote:
      "Cahaya musim semi dan gugur terbaik, suhu nyaman untuk menaiki bukit. Juni meriah oleh festival Santo António — sardine bakar dan pesta jalanan sebulan penuh.",
    gettingThere:
      "Bandara Lisbon terhubung metro langsung ke pusat kota. Di dalam kota, trem, funicular, dan kartu Viva Viagem mencakup semua bukit yang melelahkan.",
    lat: 38.7223,
    lng: -9.1393,
    highlights: [
      {
        title: "Alfama & Kastel São Jorge",
        text: "Distrik tertua Lisbon yang selamat dari gempa 1755: gang Moor, gereja, dan kastel dengan panorama atap terakota sampai ke Tagus.",
      },
      {
        title: "Belém",
        text: "Kuartal era penjelajahan: Menara Belém, Biara Jerónimos, dan toko asli pastel de nata sejak 1837.",
      },
      {
        title: "Miradouro Santa Catarina & Graça",
        text: "Titik-titik pandang tempat Lisbon menghabiskan senjanya — dengan kios kopi, musisi jalanan, dan jembatan 25 de Abril di kejauhan.",
      },
    ],
    activities: [
      "Naik Trem 28 ujung ke ujung di pagi hari sebelum penuh",
      "Mendengar fado vadio amatir di tavern kecil Alfama",
      "Tur sehari ke Sintra: istana warna-warni dan taman Quinta da Regaleira",
      "Makan malam di tasca: bacalhau à brás dan vinho verde dingin",
    ],
    tips: [
      "Calçada portuguesa indah tapi licin — pakai sepatu bersol kuat, terutama setelah hujan.",
      "Antre pastel de nata di Belém bergerak cepat; taburi kayu manis dan gula halus seperti warga lokal.",
      "Banyak restoran menyajikan couvert (roti dan zaitun) yang tidak gratis bila Anda memakannya — hal yang wajar, cukup tahu sejak awal.",
    ],
    stays: [
      {
        name: "Apartemen di Alfama",
        kind: "Apartemen kota",
        note: "Jendela menghadap atap dan sungai, fado terdengar samar dari tavern di bawah pada malam hari.",
        priceLabel: "Contoh kisaran: €80–150/malam",
      },
      {
        name: "Pousada bergaya di Chiado",
        kind: "Hotel butik",
        note: "Di antara toko buku tertua di dunia dan kafe-kafe sastra — jantung Lisbon yang elegan.",
        priceLabel: "Contoh kisaran: €130–230/malam",
      },
    ],
    foods: [
      {
        name: "Pastel de nata",
        note: "Tart custard telur berlapis renyah dari resep rahasia biarawan Jerónimos — paling enak hangat, langsung dari oven.",
      },
      {
        name: "Bacalhau & sardinha",
        note: "Ikan kod asin yang diolah ratusan cara, dan sarden panggang arang yang menjadi bintang setiap festival musim panas.",
      },
    ],
    gallery: [
      {
        src: lisbonImg,
        alt: "Trem kuning menaiki bukit Alfama",
        caption: "Trem 28 — tur kota paling jujur di Lisbon",
      },
      {
        src: expFoodImg,
        alt: "Meja makan penuh hidangan lokal",
        caption: "Tasca keluarga: menu tulisan tangan, porsi tidak pelit",
      },
    ],
  },
  {
    slug: "amsterdam",
    name: "Amsterdam",
    region: "Holland Utara",
    area: "Belanda",
    country: "Belanda",
    iso: "NL",
    continent: "europe",
    currency: "EUR",
    timezone: "CET · UTC+1",
    bestMonths: [4, 5, 6, 7, 8, 9],
    collections: ["quiet-europe", "slow"],
    cultureNote:
      "Amsterdam dibangun di atas air dan toleransi dagang: rumah-rumah kanal abad ke-17 sengaja dibuat sempit karena pajak dihitung dari lebar fasad. Budaya gezellig — kehangatan yang nyaman — mengatur kafe cokelat (bruin café) dan cara warga menghias ambang jendela mereka.",
    tagline: "Cincin kanal abad ke-17, 12.000 sepeda per jembatan, dan museum kelas dunia dalam radius bersepeda.",
    description: [
      "Rumah-rumah kanal yang miring dan berwarna-warni terpantul di air Grachtengordel — seperti di foto halaman ini — adalah hasil perencanaan kota abad ke-17 yang kini dilindungi UNESCO. Setiap fasad miring ke depan dengan sengaja, agar perabot bisa diangkat lewat katrol di atap.",
      "Amsterdam paling baik dijelajahi seperti warganya: dengan sepeda, berhenti di pasar dan kafe di antara museum. Sisihkan Jordaan dan kawasan Noord (naik feri gratis) untuk melihat kota di luar kartu pos.",
    ],
    image: amsterdamImg,
    imageAlt: "Rumah-rumah kanal Amsterdam terpantul di air kanal",
    experiences: ["culture"],
    budgetTier: 3,
    budgetEstimate: "€720–1.200",
    budgetNote: "per orang untuk 4 hari, di luar penerbangan internasional",
    daysMin: 3,
    daysMax: 5,
    popularity: 88,
    bestSeason: "April – September",
    bestSeasonNote:
      "Akhir April–Mei adalah musim tulip di Keukenhof; musim panas memberi hari terpanjang untuk kanal. Musim dingin kelabu tetapi museum tetap hangat dan lebih sepi.",
    gettingThere:
      "Kereta dari Bandara Schiphol ke Amsterdam Centraal hanya 15–20 menit. Di dalam kota, tram dan sepeda sewa mencakup semuanya; kartu OV-chip atau pembayaran contactless berlaku di semua moda.",
    lat: 52.3676,
    lng: 4.9041,
    highlights: [
      {
        title: "Grachtengordel",
        text: "Tiga kanal utama — Herengracht, Keizersgracht, Prinsengracht — dengan rumah-rumah pedagang terkaya era Keemasan Belanda.",
      },
      {
        title: "Rijksmuseum & Museum Van Gogh",
        text: "Dua museum terbesar Belanda bersebelahan di Museumplein: Rembrandt dan Vermeer di satu sisi, Van Gogh terlengkap di dunia di sisi lain.",
      },
      {
        title: "Jordaan & Sembilan Jalan",
        text: "Bekas kuartal buruh yang menjadi lingkungan paling dicintai kota: galeri kecil, pasar Sabtu, dan kafe di tepi kanal sempit.",
      },
    ],
    activities: [
      "Menyewa sepeda dan menyusuri kanal sampai Vondelpark",
      "Pasar Albert Cuyp: stroopwafel hangat dan haring mentah ala Amsterdam",
      "Naik feri gratis ke Amsterdam Noord untuk NDSM dan museum film EYE",
      "Tur perahu kanal kecil terbuka — lebih intim dari perahu wisata besar",
    ],
    tips: [
      "Pesan tiket Van Gogh dan Anne Frank House berminggu-minggu sebelumnya; keduanya selalu habis.",
      "Jalur sepeda bukan trotoar — selalu tengok dua arah sebelum menyeberang jalur merah muda.",
      "Kartu I amsterdam City Card masuk akal hanya bila Anda mengunjungi banyak museum berbayar dalam waktu singkat.",
    ],
    stays: [
      {
        name: "Hotel rumah kanal di Herengracht",
        kind: "Hotel butik",
        note: "Kamar di rumah pedagang abad ke-17 dengan jendela setinggi langit-langit menghadap kanal.",
        priceLabel: "Contoh kisaran: €160–280/malam",
      },
      {
        name: "Houseboat di Prinsengracht",
        kind: "Penginapan unik",
        note: "Tidur di atas air seperti ratusan warga Amsterdam — bergoyang lembut setiap perahu lewat.",
        priceLabel: "Contoh kisaran: €120–220/malam",
      },
    ],
    foods: [
      {
        name: "Stroopwafel & appeltaart",
        note: "Wafel sirup tipis yang dipanggang di depan Anda di pasar, dan pai apel tinggi dengan krim di kafe klasik Jordaan.",
      },
      {
        name: "Rijsttafel",
        note: "Warisan kolonial Indonesia-Belanda: belasan lauk kecil Nusantara disajikan sekaligus — sejarah Amsterdam di atas meja.",
      },
    ],
    gallery: [
      {
        src: amsterdamImg,
        alt: "Rumah kanal Amsterdam dan pantulannya",
        caption: "Grachtengordel — fasad sempit, jendela besar, pajak kecil",
      },
      {
        src: expCulturalImg,
        alt: "Kehidupan jalanan kota kanal",
        caption: "Kota yang dirancang untuk kapal, dijalani dengan sepeda",
      },
    ],
  },
  {
    slug: "barcelona",
    name: "Barcelona",
    region: "Katalonia",
    area: "Spanyol",
    country: "Spanyol",
    iso: "ES",
    continent: "europe",
    currency: "EUR",
    timezone: "CET · UTC+1",
    bestMonths: [5, 6, 9, 10],
    collections: ["quiet-europe"],
    cultureNote:
      "Barcelona adalah ibu kota Katalonia dengan bahasa dan identitasnya sendiri. Wajah modernnya dibentuk Modernisme — Gaudí, Domènech, dan Puig — dan rencana grid Eixample abad ke-19 dengan blok-blok bersudut potong yang kini dipulihkan menjadi superblok ramah pejalan kaki.",
    tagline: "Kota Gaudí di tepi Mediterania: fasad seperti ombak, grid oktagonal, dan tapas sampai tengah malam.",
    description: [
      "Sagrada Família telah dibangun sejak 1882 dan masih belum selesai — menara-menaranya, seperti di foto halaman ini, adalah hutan batu yang dirancang Gaudí dari bentuk-bentuk alam. Ia adalah ringkasan Barcelona: ambisius, organik, dan selalu dalam proses.",
      "Susun kota ini per lapisan: Gothic Quarter yang labirin, Eixample yang teratur dengan karya-karya Gaudí, lalu bukit Montjuïc dan pantai Barceloneta untuk menutup hari seperti warga lokal.",
    ],
    image: barcelonaImg,
    imageAlt: "Menara-menara Sagrada Família di Barcelona menjulang ke langit biru",
    experiences: ["culture", "food"],
    budgetTier: 2,
    budgetEstimate: "€580–980",
    budgetNote: "per orang untuk 5 hari, di luar penerbangan internasional",
    daysMin: 3,
    daysMax: 5,
    popularity: 91,
    bestSeason: "Mei – Juni & September – Oktober",
    bestSeasonNote:
      "Laut cukup hangat, kota belum (atau tidak lagi) mendidih. Agustus panas dan lembap — banyak warga pergi dan sebagian restoran lokal tutup.",
    gettingThere:
      "Bandara El Prat terhubung Aerobús dan kereta ke pusat kota. Metro Barcelona padat dan murah; sebagian besar Eixample dan kota tua nyaman dijelajahi kaki.",
    lat: 41.3874,
    lng: 2.1686,
    highlights: [
      {
        title: "Sagrada Família",
        text: "Basilika Gaudí dengan interior seperti hutan cahaya — pesan tiket daring jauh hari dan pilih jam pagi saat cahaya menembus kaca patri timur.",
      },
      {
        title: "Park Güell & Casa Batlló",
        text: "Taman mosaik naga dan rumah berfasad tulang di Passeig de Gràcia — dua wajah Gaudí yang paling mudah dicapai dalam satu hari.",
      },
      {
        title: "Barri Gòtic & Katedral",
        text: "Jantung Romawi dan abad pertengahan Barcelona: gang sempit, Plaça del Rei, dan sisa tembok Romawi di antara bar vermouth.",
      },
    ],
    activities: [
      "Vermouth dan tapas siang di bar klasik Gràcia",
      "Berbelanja dan sarapan di Pasar Sant Josep La Boqueria (masuk dari sisi belakang untuk harga warga)",
      "Naik ke Bunkers del Carmel untuk panorama kota saat senja",
      "Berenang dan makan paella tepi pantai di Barceloneta",
    ],
    tips: [
      "Jaga tas di La Rambla dan metro — pencopetan adalah industri lokal yang tidak diinginkan di sini.",
      "Jam makan Spanyol terlambat: makan siang jam 14.00, makan malam jarang sebelum 21.00.",
      "Hormati warga Eixample dan Gothic Quarter: hindari kebisingan malam di jalan perumahan.",
    ],
    stays: [
      {
        name: "Apartemen Eixample",
        kind: "Apartemen kota",
        note: "Langit-langit tinggi, lantai hidrolik bermotif, dan balkon ke blok oktagonal khas Barcelona.",
        priceLabel: "Contoh kisaran: €110–190/malam",
      },
      {
        name: "Hotel butik di Gothic Quarter",
        kind: "Hotel butik",
        note: "Bangunan batu tua dengan halaman dalam yang sejuk, selangkah dari katedral.",
        priceLabel: "Contoh kisaran: €130–230/malam",
      },
    ],
    foods: [
      {
        name: "Tapas & vermouth",
        note: "Patatas bravas, pan con tomate, dan segelas vermouth rumahan — ritual aperitivo Katalan sebelum makan siang.",
      },
      {
        name: "Paella & fideuà",
        note: "Paella seafood di tepi pantai dan fideuà — versi mi pendeknya — dimasak dalam wajan lebar dan dimakan bersama dari wajannya.",
      },
    ],
    gallery: [
      {
        src: barcelonaImg,
        alt: "Sagrada Família dari bawah",
        caption: "Masih dibangun sejak 1882 — dan memang itu intinya",
      },
      {
        src: expFoodImg,
        alt: "Tapas dan hidangan kecil di meja bar",
        caption: "Siang di Barcelona dimulai dengan vermouth",
      },
    ],
  },
  {
    slug: "cairo",
    name: "Kairo & Giza",
    region: "Mesir Hilir, tepi Nil",
    area: "Mesir",
    country: "Mesir",
    iso: "EG",
    continent: "africa",
    currency: "EGP",
    timezone: "EET · UTC+2",
    bestMonths: [10, 11, 2, 3, 4],
    collections: ["off-trail"],
    cultureNote:
      "Kairo adalah kota berlapis 5.000 tahun: piramida firaun di tepi barat, kota Islam abad pertengahan dengan seribu menara, dan metropolis modern 20 juta jiwa — semuanya hidup bersamaan. Warga menyebutnya Umm al-Dunya, Ibu Dunia.",
    tagline: "Piramida terakhir keajaiban kuno, kota seribu menara, dan Nil yang mengalir di antara keduanya.",
    description: [
      "Piramida Giza berdiri di tepi gurun persis di tempat kota berakhir — seperti di foto halaman ini, Anda bisa melihat Khufu, Khafre, dan Menkaure sekaligus dari dataran tingginya. Ini satu-satunya keajaiban dunia kuno yang masih berdiri, dan skalanya tetap sulit dipercaya dari foto mana pun.",
      "Berikan Kairo waktu untuk lapisannya yang lain: Kairo Islam dengan masjid dan madrasahnya, bazar Khan el-Khalili, dan malam di kafe tepi Nil. Kota ini kacau, berdebu, dan luar biasa hidup.",
    ],
    image: cairoImg,
    imageAlt: "Tiga piramida Giza di tepi gurun dengan kota Kairo di kejauhan",
    experiences: ["culture", "hidden"],
    budgetTier: 1,
    budgetEstimate: "E£14.500–24.000",
    budgetNote: "per orang untuk 5 hari, di luar penerbangan internasional",
    daysMin: 3,
    daysMax: 5,
    popularity: 89,
    bestSeason: "Oktober – April",
    bestSeasonNote:
      "Musim sejuk Mesir; siang nyaman untuk situs terbuka. Hindari Juni–Agustus saat dataran Giza memanggang di atas 35°C.",
    gettingThere:
      "Penerbangan internasional ke Kairo (CAI). Untuk Giza, taksi daring dari pusat kota sekitar 45–60 menit tergantung lalu lintas; metro jalur 2 mencapai stasiun Giza lalu lanjut taksi pendek.",
    lat: 30.0444,
    lng: 31.2357,
    highlights: [
      {
        title: "Dataran Tinggi Giza",
        text: "Tiga piramida besar, Sphinx, dan kuil lembah dalam satu kompleks — datang saat gerbang buka untuk cahaya pagi dan keramaian yang lebih tipis.",
      },
      {
        title: "Grand Egyptian Museum",
        text: "Museum arkeologi terbesar di dunia di kaki piramida, rumah baru bagi koleksi Tutankhamun yang lengkap untuk pertama kalinya.",
      },
      {
        title: "Kairo Islam & Khan el-Khalili",
        text: "Bazar abad ke-14 di jantung kota Mamluk: gang tembaga, kedai rempah, dan kafe Naguib Mahfouz untuk teh mint.",
      },
    ],
    activities: [
      "Naik felucca menyusuri Nil saat matahari terbenam",
      "Menjelajahi masjid Sultan Hassan dan Benteng Salahuddin",
      "Tur sehari ke Saqqara: piramida bertingkat Djoser yang lebih tua dari Giza",
      "Makan malam koshari di kedai legendaris pusat kota",
    ],
    tips: [
      "Sepakati harga taksi dan pemandu sebelum berangkat; untuk kenyamanan, gunakan aplikasi taksi daring.",
      "Di kompleks Giza, tolak dengan sopan namun tegas tawaran foto unta 'gratis' dan pemandu tak resmi.",
      "Bawa air dan topi — naungan di dataran piramida hampir tidak ada di luar pagi hari.",
    ],
    stays: [
      {
        name: "Hotel dengan balkon hadap piramida di Giza",
        kind: "Hotel",
        note: "Sarapan di atap dengan Khafre tepat di depan mata — alasan banyak pelancong memilih menginap di sisi Giza.",
        priceLabel: "Contoh kisaran: E£1.800–3.500/malam",
      },
      {
        name: "Hotel warisan di Downtown Kairo",
        kind: "Hotel",
        note: "Bangunan belle époque di dekat Museum Mesir lama dan kafe-kafe sastra Kairo.",
        priceLabel: "Contoh kisaran: E£1.500–3.000/malam",
      },
    ],
    foods: [
      {
        name: "Koshari",
        note: "Nasi, lentil, makaroni, dan bawang goreng dalam saus tomat cuka — makanan rakyat Mesir yang mengenyangkan dan adiktif.",
      },
      {
        name: "Ful & ta'ameya",
        note: "Kacang fava tumbuk dan falafel versi Mesir dari kacang fava — sarapan standar dari gerobak sampai hotel.",
      },
    ],
    gallery: [
      {
        src: cairoImg,
        alt: "Piramida Giza dan tepi kota Kairo",
        caption: "Tempat gurun dan kota 20 juta jiwa bertemu",
      },
      {
        src: expCulturalImg,
        alt: "Perayaan dan ritual budaya",
        caption: "Kairo tidak pernah benar-benar tidur",
      },
    ],
  },
  {
    slug: "serengeti",
    name: "Serengeti",
    region: "Tanzania Utara",
    area: "Tanzania",
    country: "Tanzania",
    iso: "TZ",
    continent: "africa",
    currency: "TZS",
    timezone: "EAT · UTC+3",
    bestMonths: [6, 7, 8, 9, 10],
    collections: ["off-trail"],
    cultureNote:
      "Nama Serengeti berasal dari kata Maasai 'siringet' — tanah yang membentang tanpa akhir. Ekosistemnya dilindungi bersama oleh taman nasional Tanzania dan masyarakat Maasai yang padang penggembalaannya berbatasan langsung dengan kawasan konservasi.",
    tagline: "Dataran tanpa akhir tempat dua juta hewan bermigrasi dalam lingkaran tertua di planet ini.",
    description: [
      "Tidak ada foto yang menyiapkan Anda untuk skala Serengeti: kawanan gajah menyeberangi sabana keemasan saat matahari terbenam — seperti di foto halaman ini — hanyalah satu adegan dari migrasi besar wildebeest yang melibatkan hampir dua juta hewan sepanjang tahun.",
      "Safari di sini adalah soal ritme: game drive saat fajar ketika predator masih aktif, istirahat di kemah saat tengah hari memanggang, lalu keluar lagi menuju jam emas. Tiga sampai empat malam adalah minimum yang masuk akal.",
    ],
    image: serengetiImg,
    imageAlt: "Kawanan gajah Serengeti berjalan melintasi sabana saat matahari terbenam",
    experiences: ["nature"],
    budgetTier: 3,
    budgetEstimate: "TSh 9,5–16 juta",
    budgetNote: "per orang untuk 5 hari safari, di luar penerbangan internasional",
    daysMin: 4,
    daysMax: 6,
    popularity: 86,
    bestSeason: "Juni – Oktober",
    bestSeasonNote:
      "Musim kering: hewan berkumpul di sumber air dan penyeberangan Sungai Mara terjadi sekitar Juli–September. Musim melahirkan (calving) di selatan pada Januari–Maret sama dramatisnya dengan keramaian lebih sedikit.",
    gettingThere:
      "Terbang ke Kilimanjaro (JRO) atau Arusha, lalu penerbangan semak ke landasan di dalam taman atau berkendara sehari penuh. Hampir semua kunjungan diatur lewat operator safari berlisensi.",
    lat: -2.3333,
    lng: 34.8333,
    highlights: [
      {
        title: "Migrasi Besar",
        text: "Lingkaran tahunan wildebeest, zebra, dan gazelle mengikuti hujan melintasi Serengeti–Mara; posisinya menentukan di sektor mana Anda sebaiknya menginap.",
      },
      {
        title: "Seronera & kopjes tengah",
        text: "Lembah sungai permanen di jantung taman: singa di atas batu granit raksasa dan konsentrasi hewan sepanjang tahun.",
      },
      {
        title: "Kawah Ngorongoro (ekstensi)",
        text: "Kaldera vulkanik terbesar yang utuh di dunia, dua jam ke timur — lantai kawahnya menampung badak hitam dan kepadatan predator tertinggi Afrika.",
      },
    ],
    activities: [
      "Game drive fajar dan senja dengan pemandu pelacak berpengalaman",
      "Safari balon udara saat matahari terbit di atas dataran tengah",
      "Mengunjungi desa Maasai untuk memahami konservasi berbasis masyarakat",
      "Sundowner di atas kopje sambil menonton dataran berubah warna",
    ],
    tips: [
      "Biaya taman per hari tinggi dan sudah termasuk dalam paket operator — bandingkan paket berdasarkan total hari taman, bukan harga awal.",
      "Bawa pakaian berlapis warna netral; pagi di kendaraan terbuka bisa sangat dingin di musim kering.",
      "Teropong yang baik mengubah safari sepenuhnya — jangan hanya mengandalkan kamera ponsel.",
    ],
    stays: [
      {
        name: "Tented camp musiman mengikuti migrasi",
        kind: "Kemah safari",
        note: "Tenda kanvas mewah yang berpindah mengikuti kawanan: mandi air hangat, makan malam di bawah bintang, singa mengaum di kejauhan.",
        priceLabel: "Contoh kisaran: TSh 1,8–3,5 juta/malam termasuk game drive",
      },
      {
        name: "Lodge permanen di Seronera",
        kind: "Lodge safari",
        note: "Basis nyaman di sektor tengah dengan akses hewan sepanjang tahun dan kolam untuk jam-jam panas.",
        priceLabel: "Contoh kisaran: TSh 900 rb–1,8 juta/malam",
      },
    ],
    foods: [
      {
        name: "Nyama choma",
        note: "Daging kambing atau sapi panggang arang yang dimakan bersama di malam kemah, ditemani ugali dan kachumbari.",
      },
      {
        name: "Sarapan semak (bush breakfast)",
        note: "Meja digelar di bawah akasia setelah game drive pagi: telur, buah tropis, dan kopi Tanzania dari lereng Kilimanjaro.",
      },
    ],
    gallery: [
      {
        src: serengetiImg,
        alt: "Gajah Serengeti di jam emas",
        caption: "Siringet — tanah yang membentang tanpa akhir",
      },
      {
        src: expNatureImg,
        alt: "Alam terbuka dan penginapan di tepi liar",
        caption: "Malam di kemah: langit penuh, sinyal kosong",
      },
    ],
  },
  {
    slug: "maasai-mara",
    name: "Maasai Mara",
    region: "Lembah Rift, Kenya Barat Daya",
    area: "Kenya",
    country: "Kenya",
    iso: "KE",
    continent: "africa",
    currency: "KES",
    timezone: "EAT · UTC+3",
    bestMonths: [7, 8, 9, 10],
    collections: ["off-trail"],
    cultureNote:
      "Tanah Mara adalah tanah adat Maasai; sebagian besar cagar dikelola sebagai konservasi swasta yang menyewa lahan langsung dari keluarga Maasai. Model ini membuat pemandu terbaik di Mara adalah para pemilik tanahnya sendiri.",
    tagline: "Sabana sinematik Kenya: kucing besar terbanyak per kilometer persegi dan sungai para penyeberang.",
    description: [
      "Maasai Mara adalah ujung utara ekosistem yang sama dengan Serengeti, tetapi lebih kecil dan lebih pekat: singa beristirahat di rumput emas — seperti di foto halaman ini — cheetah berburu di dataran terbuka, dan Sungai Mara menjadi panggung penyeberangan paling terkenal di dunia satwa.",
      "Menginaplah di konservasi swasta di sekeliling cagar utama bila bisa: jumlah kendaraan dibatasi, berkendara off-road dan malam diizinkan, dan uang Anda mengalir langsung ke keluarga Maasai pemilik tanah.",
    ],
    image: maasaiMaraImg,
    imageAlt: "Sekelompok singa Maasai Mara beristirahat di sabana",
    experiences: ["nature"],
    budgetTier: 3,
    budgetEstimate: "KSh 480.000–820.000",
    budgetNote: "per orang untuk 4 hari safari, di luar penerbangan internasional",
    daysMin: 3,
    daysMax: 5,
    popularity: 85,
    bestSeason: "Juli – Oktober",
    bestSeasonNote:
      "Jendela migrasi dan penyeberangan sungai; musim hijau November–Mei lebih sepi, lebih murah, dan penuh burung migran, dengan hujan sore yang dramatis.",
    gettingThere:
      "Penerbangan semak 45 menit dari Nairobi Wilson ke landasan-landasan Mara, atau berkendara 5–6 jam. Sebagian besar kemah menjemput di landasan dengan kendaraan safari.",
    lat: -1.4933,
    lng: 35.1439,
    highlights: [
      {
        title: "Penyeberangan Sungai Mara",
        text: "Wildebeest mempertaruhkan segalanya melawan arus dan buaya — peristiwa alam yang tidak pernah bisa dijadwalkan, hanya ditunggu dengan sabar.",
      },
      {
        title: "Segitiga Mara",
        text: "Sektor barat yang dikelola ketat dengan jumlah kendaraan terbatas dan populasi badak serta cheetah yang sehat.",
      },
      {
        title: "Konservasi Mara North & Naboisho",
        text: "Kawasan swasta milik bersama keluarga Maasai: safari malam, jalan kaki berpemandu, dan kucing besar tanpa kerumunan.",
      },
    ],
    activities: [
      "Game drive sehari penuh dengan piknik di tepi Sungai Mara",
      "Safari jalan kaki bersama pemandu Maasai bersenjata tombak dan pengetahuan generasi",
      "Balon udara fajar di atas dataran Mara",
      "Mengunjungi manyatta (desa) Maasai dan sekolah yang didukung konservasi",
    ],
    tips: [
      "Pilih konservasi swasta bila anggaran memungkinkan — pengalaman satwanya terasa sangat berbeda dari cagar utama di musim puncak.",
      "Musim penyeberangan tidak bisa dipesan tanggalnya; beri kelonggaran 4–5 hari di Mara.",
      "Hormati aturan jarak satwa dan jangan pernah meminta pemandu mengejar hewan — pemandu yang baik tidak perlu diminta.",
    ],
    stays: [
      {
        name: "Kemah konservasi milik komunitas",
        kind: "Kemah safari",
        note: "Tenda mewah di tanah sewaan keluarga Maasai; staf dan pemandu hampir seluruhnya warga setempat.",
        priceLabel: "Contoh kisaran: KSh 65.000–120.000/malam termasuk aktivitas",
      },
      {
        name: "Lodge tepi Sungai Mara",
        kind: "Lodge safari",
        note: "Dek pandang di atas tebing sungai tempat kuda nil bersuara sepanjang malam.",
        priceLabel: "Contoh kisaran: KSh 45.000–85.000/malam",
      },
    ],
    foods: [
      {
        name: "Makan malam boma",
        note: "Panggang terbuka di kandang berduri tradisional: daging bakar, sayuran, dan cerita pemandu di sekitar api.",
      },
      {
        name: "Kopi & teh Kenya",
        note: "Kenya menghasilkan sebagian kopi arabika dan teh ungu terbaik dunia — cicipi keduanya di sumbernya saat transit Nairobi.",
      },
    ],
    gallery: [
      {
        src: maasaiMaraImg,
        alt: "Singa-singa Mara beristirahat di rumput",
        caption: "Kucing besar adalah warga tetap, kita hanya tamu",
      },
      {
        src: expNatureImg,
        alt: "Sabana terbuka dan langit luas",
        caption: "Musim hijau mengubah Mara menjadi taman berbunga",
      },
    ],
  },
  {
    slug: "sossusvlei",
    name: "Sossusvlei & Gurun Namib",
    region: "Taman Namib-Naukluft",
    area: "Namibia",
    country: "Namibia",
    iso: "NA",
    continent: "africa",
    currency: "NAD",
    timezone: "CAT · UTC+2",
    bestMonths: [5, 6, 7, 8, 9, 10],
    collections: ["off-trail"],
    cultureNote:
      "Namib dianggap gurun tertua di dunia — sekitar 55–80 juta tahun. Bagi masyarakat Nama dan Damara, dune dan sungai kering Tsauchab adalah peta air dan leluhur; pohon camelthorn mati di Deadvlei telah berdiri sebagai patung selama hampir satu milenium.",
    tagline: "Duna merah tertinggi di dunia dan pohon-pohon mati berusia 900 tahun di atas tanah liat putih.",
    description: [
      "Deadvlei adalah cekungan tanah liat putih tempat pohon camelthorn mati kehausan sekitar 900 tahun lalu dan terlalu kering untuk membusuk — siluet hitamnya berdiri di depan duna oranye raksasa, seperti di foto halaman ini. Ini salah satu lanskap paling banyak difoto di Afrika, dan tetap terasa asing dari planet lain saat dilihat langsung.",
      "Sossusvlei menuntut keberangkatan gelap: gerbang Sesriem buka saat matahari terbit, dan duna seperti Big Daddy (325 meter) harus didaki sebelum panas siang membuat pasir tak tertahankan.",
    ],
    image: sossusvleiImg,
    imageAlt: "Pohon camelthorn mati di Deadvlei dengan duna merah Sossusvlei di belakangnya",
    experiences: ["nature", "hidden"],
    budgetTier: 3,
    budgetEstimate: "N$16.500–28.000",
    budgetNote: "per orang untuk 4 hari, di luar penerbangan internasional",
    daysMin: 3,
    daysMax: 4,
    popularity: 83,
    bestSeason: "Mei – Oktober",
    bestSeasonNote:
      "Musim kering dan sejuk; malam bisa mendekati titik beku di musim dingin Namibia. Musim panas (November–April) membawa panas ekstrem dan badai petir sesekali yang membuat sungai kering mengalir singkat.",
    gettingThere:
      "Berkendara 4–5 jam dari Windhoek ke Sesriem lewat jalan pegunungan Spreetshoogte; 60 km terakhir ke Sossusvlei beraspal, dan 5 km terakhir ke Deadvlei hanya untuk 4x4 atau antar-jemput taman.",
    lat: -24.7391,
    lng: 15.4719,
    highlights: [
      {
        title: "Deadvlei",
        text: "Cekungan putih berisi hutan pohon mati berumur sembilan abad dengan latar Duna Big Daddy — datanglah sebelum jam 9 untuk cahaya dan kesunyian terbaik.",
      },
      {
        title: "Duna 45 & Big Daddy",
        text: "Dua pendakian klasik: Duna 45 untuk matahari terbit yang mudah, Big Daddy untuk turun berlari langsung ke Deadvlei.",
      },
      {
        title: "Ngarai Sesriem",
        text: "Retakan sempit sedalam 30 meter yang diukir sungai Tsauchab — tempat berlindung yang sejuk di tengah hari gurun.",
      },
    ],
    activities: [
      "Mendaki punggung duna saat fajar dan meluncur turun sebelum sarapan",
      "Penerbangan panorama di atas lautan duna sampai pantai Atlantik",
      "Jalan malam mencari satwa gurun kecil bersama pemandu: tokek, rubah telinga kelelawar, bunglon",
      "Mengamati bintang — Namib adalah salah satu langit tergelap yang tersisa di Bumi",
    ],
    tips: [
      "Menginap di dalam gerbang taman (Sesriem) memberi keunggulan satu jam menuju duna sebelum gerbang luar dibuka.",
      "Bawa minimal 2 liter air per orang untuk pendakian duna; pasir melipatgandakan usaha dan panas.",
      "Sewa 4x4 dengan ban yang sesuai dan ketahui cara mengurangi tekanan ban untuk pasir dalam.",
    ],
    stays: [
      {
        name: "Lodge gurun di Sesriem",
        kind: "Lodge",
        note: "Kamar beratap ilalang dengan dek pribadi menghadap dataran dan pegunungan Naukluft.",
        priceLabel: "Contoh kisaran: N$4.500–8.500/malam",
      },
      {
        name: "Kemah di dalam gerbang taman",
        kind: "Perkemahan",
        note: "Petak kemah dengan pohon camelthorn sendiri — satu-satunya cara sah berada di jalan duna sebelum fajar.",
        priceLabel: "Contoh kisaran: N$600–1.100/malam",
      },
    ],
    foods: [
      {
        name: "Braai Namibia",
        note: "Panggang kayu keras di bawah langit gurun: daging rusa (oryx, kudu), sosis boerewors, dan roti potjie.",
      },
      {
        name: "Makan malam di bawah bintang",
        note: "Banyak lodge menggelar meja di dataran terbuka — makanan Jerman-Namibia dengan Bima Sakti sebagai langit-langitnya.",
      },
    ],
    gallery: [
      {
        src: sossusvleiImg,
        alt: "Deadvlei dan duna merah raksasa",
        caption: "Pohon yang mati 900 tahun lalu, masih berdiri",
      },
      {
        src: expHiddenImg,
        alt: "Lanskap terpencil yang jarang dikunjungi",
        caption: "Di Namib, jarak adalah bagian dari pemandangan",
      },
    ],
  },
  {
    slug: "grand-canyon",
    name: "Grand Canyon",
    region: "Arizona, South Rim",
    area: "Amerika Serikat",
    country: "Amerika Serikat",
    iso: "US",
    continent: "north-america",
    currency: "USD",
    timezone: "MST · UTC-7",
    bestMonths: [3, 4, 5, 9, 10],
    collections: ["mountains"],
    cultureNote:
      "Grand Canyon adalah tanah leluhur 11 suku asli Amerika, termasuk Havasupai yang masih tinggal di dasar ngarai dan Hopi yang menganggapnya tempat asal usul. Sungai Colorado mengukir dua miliar tahun sejarah bumi ke dalam dindingnya.",
    tagline: "Ngarai selebar 29 km dan sedalam 1,8 km — skala yang tidak bisa ditangkap kamera mana pun.",
    description: [
      "Berdiri di tepi South Rim dan melihat lapisan demi lapisan batu membentang sampai horizon — seperti di foto halaman ini — adalah pelajaran geologi dan kerendahan hati sekaligus. Grand Canyon bukan satu pemandangan, melainkan 446 km sungai, ngarai samping, dan kuil batu.",
      "Kebanyakan pengunjung hanya berdiri di titik pandang; canyon memberi hadiah pada yang turun. Bahkan satu jam menuruni jalur Bright Angel mengubah segalanya: dinding menjulang di atas Anda dan sungai mulai terdengar.",
    ],
    image: grandCanyonImg,
    imageAlt: "Panorama Grand Canyon dari South Rim dengan lapisan batuan berwarna",
    experiences: ["mountain", "nature"],
    budgetTier: 2,
    budgetEstimate: "$780–1.300",
    budgetNote: "per orang untuk 4 hari, di luar penerbangan internasional",
    daysMin: 2,
    daysMax: 4,
    popularity: 93,
    bestSeason: "Maret – Mei & September – November",
    bestSeasonNote:
      "Suhu tepi nyaman dan jalur dapat dijelajahi. Musim panas membuat dasar ngarai menembus 40°C; musim dingin membawa salju di tepi (South Rim 2.100 mdpl) meski pemandangannya jernih.",
    gettingThere:
      "Terbang ke Phoenix atau Las Vegas lalu berkendara 3,5–4,5 jam, atau kereta Grand Canyon Railway dari Williams. Bus antar-jemput gratis menghubungkan semua titik pandang South Rim.",
    lat: 36.1069,
    lng: -112.1129,
    highlights: [
      {
        title: "Mather Point & Rim Trail",
        text: "Titik pandang matahari terbit klasik di dekat pusat pengunjung, terhubung jalur tepi beraspal 21 km yang bisa dijelajahi per segmen.",
      },
      {
        title: "Desert View Watchtower",
        text: "Menara batu 1932 karya Mary Colter di ujung timur South Rim dengan mural Hopi dan pandangan pertama ke Sungai Colorado.",
      },
      {
        title: "Bright Angel Trail",
        text: "Jalur utama turun ke dasar ngarai dengan rumah peristirahatan berjarak teratur — aturan emasnya: waktu turun dua kali waktu naik.",
      },
    ],
    activities: [
      "Trekking turun sebagian jalur South Kaibab ke Ooh Aah Point saat fajar",
      "Tur ranger gratis: geologi, kondor California, dan sejarah suku asli",
      "Bersepeda jalur Greenway di sepanjang tepi yang bebas kendaraan",
      "Arung jeram Sungai Colorado — dari trip sehari di hilir sampai ekspedisi berminggu-minggu",
    ],
    tips: [
      "Pesan penginapan di dalam taman (El Tovar, Maswik) berbulan-bulan sebelumnya; alternatifnya kota Tusayan dan Williams.",
      "Jangan pernah mencoba turun ke sungai dan naik kembali dalam satu hari — papan peringatan di setiap awal jalur ada karena alasan nyata.",
      "Bawa air jauh lebih banyak dari perkiraan; tidak ada air minum di sebagian besar jalur turun.",
    ],
    stays: [
      {
        name: "Lodge bersejarah di tepi ngarai",
        kind: "Lodge taman nasional",
        note: "Bangunan kayu dan batu 1905 tepat di bibir South Rim — pesan kamar hadap ngarai setahun sebelumnya.",
        priceLabel: "Contoh kisaran: $220–380/malam",
      },
      {
        name: "Motel di Williams, Route 66",
        kind: "Motel kota kecil",
        note: "Kota gerbang kereta dengan jalan utama Route 66 yang masih hidup, satu jam dari tepi ngarai.",
        priceLabel: "Contoh kisaran: $110–180/malam",
      },
    ],
    foods: [
      {
        name: "Masakan Southwest",
        note: "Chili hijau, roti goreng Navajo, dan daging panggang mesquite di lodge-lodge taman dan kota-kota gerbang.",
      },
      {
        name: "Sarapan di ruang makan bersejarah",
        note: "Pancake buttermilk dan kopi tanpa batas di El Tovar Dining Room sambil menonton ngarai berubah warna.",
      },
    ],
    gallery: [
      {
        src: grandCanyonImg,
        alt: "Grand Canyon dari titik pandang South Rim",
        caption: "Dua miliar tahun, terlihat dalam satu pandangan",
      },
      {
        src: expMountainImg,
        alt: "Jalur pendakian pegunungan",
        caption: "Turun satu jam, dan canyon menjadi milik Anda",
      },
    ],
  },
  {
    slug: "oaxaca",
    name: "Oaxaca",
    region: "Lembah Tengah Oaxaca",
    area: "Meksiko",
    country: "Meksiko",
    iso: "MX",
    continent: "north-america",
    currency: "MXN",
    timezone: "CST · UTC-6",
    bestMonths: [10, 11, 12, 1, 2, 3, 4],
    collections: [],
    cultureNote:
      "Oaxaca adalah jantung masyarakat adat Meksiko — Zapotek dan Mixtek — dengan 16 kelompok etnolinguistik di satu negara bagian. Dapurnya, yang berakar pada jagung asli dan cokelat, dianggap fondasi masakan Meksiko dan dilindungi UNESCO sebagai warisan kemanusiaan.",
    tagline: "Ibu kota kuliner Meksiko: tujuh mole, pasar berusia berabad, dan jalanan warna permen.",
    description: [
      "Jalan-jalan berbatu di pusat sejarah Oaxaca diwarnai fasad biru, kuning, dan magenta dengan bougainvillea tumpah dari balkon, semuanya mengarah ke katedral batu hijau di zócalo — seperti di foto halaman ini. Kota kolonial ini berjalan dengan kecepatan pasar dan dapur.",
      "Datanglah dengan perut kosong dan jadwal longgar: pagi di reruntuhan Zapotek Monte Albán, siang di pasar Benito Juárez, sore di bengkel alebrijes dan tenun, malam dengan mezcal di bar kecil yang hanya diketahui warga.",
    ],
    image: oaxacaImg,
    imageAlt: "Jalan warna-warni Oaxaca menuju katedral batu di ujung jalan",
    experiences: ["culture", "food"],
    budgetTier: 1,
    budgetEstimate: "Mex$9.800–16.500",
    budgetNote: "per orang untuk 5 hari, di luar penerbangan internasional",
    daysMin: 3,
    daysMax: 5,
    popularity: 79,
    bestSeason: "Oktober – April",
    bestSeasonNote:
      "Musim kering; akhir Oktober–awal November adalah Día de los Muertos, perayaan terbesar Oaxaca — pesan penginapan jauh-jauh hari. Musim hujan sore hari pada Juni–September membuat lembah hijau dramatis.",
    gettingThere:
      "Penerbangan domestik dari Mexico City sekitar 1 jam atau bus malam mewah 6–7 jam. Pusat sejarah nyaman dijelajahi kaki; colectivo dan taksi menjangkau desa-desa lembah.",
    lat: 17.0732,
    lng: -96.7266,
    highlights: [
      {
        title: "Monte Albán",
        text: "Ibu kota Zapotek di puncak bukit yang diratakan 2.500 tahun lalu: piramida, lapangan bola, dan panorama 360 derajat lembah.",
      },
      {
        title: "Santo Domingo & museum budaya",
        text: "Gereja barok berlapis emas dengan museum terbaik Meksiko di biara sebelahnya — termasuk harta karun Makam 7 Monte Albán.",
      },
      {
        title: "Pasar Benito Juárez & 20 de Noviembre",
        text: "Dua pasar bersebelahan: chapulines (belalang cabai), cokelat giling batu, dan lorong asap daging panggang yang legendaris.",
      },
    ],
    activities: [
      "Kelas memasak mole negro dari belanja pasar sampai meja makan",
      "Tur desa kerajinan: alebrijes San Martín Tilcajete dan tenun Teotitlán del Valle",
      "Berenang di Hierve el Agua, mata air mineral di tepi tebing dengan 'air terjun' batu membatu",
      "Pencicipan mezcal artisanal di palenque keluarga di Santiago Matatlán",
    ],
    tips: [
      "Mezcal diminum perlahan dan selalu dengan makanan — hormati minuman ini seperti warganya.",
      "Selama Día de los Muertos, bersikaplah sebagai tamu di pemakaman: minta izin sebelum memotret altar keluarga.",
      "Bawa uang tunai kecil; banyak pasar dan desa kerajinan tidak menerima kartu.",
    ],
    stays: [
      {
        name: "Casa kolonial di pusat sejarah",
        kind: "Hotel butik",
        note: "Halaman dalam berpilar dengan pohon bugenvil, dua blok dari zócalo.",
        priceLabel: "Contoh kisaran: Mex$1.800–3.200/malam",
      },
      {
        name: "Penginapan keluarga di Jalatlaco",
        kind: "Penginapan rumahan",
        note: "Lingkungan mural dan kafe di tepi pusat — lebih tenang, sama cantiknya.",
        priceLabel: "Contoh kisaran: Mex$800–1.400/malam",
      },
    ],
    foods: [
      {
        name: "Tujuh mole Oaxaca",
        note: "Dari mole negro yang dalam berisi cokelat dan cabai kering sampai mole verde yang segar — masing-masing dengan hari festivalnya sendiri.",
      },
      {
        name: "Tlayuda & memela",
        note: "Tortilla raksasa panggang arang dengan asiento, quesillo, dan tasajo — pizza Oaxaca yang dimakan lipat di pasar malam.",
      },
    ],
    gallery: [
      {
        src: oaxacaImg,
        alt: "Jalan warna-warni menuju katedral Oaxaca",
        caption: "Andador Macedonio Alcalá — jalan utama kota tua",
      },
      {
        src: expFoodImg,
        alt: "Hidangan pasar dan meja bersama",
        caption: "Di Oaxaca, pasar adalah restoran terbaik kota",
      },
    ],
  },
  {
    slug: "arenal",
    name: "Arenal & La Fortuna",
    region: "Alajuela, Dataran Utara",
    area: "Kosta Rika",
    country: "Kosta Rika",
    iso: "CR",
    continent: "north-america",
    currency: "CRC",
    timezone: "CST · UTC-6",
    bestMonths: [12, 1, 2, 3, 4],
    collections: [],
    cultureNote:
      "Kosta Rika menghapus tentaranya pada 1948 dan mengalihkan anggarannya ke pendidikan dan taman nasional — seperempat wilayahnya kini dilindungi. Ungkapan 'pura vida' bukan slogan pariwisata di sini, melainkan cara warga menilai waktu, alam, dan satu sama lain.",
    tagline: "Kerucut vulkanik sempurna di atas danau, hutan hujan, dan mata air panas di setiap ujung jalan.",
    description: [
      "Gunung Arenal adalah kerucut yang digambar anak-anak saat membayangkan gunung berapi: simetris, hijau, dan menjulang sendirian di atas Danau Arenal — seperti di foto halaman ini. Setelah letusan besar 1968, ia menjadi jantung wisata petualangan Kosta Rika.",
      "La Fortuna, kota di kakinya, adalah basis yang mudah: pagi berjalan di jalur lava dan jembatan gantung hutan, siang berendam di sungai panas yang mengalir bebas, sore arung jeram di Sungai Balsa.",
    ],
    image: arenalImg,
    imageAlt: "Gunung berapi Arenal menjulang di seberang Danau Arenal, Kosta Rika",
    experiences: ["nature", "mountain"],
    budgetTier: 2,
    budgetEstimate: "₡320.000–540.000",
    budgetNote: "per orang untuk 5 hari, di luar penerbangan internasional",
    daysMin: 3,
    daysMax: 5,
    popularity: 84,
    bestSeason: "Desember – April",
    bestSeasonNote:
      "Musim kering memberi peluang terbaik melihat puncak Arenal tanpa topi awan. Musim hijau (Mei–November) lebih sepi dan murah, dengan hutan paling subur dan hujan sore yang bisa direncanakan.",
    gettingThere:
      "Berkendara 3 jam dari San José (SJO) lewat pegunungan, atau penerbangan domestik ke La Fortuna. Banyak pelancong menggabungkannya dengan Monteverde lewat kombinasi perahu-darat melintasi danau.",
    lat: 10.4626,
    lng: -84.7031,
    highlights: [
      {
        title: "Taman Nasional Gunung Arenal",
        text: "Jalur menembus aliran lava 1968 dan 1992 menuju titik pandang danau — dengan toucan, coati, dan hutan yang merebut kembali lava.",
      },
      {
        title: "Air Terjun La Fortuna",
        text: "Air terjun 70 meter ke kolam hijau jernih, dicapai dengan 530 anak tangga menuruni ngarai hutan.",
      },
      {
        title: "Jembatan Gantung Mistico",
        text: "Rangkaian jembatan di kanopi hutan hujan dengan pandangan setinggi mata burung ke Arenal dan penghuni kanopi.",
      },
    ],
    activities: [
      "Berendam gratis di Sungai Tabacón bagian publik seperti warga lokal",
      "Arung jeram kelas II–III di Sungai Balsa atau Safari Float yang tenang",
      "Tur malam mencari katak pohon mata merah dan satwa nokturnal",
      "Tur kopi, cokelat, dan tebu di perkebunan keluarga dataran utara",
    ],
    tips: [
      "Puncak Arenal sering tertutup awan berhari-hari — jangan menggantungkan seluruh perjalanan pada satu foto; hutan hujannya selalu tampil.",
      "Pesan tur populer lewat operator lokal di La Fortuna untuk harga lebih baik daripada perantara daring.",
      "Bawa sandal air dan pakaian cepat kering; di sini Anda basah hampir setiap hari, dengan cara yang menyenangkan.",
    ],
    stays: [
      {
        name: "Lodge dengan mata air panas sendiri",
        kind: "Lodge hutan",
        note: "Kolam-kolam termal bertingkat di tengah taman tropis dengan Arenal membingkai di atasnya.",
        priceLabel: "Contoh kisaran: ₡85.000–150.000/malam",
      },
      {
        name: "Hotel keluarga di La Fortuna",
        kind: "Hotel",
        note: "Di jalan utama kota: mudah ke restoran dan operator tur, taman kecil dengan kolam.",
        priceLabel: "Contoh kisaran: ₡35.000–65.000/malam",
      },
    ],
    foods: [
      {
        name: "Casado",
        note: "Piring makan siang Kosta Rika: nasi, kacang hitam, protein pilihan, salad, pisang goreng, dan tortilla — selalu dengan saus Lizano.",
      },
      {
        name: "Gallo pinto & kopi dataran tinggi",
        note: "Nasi-kacang sarapan yang dimakan dengan telur dan natilla, ditemani kopi arabika dari lereng vulkanik yang sama.",
      },
    ],
    gallery: [
      {
        src: arenalImg,
        alt: "Arenal dan danaunya dari ketinggian",
        caption: "Kerucut sempurna, bila awan mengizinkan",
      },
      {
        src: expNatureImg,
        alt: "Hutan hujan dan penginapan alam",
        caption: "Seperempat Kosta Rika adalah kawasan lindung",
      },
    ],
  },
  {
    slug: "rio",
    name: "Rio de Janeiro",
    region: "Zona Sul & Pusat",
    area: "Brasil",
    country: "Brasil",
    iso: "BR",
    continent: "south-america",
    currency: "BRL",
    timezone: "BRT · UTC-3",
    bestMonths: [5, 6, 7, 8, 9],
    collections: [],
    cultureNote:
      "Rio adalah kota yang hidup di luar ruang: pantai berfungsi sebagai ruang tamu bersama semua kelas sosial, dan samba lahir di halaman-halaman Zona Norte sebelum menjadi karnaval terbesar dunia. Carioca mengukur hari dari pantai, bukan dari jam.",
    tagline: "Kota di antara gunung granit dan laut: Kristus Penebus, Sugarloaf, dan pantai sebagai ruang tamu.",
    description: [
      "Dari Corcovado, Kristus Penebus membentangkan tangan di atas kota yang berputar mengelilingi teluk, gunung, dan hutan kota terbesar di dunia — dengan Sugarloaf menjulang dari air di kejauhan, seperti di foto halaman ini. Sedikit kota yang topografinya sedramatis Rio.",
      "Bagi hari Anda seperti carioca: pagi mendaki atau naik kereta ke Corcovado sebelum awan menutup patung, siang di pantai dengan air kelapa, sore di Santa Teresa yang artistik, dan malam dengan samba live di Lapa.",
    ],
    image: rioImg,
    imageAlt: "Kristus Penebus dan Teluk Guanabara dengan Sugarloaf di Rio de Janeiro",
    experiences: ["culture", "beach"],
    budgetTier: 2,
    budgetEstimate: "R$3.400–5.800",
    budgetNote: "per orang untuk 5 hari, di luar penerbangan internasional",
    daysMin: 4,
    daysMax: 6,
    popularity: 88,
    bestSeason: "Mei – September",
    bestSeasonNote:
      "Musim kering dan sejuk (bagi Rio): laut jernih, jalur kering, langit biru untuk titik pandang. Desember–Maret panas dan lembap dengan hujan sore — dan karnaval, bila itu tujuan Anda.",
    gettingThere:
      "Penerbangan internasional ke Galeão (GIG) atau domestik ke Santos Dumont (SDU) yang dekat pusat. Metro menjangkau Zona Sul dengan aman; gunakan taksi daring di malam hari.",
    lat: -22.9068,
    lng: -43.1729,
    highlights: [
      {
        title: "Kristus Penebus & Corcovado",
        text: "Patung Art Deco 38 meter di puncak 710 meter, dicapai kereta rack menembus Hutan Tijuca — pesan tiket kereta jauh hari dan pilih pagi paling jernih.",
      },
      {
        title: "Sugarloaf (Pão de Açúcar)",
        text: "Dua tahap kereta gantung ke kerucut granit di mulut teluk; matahari terbenam dari sini adalah pertunjukan terbaik kota.",
      },
      {
        title: "Santa Teresa & Tangga Selarón",
        text: "Lingkungan bukit para seniman dengan trem kuning terakhir Rio dan tangga mosaik 215 anak tangga karya Jorge Selarón.",
      },
    ],
    activities: [
      "Hari pantai carioca: berenang di Ipanema Posto 9, lalu jus açaí dan biscoito Globo",
      "Mendaki Dois Irmãos dari Vidigal untuk panorama Zona Sul saat fajar",
      "Samba live dan caipirinha di arcos da Lapa pada malam akhir pekan",
      "Bersepeda mengelilingi Lagoa Rodrigo de Freitas saat senja",
    ],
    tips: [
      "Jangan membawa barang berharga ke pantai — titipkan pada teman bergantian saat berenang, seperti warga lokal.",
      "Titik pandang bergantung cuaca: bila pagi jernih, langsung ke Corcovado tanpa menunggu jadwal lain.",
      "Gunakan metro dan taksi daring resmi; hindari berjalan antar-lingkungan yang tidak Anda kenal di malam hari.",
    ],
    stays: [
      {
        name: "Apartemen di Ipanema",
        kind: "Apartemen kota",
        note: "Dua blok dari pantai dan stasiun metro, dikelilingi bar jus dan restoran lingkungan.",
        priceLabel: "Contoh kisaran: R$450–800/malam",
      },
      {
        name: "Pousada butik di Santa Teresa",
        kind: "Penginapan butik",
        note: "Rumah besar abad ke-19 dengan kolam dan taman, menghadap teluk dari bukit para seniman.",
        priceLabel: "Contoh kisaran: R$380–700/malam",
      },
    ],
    foods: [
      {
        name: "Feijoada Sabtu",
        note: "Semur kacang hitam dan daging babi yang dimasak seharian, dimakan Sabtu siang dengan nasi, farofa, dan irisan jeruk.",
      },
      {
        name: "Churrasco & caipirinha",
        note: "Panggang Brasil gaya rodizio dan koktail cachaça-jeruk nipis nasional — mulai pelan, keduanya lebih kuat dari kelihatannya.",
      },
    ],
    gallery: [
      {
        src: rioImg,
        alt: "Corcovado, Kristus Penebus, dan Sugarloaf",
        caption: "Dua ikon, satu bingkai, dari atas Corcovado",
      },
      {
        src: expBeachImg,
        alt: "Pantai kota dengan gunung di belakangnya",
        caption: "Pantai adalah ruang tamu seluruh kota",
      },
    ],
  },
  {
    slug: "perito-moreno",
    name: "El Calafate & Perito Moreno",
    region: "Patagonia, Santa Cruz",
    area: "Argentina",
    country: "Argentina",
    iso: "AR",
    continent: "south-america",
    currency: "ARS",
    timezone: "ART · UTC-3",
    bestMonths: [11, 12, 1, 2, 3],
    collections: ["mountains", "off-trail"],
    cultureNote:
      "El Calafate dinamai dari semak calafate berbuah ungu; legenda Patagonia berkata siapa yang memakan buahnya akan kembali. Kota ini tumbuh sebagai gerbang gletser bagi para estanciero (peternak domba) yang lebih dulu menaklukkan stepa anginnya.",
    tagline: "Dinding es setinggi 60 meter yang runtuh bergemuruh ke danau toska — gletser yang masih bergerak maju.",
    description: [
      "Gletser Perito Moreno adalah sungai es sepanjang 30 km yang berakhir sebagai dinding bergerigi biru-putih di Danau Argentino — seperti di foto halaman ini. Berbeda dengan kebanyakan gletser dunia, ia seimbang: es yang hilang di depan digantikan aliran dari belakang, sehingga dindingnya terus melahirkan gunung es dengan gemuruh seperti tembakan meriam.",
      "Jaringan jalan titian di Semenanjung Magallanes memungkinkan Anda menonton pertunjukan ini dari belasan sudut sepanjang hari. Berikan satu hari penuh hanya untuk gletser, dan hari lain untuk berlayar atau berkuda di stepa.",
    ],
    image: peritoMorenoImg,
    imageAlt: "Dinding es Gletser Perito Moreno bertemu air toska Danau Argentino",
    experiences: ["nature", "mountain"],
    budgetTier: 3,
    budgetEstimate: "ARS 780.000–1,3 jt",
    budgetNote: "per orang untuk 4 hari, di luar penerbangan internasional; harga Argentina berubah cepat — anggap sebagai kisaran kasar",
    daysMin: 2,
    daysMax: 4,
    popularity: 82,
    bestSeason: "November – Maret",
    bestSeasonNote:
      "Musim panas Patagonia: hari panjang, semua layanan berjalan, dan keruntuhan es paling sering. Musim dingin (Juni–Agustus) sepi dan murah tetapi banyak tur berhenti dan anginnya brutal.",
    gettingThere:
      "Penerbangan domestik dari Buenos Aires ke El Calafate (FTE) sekitar 3 jam. Gletser berjarak 80 km lewat jalan beraspal; bus reguler dan tur harian berangkat dari terminal kota.",
    lat: -50.3372,
    lng: -72.2648,
    highlights: [
      {
        title: "Jalan titian Perito Moreno",
        text: "4,7 km dek dan tangga di semenanjung seberang gletser, dari sudut danau sampai hampir menyentuh dinding es di titik terdekatnya.",
      },
      {
        title: "Mini-trekking di atas gletser",
        text: "Berjalan dengan crampon di atas es biru bersama pemandu gletser — gua es, celah, dan segelas wiski dengan es gletser di akhir.",
      },
      {
        title: "Danau Argentino & lengan Upsala",
        text: "Danau glasial terbesar Argentina; pelayaran melewati gunung-gunung es menuju gletser Upsala dan Spegazzini yang lebih liar.",
      },
    ],
    activities: [
      "Menonton calving dari dek bawah dengan termos mate dan kesabaran",
      "Berkayak di antara gunung es kecil di lengan utara danau",
      "Hari estancia: berkuda di stepa, mencukur domba, dan asado domba Patagonia",
      "Melanjutkan ke El Chaltén (3 jam) untuk jalur-jalur Fitz Roy",
    ],
    tips: [
      "Ekonomi Argentina fluktuatif — bawa dolar AS tunai untuk ditukar resmi dan selalu konfirmasi harga dalam peso sebelum memesan.",
      "Angin Patagonia bukan lelucon: jaket tahan angin dan lapisan hangat wajib bahkan di musim panas.",
      "Pesan mini-trekking dan pelayaran beberapa hari sebelumnya di musim puncak (Januari–Februari).",
    ],
    stays: [
      {
        name: "Hostería tepi Danau Argentino",
        kind: "Lodge",
        note: "Bangunan kayu dan batu dengan jendela besar ke danau, 15 menit jalan kaki dari jalan utama kota.",
        priceLabel: "Contoh kisaran: ARS 120.000–220.000/malam",
      },
      {
        name: "Estancia wisata di stepa",
        kind: "Peternakan wisata",
        note: "Menginap di peternakan domba yang masih bekerja: kuda, anjing gembala, dan makan malam keluarga.",
        priceLabel: "Contoh kisaran: ARS 180.000–320.000/malam termasuk makan",
      },
    ],
    foods: [
      {
        name: "Cordero patagónico",
        note: "Domba utuh dipanggang perlahan di tiang silang menghadap api terbuka — ritual asado khas selatan Argentina.",
      },
      {
        name: "Trucha & calafate sour",
        note: "Trout danau glasial dan koktail dari buah calafate yang memberi nama kota ini — dimakan agar Anda kembali, kata legenda.",
      },
    ],
    gallery: [
      {
        src: peritoMorenoImg,
        alt: "Gletser Perito Moreno dan Danau Argentino",
        caption: "Dinding es yang lahir kembali setiap hari",
      },
      {
        src: expMountainImg,
        alt: "Pegunungan Patagonia yang liar",
        caption: "Stepa, angin, dan es — Patagonia sisi Argentina",
      },
    ],
  },
  {
    slug: "cartagena",
    name: "Cartagena",
    region: "Karibia Kolombia",
    area: "Kolombia",
    country: "Kolombia",
    iso: "CO",
    continent: "south-america",
    currency: "COP",
    timezone: "COT · UTC-5",
    bestMonths: [12, 1, 2, 3, 4],
    collections: [],
    cultureNote:
      "Cartagena adalah pelabuhan utama Spanyol untuk emas Amerika dan — sisi gelapnya — salah satu pelabuhan utama perdagangan budak Atlantik. Warisan Afrika-nya hidup dalam bahasa Palenque, musik champeta, dan para palenquera penjual buah yang menjadi ikon kota.",
    tagline: "Kota bertembok abad ke-16: balkon berbunga, jalan warna karang, dan angin Karibia setiap sore.",
    description: [
      "Di dalam tembok kota yang dibangun untuk menahan bajak laut, jalan-jalan Cartagena dipenuhi rumah kolonial berwarna oranye, kuning, dan biru dengan balkon kayu yang tumpah bougainvillea, semuanya mengarah ke menara katedral — seperti di foto halaman ini. UNESCO melindunginya sejak 1984.",
      "Kota tua paling baik dijelajahi saat panas surut: pagi untuk museum dan tembok, siang menghilang ke halaman dalam yang sejuk, dan sore berjalan di atas tembok kota saat angin Karibia dan para musisi tiba.",
    ],
    image: cartagenaImg,
    imageAlt: "Jalan kolonial warna-warni Cartagena menuju menara katedral",
    experiences: ["culture", "food"],
    budgetTier: 2,
    budgetEstimate: "COP 2.450.000–4.100.000",
    budgetNote: "per orang untuk 5 hari, di luar penerbangan internasional",
    daysMin: 3,
    daysMax: 5,
    popularity: 81,
    bestSeason: "Desember – April",
    bestSeasonNote:
      "Musim kering Karibia dengan angin sore yang menyelamatkan. Mei–November lebih lembap dengan hujan lebat singkat — kota tetap hidup, harga lebih rendah.",
    gettingThere:
      "Penerbangan internasional dan domestik ke Rafael Núñez (CTG), 15 menit taksi dari kota tua. Di dalam tembok, semua tempat dicapai dengan berjalan kaki.",
    lat: 10.391,
    lng: -75.4794,
    highlights: [
      {
        title: "Kota Bertembok & Las Bóvedas",
        text: "11 km tembok dan benteng kolonial Spanyol; berjalanlah di atasnya saat senja dari Baluarte Santo Domingo ke Café del Mar.",
      },
      {
        title: "Castillo San Felipe de Barajas",
        text: "Benteng Spanyol terbesar di Amerika, dibangun 1536–1767 di bukit San Lázaro dengan terowongan yang dirancang untuk akustik mata-mata.",
      },
      {
        title: "Getsemaní",
        text: "Lingkungan di luar tembok yang kini menjadi jantung kreatif kota: mural besar, Plaza de la Trinidad, dan bar-bar warga.",
      },
    ],
    activities: [
      "Tur perahu ke Kepulauan Rosario untuk snorkeling di taman laut karang",
      "Kelas memasak Karibia di pasar Bazurto bersama koki lokal",
      "Berendam lumpur vulkanik El Totumo, gunung lumpur mini di utara kota",
      "Menari champeta dan salsa di bar-bar Getsemaní",
    ],
    tips: [
      "Sepakati harga sebelum naik taksi atau perahu; di dalam kota tua hampir tidak ada yang memerlukan taksi.",
      "Panas dan lembap sepanjang tahun — jadwalkan situs berat di pagi hari dan bawa air selalu.",
      "Beli tur kepulauan dari operator berizin di dermaga resmi untuk menghindari perahu kelebihan muatan.",
    ],
    stays: [
      {
        name: "Casa kolonial dengan halaman dalam",
        kind: "Hotel butik",
        note: "Rumah besar abad ke-18 di kota tua: kolam di halaman, balkon berbunga, dan atap untuk senja.",
        priceLabel: "Contoh kisaran: COP 480.000–850.000/malam",
      },
      {
        name: "Hostel butik di Getsemaní",
        kind: "Hostel",
        note: "Di jalan mural paling hidup kota, dengan halaman tropis dan tur jalan kaki gratis.",
        priceLabel: "Contoh kisaran: COP 120.000–220.000/malam",
      },
    ],
    foods: [
      {
        name: "Ceviche Karibia & arroz con coco",
        note: "Ceviche udang ala Cartagena dan nasi kelapa manis-gurih pendamping ikan goreng utuh dan patacones.",
      },
      {
        name: "Arepa de huevo & buah palenquera",
        note: "Arepa goreng berisi telur dari gerobak jalanan, dan semangkuk buah tropis dari para palenquera berpakaian warna bendera.",
      },
    ],
    gallery: [
      {
        src: cartagenaImg,
        alt: "Jalan kota tua Cartagena dan menara katedral",
        caption: "Setiap balkon adalah taman gantung kecil",
      },
      {
        src: expFoodImg,
        alt: "Meja penuh hidangan Karibia",
        caption: "Dapur Karibia: kelapa, ikan, dan pisang raja",
      },
    ],
  },
  {
    slug: "great-barrier-reef",
    name: "Great Barrier Reef",
    region: "Queensland, lepas Cairns",
    area: "Australia",
    country: "Australia",
    iso: "AU",
    continent: "oceania",
    currency: "AUD",
    timezone: "AEST · UTC+10",
    bestMonths: [6, 7, 8, 9, 10],
    collections: ["islands"],
    cultureNote:
      "Karang penghalang terbesar di dunia ini adalah Sea Country bagi lebih dari 70 kelompok Aborigin dan Penduduk Kepulauan Selat Torres, yang hubungannya dengan terumbu berusia puluhan ribu tahun. Banyak tur kini dipandu bersama Traditional Owner yang membaca terumbu sebagai perpustakaan hidup.",
    tagline: "Sistem terumbu karang terbesar di planet ini — 2.300 km taman laut yang terlihat dari luar angkasa.",
    description: [
      "Dari udara, Great Barrier Reef adalah mozaik toska, biru dalam, dan pola karang bercabang sejauh mata memandang — seperti di foto halaman ini. Dari dalam air, ia adalah kota: 1.500 spesies ikan, 400 karang keras, penyu, hiu karang, dan pari manta berbagi 344.000 km² taman laut.",
      "Cairns dan Port Douglas adalah gerbang utamanya. Pilih operator bersertifikat ekowisata dengan kelompok kecil, dan beri terumbu setidaknya dua hari: satu untuk terumbu luar, satu untuk pulau karang atau hutan hujan Daintree yang bertemu laut.",
    ],
    image: greatBarrierReefImg,
    imageAlt: "Foto udara Great Barrier Reef dengan pola karang toska dan biru dalam",
    experiences: ["beach", "nature"],
    budgetTier: 3,
    budgetEstimate: "A$1.350–2.250",
    budgetNote: "per orang untuk 5 hari, di luar penerbangan internasional",
    daysMin: 3,
    daysMax: 5,
    popularity: 87,
    bestSeason: "Juni – Oktober",
    bestSeasonNote:
      "Musim kering tropis: air paling jernih dan risiko ubur-ubur kotak paling rendah. Musim stinger (November–Mei) mewajibkan pakaian pelindung saat berenang di banyak titik.",
    gettingThere:
      "Penerbangan domestik dan internasional ke Cairns (CNS). Kapal-kapal terumbu berangkat dari Reef Fleet Terminal; Port Douglas berjarak satu jam menyusuri jalan pantai yang spektakuler.",
    lat: -16.9203,
    lng: 145.771,
    highlights: [
      {
        title: "Terumbu Luar (Outer Reef)",
        text: "Dinding karang di tepi landas kontinen dengan visibilitas terbaik — ponton dan kapal cepat berangkat setiap pagi dari Cairns.",
      },
      {
        title: "Pulau Fitzroy & Green Island",
        text: "Pulau-pulau karang berhutan hujan untuk snorkeling langsung dari pantai dan penyu yang merumput di padang lamun.",
      },
      {
        title: "Daintree & Cape Tribulation",
        text: "Hutan hujan tertua yang terus hidup di dunia bertemu terumbu — satu-satunya tempat dua Situs Warisan Dunia UNESCO bersentuhan.",
      },
    ],
    activities: [
      "Snorkeling atau scuba pengantar di dua situs terumbu luar dalam satu hari",
      "Tur budaya Aborigin: membaca Sea Country bersama pemandu Traditional Owner",
      "Kereta panorama Kuranda menembus ngarai hutan hujan dan gondola di atas kanopi",
      "Penerbangan panorama ke Heart Reef di Whitsundays (ekstensi selatan)",
    ],
    tips: [
      "Gunakan tabir surya ramah terumbu (reef-safe) — bahan kimia umum terbukti merusak karang.",
      "Jangan menyentuh karang atau berdiri di atasnya; luka kecil bagi Anda bisa berarti kematian bagi koloni berusia seabad.",
      "Pesan operator berekosertifikasi dan kelompok kecil; situs yang sama terasa sangat berbeda tanpa 300 orang di dalamnya.",
    ],
    stays: [
      {
        name: "Hotel di Esplanade Cairns",
        kind: "Hotel",
        note: "Menghadap laguna renang publik dan taman tepi laut, berjalan kaki ke dermaga terumbu.",
        priceLabel: "Contoh kisaran: A$180–320/malam",
      },
      {
        name: "Eco-lodge hutan hujan di Daintree",
        kind: "Lodge alam",
        note: "Kabin di antara pohon berusia ratusan tahun; kasuari kadang melintas saat sarapan.",
        priceLabel: "Contoh kisaran: A$220–400/malam",
      },
    ],
    foods: [
      {
        name: "Seafood tropis Queensland",
        note: "Barramundi, kepiting lumpur, dan udang Mooloolaba di restoran tepi marina Port Douglas.",
      },
      {
        name: "Bush tucker modern",
        note: "Restoran kontemporer Cairns memakai lemon myrtle, finger lime, dan quandong — bahan asli yang dibaca ulang.",
      },
    ],
    gallery: [
      {
        src: greatBarrierReefImg,
        alt: "Pola karang Great Barrier Reef dari udara",
        caption: "Satu-satunya struktur hidup yang terlihat dari luar angkasa",
      },
      {
        src: expBeachImg,
        alt: "Pantai tropis di tepi terumbu",
        caption: "Di antara hutan hujan tertua dan terumbu terbesar",
      },
    ],
  },
  {
    slug: "fiji",
    name: "Kepulauan Yasawa, Fiji",
    region: "Divisi Barat, Kepulauan Yasawa",
    area: "Fiji",
    country: "Fiji",
    iso: "FJ",
    continent: "oceania",
    currency: "FJD",
    timezone: "FJT · UTC+12",
    bestMonths: [5, 6, 7, 8, 9, 10],
    collections: ["islands", "slow"],
    cultureNote:
      "Kehidupan Fiji berpusat pada desa (koro) dan konsep vanua — tanah, adat, dan komunitas sebagai satu kesatuan. Tamu yang datang lewat upacara sevusevu dan menyerahkan kava kepada kepala desa bukan formalitas; itu cara Fiji membuka pintu rumahnya selama berabad-abad.",
    tagline: "Rantai pulau vulkanik dengan laguna biru berlapis — tempat 'waktu Fiji' benar-benar berlaku.",
    description: [
      "Kepulauan Yasawa membentang seperti kalung hijau di laut toska barat laut Viti Levu — seperti di foto udara halaman ini. Setiap pulau punya desa, terumbu rumah, dan bure (rumah jerami) tempat hari diukur dari pasang dan jadwal perahu, bukan jam.",
      "Kapal Yasawa Flyer menghubungkan pulau-pulau ini setiap hari, memungkinkan island hopping dari resor kecil milik desa sampai penginapan mewah. Beri setiap pulau minimal dua malam: Fiji menghukum yang terburu-buru dan menghadiahi yang tinggal.",
    ],
    image: fijiImg,
    imageAlt: "Foto udara pulau hijau di Kepulauan Yasawa Fiji dikelilingi laguna toska",
    experiences: ["beach", "nature"],
    budgetTier: 3,
    budgetEstimate: "FJ$2.400–4.200",
    budgetNote: "per orang untuk 6 hari, di luar penerbangan internasional",
    daysMin: 5,
    daysMax: 8,
    popularity: 78,
    bestSeason: "Mei – Oktober",
    bestSeasonNote:
      "Musim kering Fiji: laut tenang untuk island hopping dan visibilitas menyelam terbaik. Musim siklon (November–April) lebih murah tetapi jadwal kapal bisa terganggu badai.",
    gettingThere:
      "Penerbangan internasional ke Nadi (NAN), lalu kapal cepat Yasawa Flyer dari Port Denarau (2–5 jam tergantung pulau) atau pesawat amfibi untuk resor tertentu.",
    lat: -17.0,
    lng: 177.3833,
    highlights: [
      {
        title: "Laguna Biru Nanuya",
        text: "Teluk pasir putih dan air sebening kaca yang diabadikan film The Blue Lagoon — snorkeling terumbu rumah langsung dari pantai.",
      },
      {
        title: "Gua Sawa-i-Lau",
        text: "Gua kapur berisi kolam bawah tanah yang diterangi celah cahaya di Pulau Yasawa — situs suci dalam mitologi Fiji.",
      },
      {
        title: "Desa-desa Yasawa",
        text: "Kunjungan desa dengan upacara kava, meke (tari), dan lovo — pesta yang dimasak dalam oven tanah.",
      },
    ],
    activities: [
      "Snorkeling bersama pari manta di saluran antara pulau (musim Mei–Oktober)",
      "Menyelam di terumbu lunak yang membuat Fiji dijuluki ibu kota karang lunak dunia",
      "Berkayak antar-teluk dan piknik di sand cay yang muncul saat surut",
      "Belajar menganyam dan memasak kokoda bersama ibu-ibu desa",
    ],
    tips: [
      "Bawa sulu (sarung) dan pakaian menutup bahu untuk kunjungan desa; lepas topi dan kacamata hitam sebagai tanda hormat.",
      "Serahkan sevusevu (akar kava) saat pertama tiba di desa yang Anda kunjungi — pemandu atau resor akan membantu caranya.",
      "Jadwal kapal adalah jadwal hidup di sini; susun koneksi penerbangan pulang dengan satu malam cadangan di Nadi.",
    ],
    stays: [
      {
        name: "Bure tepi pantai milik desa",
        kind: "Penginapan desa",
        note: "Rumah jerami tradisional yang dikelola keluarga desa, dengan makan bersama dan terumbu di depan pintu.",
        priceLabel: "Contoh kisaran: FJ$220–420/malam termasuk makan",
      },
      {
        name: "Resor pulau kecil di Nanuya",
        kind: "Resor pulau",
        note: "Belasan bure saja di teluk Laguna Biru — dewasa, tenang, dan sangat jauh dari keramaian Denarau.",
        priceLabel: "Contoh kisaran: FJ$650–1.200/malam",
      },
    ],
    foods: [
      {
        name: "Kokoda",
        note: "Ikan mahi-mahi mentah yang 'dimasak' jeruk nipis dan direndam santan dengan cabai dan bawang — ceviche Fiji yang wajib.",
      },
      {
        name: "Lovo",
        note: "Pesta oven tanah: ubi, singkong, ayam, dan palusami (daun talas bersantan) dimasak perlahan di atas batu panas untuk perayaan desa.",
      },
    ],
    gallery: [
      {
        src: fijiImg,
        alt: "Kepulauan Yasawa dari udara",
        caption: "Dua puluh pulau, satu jadwal perahu",
      },
      {
        src: expBeachImg,
        alt: "Pantai pasir putih dan air jernih",
        caption: "Waktu Fiji: pasang menentukan jadwal, bukan jam",
      },
    ],
  },
];

export const CONTINENTS: {
  key: ContinentKey;
  id: string;
  en: string;
  image: string;
  imageAlt: string;
}[] = [
  {
    key: "asia",
    id: "Asia",
    en: "Asia",
    image: kyotoImg,
    imageAlt: "Gang tua Kyoto menuju Pagoda Yasaka",
  },
  {
    key: "europe",
    id: "Eropa",
    en: "Europe",
    image: dolomitesImg,
    imageAlt: "Punggungan Seceda di Dolomites, Italia",
  },
  {
    key: "africa",
    id: "Afrika",
    en: "Africa",
    image: capetownImg,
    imageAlt: "Cape Town dan Table Mountain dari udara",
  },
  {
    key: "north-america",
    id: "Amerika Utara",
    en: "North America",
    image: banffImg,
    imageAlt: "Danau Moraine di Banff, Kanada",
  },
  {
    key: "south-america",
    id: "Amerika Selatan",
    en: "South America",
    image: patagoniaImg,
    imageAlt: "Torres del Paine saat fajar, Patagonia",
  },
  {
    key: "oceania",
    id: "Oseania",
    en: "Oceania",
    image: queenstownImg,
    imageAlt: "Queenstown dan Danau Wakatipu, Selandia Baru",
  },
];

export const COLLECTIONS: {
  key: CollectionKey;
  title: string;
  titleEn: string;
  blurb: string;
}[] = [
  {
    key: "islands",
    title: "The World's Most Beautiful Islands",
    titleEn: "The World's Most Beautiful Islands",
    blurb: "Kepulauan dan teluk tempat daratan menyerah pada air — dari karst Pasifik sampai kaldera Aegea.",
  },
  {
    key: "quiet-europe",
    title: "Quiet Escapes in Europe",
    titleEn: "Quiet Escapes in Europe",
    blurb: "Eropa di luar kerumunan: desa alpen, fjord Arktik, dan bibir kaldera di musim bahu.",
  },
  {
    key: "off-trail",
    title: "Beyond the Tourist Trail",
    titleEn: "Beyond the Tourist Trail",
    blurb: "Tempat-tempat yang menuntut perjalanan lebih jauh — dan membayarnya dengan kesunyian.",
  },
  {
    key: "asia-local",
    title: "Asia Through Local Eyes",
    titleEn: "Asia Through Local Eyes",
    blurb: "Kota-kota tua dan pasar pagi: Asia sebagaimana dijalani penduduknya, bukan brosurnya.",
  },
  {
    key: "mountains",
    title: "The Ultimate Mountain Journeys",
    titleEn: "The Ultimate Mountain Journeys",
    blurb: "Dari kaldera Tengger sampai menara Paine — perjalanan yang diukur dengan ketinggian.",
  },
  {
    key: "slow",
    title: "Places for Slow Travel",
    titleEn: "Places for Slow Travel",
    blurb: "Destinasi yang memberi hadiah pada mereka yang tinggal lebih lama dan bergerak lebih pelan.",
  },
];

export const DESTINATIONS: Destination[] = [
  ...BASE_DESTINATIONS.map((d) => ({
    ...d,
    country: "Indonesia",
    iso: "ID",
    continent: "asia" as ContinentKey,
    currency: "IDR",
    timezone: ID_META[d.slug]?.timezone ?? "WIB · UTC+7",
    bestMonths: ID_META[d.slug]?.bestMonths ?? [4, 5, 6, 7, 8, 9, 10],
    collections: ID_META[d.slug]?.collections ?? [],
    cultureNote: ID_META[d.slug]?.cultureNote ?? "",
  })),
  ...GLOBAL_DESTINATIONS,
];

export const destinationBySlug = (slug: string): Destination | undefined =>
  DESTINATIONS.find((d) => d.slug === slug);

export interface Story {
  id: string;
  title: string;
  category: string;
  author: string;
  date: string;
  readMinutes: number;
  image: string;
  imageAlt: string;
  destinationSlug: string;
  excerpt: string;
  body: string[];
}

export const STORIES: Story[] = [
  {
    id: "slower-morning-ubud",
    title: "A Slower Morning in Ubud",
    category: "Slow Travel",
    author: "Nara Prameswari",
    date: "18 November 2026",
    readMinutes: 6,
    image: ubudImg,
    imageAlt: "Terasering sawah Ubud berkabut di pagi hari",
    destinationSlug: "ubud",
    excerpt:
      "Tidak ada agenda sebelum jam sepuluh. Hanya kabut, suara sungai, dan pertanyaan sederhana: sejak kapan kita berhenti sarapan dengan tenang?",
    body: [
      "Pagi di Ubud mulai sebelum matahari — bukan dengan alarm, melainkan dengan suara sapu lidi di halaman dan aroma dupa dari canang yang baru diletakkan. Dari beranda homestay di Penestanan, kabut masih menggantung di atas sawah, dan satu-satunya keputusan penting hari ini adalah: kopi dulu, atau jalan dulu?",
      "Kami memilih jalan. Campuhan Ridge di jam enam pagi adalah Ubud dalam versi terbaiknya: jalur punggungan kosong, rumput masih basah, dan dua-tiga warga lokal berjalan dengan langkah yang sama tidak terburu-burunya. Tidak ada tiket masuk, tidak ada antrean foto. Hanya bukit, langit yang berubah warna, dan waktu yang terasa longgar.",
      "Sarapan datang belakangan — bubur injin dan kopi Bali di warung kecil yang pemiliknya mengingat pesanan kami dari kemarin. Di meja sebelah, seorang pelukis tua menggambar sketsa pura desa. Tidak ada yang memegang ponsel. Percakapan mengalir ke soal musim hujan, harga beras, dan kapan gamelan latihan lagi.",
      "Ubud mengajarkan sesuatu yang jarang diajarkan destinasi lain: bahwa perjalanan tidak harus padat untuk menjadi berkesan. Kadang yang kita bawa pulang bukan daftar tempat, melainkan ritme — dan janji untuk menjalaninya lebih sering, bahkan setelah sampai di rumah.",
    ],
  },
  {
    id: "last-light-bromo",
    title: "Chasing the Last Light in Bromo",
    category: "Mountain",
    author: "Dimas Aryo",
    date: "2 November 2026",
    readMinutes: 5,
    image: bromoImg,
    imageAlt: "Cahaya fajar keemasan menyentuh kaldera Tengger",
    destinationSlug: "bromo",
    excerpt:
      "Semua orang datang ke Bromo untuk matahari terbit. Kami tinggal satu malam lebih lama — dan menemukan bahwa senja di kaldera jauh lebih sepi, dan jauh lebih indah.",
    body: [
      "Jam setengah enam sore di Cemoro Lawang, desa itu mendadak sunyi. Jip-jip wisata sudah turun, warung mulai menutup, dan rombongan terakhir bergegas ke penginapan sebelum gelap. Kami justru berjalan ke arah sebaliknya — ke bibir kaldera, membawa termos teh dan jaket paling tebal yang kami punya.",
      "Dari tepi lautan pasir, Bromo menunjukkan wajah yang tidak pernah terlihat oleh pengunjung fajar. Kaldera kosong. Batok memanjang bayangannya ke timur. Dan Semeru, di kejauhan, mengepulkan asap yang tertangkap cahaya oranye terakhir seperti sinyal dari dunia lain.",
      "Tidak ada yang perlu dikejar di jam-jam seperti ini. Cahaya berubah setiap lima menit: emas, lalu merah muda, lalu ungu keabu-abuan yang membuat lautan pasir terasa seperti permukaan bulan. Dingin mulai menggigit, tetapi tidak satu pun dari kami mengusulkan pulang.",
      "Pelajaran dari senja itu sederhana dan sedikit menyindir: kami rela bangun jam tiga pagi demi sebuah pemandangan, tetapi hampir melewatkan pemandangan yang sama indahnya hanya karena ia datang di jam yang 'tidak terjadwal'. Bromo tidak berubah. Jadwal kamilah yang selama ini terlalu sempit.",
    ],
  },
  {
    id: "beyond-beaches-sumba",
    title: "Beyond the Beaches of Sumba",
    category: "Culture",
    author: "Sari Wulandari",
    date: "21 Oktober 2026",
    readMinutes: 8,
    image: sumbaImg,
    imageAlt: "Kuda-kuda berlari di pantai Sumba",
    destinationSlug: "sumba",
    excerpt:
      "Foto-foto Sumba selalu soal pantai dan sabana. Tetapi pulau ini sesungguhnya bercerita tentang hal lain: rumah yang menghadap leluhur, kain yang ditenun setahun, dan waktu yang diukur dengan cara berbeda.",
    body: [
      "Di Kampung Ratenggaro, rumah-rumah berdiri dengan atap menjulang hingga belasan meter — semakin tinggi atapnya, semakin dekat penghuninya dengan Marapu, leluhur yang diyakini masih menjaga desa. Di tengah kampung, kubur-kubur batu besar menghadap ke laut. Kematian di Sumba bukan akhir cerita; ia alamat baru.",
      "Kami datang bersama Pak Umbu, pemandu yang memperkenalkan kami pada keluarga yang sedang menenun. Sehelai kain ikat Sumba bisa memakan waktu berbulan-bulan: memintal, mewarnai dengan indigo dan akar mengkudu, lalu menenun motif kuda dan tengkorak leluhur yang menceritakan silsilah pemakainya. Kain bukan suvenir di sini. Kain adalah dokumen.",
      "Perjalanan darat Sumba panjang — empat jam antar kabupaten bukan hal aneh. Tetapi di sepanjang jalan itulah pulau ini bercerita: anak-anak menggiring kuda ke sungai, pasar desa yang ramai hanya dua kali seminggu, dan sabana yang berubah warna mengikuti jam. Sopir kami berhenti tanpa diminta di sebuah bukit. 'Foto dulu,' katanya. 'Sebentar lagi hijau begini hilang.'",
      "Pantai-pantai Sumba memang seindah fotonya. Tetapi pulang dari pulau ini, yang tinggal di kepala bukan pantainya — melainkan kesadaran bahwa ada tempat di mana orang masih membangun rumah untuk dua dunia sekaligus, dan menenun sejarahnya selembar demi selembar.",
    ],
  },
  {
    id: "red-cabins-lofoten",
    title: "The Red Cabins of Lofoten",
    category: "Arctic",
    author: "Nara Prameswari",
    date: "28 November 2026",
    readMinutes: 7,
    image: lofotenImg,
    imageAlt: "Kabin nelayan merah di tepi fjord Lofoten",
    destinationSlug: "lofoten",
    excerpt:
      "Di atas Lingkar Arktik, kabin-kabin nelayan dicat merah karena itulah cat termurah yang bisa dibuat dari minyak ikan. Kami menyewa satu — dan belajar bahwa kemewahan di utara bernama dapur hangat dan jendela besar.",
    body: [
      "Rorbu kami berdiri di atas tiang-tiang kayu di tepi fjord, seperti yang dilakukan kabin nelayan Lofoten selama berabad-abad. Di dalamnya tidak banyak: dapur kecil, meja kayu, dan jendela selebar dinding yang menghadap air. Pada jam empat sore — yang di bulan Februari berarti malam penuh — jendela itu menjadi satu-satunya layar yang kami butuhkan.",
      "Siang hari berjalan mengikuti ikan. Rak-rak pengering di luar desa penuh dengan kod yang digantung sejak kapal-kapal skrei tiba, dan seluruh kepulauan berbau laut dan garam. Pemilik kabin kami, generasi keempat nelayan, tertawa ketika kami bertanya apakah aurora akan muncul malam ini. 'Langit yang memutuskan,' katanya. 'Kita hanya menyediakan kopi.'",
      "Aurora datang pada malam ketiga, setelah kami berhenti menunggunya. Ia mulai sebagai pita hijau pucat di atas pegunungan, lalu menebal, bergerak seperti tirai tertiup angin yang tidak terasa di tanah. Kami berdiri di dermaga dengan kopi yang menjadi dingin, dalam suhu minus delapan, dan tidak satu pun dari kami mengeluarkan ponsel selama sepuluh menit pertama.",
      "Lofoten mengajarkan skala yang berbeda tentang kemewahan. Bukan spa atau layanan kamar — melainkan kabin yang hangat, dapur tempatmu memasak tangkapan hari itu, dan langit yang sesekali memutuskan untuk menari. Sisanya adalah kesabaran, dan pakaian yang benar.",
    ],
  },
];

export const INSPIRATION = {
  byBudget: [
    {
      tier: 1 as const,
      label: "Di bawah Rp3,5 jt",
      note: "Perjalanan hemat tanpa mengorbankan cerita — basis kota murah, transportasi umum, dan kuliner lokal.",
      slugs: ["yogyakarta", "bromo", "ha-long-bay", "marrakech"],
    },
    {
      tier: 2 as const,
      label: "Rp3,5–8 jt",
      note: "Ruang untuk menginap lebih baik, menyewa sopir harian, dan mengambil satu-dua pengalaman khusus.",
      slugs: ["ubud", "sumba", "tana-toraja", "kyoto", "machu-picchu"],
    },
    {
      tier: 3 as const,
      label: "Di atas Rp8 jt",
      note: "Destinasi jauh dengan logistik serius — kapal, penerbangan lanjutan, dan taman nasional laut.",
      slugs: ["raja-ampat", "labuan-bajo", "wakatobi", "dolomites", "patagonia"],
    },
  ],
  byDuration: [
    {
      label: "Akhir pekan panjang · 2–3 hari",
      note: "Satu basis, tanpa pindah penginapan, pulang tanpa lelah.",
      slugs: ["bromo", "yogyakarta"],
    },
    {
      label: "Seminggu santai · 4–6 hari",
      note: "Cukup untuk satu destinasi secara utuh, atau dua yang berdekatan.",
      slugs: ["ubud", "sumba", "raja-ampat", "kyoto", "santorini"],
    },
    {
      label: "Ekspedisi · 7 hari atau lebih",
      note: "Untuk perjalanan yang memang tujuannya jauh: trek, road trip, dan kepulauan di ujung peta.",
      slugs: ["patagonia", "lofoten", "queenstown"],
    },
  ],
  bySeason: [
    {
      label: "Musim kemarau · April–Oktober",
      note: "Musim terbaik untuk pegunungan dan perjalanan darat: Bromo, Toraja, dan Sumba sedang dalam kondisi prima.",
      slugs: ["bromo", "tana-toraja", "sumba"],
    },
    {
      label: "Musim hujan · November–Maret",
      note: "Laut timur justru tenang di awal musim ini — Raja Ampat memasuki musim terbaiknya, dan Ubud paling hijau.",
      slugs: ["raja-ampat", "ubud"],
    },
    {
      label: "Musim panas belahan selatan · November–Maret",
      note: "Saat utara membeku, Patagonia, Queenstown, dan Cape Town justru berada di puncak musimnya.",
      slugs: ["patagonia", "queenstown", "cape-town"],
    },
    {
      label: "Musim bahu Eropa · Mei–Juni & September",
      note: "Dolomites, Santorini, dan Zermatt tanpa kerumunan musim puncak — cahaya lebih lembut, harga lebih masuk akal.",
      slugs: ["dolomites", "santorini", "zermatt"],
    },
  ],
};

export const CURRENCIES: { code: string; label: string }[] = [
  { code: "IDR", label: "IDR — Rupiah Indonesia" },
  { code: "USD", label: "USD — Dolar AS" },
  { code: "EUR", label: "EUR — Euro" },
  { code: "JPY", label: "JPY — Yen Jepang" },
  { code: "GBP", label: "GBP — Pound Inggris" },
  { code: "SGD", label: "SGD — Dolar Singapura" },
  { code: "AUD", label: "AUD — Dolar Australia" },
  { code: "NZD", label: "NZD — Dolar Selandia Baru" },
  { code: "CHF", label: "CHF — Franc Swiss" },
  { code: "CAD", label: "CAD — Dolar Kanada" },
  { code: "KRW", label: "KRW — Won Korea" },
];

/** Format an amount in its own currency. No conversion is performed —
 *  amounts are always shown in the currency the user chose, labeled as
 *  estimates. */
export const formatMoney = (amount: number, currency: string): string => {
  try {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toLocaleString("id-ID")}`;
  }
};

export const formatBudgetTier = (tier: 1 | 2 | 3): string =>
  tier === 1 ? "Hemat" : tier === 2 ? "Menengah" : "Premium";

export const idr = (n: number): string =>
  "Rp" + n.toLocaleString("id-ID");
