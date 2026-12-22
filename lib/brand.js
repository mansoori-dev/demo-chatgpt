// ─────────────────────────────────────────────────────────────
//  Brand settings: change these to rebrand the whole demo.
// ─────────────────────────────────────────────────────────────

export const BRAND = {
  name: "Velora",
  fullName: "Velora Skin",
  assistantName: "Vee",
  currency: "₹",
  freeShippingAbove: 999,

  // The client's WhatsApp number: country code + number, digits only (e.g. "919812345678").
  // Set it here or with the NEXT_PUBLIC_WHATSAPP_NUMBER environment variable on Vercel.
  // If it is left empty, the WhatsApp button opens WhatsApp with the message ready
  // and the visitor picks who to send it to.
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, ""),
};

export const PRODUCTS = [
  {
    id: "cleanser",
    name: "Gentle Foaming Cleanser",
    tagline: "Amino acids + Green tea",
    description: "A soft, pH-balanced foam that cleans without stripping.",
    price: 449,
    rating: 4.8,
    reviews: 2140,
    shape: "pump",
    color: "#EADBC8",
    accent: "#8C6A4A",
    label: "CLEANSER",
    bestFor: "All skin types",
  },
  {
    id: "vitamin-c",
    name: "Vitamin C Glow Serum",
    tagline: "10% Vitamin C + Ferulic acid",
    description: "Brightens dull skin and evens out tone.",
    price: 899,
    rating: 4.9,
    reviews: 3870,
    shape: "dropper",
    color: "#F0B46A",
    accent: "#7A4116",
    label: "VITAMIN C",
    badge: "Most loved",
    bestFor: "Dullness & glow",
  },
  {
    id: "niacinamide",
    name: "Niacinamide 10% Serum",
    tagline: "Niacinamide + Zinc",
    description: "Controls oil, calms breakouts and refines pores.",
    price: 749,
    rating: 4.8,
    reviews: 2960,
    shape: "dropper",
    color: "#B4C7AC",
    accent: "#35523C",
    label: "NIACINAMIDE",
    badge: "Bestseller",
    bestFor: "Acne & oily skin",
  },
  {
    id: "moisturiser",
    name: "Hydra Barrier Moisturiser",
    tagline: "Ceramides + Hyaluronic acid",
    description: "Deep, long-lasting hydration that repairs the skin barrier.",
    price: 699,
    rating: 4.9,
    reviews: 1980,
    shape: "jar",
    color: "#F1C9BD",
    accent: "#9C5446",
    label: "HYDRA",
    bestFor: "Dry & normal skin",
  },
  {
    id: "sunscreen",
    name: "Invisible Sunscreen SPF 50",
    tagline: "PA++++ · No white cast",
    description: "A weightless gel sunscreen for everyday protection.",
    price: 599,
    rating: 4.7,
    reviews: 4210,
    shape: "tube",
    color: "#F4DE9C",
    accent: "#7D621A",
    label: "SPF 50",
    bestFor: "Everyone, every day",
  },
  {
    id: "cica",
    name: "Cica Calm Gel Cream",
    tagline: "Centella + Panthenol",
    description: "Soothes redness and irritation in minutes.",
    price: 649,
    rating: 4.8,
    reviews: 1320,
    shape: "jar",
    color: "#C5DDCF",
    accent: "#365E4C",
    label: "CICA",
    badge: "New",
    bestFor: "Sensitive skin",
  },
];

export function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

export function formatPrice(amount) {
  return `${BRAND.currency}${amount.toLocaleString("en-IN")}`;
}
