import { BOOK_CATEGORIES } from "@/lib/constants";

export function BookFormFields({ idPrefix, defaults }) {
  return (
    <div className="space-y-3">
      <div>
        <label
          htmlFor={`${idPrefix}-title`}
          className="mb-1 block text-xs font-medium text-slate-700"
        >
          Judul Buku
        </label>
        <input
          id={`${idPrefix}-title`}
          name="title"
          type="text"
          defaultValue={defaults?.title ?? ""}
          placeholder="Contoh: Clean Code"
          required
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
        />
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-author`}
          className="mb-1 block text-xs font-medium text-slate-700"
        >
          Penulis
        </label>
        <input
          id={`${idPrefix}-author`}
          name="author"
          type="text"
          defaultValue={defaults?.author ?? ""}
          placeholder="Contoh: Robert C. Martin"
          required
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-category`}
            className="mb-1 block text-xs font-medium text-slate-700"
          >
            Kategori
          </label>
          <select
            id={`${idPrefix}-category`}
            name="category"
            defaultValue={defaults?.category ?? "Teknologi"}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          >
            {BOOK_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-year`}
            className="mb-1 block text-xs font-medium text-slate-700"
          >
            Tahun Terbit
          </label>
          <input
            id={`${idPrefix}-year`}
            name="year"
            type="number"
            min={1000}
            max={2100}
            defaultValue={defaults?.year ?? 2024}
            placeholder="2024"
            required
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-available`}
          className="mb-1 block text-xs font-medium text-slate-700"
        >
          Status Ketersediaan
        </label>
        <select
          id={`${idPrefix}-available`}
          name="isAvailable"
          defaultValue={defaults ? String(defaults.isAvailable) : "true"}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
        >
          <option value="true">Tersedia (Ada di Rak)</option>
          <option value="false">Dipinjam (Sedang Keluar)</option>
        </select>
      </div>
    </div>
  );
}
