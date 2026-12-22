"use client";

import { useState } from "react";
import { AboutExperiencesSection } from "@/components/AboutExperiencesSection";
import { FleetSection } from "@/components/FleetSection";
import { FooterCta } from "@/components/FooterCta";
import { HeroSection } from "@/components/HeroSection";
import { MetricsStrip } from "@/components/MetricsStrip";
import { MobileActionDock } from "@/components/MobileActionDock";
import { Navbar } from "@/components/Navbar";
import { PopularToursSection } from "@/components/PopularToursSection";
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
  testimonials?: TestimonialItem[];
}

export function LandingPageClient({
  tours,
  vehicles,
  breakdown,
  metrics,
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
        <HeroSection onOpenTripBuilder={() => openTripBuilder()} />
        <PopularToursSection
          tours={tours}
          onSelectTour={(tour) => setSelectedTour(tour)}
          onOpenTripBuilder={() => openTripBuilder()}
        />
        <AboutExperiencesSection
          breakdown={breakdown}
          onOpenTripBuilder={() => openTripBuilder()}
        />
        <FleetSection vehicles={vehicles} />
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
