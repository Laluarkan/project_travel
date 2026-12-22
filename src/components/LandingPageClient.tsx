"use client";

import { useState } from "react";
import { AboutExperiencesSection } from "@/components/AboutExperiencesSection";
import { FleetSection } from "@/components/FleetSection";
import { FooterCta } from "@/components/FooterCta";
import { HeroSection } from "@/components/HeroSection";
import { LombokMapSection } from "@/components/LombokMapSection";
import { MetricsStrip } from "@/components/MetricsStrip";
import { MobileActionDock } from "@/components/MobileActionDock";
import { Navbar } from "@/components/Navbar";
import { PopularToursSection } from "@/components/PopularToursSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { TourDetailModal } from "@/components/TourDetailModal";
import { TripBuilderModal } from "@/components/TripBuilderModal";
import { LocaleProvider } from "@/context/LocaleContext";
import type {
  ExperienceBreakdownItem,
  FleetVehicle,
  SiteMetric,
  TestimonialItem,
  TourPackage,
} from "@/types/travel";

interface LandingPageClientProps {
  tours: TourPackage[];
  vehicles: FleetVehicle[];
  breakdown: ExperienceBreakdownItem[];
  metrics: SiteMetric[];
  testimonials: TestimonialItem[];
}

export function LandingPageClient({
  tours,
  vehicles,
  breakdown,
  metrics,
  testimonials,
}: LandingPageClientProps) {
  const [selectedTour, setSelectedTour] = useState<TourPackage | null>(null);
  const [tripBuilderOpen, setTripBuilderOpen] = useState(false);
  const [prefilledDestinations, setPrefilledDestinations] = useState<string[] | undefined>(
    undefined,
  );

  const openTripBuilder = (destinations?: string[]) => {
    setSelectedTour(null);
    setPrefilledDestinations(destinations && destinations.length > 0 ? destinations : undefined);
    setTripBuilderOpen(true);
  };

  return (
    <LocaleProvider>
      <Navbar />
      <main>
        <HeroSection
          tours={tours}
          onSelectTour={(tour) => setSelectedTour(tour)}
          onOpenTripBuilder={() => openTripBuilder()}
        />
        <PopularToursSection
          tours={tours}
          onSelectTour={(tour) => setSelectedTour(tour)}
          onOpenTripBuilder={() => openTripBuilder()}
        />
        <LombokMapSection
          tours={tours}
          onSelectTour={(tour) => setSelectedTour(tour)}
          onOpenTripBuilder={(destinations) => openTripBuilder(destinations)}
        />
        <AboutExperiencesSection
          breakdown={breakdown}
          tours={tours}
          onOpenTripBuilder={(destinations) => openTripBuilder(destinations)}
        />
        <FleetSection vehicles={vehicles} />
        <TestimonialsSection testimonials={testimonials} />
        <MetricsStrip metrics={metrics} />
      </main>
      <FooterCta />

      {/* Mobile-Only Floating Quick-Action Dock */}
      <MobileActionDock onOpenTripBuilder={() => openTripBuilder()} />

      <TourDetailModal
        tour={selectedTour}
        onClose={() => setSelectedTour(null)}
        onCustomize={(tourTitle) => openTripBuilder([tourTitle])}
      />

      <TripBuilderModal
        open={tripBuilderOpen}
        initialDestinations={prefilledDestinations}
        tours={tours}
        vehicles={vehicles}
        onClose={() => setTripBuilderOpen(false)}
      />
    </LocaleProvider>
  );
}
