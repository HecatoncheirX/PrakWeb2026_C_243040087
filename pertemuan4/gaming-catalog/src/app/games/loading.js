export default function LoadingGames() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="space-y-3">
        <div className="h-6 w-48 rounded-full bg-gray-800 animate-pulse" />
        <p className="text-sm font-semibold text-purple-400 animate-pulse">
          Sedang mengambil data game PC terbaru dari API publik FreeToGame...
        </p>
        <div className="h-4 w-96 max-w-full rounded bg-gray-800 animate-pulse" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div
            key={n}
            className="h-72 rounded-2xl border border-gray-800 bg-gray-900 animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}
