"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageCircle, X } from "lucide-react";
import { InteractiveHoverLink } from "@/components/ui/interactive-hover-button";
import { useLocale } from "@/context/LocaleContext";
import { SITE_CONFIG } from "@/lib/config";
import { buildGeneralInquiryUrl } from "@/lib/whatsapp";

type SectionId = "home" | "tours" | "map" | "experiences" | "fleet" | "contact";

export function Navbar() {
  const { locale, setLocale, t } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [hoveredNav, setHoveredNav] = useState<SectionId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: SectionId; label: string; badge?: string }[] = [
    { id: "home", label: t.nav.home },
    { id: "tours", label: t.nav.tours, badge: t.nav.toursBadge },
    { id: "map", label: t.nav.map },
    { id: "experiences", label: t.nav.experiences },
    { id: "fleet", label: t.nav.fleet },
    { id: "contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 48);

      const sections: SectionId[] = ["home", "tours", "map", "experiences", "fleet", "contact"];
      const offset = y + window.innerHeight * 0.35;

      let current: SectionId = "home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offset) {
          current = id;
        }
      }
      if (window.innerHeight + y >= document.body.offsetHeight - 80) {
        current = "contact";
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentIndicator = hoveredNav ?? activeSection;
  const waHref = buildGeneralInquiryUrl(locale);

  const handleNavClick = (id: SectionId) => {
    setMobileOpen(false);
    setActiveSection(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 transition-all duration-500">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex items-center justify-between gap-2 transition-all duration-500 ${
          scrolled
            ? "max-w-6xl rounded-full bg-white/90 px-3.5 py-2 text-slate-900 shadow-[0_10px_36px_rgba(11,17,32,0.10)] ring-1 ring-slate-900/[0.06] backdrop-blur-xl sm:px-6 sm:py-2.5"
            : "max-w-7xl rounded-full bg-navy/20 px-3 py-2 text-white ring-1 ring-white/15 backdrop-blur-md sm:bg-transparent sm:px-4 sm:py-2.5 sm:ring-0 sm:backdrop-blur-none"
        }`}
      >
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={() => handleNavClick("home")}
          className="flex items-center gap-2 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-full px-1 py-0.5 sm:gap-2.5"
        >
          <svg
            width="18"
            height="16"
            viewBox="0 0 24 20"
            fill="none"
            aria-hidden="true"
            className="sm:w-5 sm:h-[18px] transition-transform duration-300 group-hover:scale-105"
          >
            <path d="M10.5 2L1 18H20L10.5 2Z" fill="currentColor" />
            <path d="M16.5 7.5L11.5 18H23L16.5 7.5Z" fill="currentColor" fillOpacity="0.55" />
          </svg>
          <span className="text-sm font-semibold tracking-tight sm:text-base">
            {SITE_CONFIG.brandName}
          </span>
        </a>

        {/* Desktop Center Navigation with Sliding Dark Pill */}
        <ul
          className="hidden lg:flex items-center gap-1"
          onMouseLeave={() => setHoveredNav(null)}
        >
          {navItems.map((item) => {
            const isHighlighted = scrolled && currentIndicator === item.id;
            const isTopActive = !scrolled && activeSection === item.id;

            return (
              <li key={item.id} className="relative">
                <a
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  onMouseEnter={() => setHoveredNav(item.id)}
                  className={`relative z-10 flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    isHighlighted
                      ? "text-white"
                      : scrolled
                        ? "text-slate-700 hover:text-slate-950"
                        : isTopActive
                          ? "text-white"
                          : "text-white/85 hover:text-white"
                  }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="nav-sliding-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-navy shadow-sm"
                    />
                  )}
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tracking-wider uppercase transition-colors ${
                        isHighlighted
                          ? "bg-accent text-white"
                          : scrolled
                            ? "bg-navy text-white"
                            : "bg-navy/90 text-white"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Side: Language Switcher (ID | EN) + WhatsApp CTA (Mobile-first responsive) */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Sleek Pill Language Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className={`relative inline-flex items-center rounded-full p-0.5 text-[11px] sm:text-xs font-semibold transition-colors ${
              scrolled
                ? "bg-slate-100 ring-1 ring-slate-200/80"
                : "bg-white/15 ring-1 ring-white/25 backdrop-blur-md"
            }`}
          >
            {(["id", "en"] as const).map((lang) => {
              const active = locale === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLocale(lang)}
                  aria-pressed={active}
                  className={`relative z-10 cursor-pointer rounded-full px-2 py-1 sm:px-2.5 uppercase tracking-wide transition-colors duration-200 ${
                    active
                      ? scrolled
                        ? "text-white"
                        : "text-navy"
                      : scrolled
                        ? "text-slate-600 hover:text-slate-900"
                        : "text-white/85 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="locale-pill"
                      transition={{ type: "spring", stiffness: 480, damping: 34 }}
                      className={`absolute inset-0 -z-10 rounded-full ${
                        scrolled ? "bg-navy" : "bg-white"
                      }`}
                    />
                  )}
                  {lang}
                </button>
              );
            })}
          </div>

          {/* Mobile: Original Clean Pill with WhatsApp Logo + "WhatsApp" Text */}
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.nav.waCta}
            className={`inline-flex sm:hidden items-center gap-1.5 rounded-full pl-1.5 pr-3 py-1 text-[11px] font-semibold tracking-wide transition-colors ${
              scrolled
                ? "bg-navy text-white shadow-xs"
                : "bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-md"
            }`}
          >
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full ${
                scrolled
                  ? "bg-emerald-500/20 text-emerald-400"
                  : "border border-white/50 text-white"
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" />
            </span>
            <span>{t.nav.waCta}</span>
          </a>

          {/* Desktop: Interactive Dot-Expand Hover CTA with Full "WhatsApp" Label */}
          <InteractiveHoverLink
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.nav.waCta}
            text={t.nav.waCta}
            tone={scrolled ? "scrolled" : "hero"}
            className="hidden sm:inline-flex"
          />

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            className={`inline-flex lg:hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors ${
              scrolled
                ? "bg-slate-100 text-slate-900 hover:bg-slate-200"
                : "bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-md"
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2.5 max-w-md rounded-3xl bg-white/95 p-3.5 text-slate-900 shadow-2xl ring-1 ring-slate-900/10 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? "bg-navy text-white"
                      : "text-slate-700 active:bg-slate-100"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold text-white uppercase">
                      {item.badge}
                    </span>
                  )}
                </a>
              ))}
            </div>
            <div className="mt-3 border-t border-slate-100 pt-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-navy px-4 py-3.5 text-sm font-semibold text-white transition-colors active:bg-slate-800"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                <span>{t.footer.ctaButton}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
