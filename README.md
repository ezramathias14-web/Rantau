# RANTAU — Find your own way out

Platform penemuan perjalanan global bergaya majalah editorial. Katalog 303 destinasi di 115 negara, pencarian global, halaman detail destinasi, dan perencana perjalanan (My Trips) dengan itinerary harian.

## Teknologi yang dipakai

| Lapisan | Teknologi |
|---|---|
| **Frontend** | React + TypeScript (aplikasi single-page, komponen modular per halaman: Home, Explore, Destinations, Detail, Place, Trips, Stories) |
| **Backend** | Bun + TypeScript — server actions di `server/src/actions.ts` (semua logika bisnis dan akses data jalan di server, bukan di browser) |
| **Database** | SQLite (server-side, file `app.db`) via **Drizzle ORM** — skema di `server/src/schema.ts`, migrasi di `drizzle/` |
| **Pencarian** | SQLite **FTS5** (full-text search) dengan normalisasi aksen dan fallback skor — mengenali kota, negara, nama alternatif, nama lokal, dan landmark |
| **Bahasa** | Dua bahasa: Indonesia (default) dan English — kamus terpusat di `client/src/i18n.tsx`, pilihan tersimpan di browser (kunci `rantau-lang`) |
| **Peta** | Peta dunia interaktif (MapViewer) dengan pin destinasi + tautan Google Maps di halaman detail |

### Kenapa SQLite + Drizzle?

Semua data pengguna (trip, itinerary, destinasi tersimpan, newsletter) tersimpan di SQLite server-side, bukan di localStorage browser — jadi data tetap ada setelah server restart. Drizzle ORM dipakai untuk akses database yang aman dan terketik, dengan migrasi berversi di `drizzle/`. Satu-satunya yang memakai localStorage hanyalah preferensi bahasa.

### Katalog destinasi global

Katalog kanonis (303 tempat, 115 negara, 239 region, 938 nama alternatif — model data ala GeoNames) hidup di `server/src/catalog.ts` dan di-seed ke SQLite lewat migrasi `0004`. Setiap destinasi punya tipe, kota, region, kode negara, koordinat, popularitas, dan nama alternatif termasuk nama lokal. Pencarian FTS5 memakai tabel virtual `destination_search` dengan index nama/kota/region/negara.

## Fitur utama

- **Explore the World:** jelajahi per benua, negara, musim, budget, dan durasi; toggle tampilan peta/daftar; koleksi editorial (mis. The World's Most Beautiful Islands, Places for Slow Travel).
- **Halaman Destinations:** indeks lengkap 45 destinasi editorial dikelompokkan per benua, dengan strip "Paling populer" bernomor ala majalah.
- **Detail destinasi:** hero foto, budaya lokal, highlight, aktivitas, kuliner, penginapan contoh, transportasi, tips, galeri, destinasi terdekat, dan peta.
- **My Trips:** buat trip multi-negara, atur tanggal dan budget multi-mata uang (IDR, USD, EUR, JPY, GBP), susun itinerary harian dengan item aktivitas/transportasi/penginapan/kuliner, tambah catatan, export/restore backup.
- **Save Destination:** simpan destinasi dan tambahkan ke trip.

## Struktur proyek

- `client/` — aplikasi React
  - `src/views/` — halaman: Home, Explore, Destinations, Detail, Place, Trips, Stories
  - `src/data.ts` — konten editorial 45 destinasi pilihan
  - `src/i18n.tsx` — kamus dua bahasa (ID/EN)
  - `src/api.ts` — client RPC ke server actions
- `server/src/` — backend
  - `actions.ts` — semua server actions (pencarian, trip, simpanan, newsletter, kesehatan DB)
  - `schema.ts` — skema database Drizzle
  - `catalog.ts` — katalog destinasi global (303 tempat)
- `drizzle/` — migrasi database (0001–0004)
- `DATA-PLAN.md` — dokumentasi arsitektur data

## Tabel database

`users`, `countries`, `regions`, `destinations`, `destination_aliases`, `trips`, `trip_items`, `saved_destinations`, `newsletter_subscribers` — plus tabel virtual FTS5 `destination_search` (dengan `destination_search_data`, `destination_search_idx`, `destination_search_content`, `destination_search_docsize`, `destination_search_config`).

## Menjalankan

Install dependensi dengan Bun, lalu lihat `scripts` di `package.json` untuk perintah menjalankan dan build. Migrasi database diterapkan lewat Drizzle; data pengguna tersimpan di SQLite (`app.db`, tidak ikut di-commit).

## Catatan

Foto destinasi di `client/src/assets/` (termasuk `places/`) **tidak termasuk** dalam push ini karena berupa file biner — salin folder tersebut dari proyek asli sebelum menjalankan. `place-photo-sources.json` mencatat sumber tiap foto.
