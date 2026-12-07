import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Rekomendasi Game PC – ReL GamesStore",
  description:
    "Daftar game PC gratis dari API publik FreeToGame yang diambil langsung di Server Component.",
};

export default async function GamesPage() {
  // 1. Mengambil data dari API publik gratis langsung di Server Component
  const res = await fetch("https://www.freetogame.com/api/games?platform=pc", {
    cache: "no-store",
  });

  // 2. Jika status HTTP gagal, lempar error agar ditangkap error.js
  if (!res.ok) {
    throw new Error("Gagal mengambil data game PC dari API publik FreeToGame.");
  }

  // 3. Parse JSON dan ambil 12 game pertama
  const hasil = await res.json();
  const daftarGame = Array.isArray(hasil) ? hasil.slice(0, 12) : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-purple-400 bg-purple-500/10 border border-purple-500/30 rounded-full px-3 py-1 mb-3">
            Server Component + Public API
          </span>
          <h1 className="text-4xl font-black mb-2">Rekomendasi Game PC Gratis</h1>
          <p className="text-gray-400">
            Data diambil langsung di Server Component dari API publik{" "}
            <code className="text-purple-300 bg-gray-900 px-1.5 py-0.5 rounded">
              freetogame.com/api/games
            </code>{" "}
            — cocok untuk menguji performa PC gaming Anda.
          </p>
        </div>

        <Link
          href="/products"
          className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold rounded-xl transition-colors self-start md:self-auto"
        >
          Lihat Katalog PC →
        </Link>
      </div>

      {/* Grid Game Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {daftarGame.map((game) => (
          <article
            key={game.id}
            className="bg-gray-900 border border-gray-700 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 flex flex-col"
          >
            <div className="relative h-44 w-full overflow-hidden bg-gray-800">
              <Image
                src={game.thumbnail}
                alt={game.title}
                fill
                unoptimized
                className="object-cover"
              />
              <span className="absolute top-3 left-3 bg-purple-600/90 text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                {game.genre}
              </span>
            </div>

            <div className="p-5 flex flex-col flex-1">
              <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
                <span>{game.platform}</span>
                <span>Rilis: {game.release_date}</span>
              </div>

              <h2 className="text-lg font-bold text-white mb-2">{game.title}</h2>

              <p className="text-sm text-gray-400 line-clamp-2 flex-1 mb-4">
                {game.short_description}
              </p>

              <div className="pt-3 border-t border-gray-800 flex items-center justify-between text-xs">
                <span className="text-gray-500 truncate max-w-[160px]">
                  {game.publisher}
                </span>
                <a
                  href={game.game_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:text-purple-300 font-semibold"
                >
                  Info Game ↗
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
