"use client";

import * as React from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";

export interface TunnelDestinationItem {
  id: string;
  src: string;
  title: string;
  subtitle?: string;
  price?: string;
  badge?: string;
  onClick?: () => void;
}

interface TunnelCardData {
  item: TunnelDestinationItem;
  angleCos: number;
  angleSin: number;
  radiusFactorX: number;
  radiusFactorY: number;
  rotationZ: number;
  index: number;
}

interface StageDimensions {
  width: number;
  height: number;
  isMobile: boolean;
}

export interface PerspectiveTunnelHeroProps {
  id?: string;
  items: TunnelDestinationItem[];
  backgroundImageUrl?: string;
  backgroundImageAlt?: string;
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  primaryAction?: React.ReactNode;
  secondaryActions?: React.ReactNode;
  scrollHint?: string;
  className?: string;
}

const PARALLAX_SPRING = { stiffness: 60, damping: 25, mass: 0.5 };

// Wide left-and-right perimeter angles so cards frame the central headline & Rinjani peak cleanly
const RING_SLOTS = [
  { deg: -158, rx: 0.41, ry: 0.3, rot: -6 },
  { deg: -22, rx: 0.41, ry: 0.3, rot: 6 },
  { deg: 152, rx: 0.4, ry: 0.31, rot: 5 },
  { deg: 28, rx: 0.4, ry: 0.31, rot: -5 },
  { deg: 174, rx: 0.43, ry: 0.22, rot: -4 },
  { deg: 6, rx: 0.43, ry: 0.22, rot: 4 },
];

function useCameraParallax(enabled: boolean) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, PARALLAX_SPRING);
  const y = useSpring(rawY, PARALLAX_SPRING);

  React.useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, rawX, rawY]);

  return { x, y };
}

interface TunnelCardProps {
  card: TunnelCardData;
  progress: MotionValue<number>;
  pointer: { x: MotionValue<number>; y: MotionValue<number> };
  total: number;
  stage: StageDimensions;
  reducedMotion: boolean;
}

function TunnelCard({
  card,
  progress,
  pointer,
  total,
  stage,
  reducedMotion,
}: TunnelCardProps) {
  const staggerSpan = 0.62;
  const start = (card.index / Math.max(1, total - 1)) * (1 - staggerSpan) - 0.14;
  const end = start + staggerSpan;

  const localProgress = useTransform(progress, [start, end], [0, 1]);

  const farZ = stage.isMobile ? -950 : -1350;
  const nearZ = stage.isMobile ? 320 : 480;
  const z = useTransform(localProgress, [0, 1], reducedMotion ? [-220, -220] : [farZ, nearZ]);

  const opacity = useTransform(
    localProgress,
    [0, 0.18, 0.82, 0.99],
    reducedMotion ? [0.85, 0.85, 0.85, 0.85] : [0, 1, 1, 0],
  );

  const cardWidth = stage.isMobile
    ? Math.max(118, Math.min(155, stage.width * 0.34))
    : Math.max(180, Math.min(245, stage.width * 0.17));

  const spreadX = stage.isMobile ? card.radiusFactorX * 1.06 : card.radiusFactorX;
  const spreadY = stage.isMobile ? card.radiusFactorY * 1.15 : card.radiusFactorY;
  const baseX = card.angleCos * (stage.width * spreadX);
  const baseY = card.angleSin * (stage.height * spreadY);
  const panStrength = stage.isMobile ? 12 : 34;

  const transform = useTransform([z, pointer.x, pointer.y], ([currZ, px, py]: number[]) => {
    const offsetX = baseX - px * panStrength;
    const offsetY = baseY - py * panStrength;
    return `translate3d(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px), ${currZ}px) rotateZ(${card.rotationZ}deg)`;
  });

  return (
    <motion.div
      style={{
        width: cardWidth,
        transform,
        opacity,
        zIndex: card.index + 5,
      }}
      className="pointer-events-auto absolute left-1/2 top-1/2 aspect-[3/4] will-change-transform select-none"
    >
      <button
        type="button"
        onClick={card.item.onClick}
        className="group relative block h-full w-full cursor-pointer overflow-hidden rounded-[22px] bg-navy text-left shadow-[0_24px_60px_rgba(11,17,32,0.38)] ring-1 ring-white/40 transition-all duration-300 hover:ring-white hover:shadow-[0_28px_70px_rgba(11,17,32,0.52)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <Image
          src={card.item.src}
          alt={card.item.title}
          fill
          sizes="(max-width: 768px) 160px, 250px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {/* Cohesive Midnight Navy Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1120]/90 via-[#0b1120]/25 to-transparent"
        />

        {/* Top Duration / Price Pill */}
        {(card.item.price || card.item.badge) && (
          <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-1.5">
            {card.item.badge && (
              <span className="rounded-full bg-[#0b1120]/65 px-2.5 py-0.5 text-[10px] font-semibold text-white/95 ring-1 ring-white/25 backdrop-blur-md">
                {card.item.badge}
              </span>
            )}
            {card.item.price && (
              <span className="ml-auto rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold tabular-nums text-navy shadow-xs">
                {card.item.price}
              </span>
            )}
          </div>
        )}

        {/* Bottom Destination Title & Region */}
        <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
          <div className="text-sm font-semibold tracking-tight text-white drop-shadow sm:text-base leading-tight">
            {card.item.title}
          </div>
          {card.item.subtitle && (
            <div className="mt-0.5 text-[11px] font-medium text-periwinkle sm:text-xs">
              {card.item.subtitle}
            </div>
          )}
        </div>
      </button>
    </motion.div>
  );
}

