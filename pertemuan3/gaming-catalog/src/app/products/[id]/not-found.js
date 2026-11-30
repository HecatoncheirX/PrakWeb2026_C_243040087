// not-found.js khusus produk
import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:text-purple-400 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-purple-400 transition-colors">Produk</Link>
        <span>/</span>
        <span className="text-gray-300">Tidak Ditemukan</span>
      </nav>
      <div className="text-center py-16">
        <div className="text-7xl mb-5">🔍</div>
        <h1 className="text-3xl font-bold mb-3">Produk Tidak Ditemukan</h1>
        <p className="text-gray-400 mb-6">
          Produk yang kamu cari tidak ada dalam katalog kami.
        </p>
        <Link
          href="/products"
          className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-xl transition-all duration-200"
        >
          ← Kembali ke Katalog
        </Link>
      </div>
    </div>
  );
}
