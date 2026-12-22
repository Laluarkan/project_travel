"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface HoverDriveRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Initial editorial information displayed before cursor hover / button tap */
  initialContent: React.ReactNode;
  /** Transformed content (e.g. destination picker & CTA) revealed in the car's wake */
  revealedContent: React.ReactNode;
  /** Top-down or profile vehicle image facing right */
  vehicleImageUrl: string;
  vehicleImageAlt?: string;
  /** Duration in seconds for the car to drive completely across (default 2.2s) */
  driveDuration?: number;
  /** Optional callback when state switches */
  onRevealChange?: (revealed: boolean) => void;
  /** Desktop-only hover hint shown at bottom in initial state */
  hoverHint?: React.ReactNode;
  /** Mobile-only button label that explicitly triggers the car animation */
  mobileTriggerLabel?: string;
  /** Reset label shown in revealed state */
  resetLabel?: string;
}

const DRIVE_EASE: [number, number, number, number] = [0.35, 0.05, 0.25, 1];

const HoverDriveReveal = React.forwardRef<HTMLDivElement, HoverDriveRevealProps>(
  (
    {
      initialContent,
      revealedContent,
      vehicleImageUrl,
      vehicleImageAlt = "Lombok Trails private car driving across",
      driveDuration = 2.2,
      onRevealChange,
      hoverHint,
      mobileTriggerLabel = "Pilih Destinasi Sendiri",
      resetLabel = "Reset",
      className,
      ...props
    },
    ref,
  ) => {
    const [revealed, setRevealed] = React.useState(false);
    const [driveKey, setDriveKey] = React.useState(0);
    const [isDriving, setIsDriving] = React.useState(false);
    const finishTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

    const clearTimer = React.useCallback(() => {
      if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
    }, []);

    React.useEffect(() => clearTimer, [clearTimer]);

    const triggerDriveReveal = React.useCallback(() => {
      if (revealed || isDriving) return;
      clearTimer();
      setIsDriving(true);
      setDriveKey((prev) => prev + 1);
      setRevealed(true);
      onRevealChange?.(true);

      finishTimerRef.current = setTimeout(() => {
        setIsDriving(false);
      }, driveDuration * 1000 + 80);
    }, [clearTimer, driveDuration, isDriving, onRevealChange, revealed]);

    const handleReset = React.useCallback(() => {
      clearTimer();
      setIsDriving(false);
      setRevealed(false);
      onRevealChange?.(false);
    }, [clearTimer, onRevealChange]);

    // Trigger automatically on hover ONLY for desktop mouse pointers; mobile requires button press
    const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "mouse" && window.matchMedia("(min-width: 768px)").matches) {
        triggerDriveReveal();
      }
    };

    const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "mouse" && window.matchMedia("(min-width: 768px)").matches) {
        handleReset();
      }
    };

    return (
      <div
        ref={ref}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        className={cn(
          "group relative overflow-hidden rounded-[26px] border border-slate-900/[0.06] bg-surface shadow-[0_14px_40px_rgba(11,17,32,0.08)] transition-shadow duration-500 hover:shadow-[0_24px_60px_rgba(11,17,32,0.18)] sm:rounded-[32px]",
          className,
        )}
        {...props}
      >
        {/* LAYER 1 (Base): Initial Editorial Information */}
        <div className="relative z-10 flex min-h-[295px] flex-col items-center justify-center px-5 py-8 text-center text-navy sm:min-h-[315px] sm:px-10 sm:py-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 border-t border-dashed border-slate-900/[0.08]"
          />
          <div className="relative z-10 flex w-full max-w-3xl flex-col items-center">
            {initialContent}

            {/* Desktop Hover Hint */}
            {hoverHint && <div className="mt-5 hidden md:block">{hoverHint}</div>}

            {/* Mobile Explicit Trigger Button */}
            <div className="mt-5 md:hidden">
              <Button
                size="lg"
                onClick={triggerDriveReveal}
                className="h-11 bg-navy px-6 text-xs font-semibold text-white shadow-md hover:bg-slate-800"
              >
                <span>{mobileTriggerLabel}</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* LAYER 2 (Wipe Curtain): Midnight Navy + Destination Selector Revealed Right Behind the Car */}
        <motion.div
          initial={false}
          animate={{
            clipPath: revealed ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
          }}
          transition={
            revealed
              ? {
                  duration: driveDuration * 0.72,
                  delay: driveDuration * 0.1,
                  ease: DRIVE_EASE,
                }
              : { duration: 0.4, ease: "easeOut" }
          }
          className={cn(
            "absolute inset-0 z-20 flex flex-col items-center justify-center bg-navy px-5 py-8 text-center text-white sm:px-10 sm:py-9",
            revealed ? "pointer-events-auto" : "pointer-events-none",
          )}
        >
          {/* Subtle Road Line & Soft Accent Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 border-t border-dashed border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-accent/20 blur-3xl"
          />

          <div className="relative z-10 w-full max-w-3xl">{revealedContent}</div>

          {/* Compact Reset Pill */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleReset();
            }}
            className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-white/75 ring-1 ring-white/15 transition-colors hover:bg-white/20 hover:text-white md:absolute md:right-5 md:top-5 md:mt-0"
          >
            <span>↺ {resetLabel}</span>
          </button>
        </motion.div>

        {/* LAYER 3 (Car): Slowly Glides Left -> Right Directly on the Wipe Leading Edge */}
        <AnimatePresence>
          {isDriving && (
            <motion.div
              key={driveKey}
              initial={{ left: "-42%" }}
              animate={{ left: "112%" }}
              exit={{ opacity: 0 }}
              transition={{ duration: driveDuration, ease: DRIVE_EASE }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 z-30 flex items-center"
            >
              <div className="relative flex items-center">
                {/* Soft Headlight / Wake Glow */}
                <div className="h-28 w-28 -mr-14 rounded-full bg-gradient-to-r from-transparent via-accent/25 to-periwinkle/35 blur-2xl sm:h-40 sm:w-44" />
                <img
                  src={vehicleImageUrl}
                  alt={vehicleImageAlt}
                  className="h-32 w-auto max-w-none select-none drop-shadow-[0_18px_24px_rgba(11,17,32,0.5)] sm:h-48 md:h-56"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  },
);

HoverDriveReveal.displayName = "HoverDriveReveal";

export { HoverDriveReveal, HoverDriveReveal as ScrollFlyIn };
