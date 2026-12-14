"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "framer-motion";
import {
  Globe,
  Handshake,
  Layers,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { Container } from "@/components/common/Container";
import { ShaderArt } from "@/components/ui/shader-art";
import { cn } from "@/lib/utils";
import type { LedgerPrinciple } from "@/types/content";

interface WhyMeralSectionProps {
  pillars: LedgerPrinciple[];
}

const PILLAR_META = [
  {
    icon: ShieldCheck,
    tag: "Farm-Gate Sourcing",
    eyebrow: "01 · Provenance",
    footerLabel: "Origin Verified",
    footerCode: "#QualityFirst",
  },
  {
    icon: Globe,
    tag: "Export Compliance",
    eyebrow: "02 · Global Standards",
    footerLabel: "Cross-Border Ready",
    footerCode: "#GlobalTrade",
  },
  {
    icon: Layers,
    tag: "Multi-Category",
    eyebrow: "03 · Portfolio",
    footerLabel: "Frozen & Pantry",
    footerCode: "#DiverseRange",
  },
  {
    icon: Handshake,
    tag: "Contract Reliability",
    eyebrow: "04 · Partnerships",
    footerLabel: "Dependable Supply",
    footerCode: "#TrustedPartners",
  },
  {
    icon: UserCheck,
    tag: "Market-Tailored",
    eyebrow: "05 · Client Support",
    footerLabel: "Dedicated Desk",
    footerCode: "#BuyerFocused",
  },
] as const;

interface TiltCardProps {
  pillar: LedgerPrinciple;
  idx: number;
  scrollTiltX: MotionValue<number>;
  scrollTiltZ: MotionValue<number>;
  prefersReducedMotion: boolean | null;
  enable3DTilt: boolean;
}

function WhyMeralTiltCard({
  pillar,
  idx,
  scrollTiltX,
  scrollTiltZ,
  prefersReducedMotion,
  enable3DTilt,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const meta = PILLAR_META[idx % PILLAR_META.length];
  const Icon = meta.icon;
  const isSecondRow = idx >= 3;

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothPointerX = useSpring(pointerX, {
    stiffness: 260,
    damping: 22,
    mass: 0.5,
  });
  const smoothPointerY = useSpring(pointerY, {
    stiffness: 260,
    damping: 22,
    mass: 0.5,
  });

  const hoverRotateY = useTransform(smoothPointerX, [-0.5, 0.5], [-5.5, 5.5]);
  const hoverRotateX = useTransform(smoothPointerY, [-0.5, 0.5], [5.5, -5.5]);

  const use3D = enable3DTilt && !prefersReducedMotion;

  const combinedRotateX = useTransform(
    [hoverRotateX, scrollTiltX],
    ([h, s]) => (use3D ? Number(h) + Number(s) : 0)
  );
  const combinedRotateY = useTransform(hoverRotateY, (h) =>
    use3D ? h : 0
  );
  const combinedRotateZ = useTransform(scrollTiltZ, (s) => {
    if (!use3D) return 0;
    return idx % 2 === 0 ? s : -s;
  });

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!use3D || e.pointerType !== "mouse" || !cardRef.current) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      className={cn(
        isSecondRow ? "lg:col-span-3" : "lg:col-span-2",
        idx === 4 ? "md:col-span-2 lg:col-span-3" : ""
      )}
      style={use3D ? { perspective: "1100px" } : undefined}
    >
      <motion.article
        ref={cardRef}
        onPointerEnter={() => setIsHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          use3D
            ? {
                rotateX: combinedRotateX,
                rotateY: combinedRotateY,
                rotateZ: combinedRotateZ,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        animate={
          !use3D
            ? undefined
            : {
                scale: isHovered ? 1.018 : 1,
                y: isHovered ? -4 : 0,
              }
        }
        transition={{ type: "spring", stiffness: 280, damping: 24 }}
        className={cn(
          "h-full flex flex-col justify-between overflow-hidden rounded-card bg-white",
          "border-[1.5px] border-light-primary/80",
          "shadow-[4px_5px_0px_0px_rgba(0,57,28,0.18),0_14px_30px_-14px_rgba(0,57,28,0.14)]",
          "hover:shadow-[6px_8px_0px_0px_rgba(0,57,28,0.24),0_20px_38px_-14px_rgba(0,57,28,0.2)]",
          "transition-shadow duration-200",
          use3D && "will-change-transform"
        )}
      >
        {/* Top Framed Visual Header Band */}
        <div className="relative bg-light-surface px-6 pt-5 pb-6 border-b-[1.5px] border-light-primary/25 flex flex-col gap-5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-label text-[11px] uppercase tracking-[0.14em] text-light-primary/80">
              Meral Standard · {String(idx + 1).padStart(2, "0")}
            </span>

            {/* Emblem Seal Badge */}
            <div className="relative w-12 h-12 rounded-full bg-light-surface-container border border-light-primary/25 flex items-center justify-center shadow-xs shrink-0">
              <div className="w-9 h-9 rounded-full bg-white border border-border-subtle flex items-center justify-center text-light-primary">
                <Icon className="w-4 h-4" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="flex items-center">
            <span className="inline-flex items-center rounded-full bg-light-secondary/15 border border-light-primary/35 px-3.5 py-1 font-label text-[12px] text-light-primary">
              {meta.tag}
            </span>
          </div>
        </div>

        {/* Middle Editorial Body */}
        <div className="bg-white px-6 py-6 flex flex-col gap-2.5 flex-1">
          <p className="font-label text-[11px] uppercase tracking-[0.14em] text-accent">
            {meta.eyebrow}
          </p>
          <h3 className="font-headline text-headline-lg text-charcoal">
            {pillar.title}
          </h3>
          <p className="font-body text-body-md text-slate-muted text-pretty">
            {pillar.description}
          </p>
        </div>

        {/* Bottom Corporate Accent Strip */}
        <div className="bg-forest-deep text-white px-6 py-3 flex items-center justify-between gap-3">
          <span className="font-label text-[12px] tracking-wide text-white">
            {meta.footerLabel}
          </span>
          <span className="font-label text-[11px] text-peach-light">
            {meta.footerCode}
          </span>
        </div>
      </motion.article>
    </div>
  );
}

export function WhyMeralSection({ pillars }: WhyMeralSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 160,
    damping: 26,
    mass: 0.45,
  });

  const scrollTiltX = useTransform(
    smoothVelocity,
    [-1600, 0, 1600],
    [-4.5, 0, 4.5]
  );
  const scrollTiltZ = useTransform(
    smoothVelocity,
    [-1600, 0, 1600],
    [-1.4, 0, 1.4]
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-light-surface border-b border-border-subtle"
    >
      <ShaderArt
        className="relative py-14 sm:py-16 lg:py-24"
        colors={{ base: "#FAF7F2", accent: "#1D6C3F", ink: "#00391C" }}
        intensity={0.28}
        scale={1.4}
        speed={0.55}
      >
        <Container className="relative z-10 flex flex-col gap-8 sm:gap-12">
          <div className="max-w-2xl flex flex-col gap-4">
            <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              WHY MERAL
            </p>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-light-primary text-balance">
              Built on Quality. Driven by Trust.
            </h2>
            <p className="font-body text-body-lg text-charcoal/85 text-pretty max-w-prose">
              Every shipment and partnership reflects our commitment to transparent sourcing, consistent product standards, and enduring international relationships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 sm:gap-7 items-stretch">
            {pillars.map((pillar, idx) => (
              <WhyMeralTiltCard
                key={pillar.title}
                pillar={pillar}
                idx={idx}
                scrollTiltX={scrollTiltX}
                scrollTiltZ={scrollTiltZ}
                prefersReducedMotion={prefersReducedMotion}
                enable3DTilt={isDesktop}
              />
            ))}
          </div>
        </Container>
      </ShaderArt>
    </section>
  );
}
