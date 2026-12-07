"use client";

import Link from "next/link";

export default function ErrorGames({ error, reset }) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="rounded-2xl border border-red-500/40 bg-red-950/30 p-8 text-center">
        <h2 className="text-2xl font-bold text-red-400">
          Gagal Memuat Data Game PC
        </h2>
        <p className="mt-2 text-sm text-gray-300">
          {error?.message || "Terjadi kesalahan saat menghubungi API publik."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => reset()}
            className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-500 transition-colors"
          >
            Coba Muat Ulang
          </button>
          <Link
            href="/products"
            className="rounded-xl border border-gray-600 bg-gray-800 px-5 py-2.5 text-sm font-semibold text-gray-200 hover:bg-gray-700 transition-colors"
          >
            Kembali ke Katalog PC
          </Link>
        </div>
      </div>
    </div>
  );
}
