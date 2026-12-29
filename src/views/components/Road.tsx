"use client";

import { AnimatePresence, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Joke, Roadblock, type BlockKind, type BlockSpot } from "./Roadblock";

/** The trip has three legs, each with its own vehicle. */
type Leg = "kerala" | "flight" | "canada";
interface Track { w: number; h: number; road: number; d: Record<Leg, string>; blocks: (BlockSpot & { leg: Leg })[] }
/** A leg sampled from top to bottom, so its vehicle can be placed from a page height alone. */
interface Samples { x: Float32Array; y: Float32Array; turn: Float32Array }

/** Joins the straight lanes ([data-road] elements) of every section into one winding route per leg. */
function layRoad(main: HTMLElement): Track {
  const box = main.getBoundingClientRect();
  const lanes = (leg: Leg) => [...main.querySelectorAll<HTMLElement>(`[data-road="${leg}"]`)]
    .map((el) => el.getBoundingClientRect())
    .filter((r) => r.height > 0)
    .map((r) => ({ x: r.left + r.width / 2 - box.left, top: r.top - box.top, bottom: r.bottom - box.top }));
  const join = (leg: Leg) => lanes(leg).map((lane, i, all) => {
    const prev = all[i - 1];
    if (!prev) return `M${lane.x} ${lane.top}V${lane.bottom}`;
    const bend = (lane.top - prev.bottom) * 0.56;
    return `C${prev.x} ${prev.bottom + bend} ${lane.x} ${lane.top - bend} ${lane.x} ${lane.top}V${lane.bottom}`;
  }).join("");
  const road = Math.min(66, Math.max(27, box.width * 0.046));
  // Every [data-block] marker puts an obstacle on the lane that runs beside it.
  const blocks = [...main.querySelectorAll<HTMLElement>("[data-block]")].flatMap((el) => {
    const leg = el.dataset.leg as Leg;
    const y = el.getBoundingClientRect().top - box.top;
    const lane = lanes(leg).find((l) => l.top < y && l.bottom > y);
    if (!lane) return [];
    const side: 1 | -1 = lane.x > box.width / 2 ? 1 : -1;
    return [{ kind: el.dataset.block as BlockKind, leg, x: lane.x, y, size: Math.max(54, road * 2), side }];
  });
  return {
    w: box.width, h: box.height, road, blocks,
    d: { kerala: join("kerala"), flight: join("flight"), canada: join("canada") },
  };
}

/** Walks along a drawn path and notes where it is and which way it points. */
function sample(el: SVGPathElement): Samples {
  const length = el.getTotalLength();
  const n = Math.ceil(length / 10);
  const s: Samples = { x: new Float32Array(n + 1), y: new Float32Array(n + 1), turn: new Float32Array(n + 1) };
  for (let i = 0; i <= n; i++) {
    const p = el.getPointAtLength((i / n) * length);
    s.x[i] = p.x;
    s.y[i] = p.y;
  }
  for (let i = 0; i <= n; i++) {
    const a = Math.max(0, i - 3), b = Math.min(n, i + 3);
    s.turn[i] = (Math.atan2(s.y[b] - s.y[a], s.x[b] - s.x[a]) * 180) / Math.PI - 90;
  }
  return s;
}

const ease = (v: number) => { const t = Math.min(1, Math.max(0, v)); return t * t * (3 - 2 * t); };

