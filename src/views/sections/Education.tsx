"use client";

import { motion } from "motion/react";
import type { Certification, Education as EducationItem } from "@/models/types";
import { CompanyLogo, Section } from "../components/ui";

const EASE = [0.2, 0.7, 0.2, 1] as const;
const TILT = [-9, 6, -4, 10, -7];

/** A degree as a travel ticket, with a tear-off stub that lifts on hover. */
function Ticket({ e, i, total }: { e: EducationItem; i: number; total: number }) {
  const canada = e.location.includes("Ontario");
  return (
    <motion.article
      initial={{ opacity: 0, x: i % 2 ? 90 : -90, rotate: i % 2 ? 3 : -3 }}
      whileInView={{ opacity: 1, x: 0, rotate: i % 2 ? 0.6 : -0.6 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: EASE }}
      className="group flex flex-col text-white sm:flex-row"
    >
      <div className={`flex-1 p-6 sm:p-9 ${canada ? "bg-ksrtc-red" : "bg-kerala-forest"} ticket-main`}>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4"><CompanyLogo company={e.school} /><p className="text-xl leading-tight font-semibold">{e.school.name}</p></div>
          <p className="hidden shrink-0 font-medium tabular-nums md:block">Ticket {String(total - i).padStart(2, "0")}</p>
        </div>
        <h3 className="mt-8 max-w-[22em] text-[clamp(1.5rem,2.9vw,2.7rem)] leading-[1.12] font-bold">{e.credential}</h3>
        <p className="mt-4 max-w-[40em] text-lg">{e.detail}</p>
        <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4">
          <div><dt className="text-sm opacity-85">Passenger</dt><dd className="text-lg font-semibold">Athul Babu Teeyancheri</dd></div>
          <div><dt className="text-sm opacity-85">Destination</dt><dd className="text-lg font-semibold">{e.location}</dd></div>
          <div><dt className="text-sm opacity-85">Date</dt><dd className="text-lg font-semibold">{e.period}</dd></div>
        </dl>
      </div>
      <div aria-hidden className={`ticket-stub flex items-center justify-between gap-6 border-dashed border-white/50 p-6 transition-transform duration-500 max-sm:border-t-2 sm:w-52 sm:flex-col sm:border-l-2 sm:group-hover:translate-x-3 sm:group-hover:rotate-3 lg:w-64 ${canada ? "bg-kerala-red" : "bg-kerala-forest"}`}>
        <span className="text-6xl leading-none font-extrabold tracking-[-0.06em] sm:text-8xl lg:text-9xl">{canada ? "CA" : "IN"}</span>
        <span className="h-12 w-40 bg-[repeating-linear-gradient(90deg,#fff_0_2px,transparent_2px_5px,#fff_5px_9px,transparent_9px_11px,#fff_11px_12px,transparent_12px_16px)]" />
      </div>
    </motion.article>
  );
}

/** A certification as a passport stamp that lands on the page. */
function Stamp({ c, i }: { c: Certification; i: number }) {
  const id = `ring-${c.code}`;
  return (
    <motion.li
      initial={{ opacity: 0, scale: 2.1, rotate: TILT[i % TILT.length] + 25 }}
      whileInView={{ opacity: 1, scale: 1, rotate: TILT[i % TILT.length] }}
      whileHover={{ rotate: 0, scale: 1.06 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 260, damping: 19, delay: i * 0.13 }}
      className={`w-[min(36vw,13.5rem)] ${i % 2 ? "text-ink" : "text-ksrtc-red"}`}
    >
      <svg viewBox="0 0 200 200" role="img" aria-label={`Microsoft certified: ${c.name}, ${c.code}`} className="w-full">
        <defs><path id={id} d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" /></defs>
        <g fill="none" stroke="currentColor"><circle cx="100" cy="100" r="95" strokeWidth="5" /><circle cx="100" cy="100" r="64" strokeWidth="2" /></g>
        <text fill="currentColor" fontSize="15" fontWeight="700"><textPath href={`#${id}`} textLength="455">MICROSOFT CERTIFIED ✳ {c.name.toUpperCase()} ✳</textPath></text>
        <text x="100" y="112" textAnchor="middle" fill="currentColor" fontSize="31" fontWeight="800" letterSpacing="-1">{c.code}</text>
      </svg>
    </motion.li>
  );
}

export default function Education({ education, certifications }: { education: EducationItem[]; certifications: Certification[] }) {
  return (
    <Section id="education" tone="sky" land="maple" lane="right" leg="canada" sign="school" block="beaver" title="Education" intro="Two tickets and five stamps so far.">
      <div className="space-y-6 sm:space-y-8">{education.map((e, i) => <Ticket key={e.id} e={e} i={i} total={education.length} />)}</div>
      <ul className="mt-14 flex flex-wrap justify-center gap-x-4 gap-y-6 sm:mt-20 lg:justify-between">
        {certifications.map((c, i) => <Stamp key={c.code} c={c} i={i} />)}
      </ul>
    </Section>
  );
}