export function PerspectiveTunnelHero({
  id = "home",
  items,
  backgroundImageUrl,
  backgroundImageAlt = "Lombok landscape background",
  eyebrow,
  title,
  subtitle,
  primaryAction,
  secondaryActions,
  scrollHint,
  className,
}: PerspectiveTunnelHeroProps) {
  const runwayRef = React.useRef<HTMLElement>(null);
  const reduce = Boolean(useReducedMotion());

  const [stage, setStage] = React.useState<StageDimensions>({
    width: 1440,
    height: 900,
    isMobile: false,
  });

  React.useEffect(() => {
    const updateDimensions = () => {
      setStage({
        width: window.innerWidth,
        height: window.innerHeight,
        isMobile: window.innerWidth < 768,
      });
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    restDelta: 0.0005,
  });

  const tunnelCards = React.useMemo<TunnelCardData[]>(
    () =>
      items.map((item, i) => {
        const slot = RING_SLOTS[i % RING_SLOTS.length];
        const rad = (slot.deg * Math.PI) / 180;
        return {
          item,
          angleCos: Math.cos(rad),
          angleSin: Math.sin(rad),
          radiusFactorX: slot.rx,
          radiusFactorY: slot.ry,
          rotationZ: slot.rot,
          index: i,
        };
      }),
    [items],
  );

  const pointer = useCameraParallax(!reduce);

  const titleScale = useTransform(smoothProgress, [0, 0.7, 1], [1, 1.04, 1.12]);
  const titleOpacity = useTransform(smoothProgress, [0, 0.78, 0.98], [1, 1, 0.25]);
  const promptOpacity = useTransform(smoothProgress, [0, 0.16], [1, 0]);
  const bgScale = useTransform(smoothProgress, [0, 1], [1.01, 1.1]);

  return (
    <section
      id={id}
      ref={runwayRef}
      className={cn("relative h-[185vh] sm:h-[225vh] w-full bg-slate-900", className)}
    >
      <div
        className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden text-white select-none"
        style={{
          perspective: stage.isMobile ? "880px" : "1200px",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Original Full-Bleed Mount Rinjani Sunrise Photo Background with Subtle Depth Zoom */}
        {backgroundImageUrl && (
          <motion.div
            style={{ scale: reduce ? 1.01 : bgScale }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <Image
              src={backgroundImageUrl}
              alt={backgroundImageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-[52%_center] sm:object-center"
            />
          </motion.div>
        )}

        {/* Light Natural Atmospheric Scrim Matching Original Hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/30 via-transparent to-slate-950/65"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-indigo-950/25 to-transparent"
        />

        {/* Delicate Translucent Depth Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[48vmin] w-[48vmin] rounded-full border border-white/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[78vmin] w-[78vmin] rounded-full border border-dashed border-white/15"
        />

        {/* 3D Z-Space Plane with Lombok Destination Cards */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{ transformStyle: "preserve-3d" }}
        >
          {tunnelCards.map((card) => (
            <TunnelCard
              key={card.item.id}
              card={card}
              progress={smoothProgress}
              pointer={pointer}
              total={tunnelCards.length}
              stage={stage}
              reducedMotion={reduce}
            />
          ))}
        </div>

        {/* Central Anchor Typography & CTAs */}
        <motion.div
          style={{ scale: titleScale, opacity: titleOpacity }}
          className="relative z-20 mx-auto flex max-w-2xl flex-col items-center px-5 text-center sm:px-6"
        >
          {eyebrow && (
            <span className="rounded-full border border-white/30 bg-slate-950/20 px-4 py-1.5 text-[10px] font-semibold tracking-[0.22em] text-white uppercase backdrop-blur-md sm:text-xs">
              {eyebrow}
            </span>
          )}

          <h1 className="mt-4 text-[2.25rem] leading-[1.08] font-semibold tracking-tight text-white drop-shadow-[0_2px_20px_rgba(11,17,32,0.42)] sm:mt-5 sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-4 max-w-md text-xs leading-relaxed text-white/95 drop-shadow-[0_1px_12px_rgba(11,17,32,0.6)] sm:max-w-lg sm:text-base">
              {subtitle}
            </p>
          )}

          {primaryAction && <div className="mt-6 sm:mt-7">{primaryAction}</div>}
          {secondaryActions && <div className="mt-4">{secondaryActions}</div>}
        </motion.div>

        {/* Scroll Prompt */}
        {scrollHint && (
          <motion.div
            style={{ opacity: promptOpacity }}
            className="pointer-events-none absolute bottom-6 z-20 flex flex-col items-center gap-2 text-[10px] font-semibold tracking-[0.22em] text-white/85 uppercase drop-shadow sm:bottom-8 sm:text-xs"
          >
            <span>{scrollHint}</span>
            <div className="h-6 w-px bg-gradient-to-b from-white/90 to-transparent" />
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default PerspectiveTunnelHero;
