import Link from "next/link";
import Image from "next/image";
import { products, formatPrice } from "@/lib/products";

export default function HomePage() {
  const featured = products.slice(0, 3);

  return (
    <div>
      {/* ─── Hero Section dengan background gambar ─── */}
      <section className="relative py-28 px-4 overflow-hidden min-h-[520px] flex items-center">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=1920&h=1080&fit=crop&q=80"
            alt="Gaming background"
            fill
            priority
            className="object-cover"
          />
          {/* Overlay gelap */}
          <div className="absolute inset-0 bg-gray-950/75" />
        </div>

        {/* Konten hero */}
        <div className="relative z-10 max-w-5xl mx-auto text-center w-full">
          <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/30 rounded-full px-4 py-1.5 text-purple-300 text-sm mb-6">
            <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
            Koleksi Terbaru 2026
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            Bangun{" "}
            <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              PC Gaming
            </span>
            <br />
            Impian Anda
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
            Dari entry level hingga enthusiast grade. Spesifikasi terbaik, harga
            kompetitif, garansi resmi.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="px-8 py-4 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:-translate-y-0.5"
            >
              Lihat Semua Produk →
            </Link>
            <Link
              href="/about"
              className="px-8 py-4 bg-gray-800/80 hover:bg-gray-700 text-white font-semibold rounded-xl transition-all duration-200 border border-gray-600"
            >
              Tentang Kami
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Stats — tanpa emoji ─── */}
      <section className="bg-gray-900 border-y border-gray-800 py-10">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { label: "Produk Tersedia", value: "50+" },
            { label: "Pelanggan Puas", value: "2.000+" },
            { label: "Tahun Pengalaman", value: "8+" },
            { label: "Garansi (Tahun)", value: "2" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-black text-purple-400">{s.value}</div>
              <div className="text-sm text-gray-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Featured Products — dengan gambar ─── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold">Produk Unggulan</h2>
            <p className="text-gray-400 mt-1">Pilihan terbaik dari koleksi kami</p>
          </div>
          <Link
            href="/products"
            className="text-purple-400 hover:text-purple-300 font-medium text-sm transition-colors"
          >
            Lihat semua →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`}>
              <div className="bg-gray-900 border border-gray-700 rounded-2xl overflow-hidden hover:border-purple-500/50 hover:bg-gray-800/50 transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                {/* Gambar produk */}
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.badge && (
                    <span className={`absolute top-3 left-3 ${product.badgeColor} text-white text-xs font-bold px-2 py-0.5 rounded-full`}>
                      {product.badge}
                    </span>
                  )}
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="text-lg font-bold group-hover:text-purple-300 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-400 mt-1">{product.category}</p>
                  <p className="text-sm text-gray-500 mt-2 line-clamp-2">{product.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-purple-400 font-bold text-lg">
                      {formatPrice(product.price)}
                    </span>
                    <span className="text-xs text-gray-500 group-hover:text-purple-400 transition-colors">
                      Detail →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
