"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import type { PortfolioViewModel } from "@/controllers/portfolio.controller";
import { CompanyLogo, Section, TechLogo } from "../components/ui";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "May 2026" -> "05.26" */
const stamp = (date: string) => {
  const [m, y] = date.split(" ");
  return `${String(MONTHS.indexOf(m) + 1).padStart(2, "0")}.${y.slice(2)}`;
};

/** The date on the left rolls back in time, and a line draws itself, as you scroll through the jobs. */
export default function Experience({ items }: { items: PortfolioViewModel["experiences"] }) {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 0.5", "end 0.5"] });
  const drawn = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const now = items[active];

  return (
    <Section id="experience" tone="paper" title="Experience" lines={false} intro="Scroll to travel back, from web apps in Canada to machine learning in India.">
      <div className="grid lg:grid-cols-[5fr_7fr]">
        <div aria-hidden className="hidden lg:block">
          <div className="sticky top-[calc(50svh-9rem)] pr-10">
            <div className="flex overflow-hidden text-[clamp(6rem,11.5vw,12rem)] leading-none font-extrabold tracking-[-0.06em] text-[#d8481f] tabular-nums">
              {[...stamp(now.start)].map((c, i) => (
                <span key={i} className="relative inline-block overflow-hidden">
                  <AnimatePresence initial={false} mode="popLayout">
                    <motion.span key={c} className="inline-block" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.45, delay: i * 0.04, ease: [0.2, 0.7, 0.2, 1] }}>
                      {c}
                    </motion.span>
                  </AnimatePresence>
                </span>
              ))}
            </div>
            <p className="mt-3 text-2xl font-bold tracking-[-0.03em]">{now.location}</p>
            <p className="soft mt-1 text-lg">{now.start} to {now.end}</p>
          </div>
        </div>

        <ol ref={track} className="relative pl-9 sm:pl-14">
          <span aria-hidden className="absolute inset-y-0 left-[7px] w-0.5 bg-ink/15" />
          <motion.span aria-hidden className="absolute inset-y-0 left-[7px] w-0.5 origin-top bg-[#d8481f]" style={{ scaleY: drawn }} />
          {items.map((exp, i) => (
            <motion.li
              key={exp.id}
              onViewportEnter={() => setActive(i)}
              viewport={{ margin: "-50% 0px -50% 0px" }}
              className="relative pb-20 last:pb-0 lg:min-h-[62svh] lg:last:min-h-0"
            >
              <span aria-hidden className={`absolute top-5 -left-9 h-4 w-4 rounded-full border-2 transition-colors duration-300 sm:-left-14 ${i <= active ? "border-[#d8481f] bg-[#d8481f]" : "border-ink/30 bg-paper"}`} />
              <div className="flex items-center gap-4">
                <CompanyLogo company={exp.company} />
                <div>
                  <p className="text-xl leading-tight font-semibold">
                    {exp.company.url ? <a href={exp.company.url} target="_blank" rel="noopener noreferrer" className="link">{exp.company.name}</a> : exp.company.name}
                  </p>
                  <p className="soft mt-1 lg:hidden">{exp.location}, {exp.start} – {exp.end}</p>
                </div>
              </div>
              <h3 className="mt-6 text-[clamp(1.8rem,3.4vw,3.2rem)] leading-[1.02] font-bold tracking-[-0.04em]">
                {exp.role}{exp.type && <span className="soft font-medium"> ({exp.type})</span>}
              </h3>
              <ul className="soft mt-5 max-w-[42em] list-disc space-y-2.5 pl-5 text-lg">
                {exp.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
              {exp.quote && (
                <blockquote className="mt-8 max-w-[34em] text-[clamp(1.3rem,2vw,1.75rem)] leading-snug font-semibold tracking-[-0.02em]">
                  <p>“{exp.quote.text}”</p>
                  <cite className="soft mt-3 block text-base font-normal tracking-normal not-italic">{exp.quote.author}</cite>
                </blockquote>
              )}
              <div className="mt-7 flex flex-wrap gap-2">{exp.stack.map((t) => <TechLogo key={t.id} tech={t} size={40} />)}</div>
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
