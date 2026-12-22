"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MapPin, Plane } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { GILI_ISLANDS, LOMBOK_REGIONS, type LombokRegion } from "@/data/lombokMap";
import type { TourPackage } from "@/types/travel";

interface LombokMapSectionProps {
  tours: TourPackage[];
  onSelectTour: (tour: TourPackage) => void;
  onOpenTripBuilder: (destinations?: string[]) => void;
}

export function LombokMapSection({
  tours,
  onSelectTour,
  onOpenTripBuilder,
}: LombokMapSectionProps) {
  const { locale } = useLocale();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string>("lombok-tengah");

  const activeRegionId = hoveredId ?? selectedId;
  const activeRegion: LombokRegion =
    LOMBOK_REGIONS.find((r) => r.id === activeRegionId) ?? LOMBOK_REGIONS[3];

  const handleRegionAction = (region: LombokRegion) => {
    if (region.linkedTourId) {
      const matched = tours.find((t) => t.id === region.linkedTourId);
      if (matched) {
        onSelectTour(matched);
        return;
      }
    }
    onOpenTripBuilder([region.name[locale]]);
  };

  return (
    <section id="map" className="scroll-mt-24 bg-white py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Crisp Direct Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mb-8 max-w-2xl sm:mb-10"
        >
          <span className="inline-block rounded-full bg-surface px-4 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-slate-600 uppercase sm:px-5 sm:py-2 sm:text-[11px]">
            {locale === "id" ? "PETA WISATA" : "DESTINATION MAP"}
          </span>
          <h2 className="mt-4 text-[2rem] leading-[1.1] font-semibold tracking-tight text-navy sm:text-5xl">
            {locale === "id" ? (
              <>
                <span>Jelajahi Wilayah </span>
                <span className="font-editorial font-normal text-slate-800">Pulau Lombok</span>
              </>
            ) : (
              <>
                <span>Explore Regions </span>
                <span className="font-editorial font-normal text-slate-800">of Lombok</span>
              </>
            )}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {locale === "id"
              ? "Arahkan kursor ke wilayah di peta untuk melihat contoh foto destinasi di Lombok."
              : "Hover any region on the map to preview top destination photos across Lombok."}
          </p>
        </motion.div>

        {/* Dark Navy Interactive Map Panel */}
        <div className="overflow-hidden rounded-[26px] border border-slate-900/10 bg-navy text-white shadow-[0_24px_70px_rgba(11,17,32,0.18)] sm:rounded-[32px]">
          {/* Panel Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-7">
            <div className="flex items-center gap-3">
              <span className="text-base font-semibold tracking-tight text-white sm:text-lg">
                {locale === "id" ? "Pulau Lombok" : "Lombok Island"}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-0.5 text-[11px] font-medium text-periwinkle">
                {locale === "id" ? "5 Wilayah · 3 Gili" : "5 Regions · 3 Gilis"}
              </span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-periwinkle" />
              <span>{locale === "id" ? "Basecamp: Kota Mataram" : "Base: Mataram City"}</span>
            </div>
          </div>

          {/* Main Split: Left Interactive SVG Map + Right Pure Destination Photo Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* LEFT: Interactive Map of Lombok */}
            <div
              onMouseLeave={() => setHoveredId(null)}
              className="relative flex min-h-[340px] items-center justify-center border-b border-white/10 bg-[#080d1a] p-4 sm:min-h-[460px] sm:p-6 lg:col-span-7 lg:border-b-0 lg:border-r"
            >
              {/* Top-Left Live Hovered Region Pill */}
              <div className="pointer-events-none absolute left-4 top-4 z-10 sm:left-6 sm:top-5">
                <div className="inline-flex flex-wrap items-center gap-2 rounded-xl border border-white/15 bg-navy/90 px-3.5 py-2 text-xs backdrop-blur-md shadow-lg">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: activeRegion.color }}
                  />
                  <span className="font-semibold text-white">{activeRegion.name[locale]}</span>
                  <span className="hidden text-slate-400 sm:inline">
                    · {activeRegion.topSpot[locale]}
                  </span>
                </div>
              </div>

              {/* Official Lombok 5-Regency + 3 Gili SVG */}
              <svg
                viewBox="0 0 640 560"
                role="img"
                aria-label="Interactive map of Lombok Island regions"
                className="h-auto w-full max-w-[540px] select-none"
              >
                <circle
                  cx="330"
                  cy="285"
                  r="250"
                  fill="none"
                  stroke="rgba(255,255,255,0.04)"
                  strokeDasharray="4 6"
                />

                {LOMBOK_REGIONS.map((region) => {
                  const isActive = activeRegionId === region.id;
                  const isDimmed = hoveredId !== null && hoveredId !== region.id;

                  return (
                    <g
                      key={region.id}
                      onMouseEnter={() => {
                        setHoveredId(region.id);
                        setSelectedId(region.id);
                      }}
                      onClick={() => setSelectedId(region.id)}
                      className="cursor-pointer transition-opacity duration-300"
                      style={{ opacity: isDimmed ? 0.28 : 1 }}
                    >
                      <path
                        d={region.path}
                        fill={region.color}
                        stroke={isActive ? "#ffffff" : "#080d1a"}
                        strokeWidth={isActive ? 2.4 : 1.6}
                        strokeLinejoin="round"
                        className="transition-all duration-300"
                      />

                      {region.id === "lombok-utara" &&
                        GILI_ISLANDS.map((gili) => (
                          <ellipse
                            key={gili.name}
                            cx={gili.cx}
                            cy={gili.cy}
                            rx={gili.rx}
                            ry={gili.ry}
                            fill={region.color}
                            stroke={isActive ? "#ffffff" : "#080d1a"}
                            strokeWidth={isActive ? 1.8 : 1.2}
                            className="transition-all duration-300"
                          />
                        ))}

                      {region.calloutTo && (
                        <>
                          <line
                            x1={region.labelPos.x + 34}
                            y1={region.labelPos.y}
                            x2={region.calloutTo.x}
                            y2={region.calloutTo.y}
                            stroke="rgba(255,255,255,0.65)"
                            strokeWidth={1.2}
                            strokeDasharray="3 3"
                          />
                          <circle
                            cx={region.calloutTo.x}
                            cy={region.calloutTo.y}
                            r={4}
                            fill="#ffffff"
                            stroke="#0b1120"
                            strokeWidth={1.5}
                          />
                        </>
                      )}

                      <text
                        x={region.labelPos.x}
                        y={region.labelPos.y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="pointer-events-none fill-white text-[13px] font-semibold tracking-tight"
                        style={{ textShadow: "0 1px 6px rgba(0,0,0,0.75)" }}
                      >
                        {region.shortLabel}
                      </text>
                    </g>
                  );
                })}

                <text
                  x="184"
                  y="118"
                  textAnchor="middle"
                  className="pointer-events-none fill-slate-300 text-[11px] font-medium"
                >
                  3 Gili
                </text>

                <g className="pointer-events-none opacity-80">
                  <circle cx="323" cy="404" r="3" fill="#ffffff" />
                  <text
                    x="323"
                    y="420"
                    textAnchor="middle"
                    className="fill-white/90 text-[10px] font-medium"
                    style={{ textShadow: "0 1px 4px rgba(0,0,0,0.8)" }}
                  >
                    Bandara BIZAM
                  </text>
                  <polygon points="439,166 433,178 445,178" fill="#ffffff" />
                  <text
                    x="439"
                    y="191"
                    textAnchor="middle"
                    className="fill-white/90 text-[10px] font-medium"
                    style={{ textShadow: "0 1px 4px rgba(0,0,0,0.8)" }}
                  >
                    Gn. Rinjani
                  </text>
                </g>
              </svg>

              <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[11px] text-slate-400 sm:bottom-4 sm:left-6 sm:right-6">
                <span className="hidden sm:inline">
                  {locale === "id"
                    ? "Arahkan kursor ke wilayah peta"
                    : "Hover any region on the map"}
                </span>
                <span className="inline sm:hidden">
                  {locale === "id" ? "Ketuk wilayah di peta" : "Tap any region on the map"}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-400">
                  <Plane className="h-3 w-3 text-periwinkle" />
                  BIZAM · Mataram
                </span>
              </div>
            </div>

            {/* RIGHT: Full-Height Destination Photo Showcase Only */}
            <div className="p-4 sm:p-6 lg:col-span-5">
              <div className="relative h-[340px] w-full overflow-hidden rounded-2xl bg-slate-900 ring-1 ring-white/15 sm:h-[420px] lg:h-full lg:min-h-[460px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeRegion.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={activeRegion.image}
                      alt={`${activeRegion.name[locale]} - ${activeRegion.topSpot[locale]}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 440px"
                      className="object-cover"
                    />

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0b1120]/95 via-[#0b1120]/30 to-[#0b1120]/10"
                    />

                    {/* Top Spot Count Pill */}
                    <div className="absolute left-4 top-4">
                      <span className="inline-flex items-center gap-2 rounded-full bg-navy/70 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/20 backdrop-blur-md">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: activeRegion.color }}
                        />
                        <span>{activeRegion.spotCount} spot wisata</span>
                      </span>
                    </div>

                    {/* Bottom Info & Action Overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                        {activeRegion.name[locale]}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-white/80 sm:text-sm">
                        {activeRegion.description[locale]}
                      </p>

                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {activeRegion.spots[locale].map((spot) => (
                          <span
                            key={spot}
                            className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md"
                          >
                            {spot}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRegionAction(activeRegion)}
                        className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-semibold text-navy shadow-md transition-all hover:bg-slate-100 active:scale-[0.98] sm:text-sm"
                      >
                        <span>
                          {activeRegion.linkedTourId
                            ? locale === "id"
                              ? "Lihat Paket Wilayah Ini"
                              : "View Region Package"
                            : locale === "id"
                              ? "Atur Trip ke Wilayah Ini"
                              : "Plan Trip to This Area"}
                        </span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
