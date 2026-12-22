"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarPlus, MessageCircle } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { buildGeneralInquiryUrl } from "@/lib/whatsapp";

interface MobileActionDockProps {
  onOpenTripBuilder: () => void;
}

export function MobileActionDock({ onOpenTripBuilder }: MobileActionDockProps) {
  const { locale, t } = useLocale();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.55);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 360, damping: 32 }}
          className="fixed inset-x-0 bottom-4 z-40 px-4 md:hidden"
        >
          <div className="mx-auto flex max-w-sm items-center gap-2 rounded-full bg-white/92 p-1.5 shadow-[0_12px_36px_rgba(11,17,32,0.18)] ring-1 ring-slate-900/10 backdrop-blur-xl">
            <button
              type="button"
              onClick={onOpenTripBuilder}
              className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-surface px-4 py-3 text-xs font-semibold text-navy transition-colors active:bg-slate-200"
            >
              <CalendarPlus className="h-4 w-4 text-accent" />
              <span>{t.hero.cta}</span>
            </button>
            <a
              href={buildGeneralInquiryUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-navy px-4 py-3 text-xs font-semibold text-white shadow-sm transition-colors active:bg-slate-800"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              <span>{t.nav.waCta}</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
