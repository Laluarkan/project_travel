"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/context/LocaleContext";
import type { SiteMetric } from "@/types/travel";

interface MetricsStripProps {
  metrics: SiteMetric[];
}

export function MetricsStrip({ metrics }: MetricsStripProps) {
  const { locale, t } = useLocale();

  return (
    <section
      aria-label={t.metricsSection.heading}
      className="border-t border-slate-100 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Left-Aligned Header Matching Reference Layout */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <h2 className="text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            {t.metricsSection.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {t.metricsSection.subtitle}
          </p>
        </motion.div>

        {/* 4-Column Left-Aligned Travel Business Metrics */}
        <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 sm:mt-14 lg:grid-cols-4 lg:gap-x-12">
          {metrics.map((metric, idx) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="flex flex-col items-start text-left"
            >
              <div className="text-3xl font-bold tracking-tight tabular-nums text-navy sm:text-4xl">
                {metric.value}
              </div>
              <div className="mt-1.5 text-xs font-medium text-slate-500 sm:text-sm">
                {metric.label[locale]}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