/** A Kerala State RTC bus seen from above. --text keeps the lettering the right way up. */
function Bus() {
  return (
    <svg viewBox="-30 -70 60 215" className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff3b8" stopOpacity=".7" /><stop offset="1" stopColor="#fff3b8" stopOpacity="0" /></linearGradient>
      </defs>
      <path d="M-18 60-32 142H32L18 60Z" fill="url(#beam)" />
      <path d="M-27 40h-3v11h3zM27 40h3v11h-3z" fill="#14171c" />
      <rect x="-24" y="-64" width="48" height="128" rx="7" fill="var(--color-ksrtc-red-dark)" />
      <rect x="-23" y="-63" width="46" height="126" rx="6" fill="var(--color-ksrtc-red)" />
      <rect x="-18" y="-61" width="36" height="111" rx="3" fill="var(--color-ksrtc-cream)" />
      <path d="M-14-61V46M14-61V46" stroke="var(--color-ksrtc-red)" strokeWidth="2.5" />
      <path d="M-20 47H20L18 58Q0 62-18 58Z" fill="#243038" /><path d="M-16 50H-3L-5 57-15 56Z" fill="#8fd0e4" />
      <path d="M-11-57H11V-36H-11ZM-11-50H11M-11-43H11M-4-57V-36M4-57V-36" fill="none" stroke="#7a6a45" strokeWidth="1.6" />
      <rect x="-6" y="34" width="12" height="8" rx="2" fill="#7a6a45" />
      <text textAnchor="middle" dominantBaseline="central" fontSize="17.5" fontWeight="900" fill="var(--color-ksrtc-red)" style={{ transform: "rotate(var(--text, 90deg))" }}>KSRTC</text>
      <path d="M-20 60h8v3h-8zM12 60h8v3h-8z" fill="#fff3b8" /><path d="M-20-64h8v3h-8zM12-64h8v3h-8z" fill="#ff5a3c" />
      <g className="brakes" fill="#ff2a1a"><path d="M-21-66h10v5h-10zM11-66h10v5h-10z" /><g fillOpacity=".4"><circle cx="-16" cy="-66" r="10" /><circle cx="16" cy="-66" r="10" /></g></g>
    </svg>
  );
}

/** The plane from above, nose down the page. */
function Plane() {
  return (
    <svg viewBox="-100 -100 200 200" className="h-full w-full overflow-visible">
      <path d="M-9-20-96-46V-32L-9 22ZM9-20 96-46V-32L9 22Z" fill="#dfe7ec" /><path d="M-9 6-96-38V-32L-9 22ZM9 6 96-38V-32L9 22Z" fill="#b9c7d0" />
      <path d="M-96-46-82-42V-29L-96-34ZM96-46 82-42V-29L96-34Z" fill="var(--color-kerala-red)" />
      <path d="M-50-20h13V8q-6.500 7-13 0ZM37-20h13V8q-6.500 7-13 0Z" fill="#48708c" />
      <path d="M-6-76-38-90V-80L-6-60ZM6-76 38-90V-80L6-60Z" fill="var(--color-kerala-yellow)" />
      <path d="M-12-66C-12-86-5-98 0-98S12-86 12-66V62C12 82 5 96 0 96S-12 82-12 62Z" fill="#fff" />
      <path d="M-2.500-98h5L3-58h-6Z" fill="var(--color-kerala-red)" /><path d="M-8 74Q0 68 8 74L5 82Q0 79-5 82Z" fill="#20303c" />
      <path d="M-9.500-50V60M9.500-50V60" stroke="#8fb0c6" strokeWidth="2.500" strokeDasharray="3 4" />
    </svg>
  );
}

