"use client";

import { Bot, CalendarCheck, Check, Container, Database, Globe, Layers, LayoutDashboard, Plus, Wrench, type LucideIcon } from "lucide-react";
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
    <Section id="services" tone="orange" title="Services" count={services.length} lines={false} intro="Tap what you need and I'll write the request for you.">
      <ul className="rule grid border-t border-l sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => {
          const Icon = ICONS[s.id];
          const on = picked.includes(s.id);
          return (
            <li key={s.id} className="rule relative border-r border-b">
              <button
                onClick={() => toggle(s.id)}
                aria-pressed={on}
                className={`group relative flex h-full w-full cursor-pointer gap-4 overflow-hidden p-5 text-left transition-colors duration-300 sm:min-h-[15rem] sm:flex-col sm:justify-between sm:p-6 ${on ? "text-ink" : "text-white"}`}
              >
                {/* White floods the cell from its corner when picked */}
                <span aria-hidden className={`absolute inset-0 bg-white transition-[clip-path] duration-500 ease-out ${on ? "[clip-path:circle(150%_at_92%_10%)]" : "[clip-path:circle(0%_at_92%_10%)]"}`} />
                <span className="relative flex shrink-0 items-start justify-between">
                  <Icon aria-hidden strokeWidth={1.4} className="h-9 w-9 transition-transform duration-500 group-hover:-rotate-12 sm:h-12 sm:w-12" />
                </span>
                <span className="relative pr-8 sm:pr-0">
                  <span className="block text-2xl leading-tight font-bold tracking-[-0.03em]">{s.title}</span>
                  <span className="mt-1.5 block text-base sm:text-lg sm:leading-snug">{s.detail}</span>
                </span>
                <span className={`absolute top-5 right-5 grid h-8 w-8 place-items-center rounded-full border sm:top-6 sm:right-6 ${on ? "border-ink bg-ink text-white" : "border-white/60"}`}>
                  {on ? <Check aria-hidden className="h-4 w-4" /> : <Plus aria-hidden className="h-4 w-4" />}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-12 lg:float-left lg:max-w-[calc(100%-16rem)]">
        <p aria-live="polite" className="min-h-[3.3em] max-w-[22em] text-[clamp(1.7rem,3.8vw,3.6rem)] leading-[1.1] font-bold tracking-[-0.04em]">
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
      <button onClick={send} className={`btn btn-ink z-10 mt-8 px-7 py-4 text-lg lg:float-right lg:mt-12 ${chosen.length ? "sticky bottom-6 lg:static" : ""}`}>
        Send this request{chosen.length > 0 && ` (${chosen.length})`}
      </button>
      <div className="clear-both" />
    </Section>
  );
}
