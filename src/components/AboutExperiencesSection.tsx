"use client";

import { useState } from "react";
import { ArrowRight, Check, Compass, MapPin, MousePointerClick } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HoverDriveReveal } from "@/components/ui/hero-section-3";
import { useLocale } from "@/context/LocaleContext";
import type { ExperienceBreakdownItem, TourPackage } from "@/types/travel";

interface AboutExperiencesSectionProps {
  breakdown: ExperienceBreakdownItem[];
  tours: TourPackage[];
  onOpenTripBuilder: (destinations?: string[]) => void;
}

export function AboutExperiencesSection({
  breakdown,
  tours,
  onOpenTripBuilder,
}: AboutExperiencesSectionProps) {
  const { locale, t } = useLocale();
  const [pickedDestinations, setPickedDestinations] = useState<string[]>([]);

  const togglePick = (label: string) => {
    setPickedDestinations((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label],
    );
  };

  const initialContent = (
    <div className="flex flex-col items-center">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-slate-600 uppercase shadow-xs ring-1 ring-slate-200/70 sm:px-4 sm:py-1.5 sm:text-[11px]">
        <Compass className="h-3.5 w-3.5 text-accent" />
        <span>{t.aboutSection.eyebrow}</span>
      </span>

      <h2 className="mt-3.5 text-2xl leading-[1.12] font-semibold tracking-tight text-navy sm:mt-4 sm:text-4xl lg:text-[2.65rem]">
        {locale === "id" ? (
          <>
            <span>Mau Tentukan </span>
            <span className="font-editorial font-normal text-slate-800">Rute Sendiri?</span>
          </>
        ) : (
          <>
            <span>Want to Pick </span>
            <span className="font-editorial font-normal text-slate-800">Your Own Route?</span>
          </>
        )}
      </h2>

      <p className="mt-2.5 max-w-xl text-xs leading-relaxed text-slate-600 sm:mt-3 sm:text-sm">
        {t.aboutSection.statement}
      </p>

      {/* Compact Curated Coverage Pills */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:mt-5">
        {breakdown.map((item) => (
          <div
            key={item.id}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-slate-700 ring-1 ring-slate-200/80 sm:px-3.5 sm:py-1.5 sm:text-xs"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span>{item.label[locale]}</span>
            <span className="font-semibold tabular-nums text-navy">{item.count}+</span>
          </div>
        ))}
      </div>
    </div>
  );

  const hoverHint = (
    <div className="inline-flex items-center gap-2 rounded-full bg-navy/5 px-3.5 py-1.5 text-xs font-medium text-slate-600 ring-1 ring-navy/10">
      <MousePointerClick className="h-3.5 w-3.5 text-accent" />
      <span>
        {locale === "id"
          ? "Arahkan kursor ke sini untuk pilih destinasi"
          : "Hover here to pick your destinations"}
      </span>
      <ArrowRight className="h-3.5 w-3.5 text-navy" />
    </div>
  );

  const revealedContent = (
    <div
      onClick={(e) => e.stopPropagation()}
      className="flex flex-col items-center"
    >
      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-periwinkle uppercase ring-1 ring-white/15 sm:px-4 sm:py-1.5 sm:text-[11px]">
        <MapPin className="h-3.5 w-3.5" />
        <span>{locale === "id" ? "PILIH TUJUAN ANDA" : "PICK YOUR STOPS"}</span>
      </span>

      <h2 className="mt-3.5 text-2xl leading-[1.12] font-semibold tracking-tight text-white sm:mt-4 sm:text-4xl lg:text-[2.65rem]">
        {locale === "id" ? (
          <>
            <span>Pilih Tempat Wisata </span>
            <span className="font-editorial font-normal text-periwinkle">yang Anda Mau</span>
          </>
        ) : (
          <>
            <span>Select Places </span>
            <span className="font-editorial font-normal text-periwinkle">You Want to Visit</span>
          </>
        )}
      </h2>

      <p className="mt-2 max-w-lg text-xs leading-relaxed text-white/75 sm:text-sm">
        {locale === "id"
          ? "Klik tujuan di bawah, lalu lanjut isi tanggal dan jumlah orang."
          : "Click your preferred stops below, then enter your date and group size."}
      </p>

      {/* Compact Single-Row Destination Chips */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 sm:mt-5 sm:gap-2">
        {tours.map((tour) => {
          const label = tour.title[locale];
          const selected = pickedDestinations.includes(label);
          return (
            <button
              key={tour.id}
              type="button"
              onClick={() => togglePick(label)}
              aria-pressed={selected}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
                selected
                  ? "bg-white text-navy shadow-md ring-2 ring-periwinkle"
                  : "bg-white/10 text-white/90 ring-1 ring-white/20 hover:bg-white/20"
              }`}
            >
              {selected && <Check className="h-3.5 w-3.5 text-accent" />}
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Primary Destination Selection CTA */}
      <div className="mt-5 sm:mt-6">
        <Button
          size="lg"
          onClick={() => onOpenTripBuilder(pickedDestinations)}
          className="h-11 bg-white px-6 text-xs font-semibold text-navy shadow-[0_12px_30px_rgba(0,0,0,0.3)] hover:bg-slate-100 sm:px-8 sm:text-sm"
        >
          <span>
            {locale === "id"
              ? pickedDestinations.length > 0
                ? `Lanjut Atur Trip (${pickedDestinations.length} Dipilih)`
                : "Lanjut Atur Trip"
              : pickedDestinations.length > 0
                ? `Continue Trip Plan (${pickedDestinations.length})`
                : "Continue Trip Plan"}
          </span>
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );

  return (
    <section id="experiences" className="scroll-mt-24 bg-white py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <HoverDriveReveal
          vehicleImageUrl="/images/car-top-view.png"
          vehicleImageAlt="Top-down view of Lombok Trails private car driving from left to right"
          driveDuration={2.2}
          initialContent={initialContent}
          revealedContent={revealedContent}
          hoverHint={hoverHint}
          mobileTriggerLabel={locale === "id" ? "Pilih Destinasi" : "Pick Destinations"}
          resetLabel={locale === "id" ? "Kembali" : "Back"}
        />
      </div>
    </section>
  );
}
