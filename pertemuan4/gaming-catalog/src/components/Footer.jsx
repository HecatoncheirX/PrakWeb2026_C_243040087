import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-700 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🎮</span>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                ReL GamesStore
              </span>
            </div>
            <p className="text-gray-300 text-base">
              Spesialis PC gaming custom terpercaya. Kualitas premium, harga terjangkau.
            </p>
          </div>

          {/* Navigasi */}
          <div>
            <h3 className="font-semibold text-white text-base mb-4">Navigasi</h3>
            <ul className="space-y-2.5 text-base text-gray-300">
              <li><Link href="/" className="hover:text-purple-400 transition-colors">Home</Link></li>
              <li><Link href="/products" className="hover:text-purple-400 transition-colors">Produk</Link></li>
              <li><Link href="/games" className="hover:text-purple-400 transition-colors">Game PC</Link></li>
              <li><Link href="/about" className="hover:text-purple-400 transition-colors">Tentang Kami</Link></li>
              <li><Link href="/contact" className="hover:text-purple-400 transition-colors">Kontak</Link></li>
              <li>
                <Link href="/api/products" target="_blank" className="hover:text-purple-400 transition-colors">
                  JSON API (/api/products)
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="font-semibold text-white text-base mb-4">Kontak</h3>
            <ul className="space-y-2.5 text-base text-gray-300">
              <li>muhammadfarrel2020@gmail.com</li>
              <li>+62 878-7771-3040</li>
              <li>Bandung, Jawa Barat</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-500">
          © 2026 ReL GamesStore. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