/** A red car with a canoe on the roof: the first thing you need in Ontario. */
function Car() {
  return (
    <svg viewBox="-30 -70 60 215" className="h-full w-full overflow-visible">
      <path d="M-18 48-32 132H32L18 48Z" fill="url(#beam)" />
      <path d="M-27-34h5v18h-5zM22-34h5v18h-5zM-27 20h5v18h-5zM22 20h5v18h-5z" fill="#14171c" />
      <rect x="-24" y="-50" width="48" height="102" rx="14" fill="#8d0415" /><rect x="-23" y="-49" width="46" height="100" rx="13" fill="var(--color-canada-red)" />
      <path d="M-18 20Q0 28 18 20L15 8H-15ZM-17-38Q0-43 17-38L14-29H-14Z" fill="#20303c" /><rect x="-16" y="-29" width="32" height="37" rx="4" fill="#f4f8fa" />
      <path d="M-21-18H21M-21 0H21" stroke="#14171c" strokeWidth="3" />
      <path d="M0-66C12-44 13-10 13-8S12 26 0 46C-12 26-13-6-13-8S-12-44 0-66Z" fill="#c98f45" /><path d="M0-56C7-40 8-10 8-9S7 20 0 36C-7 20-8-8-8-9S-7-40 0-56Z" fill="#7a4a2b" />
      <path d="M-8-26H8M-9-9H9M-8 10H8" stroke="#c98f45" strokeWidth="3" />
      <path d="M-20 47h9v4h-9zM11 47h9v4h-9z" fill="#fff3b8" />
      <g className="brakes" fill="#ff2a1a"><path d="M-20-52h9v5h-9zM11-52h9v5h-9z" /><g fillOpacity=".4"><circle cx="-15" cy="-52" r="10" /><circle cx="15" cy="-52" r="10" /></g></g>
    </svg>
  );
}

