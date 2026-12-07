"use client";
// Client Component terhubung penuh ke Route Handlers /api/products & /api/products/[id]

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/products";

const KATEGORI_OPTIONS = [
  "Entry Level",
  "Mid Range",
  "High End",
  "Enthusiast",
  "Creator",
];

const sortOptions = [
  { label: "Terbaru", value: "default" },
  { label: "Harga: Terendah", value: "price-asc" },
  { label: "Harga: Tertinggi", value: "price-desc" },
  { label: "Nama A-Z", value: "name" },
];

export default function ProductFilter() {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get("category") ?? "";

  const [daftarProduk, setDaftarProduk] = useState([]);
  const [sort, setSort] = useState("default");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState("");
  const [pesanSukses, setPesanSukses] = useState("");

  // State form tambah produk (POST /api/products)
  const [showForm, setShowForm] = useState(false);
  const [namaBaru, setNamaBaru] = useState("");
  const [kategoriBaru, setKategoriBaru] = useState("Mid Range");
  const [hargaBaru, setHargaBaru] = useState("");
  const [cpuBaru, setCpuBaru] = useState("");
  const [gpuBaru, setGpuBaru] = useState("");
  const [deskripsiBaru, setDeskripsiBaru] = useState("");

  // State edit harga inline (PATCH /api/products/[id])
  const [editingId, setEditingId] = useState(null);
  const [editHarga, setEditHarga] = useState("");

  const muatProduk = useCallback(async (kata = "", kat = "") => {
    setLoading(true);
    setPesanError("");
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set("cari", kata.trim());
      if (kat) params.set("category", kat);

      const query = params.toString();
      const res = await fetch(`/api/products${query ? `?${query}` : ""}`);
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.pesan || "Gagal memuat data produk dari API.");
      }
      setDaftarProduk(json.data);
    } catch (err) {
      setPesanError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function ambilProduk() {
      try {
        const params = new URLSearchParams();
        if (search.trim()) params.set("cari", search.trim());
        if (urlCategory) params.set("category", urlCategory);

        const query = params.toString();
        const res = await fetch(`/api/products${query ? `?${query}` : ""}`);
        const json = await res.json();
        if (cancelled) return;
        if (!res.ok) {
          throw new Error(json.pesan || "Gagal memuat data produk dari API.");
        }
        setDaftarProduk(json.data);
        setPesanError("");
      } catch (err) {
        if (!cancelled) setPesanError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    ambilProduk();
    return () => {
      cancelled = true;
    };
  }, [urlCategory, search]);

  async function handleTambah(e) {
    e.preventDefault();
    setPesanError("");
    setPesanSukses("");

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: namaBaru,
          category: kategoriBaru,
          price: Number(hargaBaru),
          description: deskripsiBaru,
          specs: {
            ...(cpuBaru.trim() ? { cpu: cpuBaru.trim() } : {}),
            ...(gpuBaru.trim() ? { gpu: gpuBaru.trim() } : {}),
          },
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        setPesanError(json.pesan || "Gagal menambahkan produk.");
        return;
      }

      setNamaBaru("");
      setHargaBaru("");
      setCpuBaru("");
      setGpuBaru("");
      setDeskripsiBaru("");
      setShowForm(false);
      setPesanSukses(json.pesan || "Produk berhasil ditambahkan.");
      await muatProduk(search, urlCategory);
    } catch {
      setPesanError("Terjadi kesalahan saat menghubungi /api/products.");
    }
  }

  async function handleToggleStatus(product) {
    setPesanError("");
    setPesanSukses("");
    try {
      const res = await fetch(`/api/products/${product.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tersedia: !product.tersedia }),
      });
      const json = await res.json();
      if (!res.ok) {
        setPesanError(json.pesan || "Gagal memperbarui status produk.");
        return;
      }
      setPesanSukses(json.pesan);
      await muatProduk(search, urlCategory);
    } catch {
      setPesanError("Gagal memperbarui status produk.");
    }
  }

  async function handleSimpanHarga(id) {
    setPesanError("");
    setPesanSukses("");
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ price: Number(editHarga) }),
      });
      const json = await res.json();
      if (!res.ok) {
        setPesanError(json.pesan || "Gagal memperbarui harga produk.");
        return;
      }
      setEditingId(null);
      setEditHarga("");
      setPesanSukses(json.pesan);
      await muatProduk(search, urlCategory);
    } catch {
      setPesanError("Gagal memperbarui harga produk.");
    }
  }

  async function handleHapus(product) {
    setPesanError("");
    setPesanSukses("");
    try {
      const res = await fetch(`/api/products/${product.id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok) {
        setPesanError(json.pesan || "Gagal menghapus produk.");
        return;
      }
      setPesanSukses(json.pesan);
      await muatProduk(search, urlCategory);
    } catch {
      setPesanError("Gagal menghapus produk.");
    }
  }

  // Sorting hasil dari API
  let displayed = [...daftarProduk];
  if (sort === "price-asc") displayed.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") displayed.sort((a, b) => b.price - a.price);
  if (sort === "name") displayed.sort((a, b) => a.name.localeCompare(b.name));

  const totalTersedia = daftarProduk.filter((p) => p.tersedia !== false).length;

  return (
    <div className="space-y-6">
      {/* KPI Ringkas + Tombol Tambah */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-3">
          <div className="bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-center min-w-[92px]">
            <div className="text-xl font-black text-white">{daftarProduk.length}</div>
            <div className="text-[11px] font-semibold text-gray-400 uppercase">Total PC</div>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-center min-w-[92px]">
            <div className="text-xl font-black text-green-400">{totalTersedia}</div>
            <div className="text-[11px] font-semibold text-gray-400 uppercase">Tersedia</div>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-center min-w-[92px]">
            <div className="text-xl font-black text-amber-400">
              {daftarProduk.length - totalTersedia}
            </div>
            <div className="text-[11px] font-semibold text-gray-400 uppercase">Stok Habis</div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="px-4 py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-purple-500/20"
        >
          {showForm ? "Tutup Form" : "+ Tambah PC Gaming"}
        </button>
      </div>

      {/* Form Tambah Produk (POST /api/products) */}
      {showForm && (
        <form
          onSubmit={handleTambah}
          className="bg-gray-900 border border-purple-500/40 rounded-2xl p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              Tambah Produk Baru (POST /api/products)
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              placeholder="Nama PC (mis. RIG Omega X)"
              value={namaBaru}
              onChange={(e) => setNamaBaru(e.target.value)}
              className="bg-gray-800 border border-gray-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
            />
            <select
              value={kategoriBaru}
              onChange={(e) => setKategoriBaru(e.target.value)}
              className="bg-gray-800 border border-gray-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
            >
              {KATEGORI_OPTIONS.map((kat) => (
                <option key={kat} value={kat}>
                  {kat}
                </option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Harga (Rp)"
              value={hargaBaru}
              onChange={(e) => setHargaBaru(e.target.value)}
              className="bg-gray-800 border border-gray-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Processor (opsional, mis. Intel Core i7-14700F)"
              value={cpuBaru}
              onChange={(e) => setCpuBaru(e.target.value)}
              className="bg-gray-800 border border-gray-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
            />
            <input
              type="text"
              placeholder="Graphics Card (opsional, mis. NVIDIA RTX 4070 Super)"
              value={gpuBaru}
              onChange={(e) => setGpuBaru(e.target.value)}
              className="bg-gray-800 border border-gray-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
            />
          </div>

          <input
            type="text"
            placeholder="Deskripsi singkat (opsional)"
            value={deskripsiBaru}
            onChange={(e) => setDeskripsiBaru(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm rounded-xl border border-gray-700"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              Simpan ke API
            </button>
          </div>
        </form>
      )}

      {/* Search & Sort */}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Cari nama PC, CPU, atau GPU..."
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
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {/* Feedback Banner */}
      {pesanError && (
        <div className="rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-sm text-red-300">
          {pesanError}
        </div>
      )}
      {pesanSukses && (
        <div className="rounded-xl border border-green-500/40 bg-green-950/40 px-4 py-3 text-sm text-green-300">
          {pesanSukses}
        </div>
      )}

      {/* Jumlah hasil */}
      <p className="text-sm text-gray-500">
        Menampilkan <span className="text-purple-400 font-semibold">{displayed.length}</span> produk
        {urlCategory ? ` di kategori "${urlCategory}"` : ""}
      </p>

      {/* Grid produk */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="bg-gray-900 border border-gray-800 rounded-2xl h-80 animate-pulse"
            />
          ))}
        </div>
      ) : displayed.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <p className="text-lg">Tidak ada produk ditemukan.</p>
          <p className="text-sm mt-1">Coba ubah kata kunci atau pilih kategori lain.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {displayed.map((product) => {
            const isTersedia = product.tersedia !== false;
            return (
              <div
                key={product.id}
                className="bg-gray-900 border border-gray-700 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 flex flex-col"
              >
                {/* Gambar */}
                <Link href={`/products/${product.id}`} className="relative h-44 w-full overflow-hidden flex-shrink-0 block group">
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.badge && (
                    <span
                      className={`absolute top-3 left-3 ${product.badgeColor || "bg-purple-600"} text-white text-[10px] font-bold px-2 py-0.5 rounded-full`}
                    >
                      {product.badge}
                    </span>
                  )}
                  <span
                    className={`absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isTersedia
                        ? "bg-green-950/90 text-green-300 border border-green-500/40"
                        : "bg-amber-950/90 text-amber-300 border border-amber-500/40"
                    }`}
                  >
                    {isTersedia ? "Tersedia" : "Stok Habis"}
                  </span>
                </Link>

                {/* Info */}
                <div className="p-5 flex flex-col flex-1">
                  <Link href={`/products/${product.id}`}>
                    <h3 className="font-bold text-base hover:text-purple-300 transition-colors leading-tight">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-xs text-purple-400 mt-1 font-medium">
                    {product.category}
                  </p>
                  <p className="text-xs text-gray-400 flex-1 line-clamp-2 mt-2">
                    {product.description}
                  </p>

                  {/* Harga atau Form Edit Harga Inline */}
                  {editingId === product.id ? (
                    <div className="mt-3 flex gap-2">
                      <input
                        type="number"
                        value={editHarga}
                        onChange={(e) => setEditHarga(e.target.value)}
                        placeholder="Harga baru"
                        className="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:border-purple-500"
                      />
                      <button
                        type="button"
                        onClick={() => handleSimpanHarga(product.id)}
                        className="px-2.5 py-1 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold rounded-lg"
                      >
                        Simpan
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(null);
                          setEditHarga("");
                        }}
                        className="px-2 py-1 bg-gray-800 text-gray-400 text-xs rounded-lg"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <div className="mt-4 pt-3 border-t border-gray-800 flex items-center justify-between">
                      <span className="text-purple-400 font-bold">
                        {formatPrice(product.price)}
                      </span>
                      <Link
                        href={`/products/${product.id}`}
                        className="text-xs text-gray-400 hover:text-purple-400 transition-colors"
                      >
                        Detail →
                      </Link>
                    </div>
                  )}

                  {/* Aksi CRUD ke API */}
                  <div className="mt-3 pt-3 border-t border-gray-800/80 flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(product)}
                      className="flex-1 px-2.5 py-1.5 bg-gray-800 hover:bg-gray-700 text-gray-200 text-[11px] font-semibold rounded-lg border border-gray-700 transition-colors"
                    >
                      {isTersedia ? "Tandai Habis" : "Tandai Tersedia"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(product.id);
                        setEditHarga(String(product.price));
                      }}
                      className="px-2.5 py-1.5 bg-gray-800 hover:bg-gray-700 text-cyan-300 text-[11px] font-semibold rounded-lg border border-gray-700 transition-colors"
                    >
                      Ubah Harga
                    </button>
                    <button
                      type="button"
                      onClick={() => handleHapus(product)}
                      className="px-2.5 py-1.5 bg-red-950/50 hover:bg-red-900/60 text-red-300 text-[11px] font-semibold rounded-lg border border-red-800/40 transition-colors"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
