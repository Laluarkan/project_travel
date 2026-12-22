"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { formatPrice } from "@/lib/whatsapp";
import type { TourPackage } from "@/types/travel";

interface PopularToursSectionProps {
  tours: TourPackage[];
  onSelectTour: (tour: TourPackage) => void;
  onOpenTripBuilder: () => void;
}

export function PopularToursSection({
  tours,
  onSelectTour,
  onOpenTripBuilder,
}: PopularToursSectionProps) {
  const { locale, t } = useLocale();
  const [activeIndex, setActiveIndex] = useState(2);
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

  return (
    <section id="tours" className="relative scroll-mt-24 overflow-hidden bg-white py-14 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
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

        {/* Mobile Native Horizontal Swipe Carousel */}
        <div className="mt-8 md:hidden">
          <div
            ref={mobileRailRef}
            onScroll={handleMobileScroll}
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-3"
          >
            {tours.map((tour) => (
              <article
                key={tour.id}
                className="relative h-[430px] w-[82vw] max-w-[330px] shrink-0 snap-center overflow-hidden rounded-[24px] shadow-[0_18px_40px_rgba(11,17,32,0.16)]"
              >
                <Image
                  src={tour.image}
                  alt={`${tour.title[locale]} - ${tour.region[locale]}, Lombok`}
                  fill
                  sizes="82vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/35 to-transparent"
                />
                <div className="relative z-10 flex h-full flex-col justify-end p-5">
                  <div className="flex items-start justify-between gap-2.5">
                    <h3 className="text-xl font-semibold tracking-tight text-white">
                      {tour.title[locale]}
                    </h3>
                    <span className="shrink-0 rounded-full bg-navy/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                      {formatPrice(tour.price, locale)}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/85">
                    {tour.shortDescription[locale]}
                  </p>
                  <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                      {tour.region[locale]}
                    </span>
                    <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                      {tour.duration[locale]}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectTour(tour)}
                    className="mt-4 w-full cursor-pointer rounded-2xl bg-white py-3.5 text-sm font-semibold text-navy shadow-sm active:scale-[0.98]"
                  >
                    {t.toursSection.exploreBtn}
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-2">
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

        {/* Desktop 3D Perspective Fanned Carousel (Original Template Design) */}
        <div
          className="relative mt-14 hidden h-[520px] w-full items-center justify-center md:flex"
          style={{ perspective: "1400px" }}
        >
          {tours.map((tour, index) => {
            const offset = getOffset(index);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;

            const translateX = offset * 255;
            const scale = isCenter ? 1 : absOffset === 1 ? 0.89 : 0.78;
            const rotateY = offset * -11;
            const translateY = isCenter ? 0 : absOffset === 1 ? 8 : 16;
            const zIndex = 30 - absOffset * 10;
            const opacity = absOffset > 2 ? 0 : 1;

            return (
              <motion.article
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
                className={`absolute h-[485px] w-[340px] overflow-hidden rounded-[26px] select-none lg:w-[370px] ${
                  isCenter
                    ? "cursor-default shadow-[0_28px_60px_rgba(11,17,32,0.22)] ring-1 ring-black/5"
                    : "cursor-pointer shadow-[0_18px_40px_rgba(11,17,32,0.14)]"
                }`}
              >
                <Image
                  src={tour.image}
                  alt={`${tour.title[locale]} - ${tour.region[locale]}, Lombok`}
                  fill
                  sizes="(max-width: 1024px) 340px, 370px"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent"
                />

                <div className="relative z-10 flex h-full flex-col justify-end p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-2xl font-semibold tracking-tight text-white">
                      {tour.title[locale]}
                    </h3>
                    <span className="shrink-0 rounded-full bg-navy/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                      {formatPrice(tour.price, locale)}
                    </span>
                  </div>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/85 sm:text-sm">
                    {tour.shortDescription[locale]}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                      {tour.region[locale]}
                    </span>
                    <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                      {tour.duration[locale]}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!isCenter) {
                        setActiveIndex(index);
                      } else {
                        onSelectTour(tour);
                      }
                    }}
                    className="mt-5 w-full cursor-pointer rounded-2xl bg-white py-3.5 text-sm font-semibold text-navy shadow-sm transition-all duration-200 hover:bg-slate-100 active:scale-[0.99]"
                  >
                    {t.toursSection.exploreBtn}
                  </button>
                </div>
              </motion.article>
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
