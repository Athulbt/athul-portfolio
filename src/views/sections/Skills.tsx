"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { PortfolioViewModel } from "@/controllers/portfolio.controller";
import { openBuildInfo } from "../components/BuildInfo";
import { Section } from "../components/ui";
import { openProject } from "./Projects";

/** My stack on number plates: pick one to see where I've really used it. */
export default function Skills({ groups, usage }: { groups: PortfolioViewModel["skills"]; usage: PortfolioViewModel["skillUsage"] }) {
  const elements = groups.flatMap((g) => g.items.map((t) => ({ ...t, group: g.title })));
  const [selected, setSelected] = useState(elements.find((e) => e.id === "react") ?? elements[0]);
  const [group, setGroup] = useState<string | null>(null);
  const used = usage[selected.id];
  // A client job that is also a project is listed once, as the project.
  const jobs = used?.jobs.filter((j) => !used.projects.some((p) => p.title === j)) ?? [];
  const facts = [...jobs.map((name) => ({ name, kind: "On the job" })), ...(used?.certificates ?? []).map((name) => ({ name, kind: "Certified" }))];
  const links = [
    ...(used?.projects ?? []).map((p) => ({ name: p.title, kind: "Project", open: () => openProject(p.id) })),
    ...(used?.portfolio ? [{ name: "This portfolio", kind: "How I built it", open: openBuildInfo }] : []),
  ];

  return (
    <Section id="skills" tone="lake" dark land="lake" lane="left" leg="canada" sign="rule" block="roadwork" title="Skills" count={elements.length} intro="My stack on number plates. Pick one to see where I've used it.">
      {/* Phones: a compact bar that stays in view above the plates */}
      <div className="sticky top-[4.5rem] z-10 -mx-1.5 flex min-h-[6.5rem] items-center gap-4 bg-kerala-blue px-1.5 py-3 lg:hidden">
        <span className="h-16 w-16 shrink-0 rounded-[4px] bg-white p-3">
          <Image src={`/logos/tech/${selected.id}.svg`} alt="" width={64} height={64} unoptimized className="h-full w-full object-contain" />
        </span>
        <div aria-live="polite" className="min-w-0">
          <p className="text-2xl leading-tight font-bold">{selected.name}</p>
          <p className="soft mt-1 leading-snug">
            {facts.map((f) => f.name).join(", ")}
            {links.map((l, i) => (
              <span key={l.name}>{(i > 0 || facts.length > 0) && ", "}<button onClick={l.open} className="link cursor-pointer text-left text-white">{l.name}</button></span>
            ))}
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
              <ul>
                {facts.map((f) => <li key={f.name} className="rule flex justify-between gap-4 border-t py-3"><b className="font-semibold">{f.name}</b><span className="soft shrink-0">{f.kind}</span></li>)}
                {links.map((l) => (
                  <li key={l.name} className="rule border-t">
                    <button onClick={l.open} className="group flex w-full cursor-pointer items-center justify-between gap-4 py-3 text-left">
                      <b className="font-semibold transition-colors group-hover:text-kerala-yellow">{l.name}</b>
                      <span className="soft flex shrink-0 items-center gap-1">{l.kind} <ArrowUpRight aria-hidden className="h-4 w-4" /></span>
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-lg font-medium">
        {groups.map((g) => (
          <button key={g.title} onClick={() => setGroup(group === g.title ? null : g.title)} aria-pressed={group === g.title} aria-current={group === g.title} className={`link cursor-pointer ${group === g.title ? "" : "soft"}`}>{g.title}</button>
        ))}
      </div>

      <ul className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3.5 xl:grid-cols-6">
        {elements.map((e, i) => {
          const on = e.id === selected.id;
          const dim = group !== null && group !== e.group;
          return (
            <motion.li key={e.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: (i % 6) * 0.04 }}>
              <button
                onClick={() => setSelected(e)}
                aria-label={e.name}
                aria-pressed={on}
                className={`relative flex h-16 w-full cursor-pointer items-center gap-2 rounded-[9px] border-[3px] px-2.5 text-left text-ink transition-[background-color,opacity,translate] duration-200 hover:-translate-y-1 sm:h-[5.4rem] sm:gap-3 sm:px-4 ${on ? "border-ink bg-kerala-yellow" : "border-kerala-blue bg-white outline-3 -outline-offset-1 outline-white"} ${dim ? "opacity-25" : ""}`}
              >
                {/* The four screws that hold a plate on */}
                {["top-1 left-1.5", "top-1 right-1.5", "bottom-1 left-1.5", "bottom-1 right-1.5"].map((p) => <i key={p} aria-hidden className={`absolute hidden h-1.5 w-1.5 rounded-full bg-ink/35 sm:block ${p}`} />)}
                <Image src={`/logos/tech/${e.id}.svg`} alt="" width={40} height={40} unoptimized className="h-7 w-7 shrink-0 object-contain sm:h-9 sm:w-9" />
                <span className="min-w-0 pt-1 text-base leading-[1.05] font-extrabold sm:text-xl">{e.name}</span>
              </button>
            </motion.li>
          );
        })}
      </ul>
    </Section>
  );
}
