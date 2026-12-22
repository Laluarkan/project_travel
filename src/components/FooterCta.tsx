"use client";

import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { SITE_CONFIG } from "@/lib/config";
import { buildGeneralInquiryUrl } from "@/lib/whatsapp";

export function FooterCta() {
  const { locale, t } = useLocale();
  const waHref = buildGeneralInquiryUrl(locale);

  return (
    <footer id="contact" className="bg-navy text-white">
      {/* Extra bottom padding on mobile so the floating quick-action dock never overlaps footer content */}
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-24 sm:px-6 sm:py-20">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          {/* Left Headline & White Pill CTA */}
          <div className="max-w-xl">
            <h2 className="text-[2rem] leading-[1.12] font-semibold tracking-tight text-white sm:text-5xl">
              <span>{t.footer.headingStart} </span>
              <span className="font-editorial font-normal text-periwinkle">
                {t.footer.headingItalic}
              </span>
            </h2>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-white px-7 py-4 text-sm font-semibold text-navy shadow-lg transition-all duration-200 hover:bg-slate-100 active:scale-[0.98] sm:w-auto sm:hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4.5 w-4.5 text-emerald-600" />
                <span>{t.footer.ctaButton}</span>
                <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white/[0.08] px-5 py-4 text-sm font-medium text-white/90 ring-1 ring-white/15 transition-colors hover:bg-white/[0.14] sm:w-auto"
              >
                <Mail className="h-4 w-4 text-periwinkle" />
                <span>{SITE_CONFIG.email}</span>
              </a>
            </div>

            <p className="mt-4 text-xs text-slate-400">{t.footer.subNote}</p>
          </div>

          {/* Right Mataram Base Info */}
          <div className="flex flex-col gap-2 text-left text-xs text-slate-400 lg:items-end lg:text-right">
            <p className="font-medium text-slate-300">{t.footer.creditLine}</p>
            <p className="inline-flex items-start gap-1.5 text-slate-400 lg:items-center">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-periwinkle lg:mt-0" />
              <span>{SITE_CONFIG.address[locale]}</span>
            </p>
            <p className="text-slate-500">{SITE_CONFIG.regions}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-500 sm:mt-12 sm:flex-row sm:items-center sm:gap-3">
          <span>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. {t.footer.copyright}
          </span>
          <span>Mataram, Lombok · {SITE_CONFIG.phoneDisplay}</span>
        </div>
      </div>
    </footer>
  );
}
