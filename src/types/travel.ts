export type Locale = "id" | "en";

export interface LocalizedText {
  id: string;
  en: string;
}

export interface PricePair {
  idr: number;
  usd: number;
}

export interface TourPackage {
  id: string;
  slug: string;
  title: LocalizedText;
  region: LocalizedText;
  duration: LocalizedText;
  category: "island" | "mountain" | "culture" | "coastal";
  price: PricePair;
  priceUnit: LocalizedText;
  shortDescription: LocalizedText;
  highlights: {
    id: string[];
    en: string[];
  };
  includes: {
    id: string[];
    en: string[];
  };
  image: string;
  featured?: boolean;
}

export interface FleetVehicle {
  id: string;
  slug: string;
  name: string;
  category: LocalizedText;
  seats: number;
  luggage: number;
  priceFullday: PricePair;
  priceAirport: PricePair;
  serviceNote: LocalizedText;
  features: {
    id: string[];
    en: string[];
  };
  image: string;
  popular?: boolean;
}

export interface ExperienceBreakdownItem {
  id: string;
  label: LocalizedText;
  count: number;
  dots: number;
}

export interface SiteMetric {
  id: string;
  value: string;
  label: LocalizedText;
}

export interface TestimonialItem {
  id: string;
  quote: LocalizedText;
  author: string;
  role: LocalizedText;
  trip: LocalizedText;
  avatar: string;
}

export interface TripInquiryPayload {
  locale: Locale;
  name: string;
  travelDate: string;
  guests: number;
  durationDays: number;
  selectedDestinations: string[];
  preferredFleet: string;
  notes?: string;
}
