"use client";

import { StarterLandingPage } from "@/components/StarterLandingPage";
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

export function LandingPageClient({ tours, vehicles }: LandingPageClientProps) {
  return <StarterLandingPage tours={tours} vehicles={vehicles} />;
}
