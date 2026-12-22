"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface InteractiveHoverLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  text: string;
  mobileText?: string;
  /** Visual mode matching Navbar state (over dark/photo hero vs scrolled white glass bar) */
  tone?: "hero" | "scrolled";
}

const InteractiveHoverLink = React.forwardRef<HTMLAnchorElement, InteractiveHoverLinkProps>(
  ({ text, mobileText, tone = "scrolled", className, ...props }, ref) => {
    const isHero = tone === "hero";

    return (
      <a
        ref={ref}
        className={cn(
          "group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full border px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors duration-300 sm:px-5 sm:py-2",
          isHero
            ? "border-white/35 bg-navy/25 text-white backdrop-blur-md"
            : "border-navy bg-navy text-white shadow-xs",
          className,
        )}
        {...props}
      >
        {/* Expanding Circular Fill originating from the exact left dot position */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-white transition-all duration-500 ease-out group-hover:scale-[45] sm:left-5"
        />

        {/* Idle Content (spacer matching dot width + label gliding out on hover) */}
        <span className="relative z-10 flex items-center gap-2.5 transition-all duration-300 ease-out group-hover:translate-x-10 group-hover:opacity-0">
          <span aria-hidden="true" className="h-2 w-2 shrink-0" />
          <span className={mobileText ? "hidden sm:inline" : "inline"}>{text}</span>
          {mobileText && <span className="inline sm:hidden">{mobileText}</span>}
        </span>

        {/* Hover Content (inverted navy text + arrow gliding in cleanly) */}
        <span className="pointer-events-none absolute inset-0 z-10 flex -translate-x-8 items-center justify-center gap-1.5 text-navy opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100">
          <span className={mobileText ? "hidden sm:inline" : "inline"}>{text}</span>
          {mobileText && <span className="inline sm:hidden">{mobileText}</span>}
          <ArrowRight className="h-3.5 w-3.5 shrink-0" />
        </span>
      </a>
    );
  },
);
InteractiveHoverLink.displayName = "InteractiveHoverLink";

export { InteractiveHoverLink };
