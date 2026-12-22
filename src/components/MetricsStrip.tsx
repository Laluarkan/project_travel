"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/context/LocaleContext";
import type { SiteMetric } from "@/types/travel";

interface MetricsStripProps {
  metrics: SiteMetric[];
}

export function MetricsStrip({ metrics }: MetricsStripProps) {
  const { locale } = useLocale();

  return (
    <section aria-label="Lombok travel highlights" className="bg-white py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
          {metrics.map((metric, idx) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="flex flex-col items-center rounded-2xl bg-surface/75 px-3 py-5 text-center sm:rounded-none sm:bg-transparent sm:p-0"
            >
              <div className="text-[1.85rem] font-semibold tracking-tight tabular-nums text-navy sm:text-5xl">
                {metric.value}
              </div>
              <div className="mt-1.5 text-[11px] font-medium text-slate-500 sm:mt-2.5 sm:text-sm">
                {metric.label[locale]}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
