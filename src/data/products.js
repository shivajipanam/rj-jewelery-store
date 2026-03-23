export const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "rings", label: "Rings" },
  { id: "earrings", label: "Earrings & Tops" },
  { id: "pendants", label: "Pendants" },
];

export const PRODUCTS = [
  {
    id: "seed-leaf-ring",
    name: "Seed Leaf Ring — Rose Gold",
    category: "rings",
    price: 12500,
    originalPrice: 15000,
    images: [
      "/images/products/rings/seed-leaf-ring-1.jpg",
      "/images/products/rings/seed-leaf-ring-2.jpg",
    ],
    badge: "Best Seller",
    description:
      "Inspired by nature's delicate forms, this rose gold ring features a hand-crafted seed-leaf motif set with shimmering diamonds. Perfect for everyday elegance.",
    material: "18K Rose Gold",
    stone: "Diamond",
    inStock: true,
  },
  {
    id: "jasmine-studs",
    name: "Jasmine Studs",
    category: "earrings",
    price: 8900,
    originalPrice: null,
    images: ["/images/products/earrings/jasmine-studs-1.jpg"],
    badge: "New",
    description:
      "Delicate jasmine-shaped studs crafted in gold with micro-set stones. Lightweight and timeless — pair them with any look.",
    material: "18K Yellow Gold",
    stone: "Diamond",
    inStock: true,
  },
  {
    id: "moon-miracle-pearl-studs",
    name: "Moon Miracle Pearl Studs",
    category: "earrings",
    price: 11200,
    originalPrice: 13500,
    images: [
      "/images/products/earrings/moon-miracle-1.jpg",
      "/images/products/earrings/moon-miracle-2.jpg",
    ],
    badge: "Sale",
    description:
      "Lustrous freshwater pearls cradled in a crescent gold setting. A modern take on a timeless classic.",
    material: "18K Yellow Gold",
    stone: "Pearl & Diamond",
    inStock: true,
  },
  {
    id: "pearl-diamond-studs",
    name: "Pearl Diamond Studs",
    category: "earrings",
    price: 14800,
    originalPrice: null,
    images: [
      "/images/products/earrings/pearl-diamond-1.jpg",
      "/images/products/earrings/pearl-diamond-2.jpg",
    ],
    badge: null,
    description:
      "Classic pearl studs elevated with a diamond halo setting in white gold. Understated luxury for every occasion.",
    material: "18K White Gold",
    stone: "Pearl & Diamond",
    inStock: true,
  },
  {
    id: "seed-leaf-studs",
    name: "Seed Leaf Studs",
    category: "earrings",
    price: 9600,
    originalPrice: null,
    images: ["/images/products/earrings/seed-leaf-studs-1.jpg"],
    badge: null,
    description:
      "Matching companions to our Seed Leaf Ring, these studs carry the same nature-inspired design in rose gold.",
    material: "18K Rose Gold",
    stone: "Diamond",
    inStock: true,
  },
];

export function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id) || null;
}

export function getByCategory(categoryId) {
  if (categoryId === "all") return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === categoryId);
}

export function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
