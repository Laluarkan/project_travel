"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Car, Compass } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";

interface HeroSectionProps {
  onOpenTripBuilder: () => void;
}

export function HeroSection({ onOpenTripBuilder }: HeroSectionProps) {
  const { locale, t } = useLocale();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-navy"
    >
      {/* Full-bleed Mount Rinjani Sunrise Photography */}
      <Image
        src="/images/hero-rinjani.jpg"
        alt="Mount Rinjani and Sembalun ridges in Lombok at sunrise"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[52%_center] sm:object-center scale-[1.01]"
      />

      {/* Atmospheric Scrims for Mobile & Desktop Legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/10 to-slate-950/80 sm:from-slate-950/35 sm:via-transparent sm:to-slate-950/75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-indigo-950/30 to-transparent"
      />

      {/* Top Headline Block */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-5 pt-24 text-center sm:px-6 sm:pt-32 md:pt-36">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-[2.35rem] leading-[1.08] font-semibold tracking-tight text-white drop-shadow-[0_2px_18px_rgba(11,17,32,0.32)] sm:text-6xl lg:text-[4.5rem] lg:leading-[1.06]"
        >
          <span>{t.hero.titlePrefix} </span>
          <span className="font-editorial font-normal tracking-normal">{t.hero.titleItalic}</span>
          <span className="mt-1.5 block text-2xl font-medium text-white/95 sm:mt-1 sm:text-5xl lg:text-[3.25rem]">
            {t.hero.titleSecondLine}
          </span>
        </motion.h1>
      </div>

      {/* Bottom Subtitle, Primary CTA & Mobile Quick Shortcuts */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-5 pb-9 text-center sm:px-6 sm:pb-16"
      >
        <p className="max-w-md text-[13.5px] leading-relaxed text-white/90 drop-shadow-[0_1px_10px_rgba(0,0,0,0.6)] sm:max-w-xl sm:text-base">
          {t.hero.subtitle}
        </p>

        <button
          type="button"
          onClick={onOpenTripBuilder}
          className="mt-6 w-full max-w-[300px] cursor-pointer rounded-full bg-white px-8 py-4 text-sm font-semibold text-navy shadow-[0_14px_35px_rgba(11,17,32,0.34)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-50 active:scale-[0.98] sm:mt-7 sm:w-auto sm:max-w-none sm:px-14 sm:py-4.5 sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
        >
          {t.hero.cta}
        </button>

        {/* Mobile-Only Quick Jump Pills */}
        <div className="mt-4 flex items-center justify-center gap-2.5 sm:hidden">
          <a
            href="#tours"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-xs font-medium text-white ring-1 ring-white/25 backdrop-blur-md active:bg-white/25"
          >
            <Compass className="h-3.5 w-3.5" />
            <span>{locale === "id" ? "Paket Wisata" : "Tours"}</span>
          </a>
          <a
            href="#fleet"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-xs font-medium text-white ring-1 ring-white/25 backdrop-blur-md active:bg-white/25"
          >
            <Car className="h-3.5 w-3.5" />
            <span>{locale === "id" ? "Sewa Mobil" : "Car Rental"}</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
