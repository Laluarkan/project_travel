"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Clock, MapPin, MessageCircle, Sparkles, X } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { buildTourBookingUrl, formatPriceFull } from "@/lib/whatsapp";
import type { TourPackage } from "@/types/travel";

interface TourDetailModalProps {
  tour: TourPackage | null;
  onClose: () => void;
  onCustomize: (tourTitle: string) => void;
}

export function TourDetailModal({ tour, onClose, onCustomize }: TourDetailModalProps) {
  const { locale, t } = useLocale();

  useEffect(() => {
    if (!tour) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [tour, onClose]);

  return (
    <AnimatePresence>
      {tour && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tour-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy/65 backdrop-blur-sm"
          />

          {/* Mobile Bottom Sheet -> Desktop Centered Modal */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            className="relative z-10 flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[28px] bg-white shadow-2xl sm:rounded-[28px]"
          >
            {/* Mobile Drag Handle */}
            <div className="flex justify-center pt-2.5 pb-1 sm:hidden">
              <span className="h-1 w-10 rounded-full bg-slate-300" />
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.tripBuilder.close}
              className="absolute right-4 top-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-navy shadow-md backdrop-blur-md transition-colors hover:bg-white sm:h-10 sm:w-10"
            >
              <X className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
            </button>

            <div className="overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Image Side */}
                <div className="relative h-56 md:col-span-5 md:h-auto md:min-h-full">
                  <Image
                    src={tour.image}
                    alt={tour.title[locale]}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                      <MapPin className="h-3.5 w-3.5" />
                      {tour.region[locale]}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                      <Clock className="h-3.5 w-3.5" />
                      {tour.duration[locale]}
                    </span>
                  </div>
                </div>

                {/* Content Side */}
                <div className="p-5 sm:p-8 md:col-span-7">
                  <h3
                    id="tour-modal-title"
                    className="pr-8 text-2xl font-semibold tracking-tight text-navy sm:text-3xl"
                  >
                    {tour.title[locale]}
                  </h3>

                  <div className="mt-2.5 flex items-baseline gap-2">
                    <span className="text-xs font-medium text-slate-500">
                      {t.toursSection.modalStartingFrom}
                    </span>
                    <span className="text-xl font-bold tabular-nums text-navy sm:text-2xl">
                      {formatPriceFull(tour.price, locale)}
                    </span>
                    <span className="text-xs text-slate-500">{tour.priceUnit[locale]}</span>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-slate-600">
                    {tour.shortDescription[locale]}
                  </p>

                  {/* Highlights */}
                  <div className="mt-5">
                    <h4 className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                      {t.toursSection.modalHighlights}
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {tour.highlights[locale].map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs text-slate-700 sm:text-sm">
                          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Includes */}
                  <div className="mt-5">
                    <h4 className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                      {t.toursSection.modalIncludes}
                    </h4>
                    <div className="mt-2.5 flex flex-wrap gap-1.5 sm:gap-2">
                      {tour.includes[locale].map((inc) => (
                        <span
                          key={inc}
                          className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-[11px] font-medium text-slate-700 sm:text-xs"
                        >
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          {inc}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:gap-3">
                    <a
                      href={buildTourBookingUrl(tour, locale)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-slate-800 active:scale-[0.98]"
                    >
                      <MessageCircle className="h-4 w-4 text-emerald-400" />
                      <span>{t.toursSection.modalBookWa}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onCustomize(tour.title[locale])}
                      className="cursor-pointer rounded-full border border-slate-200 px-5 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:border-navy hover:text-navy active:bg-slate-50"
                    >
                      {t.toursSection.modalCustomTrip}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
