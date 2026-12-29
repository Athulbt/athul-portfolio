"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PortfolioViewModel, ProjectViewModel } from "@/controllers/portfolio.controller";
import { Modal, Reveal, Section, TechLogo } from "../components/ui";

const OPEN_EVENT = "open-project";

/** Opens a project's details from anywhere on the page. */
export const openProject = (id: string) => window.dispatchEvent(new CustomEvent<string>(OPEN_EVENT, { detail: id }));

// Deterministic (no "current time"), so server and client render the same text.
const monthYear = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

const SHEETS = ["bg-ksrtc-red text-white", "bg-ksrtc-cream text-ink", "bg-kerala-green-dark text-white", "bg-kerala-yellow text-ink"];

/** Sheet picture: a real screenshot, else the project's own code, else its delivery pipeline. */
function Cover({ p }: { p: ProjectViewModel }) {
  if (p.image) {
    return <Image src={p.image} alt={`Screenshot of ${p.title}`} fill sizes="(max-width: 1024px) 92vw, 55vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" />;
  }
  if (p.highlight) {
    return (
      <pre aria-hidden className="absolute inset-0 overflow-hidden bg-ink p-5 font-mono text-[11px] leading-[1.7] text-[#ffd77a] sm:p-8 sm:text-sm">
        <span className="mb-4 block text-white/60">{p.highlight.file}</span>
        <code className="block transition-transform duration-1000 ease-out group-hover:-translate-y-16">{p.highlight.code}</code>
      </pre>
    );
  }
  return (
    <div className="absolute inset-0 grid place-items-center bg-ink px-6">
      <div className="relative flex w-full max-w-lg items-center justify-between">
        <span aria-hidden className="absolute inset-x-4 top-1/2 h-px bg-white/30" />
        <span aria-hidden className="pipeline absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-brand " />
        {p.stack.map((t) => <span key={t.id} className="relative [zoom:0.62] sm:[zoom:1]"><TechLogo tech={t} size={52} /></span>)}
      </div>
    </div>
  );
}

/** One sheet of the deck. It sticks, then the next one slides over it while it sinks back. */
function Sheet({ p, i, total, progress, onOpen }: { p: ProjectViewModel; i: number; total: number; progress: MotionValue<number>; onOpen: () => void }) {
  const reduce = useReducedMotion();
  const scale = useTransform(progress, [i / total, 1], [1, 1 - (total - 1 - i) * 0.018]);
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      style={{ top: `calc(5.25rem + ${i * 0.7}rem)`, scale: reduce ? 1 : scale }}
      className={`group sticky mb-6 grid h-[min(36rem,calc(100svh-11.5rem))] min-h-[25rem] w-full origin-top cursor-pointer grid-rows-[2fr_3fr] overflow-hidden rounded-[16px] text-left shadow-[0_-10px_0_rgb(0_0_0/0.16)] lg:grid-cols-[5fr_6fr] lg:grid-rows-1 ${SHEETS[i % SHEETS.length]}`}
    >
      <span className="relative block overflow-hidden lg:order-2"><Cover p={p} /></span>
      <span className="flex min-h-0 flex-col justify-between p-5 sm:p-8 lg:p-10">
        <span className="flex items-start justify-between gap-4 font-medium">
          <span className="tabular-nums">{String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
          <span>{p.category}</span>
        </span>
        <span>
          <b className="display block text-[clamp(2rem,4.2vw,4.2rem)]">{p.title}</b>
          <span className="mt-3 block max-w-[26em] text-lg opacity-90 sm:text-xl">{p.tagline}</span>
        </span>
        <span className="flex items-end justify-between gap-4">
          <span className="hidden flex-wrap gap-2 sm:flex">{p.stack.map((t) => <TechLogo key={t.id} tech={t} size={36} />)}</span>
          <span className="text-sm opacity-85 sm:hidden">{p.stats ? `Updated ${monthYear(p.stats.pushedAt)}` : p.privateNote}</span>
          <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-[4px] bg-white text-ink">
            <ArrowUpRight aria-hidden className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </span>
        </span>
      </span>
    </motion.button>
  );
}

