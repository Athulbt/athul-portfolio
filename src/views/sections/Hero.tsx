"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import type { Profile, Tech } from "@/models/types";
import { openChat } from "../components/ChatWidget";
import { openContact } from "../components/ContactModal";
import TechCube from "../components/TechCube";

const EASE = [0.2, 0.7, 0.2, 1] as const;

/**
 * Sunset over the first hill: a flat sun, my portrait, and my name standing on the horizon.
 * The panel is a size container, so everything is measured in cqw/cqh and keeps its proportions.
 */
export default function Hero({ profile, tools }: { profile: Profile; tools: Tech[] }) {
  const reduce = useReducedMotion();
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const portraitX = useTransform(mx, [-1, 1], [12, -12]);
  const sunX = useTransform(mx, [-1, 1], [-16, 16]);
  // The sun sets, and the name sinks behind the hill, as you drive off.
  const { scrollY } = useScroll();
  const sunset = useTransform(scrollY, [0, 900], [0, reduce ? 0 : 260]);
  const sink = useTransform(scrollY, [0, 900], [0, reduce ? 0 : 130]);

  return (
    <section
      id="home"
      className="relative h-[var(--hero-h)] overflow-hidden bg-ksrtc-red text-white [container-type:size]"
      onPointerMove={(e) => {
        if (!reduce && e.pointerType === "mouse") mx.set((e.clientX / window.innerWidth) * 2 - 1);
      }}
    >
      <motion.div aria-hidden style={{ x: sunX, y: sunset }} className="absolute inset-0">
        <motion.span
          className="absolute top-[max(16cqh,12rem)] left-1/2 block aspect-square w-[min(74cqh,96cqw)] rounded-full bg-kerala-yellow md:top-[13cqh] md:w-[min(84cqh,66cqw)] md:portrait:top-auto md:portrait:bottom-[26cqw] md:portrait:w-[66cqw]"
          style={{ x: "-50%" }}
          initial={{ opacity: 0, y: "35%" }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, ease: EASE }}
        />
      </motion.div>

      {/* Portrait. The head sits 60% across the cut-out, so that point is centred. */}
      <motion.div style={{ x: portraitX }} className="absolute inset-0">
        <motion.div
          className="absolute top-[max(19cqh,12.5rem)] left-1/2 aspect-square w-[min(80cqh,190cqw,calc(170cqh-47rem))] md:top-[7cqh] md:w-[min(116cqh,104cqw)] md:portrait:top-auto md:portrait:bottom-0 md:portrait:w-[98cqw]"
          style={{ x: "-59.8%" }}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.15, ease: EASE }}
        >
          <Image src={profile.cutout} alt={`Portrait of ${profile.name}`} fill priority unoptimized className="object-contain" />
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute top-[5.75rem] left-[var(--gutter)] max-w-[calc(100%-2*var(--gutter)-8.25rem)] md:top-[30cqh] md:max-w-[min(22rem,24cqw)] md:portrait:top-[11cqh] md:portrait:max-w-[24rem]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
      >
        <p className="text-lg leading-snug font-semibold md:text-[clamp(1.2rem,1.75cqw,1.9rem)]">
          I build modern software, create digital experiences and turn ideas into reality.
        </p>
        <div className="mt-6 hidden flex-col items-start gap-3 md:flex">
          <button onClick={() => openContact("website")} className="btn btn-white">Need a website?</button>
          <button onClick={openChat} className="link cursor-pointer py-1 text-lg font-semibold decoration-white/70">Chat with me</button>
        </div>
      </motion.div>

      <motion.div
        className="absolute top-[5.75rem] right-[var(--gutter)] w-[7.25rem] md:top-[24cqh] md:w-[clamp(11.5rem,14.5cqw,16rem)] md:portrait:top-[11cqh]"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
      >
        <TechCube techs={tools} />
        <p className="mt-2.5 text-center text-sm font-semibold md:text-base">Drag my toolbox</p>
      </motion.div>

      {/* The name stands on the hill */}
      <motion.div style={{ y: sink }} className="absolute bottom-[calc(var(--hill-h)*0.6+7.4rem)] left-[var(--gutter)] md:bottom-[calc(var(--hill-h)*0.56)]">
        <h1 aria-label={profile.name} className="flex text-[min(27cqw,20cqh)] leading-[0.76] font-black tracking-[-0.03em] [text-shadow:0.035em_0.03em_0_var(--color-ksrtc-red-dark)] md:text-[min(15.6cqw,25cqh)]">
          {[..."ATHUL"].map((c, i) => (
            <motion.span key={i} aria-hidden className="inline-block" initial={{ y: "120%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.3 + i * 0.07, ease: EASE }}>
              {c}
            </motion.span>
          ))}
        </h1>
      </motion.div>

      <motion.a
        href="#contact"
        className="group absolute right-[var(--gutter)] bottom-[calc(var(--hill-h)*0.62+0.6rem)] left-[var(--gutter)] z-[2] flex items-stretch gap-3.5 rounded-[14px] bg-ink p-3 md:bottom-[calc(var(--hill-h)+1.5rem)] md:left-auto md:w-[19.5rem]"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
      >
        <Image src="/media/athul-card.jpg" alt="" width={112} height={112} className="h-[4.25rem] w-[4.25rem] rounded-[8px] md:h-[5rem] md:w-[5rem]" />
        <span className="flex min-w-0 flex-1 items-center justify-between gap-2">
          <span className="min-w-0"><b className="block text-xl leading-tight font-bold">Let’s Talk</b><span className="text-[15px] whitespace-nowrap text-white/80">Software Developer</span></span>
          <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full bg-kerala-yellow text-ink">
            <ArrowUpRight aria-hidden className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </span>
        </span>
      </motion.a>

      {/* Where the road starts: on the crest of the first hill */}
      <i data-road="kerala" aria-hidden className="absolute bottom-0 left-[66%] h-[calc(var(--hill-h)*0.58)] w-0 md:left-[58%]" />
    </section>
  );
}
