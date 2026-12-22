"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Droplets,
  Mountain,
  Palmtree,
  Waves,
} from "lucide-react";
import { TravelCard } from "@/components/ui/card-7";
import { useLocale } from "@/context/LocaleContext";
import { formatPrice } from "@/lib/whatsapp";
import type { TourPackage } from "@/types/travel";

interface PopularToursSectionProps {
  tours: TourPackage[];
  onSelectTour: (tour: TourPackage) => void;
  onOpenTripBuilder: () => void;
}

function getTourIcon(tourId: string) {
  switch (tourId) {
    case "tour-rinjani":
      return <Mountain className="h-5 w-5 text-white/90" />;
    case "tour-gili":
      return <Waves className="h-5 w-5 text-white/90" />;
    case "tour-mandalika":
      return <Compass className="h-5 w-5 text-white/90" />;
    case "tour-pink-beach":
      return <Palmtree className="h-5 w-5 text-white/90" />;
    case "tour-senaru":
      return <Droplets className="h-5 w-5 text-white/90" />;
    default:
      return <Compass className="h-5 w-5 text-white/90" />;
  }
}

export function PopularToursSection({
  tours,
  onSelectTour,
  onOpenTripBuilder,
}: PopularToursSectionProps) {
  const { locale, t } = useLocale();
  const [activeIndex, setActiveIndex] = useState(2); // Center card (Mandalika) initially
  const mobileRailRef = useRef<HTMLDivElement | null>(null);

  const total = tours.length;

  const scrollMobileTo = (index: number) => {
    const rail = mobileRailRef.current;
    if (!rail) return;
    const card = rail.children[index] as HTMLElement | undefined;
    if (card) {
      card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  };

  const goPrev = () => {
    const nextIdx = (activeIndex - 1 + total) % total;
    setActiveIndex(nextIdx);
    scrollMobileTo(nextIdx);
  };

  const goNext = () => {
    const nextIdx = (activeIndex + 1) % total;
    setActiveIndex(nextIdx);
    scrollMobileTo(nextIdx);
  };

  const handleMobileScroll = () => {
    const rail = mobileRailRef.current;
    if (!rail) return;
    const railCenter = rail.scrollLeft + rail.clientWidth / 2;
    let closestIdx = activeIndex;
    let minDistance = Number.POSITIVE_INFINITY;

    Array.from(rail.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const elCenter = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(railCenter - elCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });

    if (closestIdx !== activeIndex) {
      setActiveIndex(closestIdx);
    }
  };

  const getOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const overviewLabel = locale === "id" ? "RINGKASAN" : "OVERVIEW";

  return (
    <section id="tours" className="relative scroll-mt-24 overflow-hidden bg-white py-14 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header — Mobile-First Typography Scale */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center"
        >
          <span className="rounded-full bg-surface px-4 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-slate-600 uppercase sm:px-5 sm:py-2 sm:text-[11px]">
            {t.toursSection.eyebrow}
          </span>
          <h2 className="mt-4 max-w-xs text-[2rem] leading-[1.1] font-semibold tracking-tight text-navy sm:mt-6 sm:max-w-3xl sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            <span>{t.toursSection.headingStart} </span>
            <span className="font-editorial font-normal text-slate-800">
              {t.toursSection.headingItalic}
            </span>{" "}
            <span>{t.toursSection.headingEnd}</span>
          </h2>
        </motion.div>

        {/* Mobile-First Native Horizontal Swipe Carousel using TravelCard */}
        <div className="mt-8 md:hidden">
          <div
            ref={mobileRailRef}
            onScroll={handleMobileScroll}
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-4"
          >
            {tours.map((tour) => (
              <div
                key={tour.id}
                className="w-[84vw] max-w-[340px] shrink-0 snap-center"
              >
                <TravelCard
                  imageUrl={tour.image}
                  imageAlt={`${tour.title[locale]} - ${tour.region[locale]}, Lombok`}
                  logo={getTourIcon(tour.id)}
                  badge={tour.duration[locale]}
                  title={tour.title[locale]}
                  location={`${tour.region[locale]}, Lombok`}
                  overview={tour.shortDescription[locale]}
                  overviewLabel={overviewLabel}
                  priceDisplay={formatPrice(tour.price, locale)}
                  pricePeriod={`${tour.duration[locale]} · ${tour.priceUnit[locale]}`}
                  ctaLabel={t.toursSection.exploreBtn}
                  onBookNow={() => onSelectTour(tour)}
                  aria-label={`Travel card for ${tour.title[locale]}`}
                  className="h-[460px] max-w-none"
                />
              </div>
            ))}
          </div>

          {/* Mobile Swipe Dot Indicators */}
          <div className="mt-3 flex items-center justify-center gap-2">
            {tours.map((tour, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={tour.id}
                  type="button"
                  aria-label={tour.title[locale]}
                  onClick={() => {
                    setActiveIndex(idx);
                    scrollMobileTo(idx);
                  }}
                  className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                    active ? "w-6 bg-navy" : "w-2 bg-slate-300"
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Desktop 3D Perspective Fanned Carousel using TravelCard */}
        <div
          className="relative mt-14 hidden h-[540px] w-full items-center justify-center md:flex"
          style={{ perspective: "1400px" }}
        >
          {tours.map((tour, index) => {
            const offset = getOffset(index);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;

            const translateX = offset * 260;
            const scale = isCenter ? 1 : absOffset === 1 ? 0.89 : 0.78;
            const rotateY = offset * -11;
            const translateY = isCenter ? 0 : absOffset === 1 ? 8 : 16;
            const zIndex = 30 - absOffset * 10;
            const opacity = absOffset > 2 ? 0 : 1;

            return (
              <motion.div
                key={tour.id}
                onClick={() => {
                  if (!isCenter) setActiveIndex(index);
                }}
                animate={{
                  x: translateX,
                  y: translateY,
                  scale,
                  rotateY,
                  opacity,
                  zIndex,
                }}
                transition={{
                  type: "spring",
                  stiffness: 240,
                  damping: 28,
                }}
                style={{
                  transformStyle: "preserve-3d",
                }}
                className={`absolute w-[345px] lg:w-[375px] select-none ${
                  isCenter ? "cursor-default" : "cursor-pointer"
                }`}
              >
                <TravelCard
                  imageUrl={tour.image}
                  imageAlt={`${tour.title[locale]} - ${tour.region[locale]}, Lombok`}
                  logo={getTourIcon(tour.id)}
                  badge={tour.duration[locale]}
                  title={tour.title[locale]}
                  location={`${tour.region[locale]}, Lombok`}
                  overview={tour.shortDescription[locale]}
                  overviewLabel={overviewLabel}
                  priceDisplay={formatPrice(tour.price, locale)}
                  pricePeriod={`${tour.duration[locale]} · ${tour.priceUnit[locale]}`}
                  ctaLabel={t.toursSection.exploreBtn}
                  onBookNow={() => {
                    if (!isCenter) {
                      setActiveIndex(index);
                    } else {
                      onSelectTour(tour);
                    }
                  }}
                  aria-label={`Travel card for ${tour.title[locale]}`}
                  className={`h-[495px] max-w-none ${
                    isCenter ? "ring-1 ring-white/25" : "md:hover:translate-y-0"
                  }`}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Carousel Controls */}
        <div className="mt-6 flex items-center justify-center gap-5 sm:mt-10 sm:gap-10">
          <button
            type="button"
            onClick={goPrev}
            aria-label={t.toursSection.prevAria}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-all duration-200 hover:border-navy hover:text-navy active:scale-95 sm:h-12 sm:w-12"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onOpenTripBuilder}
            className="cursor-pointer text-xs font-semibold text-slate-800 transition-colors hover:text-accent underline-offset-4 hover:underline sm:text-sm"
          >
            {t.toursSection.centerLink}
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label={t.toursSection.nextAria}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-navy text-white shadow-md transition-all duration-200 hover:bg-slate-800 hover:scale-105 active:scale-95 sm:h-12 sm:w-12"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
