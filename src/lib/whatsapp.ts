import { SITE_CONFIG } from "@/lib/config";
import type { FleetVehicle, Locale, TourPackage, TripInquiryPayload } from "@/types/travel";

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function formatPrice(amount: { idr: number; usd: number }, locale: Locale): string {
  if (locale === "id") {
    if (amount.idr >= 1_000_000) {
      const jt = amount.idr / 1_000_000;
      const formatted = Number.isInteger(jt) ? jt.toString() : jt.toFixed(2).replace(/\.?0+$/, "");
      return `Rp ${formatted.replace(".", ",")} jt`;
    }
    return `Rp ${Math.round(amount.idr / 1000)} rb`;
  }
  return `$${amount.usd}`;
}

export function formatPriceFull(amount: { idr: number; usd: number }, locale: Locale): string {
  if (locale === "id") {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(amount.idr);
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount.usd);
}

export function buildGeneralInquiryUrl(locale: Locale): string {
  const msg =
    locale === "id"
      ? "Halo Lombok Trails! Saya ingin konsultasi rencana wisata / sewa armada di Lombok."
      : "Hello Lombok Trails! I would like to inquire about a private tour or car charter in Lombok.";
  return buildWhatsAppUrl(msg);
}

export function buildTourBookingUrl(tour: TourPackage, locale: Locale): string {
  const title = tour.title[locale];
  const duration = tour.duration[locale];
  const price = formatPriceFull(tour.price, locale);
  const msg =
    locale === "id"
      ? `Halo Lombok Trails! Saya tertarik dengan paket *${title}* (${duration}, mulai ${price}). Mohon info ketersediaan & detail itinerary-nya.`
      : `Hello Lombok Trails! I'm interested in the *${title}* package (${duration}, from ${price}). Could you share availability and full itinerary details?`;
  return buildWhatsAppUrl(msg);
}

export function buildFleetBookingUrl(vehicle: FleetVehicle, locale: Locale): string {
  const price = formatPriceFull(vehicle.priceFullday, locale);
  const msg =
    locale === "id"
      ? `Halo Lombok Trails! Saya ingin pesan armada *${vehicle.name}* (${vehicle.seats} kursi, tarif fullday ${price}). Mohon cek ketersediaan untuk penjemputan area Mataram / BIZAM.`
      : `Hello Lombok Trails! I would like to book the *${vehicle.name}* (${vehicle.seats} seats, full-day rate ${price}). Please check availability for Mataram / Lombok Airport pickup.`;
  return buildWhatsAppUrl(msg);
}

export function buildCustomTripUrl(payload: TripInquiryPayload): string {
  const destList =
    payload.selectedDestinations.length > 0
      ? payload.selectedDestinations.join(", ")
      : payload.locale === "id"
        ? "Rekomendasi terbaik dari tim Lombok Trails"
        : "Best recommendations from Lombok Trails";

  const msg =
    payload.locale === "id"
      ? [
          "Halo Lombok Trails! Saya ingin merancang Private Trip Lombok:",
          `• Nama: ${payload.name || "-"}`,
          `• Rencana Tanggal: ${payload.travelDate || "Fleksibel"}`,
          `• Jumlah Peserta: ${payload.guests} orang`,
          `• Durasi: ${payload.durationDays} hari`,
          `• Destinasi Minat: ${destList}`,
          `• Pilihan Armada: ${payload.preferredFleet}`,
          payload.notes ? `• Catatan: ${payload.notes}` : null,
        ]
          .filter(Boolean)
          .join("\n")
      : [
          "Hello Lombok Trails! I'd like to build a custom private trip in Lombok:",
          `• Name: ${payload.name || "-"}`,
          `• Travel Date: ${payload.travelDate || "Flexible"}`,
          `• Guests: ${payload.guests} pax`,
          `• Duration: ${payload.durationDays} days`,
          `• Destinations: ${destList}`,
          `• Preferred Fleet: ${payload.preferredFleet}`,
          payload.notes ? `• Notes: ${payload.notes}` : null,
        ]
          .filter(Boolean)
          .join("\n");

  return buildWhatsAppUrl(msg);
}
