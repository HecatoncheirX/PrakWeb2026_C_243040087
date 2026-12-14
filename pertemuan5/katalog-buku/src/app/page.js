import Link from "next/link";
import { Suspense } from "react";
import { getBooks } from "@/app/actions";
import { BookCard } from "@/components/BookCard";
import { CreateBookForm } from "@/components/CreateBookForm";

async function CatalogPanel({ searchParams }) {
  const resolvedParams = await searchParams;
  const keyword = resolvedParams?.q?.trim() ?? "";

  let books = [];
  let dbError = null;

  try {
    const rows = await getBooks(keyword);
    books = rows.map((book) => ({
      id: book.id,
      title: book.title,
      author: book.author,
      category: book.category,
      year: book.year,
      isAvailable: book.isAvailable,
      createdAt: book.createdAt.toISOString(),
    }));
  } catch (error) {
    console.error("Gagal membaca data buku dari Supabase:", error);
    dbError =
      "Belum dapat terhubung ke database Supabase. Pastikan DATABASE_URL dan DIRECT_URL pada file .env sudah diisi dengan benar dan skema telah di-push.";
  }

  const availableCount = books.filter((book) => book.isAvailable).length;
  const borrowedCount = books.length - availableCount;

  return (
    <div className="space-y-4">
      {/* Ringkasan Statistik */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <p className="text-xl font-bold text-slate-900">{books.length}</p>
          <p className="text-xs font-medium text-slate-500">Total Buku</p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 shadow-sm">
          <p className="text-xl font-bold text-emerald-700">
            {availableCount}
          </p>
          <p className="text-xs font-medium text-emerald-700">Tersedia</p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 shadow-sm">
          <p className="text-xl font-bold text-amber-700">{borrowedCount}</p>
          <p className="text-xs font-medium text-amber-700">Dipinjam</p>
        </div>
      </div>

      {/* Formulir Pencarian (Prisma findMany + contains) */}
      <form
        method="GET"
        action="/"
        className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
      >
        <div className="relative flex-1">
          <input
            type="search"
            name="q"
            defaultValue={keyword}
            placeholder="Cari berdasarkan judul, penulis, atau kategori..."
            aria-label="Kata kunci pencarian buku"
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            type="submit"
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Cari Buku
          </button>
          {keyword && (
            <Link
              href="/"
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Reset
            </Link>
          )}
        </div>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <h2 className="text-sm font-semibold text-slate-700">
          {keyword
            ? `Hasil Pencarian "${keyword}" (${books.length} buku)`
            : `Daftar Katalog Buku (${books.length} buku)`}
        </h2>
        <span className="text-xs text-slate-500">Urutan: Terbaru di atas</span>
      </div>

      {dbError ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800">
          <p className="font-semibold">Koneksi Database Belum Siap</p>
          <p className="mt-1">{dbError}</p>
        </div>
      ) : books.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm font-semibold text-slate-700">
            {keyword
              ? `Tidak ada buku yang cocok dengan kata kunci "${keyword}".`
              : "Belum ada data buku di katalog Supabase."}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {keyword
              ? "Coba gunakan kata kunci lain atau klik Reset untuk melihat semua buku."
              : "Silakan tambahkan buku pertama melalui formulir di sebelah kiri."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}

function CatalogFallback() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="h-20 animate-pulse rounded-xl border border-slate-200 bg-white"
          />
        ))}
      </div>
      <div className="h-16 animate-pulse rounded-2xl border border-slate-200 bg-white" />
      <div className="h-36 animate-pulse rounded-2xl border border-slate-200 bg-white" />
    </div>
  );
}

export default function HomePage({ searchParams }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                Modul 5 &bull; Integrasi Database (ORM &amp; CRUD)
              </span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                Next.js + Prisma + Supabase
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Katalog Buku Sederhana
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Muhammad Farrel Triputra Alfarizqi &bull; NIM 243040087 &bull;
              Teknik Informatika Unpas
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl grid-cols-1 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-12">
        {/* Kolom Kiri: Formulir Tambah Buku (CREATE) */}
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-6">
            <CreateBookForm />
          </div>
        </aside>

        {/* Kolom Kanan: Pencarian & Daftar Katalog (READ, SEARCH, UPDATE, DELETE) */}
        <section className="lg:col-span-8">
          <Suspense fallback={<CatalogFallback />}>
            <CatalogPanel searchParams={searchParams} />
          </Suspense>
        </section>
      </main>
    </div>
  );
}
