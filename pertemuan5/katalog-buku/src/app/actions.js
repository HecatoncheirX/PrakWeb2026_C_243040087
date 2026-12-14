"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

/**
 * Memvalidasi dan menormalisasi data buku dari FormData sebelum dikirim ke Prisma.
 */
function parseBookFormData(formData) {
  const title = String(formData.get("title") ?? "").trim();
  const author = String(formData.get("author") ?? "").trim();
  const rawCategory = String(formData.get("category") ?? "").trim();
  const category = rawCategory || "Umum";
  const rawYear = String(formData.get("year") ?? "").trim();
  const year = Number(rawYear);
  const rawAvailable = String(formData.get("isAvailable") ?? "true").trim();

  if (!title) {
    return { ok: false, message: "Judul buku wajib diisi." };
  }
  if (!author) {
    return { ok: false, message: "Nama penulis wajib diisi." };
  }
  if (!rawYear || !Number.isInteger(year) || year < 1000 || year > 2100) {
    return {
      ok: false,
      message: "Tahun terbit harus berupa angka bulat antara 1000 sampai 2100.",
    };
  }

  const isAvailable = rawAvailable === "true" || rawAvailable === "on";

  return {
    ok: true,
    data: { title, author, category, year, isAvailable },
  };
}

/**
 * 1. READ & SEARCH: Mengambil daftar buku, opsional difilter kata kunci dengan `contains`.
 */
export async function getBooks(keyword) {
  const q = keyword?.trim();

  return await prisma.book.findMany({
    where: q
      ? {
          OR: [
            { title: { contains: q, mode: "insensitive" } },
            { author: { contains: q, mode: "insensitive" } },
            { category: { contains: q, mode: "insensitive" } },
          ],
        }
      : undefined,
    orderBy: { createdAt: "desc" },
  });
}

/**
 * 2. CREATE: Menyimpan data buku baru ke tabel Book di Supabase.
 */
export async function createBook(formData) {
  const parsed = parseBookFormData(formData);
  if (!parsed.ok) {
    return parsed;
  }

  try {
    await prisma.book.create({
      data: parsed.data,
    });
    revalidatePath("/");
    return {
      ok: true,
      message: `Buku "${parsed.data.title}" berhasil ditambahkan.`,
    };
  } catch (error) {
    console.error("Gagal menambahkan buku:", error);
    return { ok: false, message: "Gagal menyimpan buku ke database." };
  }
}

/**
 * 3. UPDATE: Memperbarui data buku yang sudah ada berdasarkan ID.
 */
export async function updateBook(formData) {
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "ID buku tidak valid." };
  }

  const parsed = parseBookFormData(formData);
  if (!parsed.ok) {
    return parsed;
  }

  try {
    await prisma.book.update({
      where: { id },
      data: parsed.data,
    });
    revalidatePath("/");
    return {
      ok: true,
      message: `Buku "${parsed.data.title}" berhasil diperbarui.`,
    };
  } catch (error) {
    console.error("Gagal memperbarui buku:", error);
    return { ok: false, message: "Gagal memperbarui data buku di database." };
  }
}

/**
 * 3b. UPDATE STATUS: Mengubah status ketersediaan (Boolean) secara cepat.
 */
export async function toggleBookAvailability(formData) {
  const id = Number(formData.get("id"));
  const nextStatus = String(formData.get("nextAvailable")) === "true";

  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "ID buku tidak valid." };
  }

  try {
    await prisma.book.update({
      where: { id },
      data: { isAvailable: nextStatus },
    });
    revalidatePath("/");
    return {
      ok: true,
      message: nextStatus
        ? "Status buku diubah menjadi Tersedia."
        : "Status buku diubah menjadi Dipinjam.",
    };
  } catch (error) {
    console.error("Gagal mengubah status buku:", error);
    return { ok: false, message: "Gagal mengubah status ketersediaan buku." };
  }
}

/**
 * 4. DELETE: Menghapus data buku secara permanen berdasarkan ID.
 */
export async function deleteBook(formData) {
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "ID buku tidak valid." };
  }

  try {
    await prisma.book.delete({
      where: { id },
    });
    revalidatePath("/");
    return { ok: true, message: "Buku berhasil dihapus dari katalog." };
  } catch (error) {
    console.error("Gagal menghapus buku:", error);
    return { ok: false, message: "Gagal menghapus buku dari database." };
  }
}
