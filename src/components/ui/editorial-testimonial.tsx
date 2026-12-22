"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface EditorialTestimonialSlide {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}

export interface EditorialTestimonialProps {
  items: EditorialTestimonialSlide[];
  prevAriaLabel?: string;
  nextAriaLabel?: string;
  className?: string;
}

export function EditorialTestimonial({
  items,
  prevAriaLabel = "Previous testimonial",
  nextAriaLabel = "Next testimonial",
  className,
}: EditorialTestimonialProps) {
  const [active, setActive] = React.useState(0);
  const total = items.length;
  const current = items[active];

  const handlePrev = () => setActive((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActive((prev) => (prev + 1) % total);

  if (!current) return null;

  const formatIdx = (n: number) => String(n + 1).padStart(2, "0");

  return (
    <div className={cn("mx-auto w-full max-w-4xl", className)}>
      {/* Main Editorial Row: Giant Light Index Number + Quote & Author */}
      <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-12 sm:gap-8">
        {/* Giant Minimalist Index Number (01, 02, 03) */}
        <div className="sm:col-span-3">
          <AnimatePresence mode="wait">
            <motion.span
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="block text-6xl font-extralight tracking-tighter tabular-nums text-slate-200 select-none sm:text-8xl lg:text-[6.75rem] leading-none"
            >
              {formatIdx(active)}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Editorial Quote + Author */}
        <div className="min-h-[210px] sm:col-span-9 sm:min-h-[230px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <blockquote className="text-xl font-normal leading-[1.42] tracking-tight text-navy sm:text-3xl sm:leading-[1.35]">
                {current.quote}
              </blockquote>

              <div className="mt-7 flex items-center gap-3.5 sm:mt-9 sm:gap-4">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-surface ring-1 ring-slate-200">
                  <Image
                    src={current.avatar}
                    alt={current.author}
                    fill
                    sizes="48px"
                    className="object-cover grayscale-[20%]"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-navy sm:text-base">
                    {current.author}
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-slate-500 sm:text-sm">
                    <span>{current.role}</span>
                    <span className="text-slate-300">/</span>
                    <span className="text-slate-600">{current.company}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Editorial Control Bar: Progress Dashes + Counter | Prev/Next Arrows */}
      <div className="mt-10 flex items-center justify-between border-t border-slate-100 pt-6 sm:mt-14">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {items.map((item, idx) => {
              const isCurrent = idx === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`${formatIdx(idx)} — ${item.author}`}
                  className="cursor-pointer py-2 focus-visible:outline-none"
                >
                  <span
                    className={cn(
                      "block h-[2px] rounded-full transition-all duration-300",
                      isCurrent ? "w-9 bg-navy" : "w-5 bg-slate-200 hover:bg-slate-400",
                    )}
                  />
                </button>
              );
            })}
          </div>
          <span className="font-mono text-xs tabular-nums text-slate-400">
            {formatIdx(active)} / {formatIdx(total - 1)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label={prevAriaLabel}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-all duration-200 hover:border-navy hover:text-navy active:scale-95"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label={nextAriaLabel}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-surface text-navy ring-1 ring-slate-200/80 transition-all duration-200 hover:bg-navy hover:text-white hover:ring-navy active:scale-95"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
