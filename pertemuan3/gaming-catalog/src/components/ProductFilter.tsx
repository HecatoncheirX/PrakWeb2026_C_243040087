"use client";
// Client Component: search + sort (kategori sudah ditangani sidebar via URL)

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Product, formatPrice } from "@/lib/products";

interface ProductFilterProps {
  products: Product[];
}

const sortOptions = [
  { label: "Terbaru", value: "default" },
  { label: "Harga: Terendah", value: "price-asc" },
  { label: "Harga: Tertinggi", value: "price-desc" },
  { label: "Nama A-Z", value: "name" },
];

export default function ProductFilter({ products }: ProductFilterProps) {
  const searchParams = useSearchParams();
  // Baca kategori aktif dari URL (di-set oleh CategorySidebar)
  const urlCategory = searchParams.get("category") ?? "";

  const [sort, setSort] = useState("default");
  const [search, setSearch] = useState("");

  // Filter berdasarkan kategori dari URL + search
  let filtered = products.filter((p) => {
    const matchCat = !urlCategory || p.category === urlCategory;
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  // Sorting
  if (sort === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === "name") filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div>
      {/* Search & Sort */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <input
          type="text"
          placeholder="Cari produk..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
        />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
        >
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {/* Jumlah hasil */}
      <p className="text-sm text-gray-500 mb-5">
        Menampilkan <span className="text-purple-400 font-semibold">{filtered.length}</span> produk
        {urlCategory ? ` di kategori "${urlCategory}"` : ""}
      </p>

      {/* Grid produk */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <div className="text-5xl mb-3">🔍</div>
          <p className="text-lg">Tidak ada produk ditemukan.</p>
          <p className="text-sm mt-1">Coba ubah kata kunci atau pilih kategori lain.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`}>
              <div className="bg-gray-900 border border-gray-700 rounded-2xl overflow-hidden hover:border-purple-500/50 hover:bg-gray-800/50 transition-all duration-300 hover:-translate-y-1 cursor-pointer group h-full flex flex-col">
                {/* Gambar */}
                <div className="relative h-44 w-full overflow-hidden flex-shrink-0">
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.badge && (
                    <span className={`absolute top-3 left-3 ${product.badgeColor} text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full`}>
                      {product.badge}
                    </span>
                  )}
                </div>

                {/* Info */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-base group-hover:text-purple-300 transition-colors leading-tight">
                    {product.name}
                  </h3>
                  <p className="text-xs text-purple-400 mt-1 font-medium">{product.category}</p>
                  <p className="text-xs text-gray-400 flex-1 line-clamp-2 mt-2">{product.description}</p>
                  <div className="mt-4 pt-3 border-t border-gray-800 flex items-center justify-between">
                    <span className="text-purple-400 font-bold">{formatPrice(product.price)}</span>
                    <span className="text-xs text-gray-600 group-hover:text-purple-400 transition-colors">
                      Lihat detail →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
