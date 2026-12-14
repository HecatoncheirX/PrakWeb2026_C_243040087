# Katalog Buku Sederhana — Praktikum Web Modul 5

Aplikasi CRUD **Katalog Buku Sederhana** berbasis **JavaScript** menggunakan **Next.js (App Router)**, **Prisma ORM**, dan **Supabase PostgreSQL**.

- **Nama**: Muhammad Farrel Triputra Alfarizqi
- **NIM**: 243040087
- **Program Studi**: Teknik Informatika, Universitas Pasundan

## Struktur Proyek

```text
katalog-buku/
├── .env.example             # Template koneksi DATABASE_URL & DIRECT_URL
├── prisma/
│   └── schema.prisma        # Model tabel Book (Int, String, Boolean, DateTime)
└── src/
    ├── lib/
    │   ├── constants.js     # Konstanta daftar kategori buku
    │   └── prisma.js        # Singleton Prisma Client
    ├── components/
    │   ├── BookFormFields.jsx
    │   ├── CreateBookForm.jsx
    │   └── BookCard.jsx
    └── app/
        ├── actions.js       # Server Actions CRUD & pencarian (`contains`)
        ├── layout.js
        └── page.js          # Server Component utama & fitur pencarian
```

## Cara Menjalankan

1. Salin `.env.example` menjadi `.env`, lalu isi `DATABASE_URL` (Transaction Pooler port `6543` dengan `?pgbouncer=true`) dan `DIRECT_URL` (Direct port `5432`) dari proyek Supabase Anda.
2. Instal dependensi dan sinkronkan skema tabel ke Supabase:
   ```bash
   npm install
   npx prisma db push
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
4. Buka `http://localhost:3000` di browser.
