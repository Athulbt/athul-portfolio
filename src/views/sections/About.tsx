"use client";

import Image from "next/image";
import { RotateCw } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from "react";
import type { Profile } from "@/models/types";
import LiveAvatar from "../components/LiveAvatar";
import { FramedCard, Reveal, Section } from "../components/ui";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.28, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** The opening statement lights up word by word as you scroll through it. */
function Statement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="text-[clamp(1.9rem,4.7vw,4.9rem)] leading-[1.12] font-bold tracking-[-0.02em]">
      {reduce ? text : words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
      ))}
    </p>
  );
}

/** The photo on one side, my 3D avatar on the other. */
function FlipPhoto({ profile }: { profile: Profile }) {
  const [flipped, setFlipped] = useState(false);
  const face = "backface-hidden";
  return (
    <button onClick={() => setFlipped(!flipped)} aria-label={flipped ? "Show my photo" : "Show my 3D avatar"} className="group block w-full cursor-pointer text-left" style={{ perspective: 1400 }}>
      <motion.div
        className="relative"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0, rotateZ: flipped ? 2 : -3 }}
        whileHover={{ rotateZ: 0 }}
        transition={{ type: "spring", stiffness: 70, damping: 14 }}
      >
        <div className={`${face} shadow-[0_24px_50px_-20px_rgb(22_4_3/0.5)]`}>
          <FramedCard name={profile.shortName} tag="Open to work">
            <Image src={profile.photo} alt={profile.name} width={760} height={760} sizes="(max-width: 1024px) 24rem, 30vw" className="aspect-square w-full object-cover object-[62%_50%]" />
          </FramedCard>
        </div>
        <div className={`${face} absolute inset-0`} style={{ transform: "rotateY(180deg)" }}>
          <FramedCard name={`${profile.shortName} in 3D`} tag="Hi there"><LiveAvatar className="aspect-square w-full" sizes="24rem" /></FramedCard>
        </div>
      </motion.div>
      <span className="soft mt-6 flex items-center gap-2 font-medium">
        <RotateCw aria-hidden className="h-4 w-4 transition-transform duration-500 group-hover:rotate-180" /> Flip me
      </span>
    </button>
  );
}

export default function About({ profile, repoCount }: { profile: Profile; repoCount: number }) {
  const [lead, ...rest] = profile.summary;
  const facts = [
    { k: "Based in", v: profile.location },
    { k: "Focus", v: "Full stack web" },
    { k: "Public repos", v: repoCount > 0 ? String(repoCount) : "On GitHub" },
    { k: "Languages", v: "English, Malayalam" },
  ];

  return (
    <Section id="about" tone="forest" dark land="beach" lane="right" sign="station" block="tree" title="About">
      <Statement text={lead} />
      <div className="mt-16 grid gap-12 sm:mt-24 lg:grid-cols-3 lg:gap-0">
        <Reveal className="max-w-sm px-2 lg:pr-10"><FlipPhoto profile={profile} /></Reveal>
        <div className="flex flex-col justify-between lg:col-span-2 lg:pl-8">
          <Reveal className="grid gap-6 text-xl leading-normal sm:grid-cols-2 sm:gap-10">
            {rest.map((p) => <p key={p} className="soft">{p}</p>)}
          </Reveal>
          <dl className="mt-12">
            {facts.map((f, i) => (
              <Reveal key={f.k} delay={i * 0.07}>
                <div className="rule group flex flex-wrap items-baseline justify-between gap-x-6 border-t py-3.5 transition-[padding] duration-300 hover:pl-4">
                  <dt className="soft">{f.k}</dt>
                  <dd className="text-2xl font-bold transition-colors group-hover:text-kerala-yellow">{f.v}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
