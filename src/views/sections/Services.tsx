"use client";

import { Bot, CalendarCheck, Check, Container, Database, Globe, Layers, LayoutDashboard, Wrench, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Service, ServiceId } from "@/models/service.model";
import { openContact } from "../components/ContactModal";
import { Section } from "../components/ui";

const ICONS: Record<ServiceId, LucideIcon> = {
  websites: Globe, booking: CalendarCheck, fullstack: Layers, api: Database,
  dashboard: LayoutDashboard, devops: Container, ai: Bot, support: Wrench,
};

const joinWords = (w: string[]) => (w.length < 2 ? w.join("") : `${w.slice(0, -1).join(", ")} and ${w.at(-1)}`);

/** Pick what you need and the request writes itself. */
export default function Services({ services }: { services: Service[] }) {
  const [picked, setPicked] = useState<ServiceId[]>([]);
  const toggle = (id: ServiceId) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const chosen = picked.map((id) => services.find((s) => s.id === id)!);
  const send = () => openContact("website", chosen.length ? { name: "", message: `I need ${joinWords(chosen.map((s) => s.ask))}.\n\nHere's a bit about it: ` } : undefined);

  return (
    <Section id="services" tone="marigold" land="theyyam" lane="right" sign="works" block="tea" title="Services" count={services.length} intro="Work ahead! Tap the signs you need and I'll write the request for you.">
      <ul className="grid gap-x-8 gap-y-9 sm:grid-cols-2 sm:gap-y-14 lg:grid-cols-4">
        {services.map((s) => {
          const Icon = ICONS[s.id];
          const on = picked.includes(s.id);
          return (
            <li key={s.id}>
              <button onClick={() => toggle(s.id)} aria-pressed={on} className="group flex h-full w-full cursor-pointer items-center gap-7 text-left sm:flex-col sm:items-start sm:gap-9">
                {/* A diamond road-work sign that turns green once it is picked */}
                <span className="relative m-3.5 grid h-[4.4rem] w-[4.4rem] shrink-0 place-items-center sm:m-6 sm:h-28 sm:w-28">
                  <span aria-hidden className={`absolute inset-0 rounded-[12px] p-1 transition-[rotate,background-color] duration-500 ease-out sm:rounded-[18px] sm:p-1.5 ${on ? "rotate-[225deg] bg-kerala-green text-white" : "rotate-45 bg-kerala-red text-white group-hover:rotate-[52deg]"}`}>
                    <span className="block h-full w-full rounded-[9px] border-[3px] border-current sm:rounded-[13px] sm:border-4" />
                  </span>
                  <Icon aria-hidden strokeWidth={2} className="relative h-9 w-9 text-white sm:h-14 sm:w-14" />
                  {on && <span className="absolute -top-3 -right-3 grid h-8 w-8 place-items-center rounded-full bg-ink text-white"><Check aria-hidden className="h-5 w-5" strokeWidth={3} /></span>}
                </span>
                <span>
                  <span className="block text-2xl leading-tight font-extrabold sm:text-[1.7rem]">{s.title}</span>
                  <span className="mt-1.5 block text-lg leading-snug">{s.detail}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-20 lg:float-left lg:max-w-[calc(100%-16rem)]">
        <p aria-live="polite" className="min-h-[3.3em] max-w-[22em] text-[clamp(1.7rem,3.8vw,3.6rem)] leading-[1.18] font-bold tracking-[-0.02em]">
          “Hi Athul, I need{" "}
          {chosen.length === 0 ? <span className="opacity-75">something built</span> : (
            <AnimatePresence initial={false} mode="popLayout">
              {chosen.map((s, i) => (
                <motion.span key={s.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  {i > 0 && (i === chosen.length - 1 ? " and " : ", ")}
                  <span className="underline decoration-2 underline-offset-[0.14em]">{s.ask}</span>
                </motion.span>
              ))}
            </AnimatePresence>
          )}
          .”
        </p>
      </div>
      {/* On phones the button follows along once something is picked, so it's always in reach */}
      <button onClick={send} className={`btn btn-ink z-10 mt-8 px-7 py-4 text-lg lg:float-right lg:mt-20 ${chosen.length ? "sticky bottom-6 lg:static" : ""}`}>
        Send this request{chosen.length > 0 && ` (${chosen.length})`}
      </button>
      <div className="clear-both" />
    </Section>
  );
}
