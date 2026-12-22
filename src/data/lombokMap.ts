import type { LocalizedText } from "@/types/travel";

export interface LombokRegion {
  id: string;
  name: LocalizedText;
  shortLabel: string;
  topSpot: LocalizedText;
  description: LocalizedText;
  spots: {
    id: string[];
    en: string[];
  };
  spotCount: number;
  color: string;
  image: string;
  path: string;
  labelPos: { x: number; y: number };
  calloutTo?: { x: number; y: number };
  linkedTourId?: string;
}

export const GILI_ISLANDS = [
  { name: "Gili Trawangan", cx: 169.8, cy: 135.0, rx: 6.2, ry: 4.8 },
  { name: "Gili Meno", cx: 183.9, cy: 134.4, rx: 4.8, ry: 4.2 },
  { name: "Gili Air", cx: 198.6, cy: 139.5, rx: 5.0, ry: 4.2 },
] as const;

export const LOMBOK_REGIONS: LombokRegion[] = [
  {
    id: "lombok-utara",
    name: {
      id: "Lombok Utara & 3 Gili",
      en: "North Lombok & 3 Gilis",
    },
    shortLabel: "Lombok Utara",
    topSpot: {
      id: "Gili Trawangan & Air Terjun Tiu Kelep",
      en: "Gili Trawangan & Tiu Kelep Waterfall",
    },
    description: {
      id: "Pusat snorkeling 3 Gili (Trawangan, Meno, Air) dan wisata air terjun di kaki Rinjani.",
      en: "Home to the 3 Gili Islands for snorkeling plus lush waterfalls in Senaru.",
    },
    spots: {
      id: ["Gili Trawangan", "Gili Meno & Air", "Air Terjun Tiu Kelep"],
      en: ["Gili Trawangan", "Gili Meno & Air", "Tiu Kelep Waterfall"],
    },
    spotCount: 10,
    color: "#2AA89A",
    image: "/images/tour-gili.jpg",
    path: "M 170.2 212.7 L 223.4 213.1 L 237.7 202.5 L 284.0 219.2 L 362.5 174.1 L 406.6 189.7 L 416.2 159.6 L 443.9 125.0 L 447.3 85.6 L 462.6 67.5 L 441.1 55.5 L 370.3 45.3 L 319.2 67.0 L 269.4 108.0 L 261.1 128.2 L 210.8 163.1 L 181.0 173.3 L 170.2 212.7 Z",
    labelPos: { x: 325, y: 138 },
    linkedTourId: "tour-gili",
  },
  {
    id: "kota-mataram",
    name: {
      id: "Kota Mataram",
      en: "Mataram City",
    },
    shortLabel: "Mataram",
    topSpot: {
      id: "Islamic Center NTB & Pusat Kuliner",
      en: "NTB Islamic Center & Culinary Hub",
    },
    description: {
      id: "Ibu kota sekaligus basecamp travel kami. Dekat pusat oleh-oleh, hotel, dan kuliner Taliwang.",
      en: "Lombok's capital and our travel base. Close to hotels, souvenirs, and local food.",
    },
    spots: {
      id: ["Islamic Center NTB", "Kota Tua Ampenan", "Kuliner Ayam Taliwang"],
      en: ["NTB Islamic Center", "Ampenan Old Town", "Taliwang Food Spots"],
    },
    spotCount: 6,
    color: "#818CF8",
    image: "/images/map-mataram.jpg",
    path: "M 194.2 312.1 L 230.6 309.1 L 253.4 294.4 L 235.9 274.1 L 191.2 265.6 L 194.2 312.1 Z",
    labelPos: { x: 118, y: 292 },
    calloutTo: { x: 205, y: 290 },
  },
  {
    id: "lombok-barat",
    name: {
      id: "Lombok Barat",
      en: "West Lombok",
    },
    shortLabel: "Lombok Barat",
    topSpot: {
      id: "Pantai Senggigi, Malimbu & Sekotong",
      en: "Senggigi Beach, Malimbu & Sekotong",
    },
    description: {
      id: "Jalur pantai sunset Senggigi, Bukit Malimbu, hingga pulau-pulau tenang di Sekotong.",
      en: "Scenic sunset coast of Senggigi, Malimbu Hill, and quiet islands in Sekotong.",
    },
    spots: {
      id: ["Pantai Senggigi", "Bukit Malimbu", "Gili Nanggu Sekotong"],
      en: ["Senggigi Beach", "Malimbu Cliff", "Sekotong Islands"],
    },
    spotCount: 9,
    color: "#3B82F6",
    image: "/images/map-senggigi.jpg",
    path: "M 194.2 312.1 L 179.4 401.5 L 129.5 382.5 L 91.8 410.0 L 44.4 379.0 L 34.0 402.1 L 41.2 432.8 L 92.6 454.4 L 111.8 452.6 L 149.6 492.6 L 164.1 482.7 L 216.7 473.0 L 206.0 450.9 L 253.1 382.2 L 254.8 349.7 L 272.2 344.2 L 258.6 311.0 L 306.3 292.0 L 351.8 230.9 L 342.4 204.3 L 362.5 174.1 L 284.0 219.2 L 237.7 202.5 L 223.4 213.1 L 170.2 212.7 L 191.2 265.6 L 235.9 274.1 L 253.4 294.4 L 230.6 309.1 L 194.2 312.1 Z",
    labelPos: { x: 146, y: 428 },
  },
  {
    id: "lombok-tengah",
    name: {
      id: "Lombok Tengah",
      en: "Central Lombok",
    },
    shortLabel: "Lombok Tengah",
    topSpot: {
      id: "Mandalika, Bukit Merese & Bandara BIZAM",
      en: "Mandalika, Merese Hill & Lombok Airport",
    },
    description: {
      id: "Lokasi Bandara Lombok (BIZAM), Sirkuit Mandalika, Pantai Tanjung Aan, dan Desa Sade.",
      en: "Home to Lombok Airport (BIZAM), Mandalika Circuit, Tanjung Aan, and Sade Village.",
    },
    spots: {
      id: ["Sirkuit Mandalika", "Bukit Merese", "Desa Adat Sade"],
      en: ["Mandalika Circuit", "Bukit Merese", "Sade Sasak Village"],
    },
    spotCount: 11,
    color: "#10B981",
    image: "/images/tour-mandalika.jpg",
    path: "M 216.7 473.0 L 243.1 466.6 L 252.9 494.2 L 354.0 496.0 L 400.4 514.7 L 404.3 467.8 L 400.0 437.5 L 432.2 390.0 L 420.5 355.3 L 388.9 338.0 L 392.5 225.9 L 406.6 189.7 L 362.5 174.1 L 342.4 204.3 L 351.8 230.9 L 306.3 292.0 L 258.6 311.0 L 272.2 344.2 L 254.8 349.7 L 253.1 382.2 L 206.0 450.9 L 216.7 473.0 Z",
    labelPos: { x: 334, y: 368 },
    linkedTourId: "tour-mandalika",
  },
  {
    id: "lombok-timur",
    name: {
      id: "Lombok Timur",
      en: "East Lombok",
    },
    shortLabel: "Lombok Timur",
    topSpot: {
      id: "Pantai Pink & Gunung Rinjani Sembalun",
      en: "Pink Beach & Sembalun Rinjani",
    },
    description: {
      id: "Perpaduan pegunungan sejuk Sembalun / Rinjani di utara dan eksotisnya Pantai Pink di selatan.",
      en: "Cool highland views of Sembalun & Mount Rinjani plus Pink Beach in the southeast.",
    },
    spots: {
      id: ["Pantai Pink", "Bukit Pergasingan", "Lembah Sembalun"],
      en: ["Pink Beach", "Pergasingan Hill", "Sembalun Valley"],
    },
    spotCount: 10,
    color: "#E08E45",
    image: "/images/tour-pink-beach.jpg",
    path: "M 404.3 467.8 L 411.7 450.1 L 441.8 458.0 L 433.5 490.1 L 448.9 504.3 L 511.2 485.0 L 463.1 435.2 L 493.7 398.1 L 545.6 299.4 L 573.4 268.0 L 570.2 223.2 L 601.3 195.4 L 606.0 133.9 L 562.9 95.1 L 535.9 91.5 L 462.6 67.5 L 447.3 85.6 L 443.9 125.0 L 416.2 159.6 L 406.6 189.7 L 392.5 225.9 L 388.9 338.0 L 420.5 355.3 L 432.2 390.0 L 400.0 437.5 L 404.3 467.8 Z",
    labelPos: { x: 492, y: 288 },
    linkedTourId: "tour-pink-beach",
  },
];
