import { FLEET_VEHICLES } from "@/data/fleet";
import { TESTIMONIALS } from "@/data/testimonials";
import { EXPERIENCE_BREAKDOWN, SITE_METRICS, TOUR_PACKAGES } from "@/data/tours";
import { SITE_CONFIG } from "@/lib/config";
import type {
  ExperienceBreakdownItem,
  FleetVehicle,
  SiteMetric,
  TestimonialItem,
  TourPackage,
  TripInquiryPayload,
} from "@/types/travel";

/**
 * Backend-ready data service layer.
 * Currently resolves from local TypeScript data modules for zero-latency SSG/FE deployment.
 * When a Backend / CMS is introduced, set NEXT_PUBLIC_API_BASE_URL to fetch live endpoints
 * without changing any UI component contracts.
 */
async function fetchFromApiOrFallback<T>(endpoint: string, fallback: T): Promise<T> {
  if (!SITE_CONFIG.apiBaseUrl) {
    return fallback;
  }

  try {
    const res = await fetch(`${SITE_CONFIG.apiBaseUrl}${endpoint}`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

export async function getTourPackages(): Promise<TourPackage[]> {
  return fetchFromApiOrFallback<TourPackage[]>("/api/tours", TOUR_PACKAGES);
}

export async function getFleetVehicles(): Promise<FleetVehicle[]> {
  return fetchFromApiOrFallback<FleetVehicle[]>("/api/fleet", FLEET_VEHICLES);
}

export async function getLandingStats(): Promise<{
  breakdown: ExperienceBreakdownItem[];
  metrics: SiteMetric[];
}> {
  return fetchFromApiOrFallback("/api/stats", {
    breakdown: EXPERIENCE_BREAKDOWN,
    metrics: SITE_METRICS,
  });
}

export async function getTestimonials(): Promise<TestimonialItem[]> {
  return fetchFromApiOrFallback<TestimonialItem[]>("/api/testimonials", TESTIMONIALS);
}

/**
 * Optional future hook to persist trip inquiries to a backend API
 * alongside the immediate WhatsApp handoff.
 */
export async function logTripInquiry(payload: TripInquiryPayload): Promise<void> {
  if (!SITE_CONFIG.apiBaseUrl) return;
  try {
    await fetch(`${SITE_CONFIG.apiBaseUrl}/api/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    // Non-blocking: WhatsApp handoff still proceeds cleanly
  }
}
