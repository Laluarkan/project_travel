"use client";

import { useMemo } from "react";
import { Car, Compass } from "lucide-react";
import {
  PerspectiveTunnelHero,
  type TunnelDestinationItem,
} from "@/components/ui/perspective-tunnel-hero";
import { useLocale } from "@/context/LocaleContext";
import { formatPrice } from "@/lib/whatsapp";
import type { TourPackage } from "@/types/travel";

interface HeroSectionProps {
  tours: TourPackage[];
  onSelectTour: (tour: TourPackage) => void;
  onOpenTripBuilder: () => void;
}

export function HeroSection({ tours, onSelectTour, onOpenTripBuilder }: HeroSectionProps) {
  const { locale, t } = useLocale();

  const tunnelItems = useMemo<TunnelDestinationItem[]>(() => {
    const tourItems: TunnelDestinationItem[] = tours.map((tour) => ({
      id: tour.id,
      src: tour.image,
      title: tour.title[locale],
      subtitle: `${tour.region[locale]}, Lombok`,
      badge: tour.duration[locale],
      price: formatPrice(tour.price, locale),
      onClick: () => onSelectTour(tour),
    }));

    // Add Mount Rinjani sunrise scenic card linked to Rinjani package so all 6 tunnel slots are unique Lombok visuals
    const rinjaniTour = tours.find((item) => item.id === "tour-rinjani") ?? tours[0];
    if (rinjaniTour) {
      tourItems.push({
        id: "tour-rinjani-sunrise",
        src: "/images/hero-rinjani.jpg",
        title: locale === "id" ? "Sunrise Rinjani" : "Rinjani Sunrise",
        subtitle: "Sembalun, Lombok",
        badge: rinjaniTour.duration[locale],
        price: formatPrice(rinjaniTour.price, locale),
        onClick: () => onSelectTour(rinjaniTour),
      });
    }

    return tourItems;
  }, [locale, onSelectTour, tours]);

  return (
    <PerspectiveTunnelHero
      id="home"
      items={tunnelItems}
      backgroundImageUrl="/images/hero-rinjani.jpg"
      backgroundImageAlt="Mount Rinjani and Sembalun ridges in Lombok at sunrise"
      eyebrow="MATARAM · LOMBOK"
      title={
        <>
          <span>{t.hero.titlePrefix} </span>
          <span className="font-editorial font-normal tracking-normal text-white">
            {t.hero.titleItalic}
          </span>
          <span className="mt-1.5 block text-2xl font-medium text-white/95 sm:text-4xl lg:text-[2.6rem]">
            {t.hero.titleSecondLine}
          </span>
        </>
      }
      subtitle={t.hero.subtitle}
      primaryAction={
        <button
          type="button"
          onClick={onOpenTripBuilder}
          className="w-full min-w-[220px] cursor-pointer rounded-full bg-white px-9 py-4 text-sm font-semibold text-navy shadow-[0_14px_38px_rgba(0,0,0,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-100 active:scale-[0.98] sm:w-auto sm:px-12 sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-periwinkle focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
        >
          {t.hero.cta}
        </button>
      }
      secondaryActions={
        <div className="flex items-center justify-center gap-2.5 sm:hidden">
          <a
            href="#tours"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-4 py-2 text-xs font-medium text-white ring-1 ring-white/20 backdrop-blur-md active:bg-white/20"
          >
            <Compass className="h-3.5 w-3.5 text-periwinkle" />
            <span>{locale === "id" ? "Paket Wisata" : "Tours"}</span>
          </a>
          <a
            href="#fleet"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-4 py-2 text-xs font-medium text-white ring-1 ring-white/20 backdrop-blur-md active:bg-white/20"
          >
            <Car className="h-3.5 w-3.5 text-periwinkle" />
            <span>{locale === "id" ? "Sewa Mobil" : "Car Rental"}</span>
          </a>
        </div>
      }
      scrollHint={locale === "id" ? "Scroll untuk jelajahi destinasi" : "Scroll to explore destinations"}
    />
  );
}
