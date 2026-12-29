"use client";

import { X } from "lucide-react";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import { Elephant, Palm } from "./Landscape";

/** Things that stop the traffic where a section has something worth reading. */
export type BlockKind = "tree" | "elephant" | "tea" | "cow" | "geese" | "roadwork" | "beaver";

const Cow = () => (
  <g>
    <path d="M-44 22C-52-8-34-24-8-24H18C36-24 44-8 42 22Z" fill="#f6efe2" /><path d="M-30-14C-18-26-4-20-6-8-10 4-28 4-30-14ZM8-22C22-26 34-14 28-4 18 2 6-8 8-22ZM-14 10C-4 4 8 10 6 22H-16Z" fill="#8b5a36" />
    <path d="M-40 22C-44 12-30 10-22 16L-18 24H-40ZM18 24C16 12 32 8 42 16L44 24Z" fill="#e6dac6" /><path d="M-44 4C-56 6-56 20-50 26" stroke="#8b5a36" strokeWidth="3.500" fill="none" strokeLinecap="round" />
    <path d="M28-30C32-42 54-42 58-28L60-8C60 2 46 4 42-4Z" fill="#8b5a36" /><path d="M42-8C44-14 60-14 62-6 62 4 46 6 42-2Z" fill="#f3c9b5" />
    <path d="M30-32C20-36 16-28 20-24 26-22 30-26 32-28ZM56-32C66-36 70-28 66-24 62-22 58-26 56-28Z" fill="#8b5a36" /><path d="M34-36C28-44 32-52 36-54 34-46 38-42 42-38ZM52-38C56-42 60-46 58-54 64-50 64-42 56-36Z" fill="#fff" />
    <path d="M36-22q4 4 8 0M50-22q4 4 8 0" stroke="#20160f" strokeWidth="2.500" fill="none" />
    <g className="zzz" fill="#fff" fontWeight="900"><text x="58" y="-50" fontSize="18">z</text><text x="70" y="-62" fontSize="24">z</text></g>
  </g>
);

const TeaStall = () => (
  <g>
    <path d="M-44 34V-36H-39V34ZM39 34V-36H44V34Z" fill="#8b5a36" /><path d="M-54-32-44-56H44L54-32Z" fill="var(--color-kerala-red)" /><path d="M-32-32-26-56H-9L-11-32ZM11-32 9-56H26L32-32Z" fill="#fff" />
    <path d="M-48 2H48V34H-48Z" fill="var(--color-kerala-green)" /><path d="M-52-3H52V5H-52Z" fill="#c98f45" />
    <text y="25" textAnchor="middle" fontSize="19" fontWeight="900" fill="#fff">TEA</text>
    <path d="M-30-4V-18C-30-24-10-24-10-18V-4ZM-10-14 0-20-8-6Z" fill="#c4ccd3" /><path d="M-24-22h8v-4h-8z" fill="#8d969f" />
    <path d="M9-3 7-17H18L16-3ZM24-3 22-17H33L31-3Z" fill="#b5703a" /><path d="M7-17H18V-13H7.500ZM22-17H33V-13H22.500Z" fill="#fff3dc" />
    <g className="steam" stroke="#fff" strokeWidth="2.500" fill="none" strokeLinecap="round"><path d="M12-21q-4-4 0-8" /><path d="M27-21q-4-4 0-8" /></g>
  </g>
);

const Goose = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-4 14V24H-9M6 14V24H1" stroke="#20160f" strokeWidth="3" fill="none" /><path d="M-26-4C-18 18 14 22 20 2 18-10 4-10-4-8-14-6-20-2-26-4Z" fill="#8a6f55" /><path d="M-18 0C-10 10 4 10 12 0 2-6-10-4-18 0Z" fill="#6b5540" />
    <path d="M10 4C14-8 10-20 12-28 14-38 28-38 28-28L38-25 28-22C22-20 22-8 20 4Z" fill="#14171c" /><path d="M16-24C16-32 22-30 22-24 20-20 17-20 16-24Z" fill="#fff" />
  </g>
);

const RoadWork = () => (
  <g>
    <path d="M-40 34-34-14H-28L-30 34ZM40 34 34-14H28L30 34Z" fill="#8d969f" /><path d="M-54-26H54V-6H-54ZM-54 4H54V20H-54Z" fill="#fff" />
    <path d="M-54-26H-40L-50-6H-54ZM-24-26H-6L-16-6H-34ZM10-26H28L18-6H0ZM44-26H54V-22L46-6H34ZM-54 4H-42L-50 20H-54ZM-26 4H-8L-16 20H-34ZM8 4H26L18 20H0ZM42 4H54L52 20H34Z" fill="#ff7a1a" />
    <g className="flame-slow"><circle cx="-40" cy="-34" r="8" fill="var(--color-kerala-yellow)" /><circle cx="40" cy="-34" r="8" fill="var(--color-kerala-yellow)" /></g>
  </g>
);

