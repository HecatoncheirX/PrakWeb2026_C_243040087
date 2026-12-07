import { products } from "@/lib/products";

const createInitialStore = () =>
  products.map((item) => ({
    ...item,
    specs: { ...item.specs },
  }));

if (!globalThis.relGamesProductStore) {
  globalThis.relGamesProductStore = createInitialStore();
}

export function getSemuaProduk() {
  return globalThis.relGamesProductStore;
}

export function setSemuaProduk(daftarBaru) {
  globalThis.relGamesProductStore = daftarBaru;
}

export function getProdukById(id) {
  return getSemuaProduk().find((p) => p.id === id);
}

export function buatSlugId(nama) {
  const baseSlug = nama
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

  const prefix = baseSlug || "rig-custom";
  const daftar = getSemuaProduk();
  if (!daftar.some((p) => p.id === prefix)) {
    return prefix;
  }

  let counter = 2;
  while (daftar.some((p) => p.id === `${prefix}-${counter}`)) {
    counter += 1;
  }
  return `${prefix}-${counter}`;
}