function ProjectDetails({ p }: { p: ProjectViewModel }) {
  const [tab, setTab] = useState<"overview" | "code">("overview");
  return (
    <>
      <h3 className="display text-[clamp(1.8rem,4vw,2.8rem)]">{p.title}</h3>
      <p className="soft mt-2 text-lg">{p.tagline}</p>
      {p.stats && <p className="soft mt-1">{p.stats.language ?? "Code"}, updated {monthYear(p.stats.pushedAt)}</p>}
      {p.highlight && (
        <div className="mt-6 flex gap-6 text-lg font-medium">
          {(["overview", "code"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)} aria-current={tab === t} className={`link cursor-pointer ${tab === t ? "" : "soft"}`}>
              {t === "code" ? "Under the hood" : "Overview"}
            </button>
          ))}
        </div>
      )}
      {tab === "overview" || !p.highlight ? (
        <div className="mt-6">
          <p className="max-w-[42em] text-lg">{p.description}</p>
          <h4 className="mt-7 text-lg font-bold">How it&apos;s built</h4>
          <ul className="soft mt-2 list-disc space-y-1.5 pl-5">
            {p.architecture.map((a) => <li key={a}>{a}</li>)}
          </ul>
          <h4 className="mt-7 text-lg font-bold">Stack</h4>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
            {p.stack.map((t) => <li key={t.id} className="flex items-center gap-2"><TechLogo tech={t} /> {t.name}</li>)}
          </ul>
        </div>
      ) : (
        <div className="mt-6">
          <p className="soft font-mono text-sm">{p.highlight.file}</p>
          <pre className="mt-2 overflow-x-auto rounded-[4px] bg-ink p-4 font-mono text-[13px] leading-relaxed text-[#e8edf0]"><code>{p.highlight.code}</code></pre>
          <h4 className="mt-7 text-lg font-bold">What&apos;s going on here</h4>
          <ul className="soft mt-2 list-disc space-y-1.5 pl-5">
            {p.highlight.notes.map((n) => <li key={n}>{n}</li>)}
          </ul>
        </div>
      )}
    </>
  );
}

export default function Projects({ projects, moreRepos }: { projects: ProjectViewModel[]; moreRepos: PortfolioViewModel["moreRepos"] }) {
  const [selected, setSelected] = useState<ProjectViewModel | null>(null);
  const close = useCallback(() => setSelected(null), []);
  const deck = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: deck, offset: ["start start", "end end"] });

  useEffect(() => {
    const show = (e: Event) => setSelected(projects.find((p) => p.id === (e as CustomEvent<string>).detail) ?? null);
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, [projects]);

  return (
    <Section id="projects" tone="dusk" dark land="fort" lane="left" sign="guide" block="elephant" title="Work" count={projects.length} intro="Open any project to see how it works, with real code from my repos.">
      <div ref={deck}>
        {projects.map((p, i) => <Sheet key={p.id} p={p} i={i} total={projects.length} progress={scrollYProgress} onOpen={() => setSelected(p)} />)}
      </div>

      <Reveal className="mt-14">
        <h3 className="text-2xl font-bold">More on GitHub</h3>
        <ul className="mt-4 text-lg">
          {moreRepos.map((r) => (
            <li key={r.name}>
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="rule group flex flex-wrap items-baseline justify-between gap-x-6 border-t py-4 transition-[padding] duration-300 hover:pl-4">
                <span className="text-2xl font-bold transition-colors group-hover:text-kerala-yellow">{r.name}</span>
                <span className="soft">{r.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>

      <Modal
        open={!!selected}
        onClose={close}
        title={selected ? selected.category : "Project"}
        footer={selected && (
          <>
            {selected.repoUrl && <a href={selected.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ink">View on GitHub</a>}
            {selected.liveUrl && <a href={selected.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ink">Visit live site</a>}
            {selected.privateNote && <span className="soft">{selected.privateNote}</span>}
          </>
        )}
      >
        {selected && <ProjectDetails key={selected.id} p={selected} />}
      </Modal>
    </Section>
  );
}
