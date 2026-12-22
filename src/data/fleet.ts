import type { FleetVehicle } from "@/types/travel";

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: "fleet-mpv",
    slug: "toyota-avanza-xpander",
    name: "Avanza / Xpander",
    category: {
      id: "Mobil Keluarga",
      en: "Family MPV",
    },
    seats: 6,
    luggage: 3,
    priceFullday: {
      idr: 650000,
      usd: 45,
    },
    priceAirport: {
      idr: 250000,
      usd: 18,
    },
    serviceNote: {
      id: "Termasuk Sopir + BBM (12 Jam)",
      en: "Driver + Fuel Included (12 Hours)",
    },
    features: {
      id: ["AC dingin & kabin bersih", "Sopir lokal hafal jalan Lombok", "Gratis jemput area Mataram & Senggigi"],
      en: ["Cold AC & clean cabin", "Experienced local Lombok driver", "Free Mataram & Senggigi pickup"],
    },
    image: "/images/fleet-mpv.jpg",
  },
  {
    id: "fleet-innova",
    slug: "toyota-innova-zenix-reborn",
    name: "Innova Reborn / Zenix",
    category: {
      id: "Mobil Nyaman",
      en: "Comfort MPV",
    },
    seats: 6,
    luggage: 4,
    priceFullday: {
      idr: 950000,
      usd: 65,
    },
    priceAirport: {
      idr: 350000,
      usd: 25,
    },
    serviceNote: {
      id: "Termasuk Sopir + BBM (12 Jam)",
      en: "Driver + Fuel Included (12 Hours)",
    },
    features: {
      id: ["Kabin luas & suspensi empuk", "Cocok untuk keluarga & tamu VIP", "Gratis air mineral & charger HP"],
      en: ["Spacious & smooth ride", "Great for families & business trips", "Free bottled water & USB charger"],
    },
    image: "/images/fleet-innova.jpg",
    popular: true,
  },
  {
    id: "fleet-hiace",
    slug: "toyota-hiace-premio",
    name: "Toyota HiAce Premio",
    category: {
      id: "Rombongan",
      en: "Group Van",
    },
    seats: 14,
    luggage: 10,
    priceFullday: {
      idr: 1450000,
      usd: 95,
    },
    priceAirport: {
      idr: 650000,
      usd: 45,
    },
    serviceNote: {
      id: "Termasuk Sopir + BBM (12 Jam)",
      en: "Driver + Fuel Included (12 Hours)",
    },
    features: {
      id: ["Kursi lega bisa direbahkan", "Bagasi muat banyak koper", "AC merata sampai belakang"],
      en: ["Spacious reclining seats", "Large luggage space", "Full cabin AC"],
    },
    image: "/images/fleet-hiace.jpg",
  },
  {
    id: "fleet-bus",
    slug: "executive-medium-bus",
    name: "Medium Bus Wisata",
    category: {
      id: "Rombongan Besar",
      en: "Tour Bus",
    },
    seats: 30,
    luggage: 24,
    priceFullday: {
      idr: 2800000,
      usd: 185,
    },
    priceAirport: {
      idr: 1250000,
      usd: 85,
    },
    serviceNote: {
      id: "Termasuk Sopir, Kru & BBM (12 Jam)",
      en: "Driver, Crew & Fuel Included (12h)",
    },
    features: {
      id: ["Audio karaoke, mic & TV LED", "Susunan kursi 2-2 nyaman", "Cocok untuk kantor & rombongan sekolah"],
      en: ["Karaoke, mic & LED TV", "Comfortable 2-2 seating", "Ideal for corporate & large groups"],
    },
    image: "/images/fleet-bus.jpg",
  },
];
