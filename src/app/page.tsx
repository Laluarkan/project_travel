import { LandingPageClient } from "@/components/LandingPageClient";
import { SITE_CONFIG } from "@/lib/config";
import {
  getFleetVehicles,
  getLandingStats,
  getTestimonials,
  getTourPackages,
} from "@/services/travelService";

export default async function HomePage() {
  const [tours, vehicles, stats, testimonials] = await Promise.all([
    getTourPackages(),
    getFleetVehicles(),
    getLandingStats(),
    getTestimonials(),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: SITE_CONFIG.brandName,
    description:
      "Private Lombok tour packages, curated destinations (Gili Islands, Mandalika, Rinjani, Pink Beach, Senaru), and modern vehicle charter based in Mataram, Lombok.",
    url: SITE_CONFIG.siteUrl,
    image: `${SITE_CONFIG.siteUrl}/images/hero-rinjani.jpg`,
    telephone: SITE_CONFIG.phoneDisplay,
    email: SITE_CONFIG.email,
    priceRange: "Rp 250.000 - Rp 2.800.000",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Pejanggik No. 88, Cakranegara",
      addressLocality: "Mataram",
      addressRegion: "Nusa Tenggara Barat",
      addressCountry: "ID",
    },
    areaServed: [
      { "@type": "Place", name: "Mataram, Lombok" },
      { "@type": "Place", name: "Gili Trawangan, Lombok" },
      { "@type": "Place", name: "Mandalika, Lombok" },
      { "@type": "Place", name: "Sembalun & Mount Rinjani, Lombok" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Paket Wisata & Armada Lombok",
      itemListElement: [
        ...tours.map((tour) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "TouristTrip",
            name: tour.title.id,
            description: tour.shortDescription.id,
          },
          price: tour.price.idr,
          priceCurrency: "IDR",
        })),
        ...vehicles.map((vehicle) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: `Sewa ${vehicle.name} Lombok (${vehicle.seats} Kursi)`,
            description: vehicle.serviceNote.id,
          },
          price: vehicle.priceFullday.idr,
          priceCurrency: "IDR",
        })),
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingPageClient
        tours={tours}
        vehicles={vehicles}
        breakdown={stats.breakdown}
        metrics={stats.metrics}
        testimonials={testimonials}
      />
    </>
  );
}
