import { NextResponse } from "next/server";
import { buatSlugId, getSemuaProduk } from "@/lib/productStore";

const ALLOWED_IMAGE_MAP = {
  "Entry Level": "/images/products/rig-alpha-pro.jpg",
  "Mid Range": "/images/products/rig-beta-strike.jpg",
  "High End": "/images/products/rig-gamma-ultra-v2.jpg",
  Enthusiast: "/images/products/rig-delta-beast.jpg",
  Creator: "/images/products/rig-zeta-creator-v2.jpg",
};

// GET /api/products?cari=...&category=...
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get("cari") || searchParams.get("search") || "")
    .trim()
    .toLowerCase();
  const kategori = (
    searchParams.get("category") ||
    searchParams.get("kategori") ||
    ""
  ).trim();

  let hasil = getSemuaProduk();

  if (kataKunci) {
    hasil = hasil.filter(
      (p) =>
        p.name.toLowerCase().includes(kataKunci) ||
        p.category.toLowerCase().includes(kataKunci) ||
        p.description.toLowerCase().includes(kataKunci) ||
        p.specs.cpu.toLowerCase().includes(kataKunci) ||
        p.specs.gpu.toLowerCase().includes(kataKunci)
    );
  }

  if (kategori && kategori !== "Semua") {
    hasil = hasil.filter(
      (p) => p.category.toLowerCase() === kategori.toLowerCase()
    );
  }

  return NextResponse.json({ total: hasil.length, data: hasil }, { status: 200 });
}

// POST /api/products untuk menambah produk PC gaming baru
export async function POST(request) {
  try {
    const body = await request.json();

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const category = typeof body.category === "string" ? body.category.trim() : "";
    const price = Number(body.price);

    if (!name || !category || !Number.isFinite(price) || price <= 0) {
      return NextResponse.json(
        {
          pesan:
            "Validasi gagal: nama produk (name), kategori (category), dan harga (price > 0) wajib diisi dengan benar.",
        },
        { status: 400 }
      );
    }

    const daftarProduk = getSemuaProduk();
    const customId =
      typeof body.id === "string" && body.id.trim()
        ? body.id.trim().toLowerCase()
        : buatSlugId(name);

    if (daftarProduk.some((p) => p.id === customId)) {
      return NextResponse.json(
        { pesan: `Produk dengan ID "${customId}" sudah terdaftar.` },
        { status: 400 }
      );
    }

    const rawSpecs =
      body.specs && typeof body.specs === "object" && !Array.isArray(body.specs)
        ? body.specs
        : {};

    const produkBaru = {
      id: customId,
      name,
      category,
      price,
      tersedia: typeof body.tersedia === "boolean" ? body.tersedia : true,
      badge:
        typeof body.badge === "string" && body.badge.trim()
          ? body.badge.trim()
          : "New Build",
      badgeColor:
        typeof body.badgeColor === "string" && body.badgeColor.trim()
          ? body.badgeColor.trim()
          : "bg-cyan-600",
      specs: {
        cpu: String(rawSpecs.cpu || "Intel Core i5-14400F").trim(),
        gpu: String(rawSpecs.gpu || "NVIDIA RTX 4060 8GB").trim(),
        ram: String(rawSpecs.ram || "16GB DDR5 5200MHz").trim(),
        storage: String(rawSpecs.storage || "1TB NVMe SSD Gen4").trim(),
        psu: String(rawSpecs.psu || "650W 80+ Bronze").trim(),
        case: String(rawSpecs.case || "Custom Tempered Glass").trim(),
      },
      description:
        typeof body.description === "string" && body.description.trim()
          ? body.description.trim()
          : `${name} adalah rakitan PC gaming kategori ${category} dari ReL GamesStore siap untuk gaming dan produktivitas.`,
      imageUrl:
        typeof body.imageUrl === "string" && body.imageUrl.trim()
          ? body.imageUrl.trim()
          : ALLOWED_IMAGE_MAP[category] || "/images/products/rig-alpha-pro.jpg",
    };

    daftarProduk.push(produkBaru);

    return NextResponse.json(
      { pesan: "Produk berhasil ditambahkan.", data: produkBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { pesan: "Format JSON pada request body tidak valid." },
      { status: 400 }
    );
  }
}
