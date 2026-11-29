import { Suspense } from "react";
import { products } from "@/lib/products";
import ProductFilter from "@/components/ProductFilter";

export const metadata = {
  title: "Katalog Produk – ReL GamesStore",
  description: "Semua koleksi PC gaming kami. Entry level hingga enthusiast.",
};

export default function ProductsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-black mb-2">Katalog Produk</h1>
        <p className="text-gray-400">
          {products.length} produk tersedia · Custom build siap kirim
        </p>
      </div>

      {/* ProductFilter dibungkus Suspense karena pakai useSearchParams */}
      <Suspense
        fallback={
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-gray-900 border border-gray-700 rounded-2xl h-72 animate-pulse" />
            ))}
          </div>
        }
      >
        <ProductFilter products={products} />
      </Suspense>
    </div>
  );
}
