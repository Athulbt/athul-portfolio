"use client";

import { useAnimationFrame, useInView, useReducedMotion } from "motion/react";
import { useRef, useState, type FormEvent } from "react";
import type { ContactKind } from "@/models/contact.model";
import type { Profile } from "@/models/types";
import { openBuildInfo } from "../components/BuildInfo";
import { openChat } from "../components/ChatWidget";
import { openContact } from "../components/ContactModal";
import { openTerminal } from "../components/Terminal";
import { Reveal, Streaks } from "../components/ui";

const TOPICS: { kind: ContactKind; label: string }[] = [
  { kind: "website", label: "a new website" },
  { kind: "hire", label: "a job opening" },
  { kind: "hello", label: "saying hello" },
];
const BLANK = "border-0 border-b-2 border-white/50 bg-transparent px-1 text-[#ff8a5e] placeholder:text-white/50 focus:border-white focus:outline-none";

/** Headline whose letters swell near the cursor, and breathe in a wave when there isn't one. */
function LivingHeadline({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const letters = useRef<(HTMLSpanElement | null)[]>([]);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const box = useRef<HTMLHeadingElement>(null);
  const visible = useInView(box);

  useAnimationFrame((time) => {
    if (reduce || !visible) return;
    letters.current.forEach((el, i) => {
      if (!el) return;
      let target = 550 + 330 * Math.sin(time / 900 - i * 0.65);
      if (pointer.current) {
        const r = el.getBoundingClientRect();
        const d = Math.hypot(pointer.current.x - (r.left + r.width / 2), pointer.current.y - (r.top + r.height / 2));
        target = 200 + 700 * Math.max(0, 1 - d / (window.innerWidth * 0.28));
      }
      const current = Number(el.style.fontWeight) || 800;
      el.style.fontWeight = String(Math.round(current + (target - current) * 0.14));
    });
  });

  return (
    <h2
      ref={box}
      aria-label={text}
      onPointerMove={(e) => { if (e.pointerType === "mouse") pointer.current = { x: e.clientX, y: e.clientY }; }}
      onPointerLeave={() => { pointer.current = null; }}
      className="display cursor-default text-[min(21vw,24rem)] whitespace-pre"
    >
      {[...text].map((c, i) => <span key={i} aria-hidden ref={(el) => { letters.current[i] = el; }}>{c}</span>)}
    </h2>
  );
}

/** A letter with blanks. It becomes an email the visitor sends from their own account. */
function LetterForm() {
  const [kind, setKind] = useState<ContactKind>("website");
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    openContact(kind, { name: String(data.get("name")).trim(), message: String(data.get("message")).trim() });
  };
  return (
    <form onSubmit={submit} className="text-[clamp(1.5rem,3vw,2.7rem)] leading-[1.55] font-semibold tracking-[-0.03em]">
      <p>
        Hi Athul, I&apos;m{" "}
        <input name="name" aria-label="Your name" placeholder="your name" required maxLength={80} autoComplete="name" className={`${BLANK} w-[8.5em] max-w-full`} />{" "}
        and I&apos;m writing about{" "}
        <select name="topic" aria-label="What it's about" value={kind} onChange={(e) => setKind(e.target.value as ContactKind)} className={`${BLANK} max-w-full cursor-pointer`}>
          {TOPICS.map((t) => <option key={t.kind} value={t.kind} className="bg-white text-lg text-ink">{t.label}</option>)}
        </select>.
      </p>
      <textarea name="message" aria-label="Your message" placeholder="Here's what I have in mind..." required maxLength={1500} rows={3} className={`${BLANK} mt-4 block w-full resize-y text-[0.8em] leading-normal`} />
      <button className="btn btn-white mt-8 px-7 py-4 text-lg tracking-normal">Write the email</button>
    </form>
  );
}

export default function Contact({ profile, year }: { profile: Profile; year: number }) {
  return (
    <section id="contact" className="tone-ink relative overflow-hidden px-[var(--gutter)] pt-20 pb-8 sm:pt-28">
      <Streaks faint />
      <div className="relative">
        <LivingHeadline text="Let’s talk" />
        <div className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-0">
          <Reveal className="lg:col-span-2 lg:pr-12"><LetterForm /></Reveal>
          <Reveal delay={0.1} className="text-lg lg:pl-8">
            <p>I&apos;m open to full stack developer roles in Canada, and to website projects of any size.</p>
            <ul className="mt-6 space-y-2.5">
              <li><button onClick={() => openContact("hello")} className="link cursor-pointer break-all">{profile.email}</button></li>
              <li><a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="link">LinkedIn</a></li>
              <li><a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="link">GitHub</a></li>
              <li><button onClick={openChat} className="link cursor-pointer">Chat with me</button></li>
            </ul>
          </Reveal>
        </div>
        <footer className="rule soft mt-20 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t pt-6 pr-16">
          <span>©{year} {profile.name}</span>
          <span className="flex flex-wrap gap-x-7 gap-y-2">
            <button onClick={openBuildInfo} className="link cursor-pointer">How I built this</button>
            <a href={profile.links.repo} target="_blank" rel="noopener noreferrer" className="link">Source code</a>
            <button onClick={openTerminal} className="link cursor-pointer">Terminal</button>
          </span>
        </footer>
      </div>
    </section>
  );
}
