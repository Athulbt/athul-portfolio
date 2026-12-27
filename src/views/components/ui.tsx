"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, type ReactNode } from "react";
import type { Company, Tech } from "@/models/types";

export type Tone = "orange" | "paper" | "ink";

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

/** Registration mark drawn where two grid lines cross. */
export function Plus({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 15 15" aria-hidden className={`absolute h-[15px] w-[15px] -translate-x-1/2 -translate-y-1/2 ${className}`}>
      <path d="M7.5 0v15M0 7.5h15" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

/** Eight-pointed asterisk used as the site's small mark. */
export function Spark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className={className}>
      <path d="M8 1v14M1 8h14M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

/** Glowing diagonal streaks of light for the dark surfaces. */
export function Streaks({ faint = false }: { faint?: boolean }) {
  const lines = [[1, 2, 1], [9, 1, 0.6], [31, 1, 0.5], [58, 2, 0.8], [83, 1, 0.6], [97, 3, 1], [104, 1, 0.8]];
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${faint ? "opacity-20" : ""}`}>
      {lines.map(([left, width, opacity]) => (
        <span
          key={left}
          className="absolute -top-[20%] h-[140%] rotate-[24deg] bg-gradient-to-b from-[#ff2d1a]/20 via-[#ff7a3d] to-[#ff2d1a]/20 shadow-[0_0_26px_5px_rgb(255_72_30/0.5)]"
          style={{ left: `${left}%`, width, opacity }}
        />
      ))}
    </div>
  );
}

/** The hero's column lines, continued. "split" drops the second one so it never crosses running text. */
export function GridLines({ split = false }: { split?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-y-0 right-[var(--gutter)] left-[var(--gutter)]">
      {(split ? ["left-1/3"] : ["left-1/3", "left-2/3"]).map((pos) => (
        <span key={pos} className={`absolute inset-y-0 hidden w-px bg-[var(--line)] lg:block ${pos}`} />
      ))}
    </div>
  );
}

/** Full-bleed section on one of the three surfaces, with the shared grid behind it. */
export function Section({ id, tone, title, count, intro, split = true, lines = true, children }: {
  id: string; tone: Tone; title: string; count?: number; intro?: string; split?: boolean; lines?: boolean; children: ReactNode;
}) {
  return (
    <section id={id} className={`tone-${tone} relative overflow-clip px-[var(--gutter)] py-20 sm:py-28`}>
      {tone === "ink" && <Streaks faint />}
      {lines && <GridLines split={split} />}
      <div className="relative">
        <Reveal className="grid items-end gap-6 lg:grid-cols-3">
          <h2 className="display text-[clamp(3rem,8.5vw,8.5rem)] lg:col-span-2">
            {title}
            {count !== undefined && (
              <span className="soft ml-3 align-top text-[0.2em] font-medium tracking-normal">({String(count).padStart(2, "0")})</span>
            )}
          </h2>
          {intro && <p className="soft max-w-md text-lg text-balance lg:pl-6">{intro}</p>}
        </Reveal>
        <div className="mt-12 sm:mt-16">{children}</div>
      </div>
    </section>
  );
}

/** White-framed picture with a caption strip, like the project card in the hero. */
export function FramedCard({ children, name, tag }: { children: ReactNode; name: string; tag: string }) {
  return (
    <div className="rounded-[4px] bg-white p-2.5 text-ink">
      <div className="relative overflow-hidden">{children}</div>
      <div className="mt-2.5 flex items-center justify-between gap-3 bg-[#f6f5f4] px-2.5 py-2 text-sm text-ink/70">
        <span className="flex min-w-0 items-center gap-1.5">
          <Spark className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate uppercase">{name}</span>
        </span>
        <span className="shrink-0">/{tag}</span>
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

/** Shared dialog: orange title bar, closes on Escape or backdrop, locks page scroll. */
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

  return (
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
            className={`tone-paper flex max-h-[90svh] w-full flex-col overflow-hidden rounded-[4px] ${width}`}
            initial={{ y: 40 }}
            animate={{ y: 0 }}
            exit={{ y: 40 }}
            transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 bg-[#cf4419] px-5 py-3 text-white">
              <span className="flex items-center gap-2 font-semibold"><Spark /> {title}</span>
              <button onClick={onClose} aria-label="Close" className="-mr-2 grid h-10 w-10 cursor-pointer place-items-center "><X aria-hidden className="h-6 w-6" /></button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-7">{children}</div>
            {footer && <div className="rule flex flex-wrap items-center gap-3 border-t p-4 sm:px-7">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