/** The whole trip on one page: a bus to the airport, a flight, and a car on the other side. */
export default function Road() {
  const layer = useRef<HTMLDivElement>(null);
  const vehicles = useRef<Partial<Record<Leg, HTMLDivElement | null>>>({});
  const paths = useRef<Partial<Record<Leg, SVGPathElement | null>>>({});
  const samples = useRef<Record<Leg, Samples> | null>(null);
  const shadow = useRef<HTMLDivElement>(null);
  const [track, setTrack] = useState<Track | null>(null);
  const spots = useRef<Track["blocks"]>([]);
  const [blocked, setBlocked] = useState<BlockKind | null>(null);
  const [quiet, setQuiet] = useState(false);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const smooth = useSpring(scrollY, { stiffness: 130, damping: 26, mass: 0.6 });
  const position = reduce ? scrollY : smooth;

  const drive = useCallback((scroll: number) => {
    const legs = samples.current;
    if (!legs) return;
    const view = window.innerHeight;
    const max = document.documentElement.scrollHeight - view;
    const middle = scroll + view * 0.52;

    // Each vehicle follows the middle of the screen along its own leg, and stays parked before and after it.
    const place = (leg: Leg, y: number) => {
      const s = legs[leg];
      const el = vehicles.current[leg];
      if (!el) return 0;
      let lo = 0;
      let hi = s.y.length - 1;
      while (lo < hi) { const mid = (lo + hi) >> 1; if (s.y[mid] < y) lo = mid + 1; else hi = mid; }
      const at = lo / (s.y.length - 1);
      // The plane grows as it climbs, and its shadow drops away from it.
      const height = leg === "flight" ? ease((at - 0.12) / 0.2) * ease((0.9 - at) / 0.2) : 0;
      el.style.transform = `translate(${s.x[lo]}px, ${s.y[lo]}px) rotate(${s.turn[lo]}deg) scale(${1 + height * 0.55})`;
      el.style.setProperty("--text", s.turn[lo] > 15 ? "-90deg" : "90deg");
      el.style.opacity = "1";
      if (leg === "flight" && shadow.current) {
        shadow.current.style.transform = `translate(${s.x[lo] + 4 + height * 70}px, ${s.y[lo] + 5 + height * 110}px) rotate(${s.turn[lo]}deg)`;
        shadow.current.style.opacity = String(0.34 - height * 0.18);
      }
      return at;
    };

    const long = vehicles.current.kerala?.offsetWidth ?? 0;
    // A vehicle waits in front of its obstacle for a third of a screen, then hurries to catch up.
    let waiting: BlockKind | null = null;
    const wait = (leg: Leg, y: number) => {
      const el = vehicles.current[leg];
      let stopped = false;
      for (const b of spots.current) {
        const past = y - (b.y - b.size * 0.55 - long * 1.2);
        if (b.leg !== leg || past < -view * 0.16 || past > view * 0.62) continue;
        if (past < view * 0.36) waiting = b.kind;
        stopped = past > 0 && past < view * 0.36;
        if (past > 0) y -= past * (1 - ease((past - view * 0.36) / (view * 0.26)));
      }
      el?.toggleAttribute("data-stopped", stopped);
      return y;
    };
    // The bus leaves from the first crest, its tail at the edge, and stops short of the end of its bay.
    const start = legs.kerala.y[0] + long * 0.95;
    place("kerala", wait("kerala", Math.min(start + (middle - start) * ease(scroll / (view * 0.7)), legs.kerala.y.at(-1)! - long * 1.3)));
    place("flight", middle);
    // The car pulls in at the end of the road.
    const finish = legs.canada.y.at(-1)!;
    place("canada", wait("canada", middle + (finish - middle) * ease((scroll - (max - view * 0.7)) / (view * 0.7))));
    setBlocked(waiting);
  }, []);

  useEffect(() => {
    const main = layer.current?.parentElement;
    if (!main) return;
    const lay = () => setTrack(layRoad(main));
    const watch = new ResizeObserver(lay);
    watch.observe(main);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    const { kerala, flight, canada } = paths.current;
    if (!kerala || !flight || !canada || !track) return;
    spots.current = track.blocks;
    samples.current = { kerala: sample(kerala), flight: sample(flight), canada: sample(canada) };
    drive(position.get());
  }, [track, drive, position]);

  useMotionValueEvent(position, "change", drive);

  const tall = "absolute -top-[calc(var(--bus)*1.1667)] -left-[calc(var(--bus)*0.5)] h-[calc(var(--bus)*3.5833)] w-[var(--bus)]";
  const wide = "absolute -top-[calc(var(--plane)*0.5)] -left-[calc(var(--plane)*0.5)] h-[var(--plane)] w-[var(--plane)]";
  const spot = "absolute top-0 left-0 h-0 w-[var(--bus)] origin-top-left opacity-0 will-change-transform";

  return (
    <>
    <div ref={layer} aria-hidden className="pointer-events-none absolute inset-0 z-[1] overflow-clip">
      {track && (
        <svg width={track.w} height={track.h} viewBox={`0 0 ${track.w} ${track.h}`} fill="none" className="absolute inset-0">
          {(["kerala", "canada"] as const).map((leg) => (
            <g key={leg}>
              <path d={track.d[leg]} stroke="#14171c" strokeOpacity=".28" strokeWidth={track.road * 1.18} />
              <path d={track.d[leg]} stroke="#f4f1e8" strokeWidth={track.road} />
              <path d={track.d[leg]} stroke="#30353d" strokeWidth={track.road * 0.9} />
              <path ref={(el) => { paths.current[leg] = el; }} d={track.d[leg]} stroke="var(--color-kerala-yellow)" strokeWidth={Math.max(2, track.road * 0.055)} strokeDasharray={`${track.road * 0.42} ${track.road * 0.38}`} />
            </g>
          ))}
          <path ref={(el) => { paths.current.flight = el; }} d={track.d.flight} />
        </svg>
      )}
      {track?.blocks.map((b) => <Roadblock key={b.kind} kind={b.kind} x={b.x} y={b.y} size={b.size} side={b.side} on={blocked === b.kind} />)}
      <div ref={(el) => { vehicles.current.kerala = el; }} className={spot}><div data-vehicle="kerala" className={tall}><Bus /></div></div>
      <div ref={(el) => { vehicles.current.canada = el; }} className={spot}><div data-vehicle="canada" className={tall}><Car /></div></div>
      <div ref={shadow} className={`${spot} blur-[3px] brightness-0`}><div className={wide}><Plane /></div></div>
      <div ref={(el) => { vehicles.current.flight = el; }} className={spot}><div data-vehicle="flight" className={wide}><Plane /></div></div>
    </div>
    <AnimatePresence>{blocked && !quiet && <Joke key={blocked} kind={blocked} onMute={() => setQuiet(true)} />}</AnimatePresence>
    </>
  );
}
