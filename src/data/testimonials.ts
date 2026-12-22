import type { TestimonialItem } from "@/types/travel";

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "testi-1",
    quote: {
      id: "Sopirnya tepat waktu jemput di Bandara Lombok, mobil Innova bersih, dan rute Mandalika sampai 3 Gili diatur sangat rapi.",
      en: "Our driver met us right on time at Lombok Airport, the Innova was spotless, and our Mandalika and Gili trip ran smoothly.",
    },
    author: "Rina Kusuma",
    role: {
      id: "Wisatawan Jakarta",
      en: "Traveler from Jakarta",
    },
    trip: {
      id: "Paket 3 Gili & Mandalika",
      en: "3 Gili & Mandalika Tour",
    },
    avatar: "/images/avatar-1.jpg",
  },
  {
    id: "testi-2",
    quote: {
      id: "Kami sewa HiAce Premio untuk rombongan kantor 12 orang dari Mataram. Harga jelas dari awal, tanpa biaya tambahan mendadak.",
      en: "We rented a HiAce Premio for our 12-person office trip from Mataram. Pricing was transparent from the start with zero hidden fees.",
    },
    author: "Hendra Wijaya",
    role: {
      id: "Rombongan Surabaya",
      en: "Corporate Group, Surabaya",
    },
    trip: {
      id: "Sewa HiAce Premio 3 Hari",
      en: "3-Day HiAce Premio Rental",
    },
    avatar: "/images/avatar-2.jpg",
  },
  {
    id: "testi-3",
    quote: {
      id: "Pesan lewat WhatsApp sangat cepat dibalas. Kami bebas pilih rute Pantai Pink dan Sembalun, pemandunya ramah dan sangat membantu.",
      en: "Super fast WhatsApp response. We customized our own Pink Beach and Sembalun route, and our local driver was friendly and helpful.",
    },
    author: "Claire Bennett",
    role: {
      id: "Wisatawan Melbourne",
      en: "Traveler from Melbourne",
    },
    trip: {
      id: "Private Trip Pantai Pink & Sembalun",
      en: "Custom Pink Beach & Sembalun",
    },
    avatar: "/images/avatar-3.jpg",
  },
];
