// Nested Layout untuk /products — menggunakan CategorySidebar (Client Component)
import { Suspense } from "react";
import Link from "next/link";
import CategorySidebar from "@/components/CategorySidebar";

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-purple-400 transition-colors">Home</Link>
        <span>/</span>
        <span className="text-gray-300">Produk</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar: dibungkus Suspense karena CategorySidebar pakai useSearchParams */}
        <aside className="lg:w-56 flex-shrink-0">
          <Suspense
            fallback={
              <div className="bg-gray-900 border border-gray-700 rounded-2xl p-5 h-64 animate-pulse" />
            }
          >
            <CategorySidebar />
          </Suspense>
        </aside>

        {/* Konten utama */}
        <div className="flex-1 min-w-0">{children}</div>
      </div>
    </div>
  );
}
