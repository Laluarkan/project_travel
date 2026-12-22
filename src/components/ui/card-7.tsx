"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface TravelCardProps extends React.HTMLAttributes<HTMLDivElement> {
  imageUrl: string;
  imageAlt: string;
  logo?: React.ReactNode;
  badge?: string;
  title: string;
  location: string;
  overview: string;
  overviewLabel?: string;
  price?: number;
  priceDisplay?: string;
  pricePeriod: string;
  ctaLabel?: string;
  onBookNow: () => void;
}

const TravelCard = React.forwardRef<HTMLDivElement, TravelCardProps>(
  (
    {
      className,
      imageUrl,
      imageAlt,
      logo,
      badge,
      title,
      location,
      overview,
      overviewLabel = "OVERVIEW",
      price,
      priceDisplay,
      pricePeriod,
      ctaLabel = "Book Now",
      onBookNow,
      ...props
    },
    ref,
  ) => {
    const formattedPrice = priceDisplay ?? (price !== undefined ? `$${price}` : "");

    return (
      <div
        ref={ref}
        className={cn(
          "group relative w-full max-w-sm overflow-hidden rounded-[26px] border border-white/15 bg-navy shadow-[0_20px_50px_rgba(11,17,32,0.18)]",
          "transition-all duration-300 ease-in-out hover:shadow-[0_28px_65px_rgba(11,17,32,0.28)] md:hover:-translate-y-1.5",
          className,
        )}
        {...props}
      >
        {/* Background Image with Smooth Hover Zoom */}
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 84vw, 370px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {/* Cohesive Midnight Navy Gradient Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1120]/95 via-[#0b1120]/50 to-[#0b1120]/15 transition-opacity duration-500 group-hover:from-[#0b1120]/98"
        />

        {/* Content Container */}
        <div className="relative z-10 flex h-full flex-col justify-between p-5 text-white sm:p-6">
          {/* Top Section: Circular Frosted Logo Badge + Optional Duration Pill */}
          <div className="flex items-start justify-between gap-3">
            {logo ? (
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-[#0b1120]/30 text-white backdrop-blur-md transition-colors duration-300 group-hover:border-periwinkle/60 group-hover:bg-[#0b1120]/50 sm:h-12 sm:w-12">
                {logo}
              </div>
            ) : (
              <div />
            )}

            {badge && (
              <span className="rounded-full border border-white/25 bg-[#0b1120]/45 px-3 py-1 text-[11px] font-semibold tracking-wide text-white/95 backdrop-blur-md">
                {badge}
              </span>
            )}
          </div>

          {/* Middle & Bottom Section: Always visible on Mobile, Slides up cleanly on Desktop Hover */}
          <div className="relative mt-auto">
            {/* Title, Location & Overview Block */}
            <div className="space-y-3 pb-20 transition-transform duration-500 ease-out md:pb-1 md:group-hover:-translate-y-20">
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-white sm:text-[1.75rem] leading-tight">
                  {title}
                </h3>
                <p className="mt-1 text-xs font-medium text-periwinkle sm:text-sm">{location}</p>
              </div>

              <div>
                <h4 className="text-[10px] font-semibold tracking-[0.14em] text-white/85 uppercase sm:text-[11px]">
                  {overviewLabel}
                </h4>
                <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-white/75 sm:text-sm">
                  {overview}
                </p>
              </div>
            </div>

            {/* Bottom Price & Action Bar: Visible on Mobile, Smooth Slide-Up Reveal on Desktop Hover */}
            <div className="absolute inset-x-0 bottom-0 pt-3 opacity-100 transition-all duration-500 ease-out md:-bottom-24 md:opacity-0 md:group-hover:bottom-0 md:group-hover:opacity-100">
              <div className="flex items-end justify-between gap-3 border-t border-white/15 pt-3.5">
                <div className="min-w-0">
                  <span className="block text-2xl font-bold tracking-tight tabular-nums text-white sm:text-[1.65rem] leading-none">
                    {formattedPrice}
                  </span>
                  <span className="mt-1 block text-[11px] font-medium text-white/75">
                    {pricePeriod}
                  </span>
                </div>

                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    onBookNow();
                  }}
                  size="lg"
                  className="shrink-0 bg-white px-4 text-xs font-semibold text-navy shadow-md hover:bg-slate-100 sm:px-5 sm:text-sm"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight className="ml-1.5 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  },
);
TravelCard.displayName = "TravelCard";

export { TravelCard };
