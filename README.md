# RANTAU — Find your own way out

Platform penemuan perjalanan global bergaya majalah editorial. Katalog 303 destinasi di 115 negara, pencarian global (SQLite FTS5), halaman detail destinasi, dan perencana perjalanan (My Trips) dengan itinerary harian.

## Stack

- **Client:** React + TypeScript
- **Server:** Bun + TypeScript
- **Database:** SQLite (server-side) via Drizzle ORM

## Struktur

- `client/` — aplikasi React (views: Home, Explore, Destinations, Detail, Place, Trips, Stories)
- `server/src/` — aksi server (`actions.ts`), skema Drizzle (`schema.ts`), katalog destinasi global (`catalog.ts`)
- `drizzle/` — migrasi database (0001–0004)
- `DATA-PLAN.md` — dokumentasi arsitektur data

## Menjalankan

Install dependensi dengan Bun, lalu lihat `scripts` di `package.json` untuk perintah menjalankan dan build. Migrasi database diterapkan lewat Drizzle; data pengguna (trip, destinasi tersimpan, newsletter) tersimpan di SQLite (`app.db`, tidak ikut di-commit).

## Catatan

Foto destinasi di `client/src/assets/` (termasuk `places/`) **tidak termasuk** dalam push ini karena berupa file biner — salin folder tersebut dari proyek asli sebelum menjalankan. `place-photo-sources.json` mencatat sumber tiap foto.
