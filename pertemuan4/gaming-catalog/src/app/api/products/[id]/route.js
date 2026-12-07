import { NextResponse } from "next/server";
import { getProdukById, getSemuaProduk, setSemuaProduk } from "@/lib/productStore";

// GET /api/products/:id
export async function GET(request, { params }) {
  const { id } = await params; // Wajib await params di Next.js 16
  const produk = getProdukById(id);

  if (!produk) {
    return NextResponse.json(
      { pesan: `Produk dengan ID "${id}" tidak ditemukan.` },
      { status: 404 }
    );
  }

  return NextResponse.json({ data: produk }, { status: 200 });
}

// PATCH /api/products/:id
export async function PATCH(request, { params }) {
  const { id } = await params;
  const produk = getProdukById(id);

  if (!produk) {
    return NextResponse.json(
      { pesan: `Produk dengan ID "${id}" tidak ditemukan.` },
      { status: 404 }
    );
  }

  try {
    const body = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { pesan: "Body request harus berupa objek JSON yang valid." },
        { status: 400 }
      );
    }

    let adaPerubahan = false;

    if ("name" in body) {
      if (typeof body.name !== "string" || !body.name.trim()) {
        return NextResponse.json(
          { pesan: "Validasi gagal: nama produk tidak boleh kosong." },
          { status: 400 }
        );
      }
      produk.name = body.name.trim();
      adaPerubahan = true;
    }

    if ("category" in body) {
      if (typeof body.category !== "string" || !body.category.trim()) {
        return NextResponse.json(
          { pesan: "Validasi gagal: kategori tidak boleh kosong." },
          { status: 400 }
        );
      }
      produk.category = body.category.trim();
      adaPerubahan = true;
    }

    if ("price" in body) {
      const hargaBaru = Number(body.price);
      if (!Number.isFinite(hargaBaru) || hargaBaru <= 0) {
        return NextResponse.json(
          { pesan: "Validasi gagal: harga harus berupa angka lebih dari 0." },
          { status: 400 }
        );
      }
      produk.price = hargaBaru;
      adaPerubahan = true;
    }

    if ("tersedia" in body) {
      if (typeof body.tersedia !== "boolean") {
        return NextResponse.json(
          { pesan: "Validasi gagal: field tersedia harus bertipe boolean (true/false)." },
          { status: 400 }
        );
      }
      produk.tersedia = body.tersedia;
      adaPerubahan = true;
    }

    if ("description" in body) {
      if (typeof body.description !== "string" || !body.description.trim()) {
        return NextResponse.json(
          { pesan: "Validasi gagal: deskripsi tidak boleh kosong." },
          { status: 400 }
        );
      }
      produk.description = body.description.trim();
      adaPerubahan = true;
    }

    if ("specs" in body) {
      if (!body.specs || typeof body.specs !== "object" || Array.isArray(body.specs)) {
        return NextResponse.json(
          { pesan: "Validasi gagal: field specs harus berupa objek." },
          { status: 400 }
        );
      }
      produk.specs = { ...produk.specs, ...body.specs };
      adaPerubahan = true;
    }

    if (!adaPerubahan) {
      return NextResponse.json(
        {
          pesan:
            "Validasi gagal: minimal satu field valid (name, category, price, tersedia, description, specs) wajib dikirim.",
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { pesan: "Data produk berhasil diperbarui.", data: produk },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { pesan: "Format JSON pada request body tidak valid." },
      { status: 400 }
    );
  }
}

// DELETE /api/products/:id
export async function DELETE(request, { params }) {
  const { id } = await params;
  const daftarProduk = getSemuaProduk();
  const ada = daftarProduk.some((p) => p.id === id);

  if (!ada) {
    return NextResponse.json(
      { pesan: `Produk dengan ID "${id}" tidak ditemukan.` },
      { status: 404 }
    );
  }

  setSemuaProduk(daftarProduk.filter((p) => p.id !== id));
  return NextResponse.json(
    { pesan: `Produk dengan ID "${id}" berhasil dihapus.` },
    { status: 200 }
  );
}
