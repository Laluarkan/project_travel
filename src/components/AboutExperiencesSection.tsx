"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Plus, Route } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import type { ExperienceBreakdownItem } from "@/types/travel";

interface AboutExperiencesSectionProps {
  breakdown: ExperienceBreakdownItem[];
  onOpenTripBuilder: () => void;
}

export function AboutExperiencesSection({
  breakdown,
  onOpenTripBuilder,
}: AboutExperiencesSectionProps) {
  const { locale, t } = useLocale();
  const [allInclusive, setAllInclusive] = useState(true);

  return (
    <section id="experiences" className="scroll-mt-24 bg-white py-14 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Editorial Split Header (Original Template Design) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 gap-5 sm:gap-8 lg:grid-cols-12 lg:items-start"
        >
          <div className="lg:col-span-5">
            <span className="inline-block rounded-full bg-surface px-4 py-2 text-[10px] font-semibold tracking-[0.16em] text-slate-600 uppercase sm:px-6 sm:py-2.5 sm:text-[11px]">
              {t.aboutSection.eyebrow}
            </span>
          </div>
          <div className="lg:col-span-7">
            <p className="text-xl font-medium tracking-tight text-slate-900 leading-[1.35] sm:text-2xl lg:text-[1.75rem] lg:leading-[1.32]">
              {t.aboutSection.statement}
            </p>
          </div>
        </motion.div>

        {/* 3-Column Editorial Bento Grid */}
        <div className="mt-9 grid grid-cols-1 gap-4 sm:mt-14 sm:gap-5 md:grid-cols-3">
          {/* Card 1: Dark Navy Tailor-Made Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="flex min-h-[290px] flex-col justify-between rounded-[24px] bg-navy p-5 text-white shadow-[0_18px_45px_rgba(11,17,32,0.12)] sm:min-h-[390px] sm:rounded-[28px] sm:p-7"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white sm:h-10 sm:w-10">
                <Route className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={allInclusive}
                onClick={() => setAllInclusive((prev) => !prev)}
                className="flex cursor-pointer items-center gap-2 text-xs font-medium text-white/80 transition-colors hover:text-white"
              >
                <span>
                  {allInclusive
                    ? t.aboutSection.leftToggleLabel
                    : locale === "id"
                      ? "rute fleksibel"
                      : "custom route"}
                </span>
                <span
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                    allInclusive ? "bg-accent" : "bg-white/25"
                  }`}
                >
                  <span
                    className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow transition-transform duration-200 ${
                      allInclusive ? "translate-x-5.5" : "translate-x-1"
                    }`}
                  />
                </span>
              </button>
            </div>

            <p className="my-6 text-base leading-relaxed text-white/80 sm:my-8 sm:text-lg lg:text-[1.22rem]">
              <span>{t.aboutSection.leftCopyStart}</span>
              <strong className="font-semibold text-white">{t.aboutSection.leftCopyBold}</strong>
            </p>

            <button
              type="button"
              onClick={onOpenTripBuilder}
              className="w-full cursor-pointer rounded-2xl bg-white/[0.08] py-3.5 text-sm font-medium text-white ring-1 ring-white/10 transition-all duration-200 hover:bg-white/[0.15] active:scale-[0.98] sm:py-4"
            >
              {t.aboutSection.leftButton}
            </button>
          </motion.div>

          {/* Card 2: Center Local Guide Portrait with Frosted Glass Pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="relative aspect-[4/4.2] overflow-hidden rounded-[24px] bg-slate-200 sm:aspect-auto sm:min-h-[390px] sm:rounded-[28px]"
          >
            <Image
              src="/images/guide-lombok.jpg"
              alt="Local Lombok guide smiling on Sembalun highland trail"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover object-top transition-transform duration-700 hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-slate-900/25 to-transparent" />

            <div className="relative z-10 p-4 sm:p-5">
              <button
                type="button"
                onClick={onOpenTripBuilder}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-white/25 px-5 py-3.5 text-sm font-medium text-white ring-1 ring-white/40 backdrop-blur-md transition-colors hover:bg-white/35 active:scale-[0.99] sm:py-4"
              >
                <span>{t.aboutSection.centerPill}</span>
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          {/* Card 3: Light Surface Stats & Dot-Matrix Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="flex min-h-[300px] flex-col justify-between rounded-[24px] bg-surface p-5 text-slate-900 sm:min-h-[390px] sm:rounded-[28px] sm:p-7"
          >
            <div>
              <div className="text-4xl font-semibold tracking-tight text-navy sm:text-5xl lg:text-[3.5rem] leading-none">
                {t.aboutSection.rightBigNumber}
              </div>
              <div className="mt-2 text-sm font-medium text-slate-800">
                {t.aboutSection.rightTitle}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-500 sm:mt-4 sm:text-sm">
                {t.aboutSection.rightSubtitle}
              </p>
            </div>

            <div className="mt-6 space-y-3.5 sm:mt-8 sm:space-y-4">
              {breakdown.map((row, rowIdx) => (
                <div key={row.id} className="flex items-center justify-between gap-2 sm:gap-3">
                  <span className="w-24 shrink-0 text-[11px] font-medium text-slate-700 sm:w-28 sm:text-xs">
                    {row.label[locale]}
                  </span>

                  <div className="flex flex-1 items-center gap-1 sm:gap-1.5">
                    {Array.from({ length: row.dots }).map((_, dotIdx) => (
                      <motion.span
                        key={dotIdx}
                        initial={{ opacity: 0, scale: 0.4 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{
                          duration: 0.25,
                          delay: rowIdx * 0.1 + dotIdx * 0.025,
                        }}
                        className="h-1.5 w-1.5 rounded-full bg-accent sm:h-2 sm:w-2"
                      />
                    ))}
                  </div>

                  <span className="w-6 text-right text-xs font-semibold tabular-nums text-slate-500 sm:w-7">
                    {row.count}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
