"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { Profile, Tech } from "@/models/types";
import { openChat } from "../components/ChatWidget";
import { openContact } from "../components/ContactModal";
import TechCube from "../components/TechCube";
import { Plus, Spark, Streaks } from "../components/ui";

const EASE = [0.2, 0.7, 0.2, 1] as const;
const WORD = "DEVELOPER";
const COLUMNS = ["left-0", "left-1/4 hidden md:block", "left-1/2 hidden md:block", "left-3/4 hidden md:block", "left-full"];
const ROWS = ["top-[4.5rem]", "top-[42%] hidden md:block", "top-[72%] hidden md:block"];

/**
 * An orange panel on a dark ground. The panel is a size container, so everything on it
 * is measured in cqw/cqh (percent of the panel) and keeps its proportions on any screen.
 */
export default function Hero({ profile, tools, year }: { profile: Profile; tools: Tech[]; year: number }) {
  const reduce = useReducedMotion();
  // The portrait and the backdrop word drift in opposite directions with the cursor.
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const portraitX = useTransform(mx, [-1, 1], [12, -12]);
  const wordX = useTransform(mx, [-1, 1], [-18, 18]);

  return (
    <section
      id="home"
      className="relative h-[var(--hero-h)] overflow-hidden bg-ink text-white [--line:rgb(255_255_255/0.22)]"
      onPointerMove={(e) => {
        if (!reduce && e.pointerType === "mouse") mx.set((e.clientX / window.innerWidth) * 2 - 1);
      }}
    >
      <div aria-hidden className="absolute inset-0 bg-[#f04a22] md:inset-x-[4.5%] md:inset-y-[7.5%] md:blur-xl" />
      <Streaks />

      <motion.div
        className="absolute inset-0 overflow-hidden rounded-[2px] bg-[linear-gradient(112deg,rgb(190_66_16/0.84)_0%,rgb(217_75_22/0.8)_38%,rgb(243_77_40/0.84)_100%)] shadow-[0_0_90px_rgb(243_77_40/0.35)] [container-type:size] md:inset-x-[3.5%] md:inset-y-[5.5%]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        {/* Backdrop word */}
        <motion.div
          aria-hidden
          style={{ x: wordX }}
          className="absolute inset-x-[var(--gutter)] top-[14.5rem] flex justify-between text-[min(14.2cqw,34cqh)] leading-[0.8] font-extrabold text-white md:top-[calc(4.5rem+5cqh)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.09 }}
          transition={{ duration: 1.4, delay: 0.5 }}
        >
          {[...WORD].map((c, i) => <span key={i}>{c}</span>)}
        </motion.div>

        {/* Architectural grid */}
        <motion.div aria-hidden className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.3 }}>
          {ROWS.map((r) => <span key={r} className={`absolute inset-x-0 h-px bg-[var(--line)] ${r}`} />)}
          <div className="absolute inset-y-0 right-[var(--gutter)] left-[var(--gutter)]">
            {COLUMNS.map((c) => <span key={c} className={`absolute inset-y-0 w-px bg-[var(--line)] ${c}`} />)}
            {COLUMNS.map((c) => <Plus key={c} className={`top-[4.5rem] ${c}`} />)}
            {["left-0", "left-1/4", "left-3/4", "left-full"].map((c) => <Plus key={c} className={`top-[42%] hidden md:block ${c}`} />)}
            {["left-0", "left-3/4", "left-full"].map((c) => <Plus key={c} className={`top-[72%] hidden md:block ${c}`} />)}
          </div>
        </motion.div>

        {/* Portrait. The head sits 60% across the cut-out, so that point is centred; the mask melts the jacket into the panel. */}
        <motion.div
          style={{ x: portraitX }}
          className="absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_58%,transparent_96%)]"
        >
          <motion.div
            className="absolute top-[max(17cqh,11.5rem)] left-1/2 aspect-square w-[min(77cqh,185cqw)] md:top-[4.5cqh] md:w-[min(124cqh,108cqw)] md:portrait:top-auto md:portrait:w-[92cqw] md:portrait:bottom-0"
            style={{ x: "-59.8%" }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.15, ease: EASE }}
          >
            <Image src={profile.cutout} alt={`Portrait of ${profile.name}`} fill priority unoptimized className="object-contain" />
          </motion.div>
        </motion.div>

        {/* Introduction */}
        <motion.div
          className="absolute top-[5.5rem] left-[var(--gutter)] max-w-[calc(100%-2*var(--gutter)-8.25rem)] pl-3 md:top-[calc(42%+1.1rem)] md:max-w-[min(18rem,23cqw)] md:pl-0"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
        >
          <p className="text-sm leading-[1.6] md:text-[15px] font-medium uppercase">
            I build modern software, <br className="hidden xl:block" />create digital experiences <br className="hidden xl:block" />and turn ideas into reality.
          </p>
          <div className="mt-4 hidden flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium md:flex">
            <button onClick={() => openContact("website")} className="link cursor-pointer decoration-white/60">Need a website?</button>
            <button onClick={openChat} className="link cursor-pointer decoration-white/60">Chat with me</button>
          </div>
        </motion.div>

        {/* 3D toolbox: beside the introduction on phones, mid-right on larger screens */}
        <motion.div
          className="absolute top-[5.5rem] right-[calc(var(--gutter)+0.5rem)] w-[7.25rem] md:top-[calc(42%-3rem)] md:right-[var(--gutter)] md:w-[clamp(11.5rem,14.5cqw,16rem)]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
        >
          <div className="float rounded-[3px] bg-white/90 p-1.5 text-ink md:p-2">
            <TechCube techs={tools} />
            <span className="flex items-start gap-1.5 px-0.5 pt-1.5 pb-0.5 md:px-1 md:pt-2">
              <Spark className="mt-[3px] hidden h-3.5 w-3.5 shrink-0 md:block" />
              <span className="min-w-0 leading-snug">
                <b className="block truncate text-sm font-semibold uppercase">My toolbox</b>
                <span className="text-xs whitespace-nowrap text-ink/75">/ Drag to spin</span>
              </span>
            </span>
          </div>
        </motion.div>

        {/* Name */}
        <div className="absolute bottom-[8.25rem] left-[var(--gutter)] md:bottom-[3.75cqh]">
          <p className="mb-1 text-lg font-semibold">©{year}</p>
          <h1 aria-label={profile.name} className="flex overflow-hidden pr-[0.06em] text-[min(26.5cqw,20cqh)] leading-[0.8] font-extrabold tracking-[-0.05em] md:text-[min(15cqw,22.5cqh,calc((100cqw-26rem)/3.3))]">
            {[..."ATHUL"].map((c, i) => (
              <motion.span key={i} aria-hidden className="inline-block py-[0.04em]" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.3 + i * 0.06, ease: EASE }}>
                {c}
              </motion.span>
            ))}
          </h1>
        </div>

        {/* Let's talk */}
        <motion.a
          href="#contact"
          className="group absolute right-[var(--gutter)] bottom-5 left-[var(--gutter)] flex items-stretch gap-3.5 rounded-[4px] bg-[#080808]/95 p-3 transition-colors hover:bg-black md:bottom-[3.75cqh] md:left-auto md:w-[19.375rem]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
        >
          <Image src="/media/athul-thumb.jpg" alt="" width={112} height={112} className="h-[5.0625rem] w-[5.0625rem] rounded-[2px]" />
          <span className="flex min-w-0 flex-1 flex-col justify-between">
            <span className="flex items-start justify-between text-sm text-white/75">Let’s Talk <Spark className="h-[18px] w-[18px] text-white" /></span>
            <span className="flex items-end justify-between gap-2">
              <span className="min-w-0"><b className="block text-base leading-tight font-semibold">{profile.shortName}</b><span className="text-[13px] whitespace-nowrap text-white/75">Software Developer</span></span>
              <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden bg-white text-ink">
                <ArrowUpRight aria-hidden className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </span>
          </span>
        </motion.a>
      </motion.div>
    </section>
  );
}
