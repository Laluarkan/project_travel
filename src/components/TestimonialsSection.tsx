"use client";

import { useMemo } from "react";
import { EditorialTestimonial } from "@/components/ui/editorial-testimonial";
import { useLocale } from "@/context/LocaleContext";
import type { TestimonialItem } from "@/types/travel";

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const { locale } = useLocale();

  const slides = useMemo(
    () =>
      testimonials.map((item) => ({
        id: item.id,
        quote: item.quote[locale],
        author: item.author,
        role: item.role[locale],
        company: item.trip[locale],
        avatar: item.avatar,
      })),
    [locale, testimonials],
  );

  return (
    <section
      id="testimonials"
      aria-label={locale === "id" ? "Testimoni Tamu" : "Traveler Reviews"}
      className="scroll-mt-24 border-t border-slate-100 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-10 sm:mb-12">
          <span className="inline-block rounded-full bg-surface px-4 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-slate-600 uppercase sm:px-5 sm:py-2 sm:text-[11px]">
            {locale === "id" ? "KATA TAMU KAMI" : "TRAVELER REVIEWS"}
          </span>
        </div>

        <EditorialTestimonial
          items={slides}
          prevAriaLabel={locale === "id" ? "Testimoni sebelumnya" : "Previous review"}
          nextAriaLabel={locale === "id" ? "Testimoni berikutnya" : "Next review"}
        />
      </div>
    </section>
  );
}