const Beaver = () => (
  <g>
    <path d="M-58 14H54V32H-58Z" fill="#8b5a36" /><ellipse cx="54" cy="23" rx="6" ry="9" fill="#e0b27c" /><ellipse cx="54" cy="23" rx="3" ry="5" fill="#c98f45" /><path d="M-48 20h24M-14 26h30M22 19h18" stroke="#6b4226" strokeWidth="2.500" />
    <path d="M-26 12C-50 14-56 0-46-6-36-8-28-2-20 6Z" fill="#3a2419" /><path d="M-26 14C-32-14-14-30 4-28 22-28 28-10 22 14Z" fill="#7a4a2b" />
    <circle cx="10" cy="-30" r="19" fill="#8b5a36" /><circle cx="-4" cy="-45" r="6" fill="#7a4a2b" /><circle cx="22" cy="-46" r="6" fill="#7a4a2b" /><ellipse cx="14" cy="-22" rx="11" ry="8" fill="#c98f45" /><path d="M9-16H19V-7H9ZM14-16V-7" fill="#fff" stroke="#c4ccd3" strokeWidth="1.500" /><ellipse cx="14" cy="-27" rx="5" ry="3.500" fill="#20160f" /><circle cx="3" cy="-34" r="2.600" fill="#20160f" /><circle cx="21" cy="-35" r="2.600" fill="#20160f" />
    <path d="M-12-46C-10-62 30-64 31-47Z" fill="#fbd40a" /><path d="M-15-47H36V-42H-15Z" fill="#dcb600" />
  </g>
);

const BLOCKS: Record<BlockKind, { art: ReactNode; title: string; joke: string }> = {
  tree: { art: <g transform="translate(-54 34) scale(1)" fill="var(--color-kerala-green)"><Palm x={0} y={0} /></g>, title: "Tree on the road!", joke: "Running git revert coconut-tree. Read about me while it loads." },
  elephant: { art: <g transform="translate(-8 48) scale(.62)"><Elephant x={0} y={0} /></g>, title: "Elephant crossing", joke: "He never forgets. Neither do my databases. Have a look at my projects." },
  tea: { art: <TeaStall />, title: "Tea break", joke: "The driver runs on tea. So does my code. Pick what you need meanwhile." },
  cow: { art: <g transform="translate(-6 4) scale(.8)"><Cow /></g>, title: "Cow on the road", joke: "She has more uptime than any server. We wait." },
  geese: { art: <g transform="translate(-4 0) scale(.85)"><Goose x={-32} y={14} s={0.8} /><Goose x={2} y={-14} s={0.85} /><Goose x={30} y={20} s={0.9} /></g>, title: "Canada geese crossing", joke: "I can handle merge conflicts. I don't argue with geese." },
  roadwork: { art: <RoadWork />, title: "Road work ahead", joke: "Ontario has two seasons: winter and construction. My skills work in both." },
  beaver: { art: <Beaver />, title: "Beaver at work", joke: "He builds dams, I build apps. We both studied logs." },
};

export interface BlockSpot { kind: BlockKind; x: number; y: number; size: number; side: 1 | -1 }

/** One obstacle. The tree stands beside the road and falls; the others wander in from the roadside. */
export function Roadblock({ kind, x, y, size, side, on }: BlockSpot & { on: boolean }) {
  const tree = kind === "tree";
  const away = tree ? "none" : `translateX(${side * 150}%)`;
  return (
    <div data-roadblock={kind} data-on={on} className="absolute" style={{ left: x - size / 2, top: y - size / 2, width: size, height: size }}>
      <svg
        viewBox="-60 -60 120 120"
        className="h-full w-full overflow-visible"
        style={tree
          ? { transformOrigin: "7% 78%", transform: on ? "rotate(78deg)" : "none", transition: on ? "transform .75s cubic-bezier(.6,0,.9,.55)" : "transform .9s ease-in-out" }
          : { transform: on ? "none" : away, opacity: on ? 1 : 0, transition: "transform .7s cubic-bezier(.2,.7,.2,1), opacity .35s" }}
      >
        {BLOCKS[kind].art}
      </svg>
    </div>
  );
}

/** The joke, on a small sign in the corner, for as long as the road is blocked. */
export function Joke({ kind, onMute }: { kind: BlockKind; onMute: () => void }) {
  return (
    <motion.div
      className="fixed bottom-4 left-4 z-40 w-[min(21rem,calc(100vw-7.5rem))] rounded-[12px] bg-white p-1 text-ink shadow-[0_8px_24px_rgb(0_0_0/.28)] sm:bottom-6 sm:left-6"
      initial={{ y: 40, opacity: 0, rotate: -3 }}
      animate={{ y: 0, opacity: 1, rotate: 0, transition: { delay: 0.35, type: "spring", stiffness: 320, damping: 20 } }}
      exit={{ y: 30, opacity: 0, transition: { duration: 0.2 } }}
    >
      <div className="rounded-[9px] border-[3px] border-ink py-2.5 pr-9 pl-3.5">
        <p className="text-lg leading-tight font-black">{BLOCKS[kind].title}</p>
        <p className="mt-0.5 text-[15px] leading-snug font-medium sm:text-base">{BLOCKS[kind].joke}</p>
      </div>
      <button onClick={onMute} aria-label="Hide the jokes" title="Hide the jokes" className="absolute top-1.5 right-1.5 grid h-9 w-9 cursor-pointer place-items-center"><X aria-hidden className="h-5 w-5" /></button>
    </motion.div>
  );
}
