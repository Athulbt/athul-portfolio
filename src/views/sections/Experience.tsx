"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import type { PortfolioViewModel } from "@/controllers/portfolio.controller";
import { CompanyLogo, Section, TechLogo } from "../components/ui";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "May 2026" -> "05.26" */
const stamp = (date: string) => {
  const [m, y] = date.split(" ");
  return `${String(MONTHS.indexOf(m) + 1).padStart(2, "0")}.${y.slice(2)}`;
};

type Items = PortfolioViewModel["experiences"];
const inIndia = (e: Items[number]) => e.location.includes("India");

/** The date on the left rolls forward in time, while the road runs past each job. */
function Jobs({ items, paint }: { items: Items; paint: string }) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const { scrollY } = useScroll();
  // The current job is the last one whose top has passed the middle of the screen, however you got there.
  useMotionValueEvent(scrollY, "change", () => {
    const passed = [...(list.current?.children ?? [])].filter((li) => li.getBoundingClientRect().top < window.innerHeight / 2).length;
    setActive(Math.max(0, passed - 1));
  });
  const now = items[active];

  return (
    <div className="grid lg:grid-cols-[minmax(0,5fr)_var(--lane)_minmax(0,7fr)]">
      <div aria-hidden className="hidden lg:block">
        <div className="sticky top-[calc(50svh-9rem)] pr-10">
          <div className={`flex overflow-hidden text-[clamp(5rem,10vw,10.5rem)] leading-none font-extrabold tracking-[-0.03em] tabular-nums ${paint}`}>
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
          <p className="mt-3 text-2xl font-bold">{now.location}</p>
          <p className="soft mt-1 text-lg">{now.start} to {now.end}</p>
        </div>
      </div>

      <ol ref={list} className="min-w-0 lg:col-start-3 lg:pl-6">
        {items.map((exp) => (
          <li
            key={exp.id}
            className="relative pb-20 last:pb-0 lg:min-h-[62svh] lg:last:min-h-0"
          >
            <div className="flex items-center gap-4">
              <CompanyLogo company={exp.company} />
              <div>
                <p className="text-xl leading-tight font-semibold">
                  {exp.company.url ? <a href={exp.company.url} target="_blank" rel="noopener noreferrer" className="link">{exp.company.name}</a> : exp.company.name}
                </p>
                <p className="soft mt-1 lg:hidden">{exp.location}, {exp.start} – {exp.end}</p>
              </div>
            </div>
            <h3 className="mt-6 text-[clamp(1.8rem,3.4vw,3.2rem)] leading-[1.1] font-extrabold tracking-[-0.01em]">
              {exp.role}{exp.type && <span className="soft font-medium"> ({exp.type})</span>}
            </h3>
            <ul className="soft mt-5 max-w-[42em] list-disc space-y-2.5 pl-5 text-lg">
              {exp.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
            {exp.quote && (
              <blockquote className="mt-8 max-w-[34em] text-[clamp(1.3rem,2vw,1.75rem)] leading-snug font-semibold">
                <p>“{exp.quote.text}”</p>
                <cite className="soft mt-3 block text-base font-normal tracking-normal not-italic">{exp.quote.author}</cite>
              </blockquote>
            )}
            <div className="mt-7 flex flex-wrap gap-2">{exp.stack.map((t) => <TechLogo key={t.id} tech={t} size={40} />)}</div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The jobs come newest first; the trip runs the way it happened, so each country is turned around. */
export default function Experience({ items }: { items: Items }) {
  return (
    <Section id="experience" tone="kasavu" land="vallamkali" lane="middle" sign="service" block="cow" title="Experience" intro="Machine learning and data science internships in India.">
      <Jobs items={items.filter(inIndia).reverse()} paint="text-kerala-blue" />
    </Section>
  );
}

/** After the flight: the jobs in Ontario. */
export function Canada({ items }: { items: Items }) {
  return (
    <Section id="canada" tone="frost" land="toronto" lane="middle" leg="canada" sign="guide" block="geese" title="Canada" intro="Full stack web development in Ontario.">
      <Jobs items={items.filter((e) => !inIndia(e)).reverse()} paint="text-canada-red" />
    </Section>
  );
}
