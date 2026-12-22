import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_CONFIG } from "@/lib/config";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0b1120",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.brandName} — Paket Wisata Lombok & Sewa Armada Private Mataram`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description:
    "Layanan travel private, paket wisata Lombok (Gili Trawangan, Mandalika, Rinjani, Pantai Pink, Senaru), serta sewa mobil & HiAce terpercaya berbasis di Mataram, Lombok.",
  keywords: [
    "travel mataram",
    "paket wisata lombok",
    "sewa mobil lombok",
    "sewa hiace mataram",
    "private tour lombok",
    "wisata gili trawangan",
    "paket wisata mandalika",
    "trip rinjani sembalun",
    "antar jemput bandara lombok bizam",
    "lombok private tour and car charter",
  ],
  authors: [{ name: SITE_CONFIG.brandName }],
  creator: SITE_CONFIG.brandName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    title: `${SITE_CONFIG.brandName} — Paket Wisata Lombok & Sewa Armada Private Mataram`,
    description:
      "Jelajahi Lombok tanpa batas: Rinjani, 3 Gili, Mandalika, Pantai Pink, dan armada nyaman berbasis di Mataram.",
    images: [
      {
        url: "/images/hero-rinjani.jpg",
        width: 1600,
        height: 900,
        alt: "Lombok Trails — Gunung Rinjani & Wisata Lombok",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brandName} — Private Tours & Fleet Mataram, Lombok`,
    description:
      "Curated Lombok tour packages and private fleet services departing from Mataram & Lombok Airport (BIZAM).",
    images: ["/images/hero-rinjani.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${plusJakarta.variable} ${playfair.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
