import type { ExperienceBreakdownItem, SiteMetric, TourPackage } from "@/types/travel";

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: "tour-rinjani",
    slug: "rinjani-sembalun-highland",
    title: {
      id: "Rinjani & Sembalun",
      en: "Rinjani & Sembalun",
    },
    region: {
      id: "Sembalun",
      en: "Sembalun",
    },
    duration: {
      id: "3 Hari",
      en: "3 days",
    },
    category: "mountain",
    price: {
      idr: 1850000,
      usd: 120,
    },
    priceUnit: {
      id: "/orang",
      en: "/pax",
    },
    shortDescription: {
      id: "Wisata Bukit Pergasingan, Bukit Selong, Desa Beleq, dan kebun stroberi Sembalun.",
      en: "Visit Pergasingan Hill, Bukit Selong, Beleq Village, and Sembalun valley.",
    },
    highlights: {
      id: [
        "Lihat sunrise di Bukit Pergasingan & Bukit Selong",
        "Kunjungi Desa Adat Beleq & kebun kopi Sembalun",
        "Jemput langsung dari Mataram atau Bandara Lombok",
        "Didampingi sopir & pemandu lokal berpengalaman",
      ],
      en: [
        "Sunrise view at Pergasingan Hill & Bukit Selong",
        "Visit Beleq Traditional Village & local coffee farms",
        "Direct pickup from Mataram or Lombok Airport (BIZAM)",
        "Experienced local driver and mountain guide",
      ],
    },
    includes: {
      id: ["Mobil AC + Sopir + BBM", "Penginapan Sembalun 2 Malam", "Tiket Masuk Wisata", "Air Mineral & Makan Siang"],
      en: ["Private AC Car + Driver + Fuel", "2 Nights Sembalun Stay", "All Entrance Tickets", "Water & Local Lunches"],
    },
    image: "/images/tour-rinjani.jpg",
  },
  {
    id: "tour-gili",
    slug: "gili-islands-escape",
    title: {
      id: "Wisata 3 Gili",
      en: "3 Gili Islands",
    },
    region: {
      id: "Gili Trawangan",
      en: "Gili Islands",
    },
    duration: {
      id: "2 Hari",
      en: "2 days",
    },
    category: "island",
    price: {
      idr: 1450000,
      usd: 95,
    },
    priceUnit: {
      id: "/orang",
      en: "/pax",
    },
    shortDescription: {
      id: "Snorkeling di Gili Trawangan, Gili Meno, dan Gili Air naik boat private.",
      en: "Private boat snorkeling across Gili Trawangan, Gili Meno, and Gili Air.",
    },
    highlights: {
      id: [
        "Naik boat private keliling Gili Trawangan, Meno & Air",
        "Snorkeling di patung bawah laut & spot penyu",
        "Mampir foto di Bukit Malimbu & pesisir Senggigi",
        "Antar jemput dari hotel Mataram atau Senggigi",
      ],
      en: [
        "Private boat around Gili Trawangan, Meno & Air",
        "Snorkeling at underwater statues & turtle spot",
        "Photo stop at Malimbu Cliff & Senggigi coast",
        "Hotel pickup from Mataram or Senggigi",
      ],
    },
    includes: {
      id: ["Mobil Antar Jemput Pelabuhan", "Boat Private 3 Gili", "Alat Snorkeling Lengkap", "Makan Siang"],
      en: ["Private Car to Harbor", "Private 3-Gili Boat", "Full Snorkeling Gear", "Beachfront Lunch"],
    },
    image: "/images/tour-gili.jpg",
  },
  {
    id: "tour-mandalika",
    slug: "mandalika-merese-soul",
    title: {
      id: "Mandalika & Merese",
      en: "Mandalika & Merese",
    },
    region: {
      id: "Lombok Selatan",
      en: "South Lombok",
    },
    duration: {
      id: "1 Hari",
      en: "1 day",
    },
    category: "coastal",
    price: {
      idr: 650000,
      usd: 45,
    },
    priceUnit: {
      id: "/orang",
      en: "/pax",
    },
    shortDescription: {
      id: "Kunjungi Desa Sade, Sirkuit Mandalika, Pantai Tanjung Aan, dan sunset Bukit Merese.",
      en: "Visit Sade Village, Mandalika Circuit, Tanjung Aan Beach, and Merese Hill sunset.",
    },
    highlights: {
      id: [
        "Kunjungi Desa Adat Sade & tenun khas Sukarara",
        "Foto di Sirkuit Mandalika & Pantai Kuta Lombok",
        "Bersantai di Pantai Tanjung Aan",
        "Lihat matahari terbenam di Bukit Merese",
      ],
      en: [
        "Visit Sade Sasak Village & Sukarara weaving center",
        "Photo stop at Mandalika Circuit & Kuta Beach",
        "Relax at Tanjung Aan white sand beach",
        "Watch sunset from Bukit Merese",
      ],
    },
    includes: {
      id: ["Mobil AC + Sopir + BBM", "Tiket Masuk & Parkir", "Air Mineral Dingin", "Jemput Mataram / Senggigi / Bandara"],
      en: ["Private AC Car + Driver + Fuel", "Entrance Fees & Parking", "Cold Mineral Water", "Mataram / Senggigi / Airport Pickup"],
    },
    image: "/images/tour-mandalika.jpg",
    featured: true,
  },
  {
    id: "tour-pink-beach",
    slug: "pink-beach-voyage",
    title: {
      id: "Pantai Pink",
      en: "Pink Beach Tour",
    },
    region: {
      id: "Lombok Timur",
      en: "East Lombok",
    },
    duration: {
      id: "1 Hari",
      en: "1 day",
    },
    category: "island",
    price: {
      idr: 890000,
      usd: 60,
    },
    priceUnit: {
      id: "/orang",
      en: "/pax",
    },
    shortDescription: {
      id: "Main di Pantai Pink 1 & 2, snorkeling Gili Petelu, dan singgah di Pulau Pasir.",
      en: "Visit Pink Beach 1 & 2, snorkel at Gili Petelu, and stop at Sand Island.",
    },
    highlights: {
      id: [
        "Boat private dari Pelabuhan Tanjung Luar",
        "Snorkeling terumbu karang di Gili Petelu",
        "Foto di Pantai Pink 1, Pantai Pink 2 & Pulau Pasir",
        "Makan siang ikan bakar segar di pantai",
      ],
      en: [
        "Private boat from Tanjung Luar Harbor",
        "Coral reef snorkeling at Gili Petelu",
        "Explore Pink Beach 1, Pink Beach 2 & Sand Island",
        "Fresh grilled seafood lunch by the beach",
      ],
    },
    includes: {
      id: ["Mobil AC + Sopir + BBM", "Boat Private Keliling Pulau", "Alat Snorkeling", "Makan Siang Seafood"],
      en: ["Private Car + Driver + Fuel", "Private Island Boat", "Snorkeling Gear", "Seafood Lunch"],
    },
    image: "/images/tour-pink-beach.jpg",
  },
  {
    id: "tour-senaru",
    slug: "senaru-waterfall-trail",
    title: {
      id: "Air Terjun Senaru",
      en: "Senaru Waterfalls",
    },
    region: {
      id: "Lombok Utara",
      en: "North Lombok",
    },
    duration: {
      id: "2 Hari",
      en: "2 days",
    },
    category: "culture",
    price: {
      idr: 1290000,
      usd: 85,
    },
    priceUnit: {
      id: "/orang",
      en: "/pax",
    },
    shortDescription: {
      id: "Jalan santai ke Air Terjun Sendang Gile, Tiu Kelep, dan Desa Adat Senaru.",
      en: "Easy guided walk to Sendang Gile, Tiu Kelep waterfalls, and Senaru Village.",
    },
    highlights: {
      id: [
        "Jalan kaki santai ke Air Terjun Sendang Gile & Tiu Kelep",
        "Kunjungi Desa Adat Senaru & Masjid Kuno Bayan",
        "Makan siang dengan pemandangan Gunung Rinjani",
        "Aman dan cocok untuk keluarga maupun pasangan",
      ],
      en: [
        "Guided walk to Sendang Gile & Tiu Kelep waterfalls",
        "Visit Senaru Traditional Village & Bayan Mosque",
        "Lunch overlooking Mount Rinjani foothills",
        "Safe and easy pace for families and couples",
      ],
    },
    includes: {
      id: ["Mobil AC + Sopir + BBM", "Pemandu Lokal Air Terjun", "Penginapan 1 Malam", "Tiket Masuk & Makan Siang"],
      en: ["Private Car + Driver + Fuel", "Local Waterfall Guide", "1 Night Stay in Senaru", "Tickets & Lunch"],
    },
    image: "/images/tour-senaru.jpg",
  },
];

export const EXPERIENCE_BREAKDOWN: ExperienceBreakdownItem[] = [
  {
    id: "coastal",
    label: { id: "Pantai & Gili", en: "Beaches & Gili" },
    count: 24,
    dots: 12,
  },
  {
    id: "adventure",
    label: { id: "Gunung & Air Terjun", en: "Hills & Waterfalls" },
    count: 18,
    dots: 9,
  },
  {
    id: "culture",
    label: { id: "Desa Wisata", en: "Local Villages" },
    count: 12,
    dots: 6,
  },
];

export const SITE_METRICS: SiteMetric[] = [
  {
    id: "travelers",
    value: "1.200+",
    label: { id: "Tamu Terlayani", en: "Happy Travelers" },
  },
  {
    id: "fleet",
    value: "18+",
    label: { id: "Unit Mobil & Bus", en: "Ready Vehicles" },
  },
  {
    id: "routes",
    value: "40+",
    label: { id: "Rute Wisata Lombok", en: "Lombok Routes" },
  },
  {
    id: "support",
    value: "24/7",
    label: { id: "Admin & Sopir Siap", en: "Booking Support" },
  },
];
