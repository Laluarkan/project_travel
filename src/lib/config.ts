export const SITE_CONFIG = {
  brandName: "Lombok Trails",
  tagline: {
    id: "Travel & Sewa Armada Private Mataram, Lombok",
    en: "Private Tours & Fleet Services in Mataram, Lombok",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://lomboktrails.id",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6281238904567",
  email: "hello@lomboktrails.id",
  phoneDisplay: "+62 812-3890-4567",
  address: {
    id: "Jl. Pejanggik No. 88, Cakranegara, Mataram, Nusa Tenggara Barat",
    en: "Jl. Pejanggik No. 88, Cakranegara, Mataram, West Nusa Tenggara, Indonesia",
  },
  regions: "Mataram · Senggigi · Mandalika · Gili · Sembalun",
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || "",
} as const;
