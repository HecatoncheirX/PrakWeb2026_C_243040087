export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  specs: {
    cpu: string;
    gpu: string;
    ram: string;
    storage: string;
    psu: string;
    case: string;
  };
  description: string;
  badge?: string;
  badgeColor?: string;
  /** URL gambar produk dari Unsplash */
  imageUrl: string;
}

export const products: Product[] = [
  {
    id: "rig-alpha-pro",
    name: "RIG Alpha Pro",
    category: "Entry Level",
    price: 8500000,
    badge: "Terlaris",
    badgeColor: "bg-green-500",
    specs: {
      cpu: "Intel Core i5-12400F",
      gpu: "NVIDIA RTX 3060 12GB",
      ram: "16GB DDR4 3200MHz",
      storage: "512GB NVMe SSD",
      psu: "550W 80+ Bronze",
      case: "Aerocool Cylon",
    },
    description:
      "PC gaming entry-level terbaik untuk memulai perjalanan gaming Anda. Mampu menjalankan game AAA pada resolusi 1080p dengan setting High hingga Ultra.",
    imageUrl:
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&h=400&fit=crop&q=80",
  },
  {
    id: "rig-beta-strike",
    name: "RIG Beta Strike",
    category: "Mid Range",
    price: 14900000,
    badge: "Best Value",
    badgeColor: "bg-blue-500",
    specs: {
      cpu: "AMD Ryzen 5 7600X",
      gpu: "NVIDIA RTX 4070 12GB",
      ram: "32GB DDR5 5600MHz",
      storage: "1TB NVMe SSD Gen4",
      psu: "650W 80+ Gold",
      case: "NZXT H510 Flow",
    },
    description:
      "Performa mid-range yang mengesankan dengan RTX 4070. Ideal untuk gaming 1440p dan streaming simultan tanpa kompromi.",
    imageUrl:
      "https://images.unsplash.com/photo-1593640495253-23196b27a87f?w=600&h=400&fit=crop&q=80",
  },
  {
    id: "rig-gamma-ultra",
    name: "RIG Gamma Ultra",
    category: "High End",
    price: 24500000,
    badge: "Flagship",
    badgeColor: "bg-purple-500",
    specs: {
      cpu: "Intel Core i7-14700K",
      gpu: "NVIDIA RTX 4080 Super 16GB",
      ram: "32GB DDR5 6000MHz",
      storage: "2TB NVMe SSD Gen4",
      psu: "850W 80+ Gold",
      case: "Lian Li O11 Dynamic",
    },
    description:
      "Rig high-end untuk gaming 4K ultra dan content creation. Dengan RTX 4080 Super, tidak ada game yang tidak bisa dijalankan.",
    imageUrl:
      "https://images.unsplash.com/photo-1696710257827-75e2e5954059?w=600&h=400&fit=crop&q=80",
  },
  {
    id: "rig-delta-beast",
    name: "RIG Delta Beast",
    category: "Enthusiast",
    price: 38000000,
    badge: "Extreme",
    badgeColor: "bg-red-500",
    specs: {
      cpu: "AMD Ryzen 9 7950X",
      gpu: "NVIDIA RTX 4090 24GB",
      ram: "64GB DDR5 6400MHz",
      storage: "4TB NVMe SSD Gen5",
      psu: "1000W 80+ Platinum",
      case: "Corsair 7000X Airflow",
    },
    description:
      "Mesin paling bertenaga di kelas kami. Dirancang untuk gaming 4K/8K, VR, dan workstation profesional. Tidak ada kompromi.",
    imageUrl:
      "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=600&h=400&fit=crop&q=80",
  },
  {
    id: "rig-epsilon-stealth",
    name: "RIG Epsilon Stealth",
    category: "Entry Level",
    price: 6200000,
    specs: {
      cpu: "Intel Core i3-12100F",
      gpu: "AMD RX 6600 8GB",
      ram: "16GB DDR4 2666MHz",
      storage: "256GB NVMe SSD",
      psu: "500W 80+ Bronze",
      case: "GameMax Ranger",
    },
    description:
      "PC gaming budget-friendly untuk pelajar dan pemula. Mampu menjalankan game eSports populer dengan FPS tinggi.",
    imageUrl:
      "https://images.unsplash.com/photo-1729520126776-2235a6baa1f5?w=600&h=400&fit=crop&q=80",
  },
  {
    id: "rig-zeta-creator",
    name: "RIG Zeta Creator",
    category: "Creator",
    price: 19800000,
    badge: "Creator Pick",
    badgeColor: "bg-yellow-500",
    specs: {
      cpu: "AMD Ryzen 7 7700X",
      gpu: "NVIDIA RTX 4070 Ti 12GB",
      ram: "64GB DDR5 5200MHz",
      storage: "2TB NVMe SSD + 2TB HDD",
      psu: "750W 80+ Gold",
      case: "Fractal Design Meshify 2",
    },
    description:
      "Dioptimalkan untuk content creator: video editing 4K, 3D rendering, dan gaming berat. Dual storage untuk workflow yang lebih efisien.",
    imageUrl:
      "https://images.unsplash.com/photo-1783783197323-31f5291db6f7?w=600&h=400&fit=crop&q=80",
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
}
