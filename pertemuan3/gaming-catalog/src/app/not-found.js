// Global not-found.js
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-8xl mb-6">😵</div>
        <h1 className="text-8xl font-black text-purple-500 mb-4">404</h1>
        <h2 className="text-3xl font-bold mb-4">Halaman Tidak Ditemukan</h2>
        <p className="text-gray-400 max-w-md mx-auto mb-8">
          Sepertinya halaman yang kamu cari tidak ada atau sudah dipindahkan.
          Mungkin produknya sudah terjual habis? 😄
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="px-8 py-3 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-xl transition-all duration-200"
          >
            ← Kembali ke Home
          </Link>
          <Link
            href="/products"
            className="px-8 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-xl transition-all duration-200 border border-gray-600"
          >
            Lihat Produk
          </Link>
        </div>
      </div>
    </div>
  );
}
