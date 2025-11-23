# Customer Service Dashboard (Next.js)

Dashboard untuk memonitor tiket/komentar publik dengan Next.js 16, Prisma, dan MySQL (bisa ganti SQLite untuk lokal cepat).

## Stack
- Next.js 16 (App Router)
- React 18
- Prisma ORM
- MySQL (default di `.env`, bisa ubah ke SQLite dengan `file:./dev.db`)
- Tailwind + komponen UI (Radix, shadcn-inspired)

## Menjalankan Lokal
1) Install dep:
```bash
npm install
```
2) Salin env:
```bash
cp .env.example .env   # isi DATABASE_URL dan JWT_SECRET
```
3) Sinkron DB:
```bash
npx prisma db push
# opsional isi data demo admin
npx prisma db seed
```
4) Jalan dev server:
```bash
npm run dev
```

## Akun & Auth
- Endpoint register: `POST /api/auth/register` (halaman `/register`).
- Endpoint login: `POST /api/auth/login` (halaman `/`).
- Cookie JWT diset otomatis setelah register/login.

## API Ringkas
- `GET /api/comments` – daftar komentar (global, tak difilter user).
- `GET /api/tickets`, `POST /api/tickets` – baca & buat tiket (create juga menambah komentar).
- `GET /api/customers` – daftar pelanggan.
- `POST /api/auth/logout` – hapus cookie sesi.

## Catatan Data
- Dataset komentar/tiket/pelanggan kini bersifat global (semua user melihat data yang sama).
- Seed demo (admin@sawala.id / password) mengisi data contoh; lewati seed jika mau mulai dari nol.

## Skrip NPM
- `npm run dev` – dev server
- `npm run build` – build produksi
- `npm run start` – jalankan hasil build
- `npm run lint` – linting
- `npx prisma db push` – sinkron schema ke DB
- `npx prisma db seed` – isi data demo (opsional)

