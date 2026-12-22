"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { buildCustomTripUrl } from "@/lib/whatsapp";
import { logTripInquiry } from "@/services/travelService";
import type { FleetVehicle, TourPackage } from "@/types/travel";

interface TripBuilderModalProps {
  open: boolean;
  initialDestinations?: string[];
  tours: TourPackage[];
  vehicles: FleetVehicle[];
  onClose: () => void;
}

export function TripBuilderModal({
  open,
  initialDestinations,
  tours,
  vehicles,
  onClose,
}: TripBuilderModalProps) {
  const { locale, t } = useLocale();
  const [name, setName] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [guests, setGuests] = useState(2);
  const [durationDays, setDurationDays] = useState(3);
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>([]);
  const [preferredFleet, setPreferredFleet] = useState(vehicles[1]?.name ?? "Innova Reborn / Zenix");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (open && initialDestinations && initialDestinations.length > 0) {
      setSelectedDestinations(initialDestinations);
    }
  }, [open, initialDestinations]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  const toggleDestination = (label: string) => {
    setSelectedDestinations((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label],
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      locale,
      name,
      travelDate,
      guests,
      durationDays,
      selectedDestinations,
      preferredFleet,
      notes,
    };

    void logTripInquiry(payload);
    const waUrl = buildCustomTripUrl(payload);
    window.open(waUrl, "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="trip-builder-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy/65 backdrop-blur-sm"
          />

          {/* Mobile Bottom Sheet -> Desktop Centered Modal */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            className="relative z-10 flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[28px] bg-white shadow-2xl sm:rounded-[28px]"
          >
            {/* Mobile Drag Handle */}
            <div className="flex justify-center pt-2.5 pb-1 sm:hidden">
              <span className="h-1 w-10 rounded-full bg-slate-300" />
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={t.tripBuilder.close}
              className="absolute right-4 top-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-surface text-slate-600 transition-colors hover:bg-slate-200 hover:text-navy sm:right-5 sm:top-5"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
              {/* Scrollable Form Body */}
              <div className="overflow-y-auto px-5 pt-4 pb-5 sm:px-8 sm:pt-7 sm:pb-6">
                <span className="inline-block rounded-full bg-surface px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-slate-600 uppercase sm:px-4 sm:text-[11px]">
                  {t.tripBuilder.badge}
                </span>
                <h3
                  id="trip-builder-title"
                  className="mt-2.5 pr-8 text-xl font-semibold tracking-tight text-navy sm:mt-3 sm:text-3xl"
                >
                  {t.tripBuilder.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 sm:mt-2 sm:text-sm">
                  {t.tripBuilder.subtitle}
                </p>

                <div className="mt-5 space-y-4 sm:mt-6 sm:space-y-5">
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        {t.tripBuilder.nameLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.tripBuilder.namePlaceholder}
                        className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-surface/60 px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-navy focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        {t.tripBuilder.dateLabel}
                      </label>
                      <input
                        type="date"
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-surface/60 px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-navy focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        {t.tripBuilder.guestsLabel}
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={50}
                        value={guests}
                        onChange={(e) => setGuests(Math.max(1, Number(e.target.value)))}
                        className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-surface/60 px-4 py-3 text-sm font-semibold tabular-nums text-navy outline-none focus:border-navy focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        {t.tripBuilder.durationLabel} ({t.tripBuilder.durationUnit})
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={14}
                        value={durationDays}
                        onChange={(e) => setDurationDays(Math.max(1, Number(e.target.value)))}
                        className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-surface/60 px-4 py-3 text-sm font-semibold tabular-nums text-navy outline-none focus:border-navy focus:bg-white"
                      />
                    </div>
                  </div>

                  {/* Destination Chips */}
                  <div>
                    <span className="block text-xs font-semibold text-slate-700">
                      {t.tripBuilder.destinationsLabel}
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {tours.map((tour) => {
                        const label = tour.title[locale];
                        const selected = selectedDestinations.includes(label);
                        return (
                          <button
                            key={tour.id}
                            type="button"
                            onClick={() => toggleDestination(label)}
                            className={`cursor-pointer rounded-full px-3.5 py-2 text-xs font-medium transition-all ${
                              selected
                                ? "bg-navy text-white shadow-sm"
                                : "bg-surface text-slate-700 hover:bg-slate-200/80"
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Fleet Selector */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      {t.tripBuilder.fleetLabel}
                    </label>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {vehicles.map((v) => {
                        const active = preferredFleet === v.name;
                        return (
                          <button
                            key={v.id}
                            type="button"
                            onClick={() => setPreferredFleet(v.name)}
                            className={`cursor-pointer rounded-2xl border px-3 py-2.5 text-left text-xs font-medium transition-all sm:px-3.5 ${
                              active
                                ? "border-navy bg-navy text-white"
                                : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                            }`}
                          >
                            <div className="truncate font-semibold">{v.name}</div>
                            <div className={active ? "text-white/75" : "text-slate-500"}>
                              {v.seats} {t.fleetSection.seatsUnit}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      {t.tripBuilder.notesLabel}
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.tripBuilder.notesPlaceholder}
                      className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-surface/60 px-4 py-3 text-sm text-navy outline-none focus:border-navy focus:bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* Sticky Bottom Submit Bar for Easy Mobile Thumb Reach */}
              <div className="border-t border-slate-100 bg-white px-5 py-4 sm:px-8 sm:py-5">
                <button
                  type="submit"
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-navy py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-slate-800 active:scale-[0.98] sm:py-4"
                >
                  <MessageCircle className="h-4.5 w-4.5 text-emerald-400" />
                  <span>{t.tripBuilder.submitWa}</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
