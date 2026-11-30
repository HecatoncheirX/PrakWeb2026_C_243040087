"use client";
// Sidebar kategori — Client Component agar bisa baca URL & highlight aktif

import Link from "next/link";
import { useSearchParams } from "next/navigation";

const categories = [
  { label: "Semua", value: "" },
  { label: "Entry Level", value: "Entry Level" },
  { label: "Mid Range", value: "Mid Range" },
  { label: "High End", value: "High End" },
  { label: "Enthusiast", value: "Enthusiast" },
  { label: "Creator", value: "Creator" },
];

export default function CategorySidebar() {
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get("category") ?? "";

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-2xl p-5 sticky top-24">
      <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-4">
        Kategori
      </h3>
      <ul className="space-y-1">
        {categories.map((cat) => {
          const isActive = currentCategory === cat.value;
          const href = cat.value
            ? `/products?category=${encodeURIComponent(cat.value)}`
            : "/products";
          return (
            <li key={cat.value || "semua"}>
              <Link
                href={href}
                className={`block px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? "bg-purple-600 text-white shadow-md shadow-purple-500/20"
                    : "text-gray-400 hover:text-white hover:bg-gray-700"
                }`}
              >
                {cat.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 pt-5 border-t border-gray-700">
        <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-3">
          Kisaran Harga
        </h3>
        <div className="space-y-1 text-sm text-gray-400">
          <div className="flex justify-between">
            <span>Min</span>
            <span className="text-purple-400">Rp 6 Jt</span>
          </div>
          <div className="flex justify-between">
            <span>Max</span>
            <span className="text-purple-400">Rp 38 Jt</span>
          </div>
        </div>
      </div>
    </div>
  );
}
