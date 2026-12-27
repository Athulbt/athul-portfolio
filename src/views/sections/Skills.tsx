"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { PortfolioViewModel } from "@/controllers/portfolio.controller";
import { Section } from "../components/ui";
import { openProject } from "./Projects";

/** My stack as a periodic table: pick an element to see where I've really used it. */
export default function Skills({ groups, usage }: { groups: PortfolioViewModel["skills"]; usage: PortfolioViewModel["skillUsage"] }) {
  const elements = groups.flatMap((g) => g.items.map((t) => ({ ...t, group: g.title })));
  const [selected, setSelected] = useState(elements.find((e) => e.id === "react") ?? elements[0]);
  const [group, setGroup] = useState<string | null>(null);
  const used = usage[selected.id];
  // A client job that is also a project is listed once, as the project.
  const jobs = used?.jobs.filter((j) => !used.projects.some((p) => p.title === j)) ?? [];

  return (
    <Section id="skills" tone="ink" title="Skills" count={elements.length} lines={false} intro="A periodic table of my stack. Pick an element to see where I've used it.">
      {/* Phones: a compact bar that stays in view above the table */}
      <div className="sticky top-[4.5rem] z-10 -mx-[var(--gutter)] flex min-h-[6.5rem] items-center gap-4 bg-ink px-[var(--gutter)] py-3 lg:hidden">
        <span className="h-16 w-16 shrink-0 rounded-[4px] bg-white p-3">
          <Image src={`/logos/tech/${selected.id}.svg`} alt="" width={64} height={64} unoptimized className="h-full w-full object-contain" />
        </span>
        <div aria-live="polite" className="min-w-0">
          <p className="text-2xl leading-tight font-bold tracking-[-0.03em]">{selected.name}</p>
          <p className="soft mt-1 leading-snug">
            {jobs.length + (used?.projects.length ?? 0) === 0 ? "In my toolkit, not on this page" : (
              <>
                {jobs.join(", ")}
                {used?.projects.map((p, i) => (
                  <span key={p.id}>{(i > 0 || jobs.length > 0) && ", "}<button onClick={() => openProject(p.id)} className="link cursor-pointer text-left text-white">{p.title}</button></span>
                ))}
              </>
            )}
          </p>
        </div>
      </div>

      <div className="hidden lg:grid lg:grid-cols-[1fr_1.4fr]">
        <div className="flex min-h-[13rem] items-start gap-5 sm:gap-7">
          <motion.div key={selected.id} initial={{ rotateY: 90 }} animate={{ rotateY: 0 }} transition={{ duration: 0.4 }} className="h-28 w-28 shrink-0 rounded-[4px] bg-white p-5 sm:h-40 sm:w-40 sm:p-8">
            <Image src={`/logos/tech/${selected.id}.svg`} alt="" width={160} height={160} unoptimized className="h-full w-full object-contain" />
          </motion.div>
          <div>
            <h3 className="display text-[clamp(2rem,3.6vw,3.4rem)]">{selected.name}</h3>
            <p className="soft mt-2 text-lg">{selected.group}</p>
          </div>
        </div>
        <div aria-live="polite" className="lg:pl-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={selected.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="min-h-[11rem] text-lg">
              {used ? (
                <ul>
                  {jobs.map((j) => <li key={j} className="rule flex justify-between gap-4 border-t py-3"><b className="font-semibold">{j}</b><span className="soft">On the job</span></li>)}
                  {used.projects.map((p) => (
                    <li key={p.id} className="rule border-t">
                      <button onClick={() => openProject(p.id)} className="group flex w-full cursor-pointer items-center justify-between gap-4 py-3 text-left">
                        <b className="font-semibold transition-colors group-hover:text-[#ff7a4d]">{p.title}</b>
                        <span className="soft flex shrink-0 items-center gap-1">Project <ArrowUpRight aria-hidden className="h-4 w-4" /></span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : <p className="rule soft border-t py-3">Part of my toolkit, though none of the work shown on this page uses it.</p>}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-lg font-medium">
        {groups.map((g) => (
          <button key={g.title} onClick={() => setGroup(group === g.title ? null : g.title)} aria-pressed={group === g.title} aria-current={group === g.title} className={`link cursor-pointer ${group === g.title ? "" : "soft"}`}>{g.title}</button>
        ))}
      </div>

      <ul className="mt-6 grid grid-cols-5 gap-1.5 sm:gap-2 lg:grid-cols-9">
        {elements.map((e, i) => {
          const on = e.id === selected.id;
          const dim = group !== null && group !== e.group;
          return (
            <motion.li key={e.id} initial={{ opacity: 0, scale: 0.7 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: ((i % 9) + Math.floor(i / 9)) * 0.035 }}>
              <button
                onClick={() => setSelected(e)}
                aria-label={e.name}
                aria-pressed={on}
                className={`relative flex aspect-square w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-[3px] border transition-[background,border-color,opacity] duration-200 ${on ? "border-brand bg-brand" : "border-white/20 bg-white/[0.05] hover:border-white/60"} ${dim ? "opacity-20" : ""}`}
              >
                <span className="absolute top-1.5 left-2 hidden text-xs text-white/75 tabular-nums sm:block">{i + 1}</span>
                <span className="grid h-[52%] w-[52%] place-items-center rounded-[3px] bg-white p-[9%] lg:h-[44%] lg:w-[44%] lg:p-[7%]">
                  <Image src={`/logos/tech/${e.id}.svg`} alt="" width={56} height={56} unoptimized className="h-full w-full object-contain" />
                </span>
                <span className="hidden max-w-full truncate px-1.5 text-sm font-medium lg:block">{e.name}</span>
              </button>
            </motion.li>
          );
        })}
      </ul>
    </Section>
  );
}
