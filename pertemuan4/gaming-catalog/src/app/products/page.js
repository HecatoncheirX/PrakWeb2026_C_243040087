import { Suspense } from "react";
import Link from "next/link";
import ProductFilter from "@/components/ProductFilter";

export const metadata = {
  title: "Katalog Produk – ReL GamesStore",
  description: "Kelola dan jelajahi koleksi PC gaming melalui Route Handler /api/products.",
};

export default function ProductsPage() {
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
        <div>
          <h1 className="text-4xl font-black mb-2">Katalog Produk</h1>
          <p className="text-gray-400">
            Data terhubung ke API internal{" "}
            <code className="text-purple-300 bg-gray-900 px-1.5 py-0.5 rounded text-xs">
              /api/products
            </code>{" "}
            (GET, POST, PATCH, DELETE)
          </p>
        </div>

        <Link
          href="/api/products"
          target="_blank"
          className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 rounded-lg self-start sm:self-auto"
        >
          Lihat JSON API ↗
        </Link>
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
        <ProductFilter />
      </Suspense>
    </div>
  );
}
