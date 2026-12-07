// Dynamic Route: /products/[id]
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice, products } from "@/lib/products";
import { getProdukById, getSemuaProduk } from "@/lib/productStore";

export async function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = getProdukById(id);
  if (!product) return { title: "Produk Tidak Ditemukan" };
  return {
    title: `${product.name} – ReL GamesStore`,
    description: product.description,
  };
}

// Baris spesifikasi — tanpa emoji
const specRows = (specs) => [
  { label: "Processor", value: specs.cpu },
  { label: "Graphics Card", value: specs.gpu },
  { label: "Memory (RAM)", value: specs.ram },
  { label: "Storage", value: specs.storage },
  { label: "Power Supply", value: specs.psu },
  { label: "Case / Casing", value: specs.case },
];

export default async function ProductDetailPage({ params }) {
  const { id } = await params; // await params (Next.js 15+)
  const product = getProdukById(id);

  if (!product) {
    notFound();
  }

  const related = getSemuaProduk()
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const isTersedia = product.tersedia !== false;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:text-purple-400 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-purple-400 transition-colors">Produk</Link>
        <span>/</span>
        <span className="text-gray-300">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Gambar produk */}
        <div className="relative rounded-3xl overflow-hidden aspect-video lg:aspect-square">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            priority
            className="object-cover"
          />
          {product.badge && (
            <span className={`absolute top-5 left-5 ${product.badgeColor || "bg-purple-600"} text-white text-xs font-bold px-3 py-1.5 rounded-full`}>
              {product.badge}
            </span>
          )}
        </div>

        {/* Detail Produk */}
        <div className="flex flex-col">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-sm text-purple-400 font-medium">{product.category}</span>
            <span
              className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                isTersedia
                  ? "bg-green-950 text-green-300 border border-green-500/40"
                  : "bg-amber-950 text-amber-300 border border-amber-500/40"
              }`}
            >
              {isTersedia ? "Tersedia" : "Stok Habis"}
            </span>
          </div>

          <h1 className="text-4xl font-black mb-4">{product.name}</h1>
          <p className="text-gray-400 leading-relaxed mb-6">{product.description}</p>

          <div className="text-4xl font-black text-purple-400 mb-6">
            {formatPrice(product.price)}
          </div>

          {/* Spesifikasi — tanpa emoji */}
          <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 mb-6">
            <h2 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-4">
              Spesifikasi
            </h2>
            <div className="divide-y divide-gray-800">
              {specRows(product.specs).map((spec) => (
                <div key={spec.label} className="flex justify-between items-start py-2.5 gap-4">
                  <span className="text-xs text-gray-500 uppercase tracking-wide flex-shrink-0 w-32">
                    {spec.label}
                  </span>
                  <span className="text-sm text-gray-200 font-medium text-right">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA — hanya tombol Pesan Sekarang */}
          <button
            disabled={!isTersedia}
            className={`w-full py-4 font-semibold rounded-xl transition-all duration-200 ${
              isTersedia
                ? "bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:-translate-y-0.5"
                : "bg-gray-800 text-gray-500 border border-gray-700 cursor-not-allowed"
            }`}
          >
            {isTersedia ? "Pesan Sekarang" : "Stok Sedang Habis"}
          </button>
        </div>
      </div>

      {/* Produk Terkait */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Produk Serupa</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {related.map((p) => (
              <Link key={p.id} href={`/products/${p.id}`}>
                <div className="bg-gray-900 border border-gray-700 rounded-2xl overflow-hidden hover:border-purple-500/50 hover:bg-gray-800/50 transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                  <div className="relative h-36 w-full overflow-hidden">
                    <Image
                      src={p.imageUrl}
                      alt={p.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold group-hover:text-purple-300 transition-colors">{p.name}</h3>
                    <p className="text-xs text-gray-500 mt-0.5 mb-2">{p.category}</p>
                    <p className="text-purple-400 font-bold text-sm">{formatPrice(p.price)}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
