"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { Company, Tech } from "@/models/types";
import Landscape, { type Land } from "./Landscape";
import type { BlockKind } from "./Roadblock";
import RoadSign, { type SignStyle } from "./RoadSign";

export type Tone = "forest" | "dusk" | "marigold" | "kasavu" | "frost" | "lake" | "sky" | "night";

/** Fades and lifts children into view once, when scrolled to. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** A stretch of land with its road sign. The road runs beside the content, in the free lane. */
export function Section({ id, tone, dark = false, land, lane, leg = "kerala", block, sign, title, count, intro, children }: {
  id: string; tone: Tone; dark?: boolean; land: Land;
  /** Which side the road takes. "middle" splits a 5/7 grid on large screens and is on the left on phones. */
  lane: "left" | "right" | "middle";
  /** Which part of the trip this is: the bus ride in Kerala, or the drive in Canada. */
  leg?: "kerala" | "canada";
  /** What stops the traffic next to the part worth reading. */
  block?: BlockKind;
  sign: SignStyle; title: string; count?: number; intro?: string; children: ReactNode;
}) {
  const side = { left: "pl-[var(--lane)] pr-[var(--gutter)]", right: "pr-[var(--lane)] pl-[var(--gutter)]", middle: "pl-[var(--lane)] pr-[var(--gutter)] lg:pl-[var(--gutter)]" }[lane];
  return (
    <section id={id} className={`tone-${tone} ${dark ? "land-dark" : "land-light"} relative scroll-mt-[-3rem] sm:scroll-mt-[-6rem]`}>
      <Landscape land={land} />
      <div className={`pointer-events-none relative z-[2] *:pointer-events-auto pt-40 pb-44 sm:pt-60 sm:pb-[calc(var(--hill-h)+11rem)] ${side}`}>
        <i data-road={leg} aria-hidden className={`absolute top-44 bottom-44 w-0 sm:top-64 sm:bottom-[calc(var(--hill-h)+11rem)] ${lane === "right" ? "right-[calc(var(--lane)*0.47)]" : "left-[calc(var(--lane)*0.47)]"} ${lane === "middle" ? "lg:left-[calc(var(--gutter)+(100%-2*var(--gutter)-var(--lane))*5/12+var(--lane)/2)]" : ""}`} />
        <div className={`${lane === "middle" ? "lg:ml-[calc((100%-var(--lane))*5/12+var(--lane)+1.5rem)]" : ""} flex flex-wrap items-end gap-x-14 gap-y-20 sm:gap-y-28`}>
          <RoadSign look={sign}>
            {title}
            {count !== undefined && <span className="ml-[0.35em] align-top text-[0.42em]">{count}</span>}
          </RoadSign>
          {intro && <p className="soft max-w-[24em] text-xl leading-snug text-balance sm:text-2xl">{intro}</p>}
        </div>
        <div className="relative mt-16 sm:mt-28">
          {block && <i data-block={block} data-leg={leg} aria-hidden className="absolute top-[16svh] left-0 h-0 w-0" />}
          {children}
        </div>
      </div>
    </section>
  );
}

/** A picture in a thick white border with its caption underneath, like a printed photo. */
export function FramedCard({ children, name, tag }: { children: ReactNode; name: string; tag: string }) {
  return (
    <div className="rounded-[4px] bg-white p-3 pb-2 text-ink">
      <div className="relative overflow-hidden">{children}</div>
      <div className="flex items-center justify-between gap-3 px-1 pt-3.5 text-lg leading-tight font-bold">
        <span className="truncate">{name}</span>
        <span className="shrink-0 font-medium">{tag}</span>
      </div>
    </div>
  );
}

/** A brand logo on a white tile, so every logo stays legible on every surface. */
export function TechLogo({ tech, size = 32 }: { tech: Tech; size?: number }) {
  return (
    <span title={tech.name} className="grid shrink-0 place-items-center rounded-[4px] border border-ink/10 bg-white" style={{ width: size, height: size, padding: size * 0.18 }}>
      <Image src={`/logos/tech/${tech.id}.svg`} alt={tech.name} width={size} height={size} unoptimized className="h-full w-full object-contain" />
    </span>
  );
}

export function CompanyLogo({ company, size = 56 }: { company: Company; size?: number }) {
  return (
    <span className="grid shrink-0 place-items-center overflow-hidden rounded-[4px] border border-ink/10 bg-white" style={{ width: size, height: size, padding: company.logo ? size * 0.12 : 0 }}>
      {company.logo ? (
        <Image src={company.logo} alt={`${company.name} logo`} width={size} height={size} className="h-full w-full object-contain" />
      ) : (
        <span className="grid h-full w-full place-items-center bg-ink text-lg font-bold text-white">{company.initials}</span>
      )}
    </span>
  );
}

/** Shared dialog: road-sign title bar, closes on Escape or backdrop, locks page scroll. */
export function Modal({ open, onClose, title, width = "max-w-3xl", footer, children }: {
  open: boolean; onClose: () => void; title: string; width?: string; footer?: ReactNode; children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  // Drawn at the end of the page, so nothing inside a section can sit on top of it.
  if (typeof document === "undefined") return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] grid place-items-center bg-ink/75 p-3 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className={`tone-paper flex max-h-[90svh] w-full flex-col overflow-hidden rounded-[14px] ${width}`}
            initial={{ y: 40 }}
            animate={{ y: 0 }}
            exit={{ y: 40 }}
            transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 bg-kerala-green-dark px-5 py-2.5 text-white">
              <span className="pt-1 text-xl font-bold">{title}</span>
              <button onClick={onClose} aria-label="Close" className="-mr-2 grid h-10 w-10 cursor-pointer place-items-center "><X aria-hidden className="h-6 w-6" /></button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-7">{children}</div>
            {footer && <div className="rule flex flex-wrap items-center gap-3 border-t p-4 sm:px-7">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
