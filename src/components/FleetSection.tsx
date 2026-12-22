"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Briefcase, Check, MessageCircle, Users } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { buildFleetBookingUrl, formatPriceFull } from "@/lib/whatsapp";
import type { FleetVehicle } from "@/types/travel";

interface FleetSectionProps {
  vehicles: FleetVehicle[];
}

type FleetFilter = "all" | "private" | "group";

export function FleetSection({ vehicles }: FleetSectionProps) {
  const { locale, t } = useLocale();
  const [filter, setFilter] = useState<FleetFilter>("all");

  const filteredVehicles = vehicles.filter((v) => {
    if (filter === "private") return v.seats <= 7;
    if (filter === "group") return v.seats > 7;
    return true;
  });

  const filters: { id: FleetFilter; label: string }[] = [
    { id: "all", label: t.fleetSection.filterAll },
    { id: "private", label: t.fleetSection.filterPrivate },
    { id: "group", label: t.fleetSection.filterGroup },
  ];

  return (
    <section id="fleet" className="scroll-mt-24 bg-white py-14 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6 sm:gap-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-surface px-4 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-slate-600 uppercase sm:px-5 sm:py-2 sm:text-[11px]">
              {t.fleetSection.eyebrow}
            </span>
            <h2 className="mt-4 text-[2rem] leading-[1.1] font-semibold tracking-tight text-navy sm:mt-5 sm:text-5xl lg:leading-[1.08]">
              <span>{t.fleetSection.headingStart} </span>
              <span className="font-editorial font-normal text-slate-800">
                {t.fleetSection.headingItalic}
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:mt-4 sm:text-base">
              {t.fleetSection.subtitle}
            </p>
          </div>

          {/* Mobile-First Full-Width Segmented Filter Bar */}
          <div className="grid w-full grid-cols-3 rounded-full bg-surface p-1 ring-1 ring-slate-200/70 sm:inline-flex sm:w-auto lg:self-end">
            {filters.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`relative cursor-pointer rounded-full px-2.5 py-2.5 text-[11px] font-semibold transition-colors sm:px-4 sm:py-2 sm:text-sm ${
                    active ? "text-white" : "text-slate-600 hover:text-navy"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="fleet-filter-pill"
                      transition={{ type: "spring", stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-navy"
                    />
                  )}
                  <span className="relative z-10 truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Fleet Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2">
          {filteredVehicles.map((vehicle, idx) => (
            <motion.article
              key={vehicle.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-[24px] bg-surface p-3.5 ring-1 ring-slate-900/[0.04] transition-all duration-300 sm:rounded-[28px] sm:p-5 sm:hover:-translate-y-1 sm:hover:shadow-[0_22px_50px_rgba(11,17,32,0.08)]"
            >
              {/* Photo Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-slate-200 sm:rounded-[20px]">
                <Image
                  src={vehicle.image}
                  alt={`${vehicle.name} - Sewa Armada Mataram Lombok`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute left-3 top-3 flex items-center gap-1.5 sm:left-3.5 sm:top-3.5 sm:gap-2">
                  <span className="rounded-full bg-white/92 px-2.5 py-1 text-[11px] font-semibold text-navy backdrop-blur-md sm:px-3 sm:text-xs">
                    {vehicle.category[locale]}
                  </span>
                  {vehicle.popular && (
                    <span className="rounded-full bg-navy px-2.5 py-1 text-[11px] font-semibold text-white sm:px-3 sm:text-xs">
                      {t.fleetSection.popularBadge}
                    </span>
                  )}
                </div>
              </div>

              {/* Details */}
              <div className="mt-4 flex flex-1 flex-col justify-between px-1 sm:mt-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold tracking-tight text-navy sm:text-2xl">
                      {vehicle.name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-600 sm:gap-2 sm:text-xs">
                      <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 ring-1 ring-slate-200/80 sm:px-3">
                        <Users className="h-3.5 w-3.5 text-accent" />
                        {vehicle.seats} {t.fleetSection.seatsUnit}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 ring-1 ring-slate-200/80 sm:px-3">
                        <Briefcase className="h-3.5 w-3.5 text-slate-500" />
                        {vehicle.luggage} {t.fleetSection.luggageUnit}
                      </span>
                    </div>
                  </div>

                  <p className="mt-1.5 text-xs font-medium text-slate-500 sm:mt-2">
                    {vehicle.serviceNote[locale]}
                  </p>

                  {/* Features */}
                  <ul className="mt-3.5 space-y-1.5 sm:mt-4">
                    {vehicle.features[locale].map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-xs text-slate-700 sm:text-sm"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-accent" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Mobile-First Pricing Inset + Full-Width Thumb CTA */}
                <div className="mt-5 flex flex-col gap-3.5 border-t border-slate-200/80 pt-4 sm:mt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pt-5">
                  <div className="grid grid-cols-2 items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200/70 sm:flex sm:items-center sm:gap-5 sm:bg-transparent sm:p-0 sm:ring-0">
                    <div>
                      <div className="text-[10px] font-medium text-slate-500 uppercase tracking-wide sm:text-[11px]">
                        {t.fleetSection.fulldayLabel}
                      </div>
                      <div className="mt-0.5 text-base font-semibold tabular-nums text-navy sm:text-lg">
                        {formatPriceFull(vehicle.priceFullday, locale)}
                      </div>
                    </div>
                    <div className="border-l border-slate-200 pl-3 sm:border-l sm:pl-5">
                      <div className="text-[10px] font-medium text-slate-500 uppercase tracking-wide sm:text-[11px]">
                        {t.fleetSection.airportLabel}
                      </div>
                      <div className="mt-0.5 text-sm font-semibold tabular-nums text-slate-700">
                        {formatPriceFull(vehicle.priceAirport, locale)}
                      </div>
                    </div>
                  </div>

                  <a
                    href={buildFleetBookingUrl(vehicle, locale)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-5 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-slate-800 active:scale-[0.98] sm:w-auto sm:py-3 sm:hover:-translate-y-0.5"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-400" />
                    <span>{t.fleetSection.bookBtn}</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
