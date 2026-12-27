"use client";

import Image from "next/image";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from "motion/react";
import { useRef, type PointerEvent } from "react";
import type { Tech } from "@/models/types";

// Where each face of the cube points.
const FACES = ["rotateY(0deg)", "rotateY(90deg)", "rotateY(180deg)", "rotateY(-90deg)", "rotateX(90deg)", "rotateX(-90deg)"];

/** A 3D cube with one of my main tools on each face. It turns on its own; drag to spin it. */
export default function TechCube({ techs }: { techs: Tech[] }) {
  const reduce = useReducedMotion();
  const rotateX = useMotionValue(-24);
  const rotateY = useMotionValue(-36);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const speed = useRef({ x: 0, y: 0 });

  useAnimationFrame((_, delta) => {
    if (drag.current) return;
    const idle = reduce ? 0 : 0.022;
    const dt = Math.min(delta, 40);
    rotateY.set(rotateY.get() + (speed.current.y + idle) * dt);
    rotateX.set(rotateX.get() + (speed.current.x + (-24 - rotateX.get()) * 0.0012) * dt);
    speed.current = { x: speed.current.x * 0.95, y: speed.current.y * 0.95 };
  });

  const move = (e: PointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    const dy = e.clientY - drag.current.y;
    drag.current = { x: e.clientX, y: e.clientY };
    rotateY.set(rotateY.get() + dx * 0.7);
    rotateX.set(rotateX.get() - dy * 0.7);
    speed.current = { x: -dy * 0.03, y: dx * 0.03 };
  };
  const release = () => { drag.current = null; };

  return (
    <div
      role="img"
      aria-label={`Spinning cube of my main tools: ${techs.map((t) => t.name).join(", ")}`}
      className="grid aspect-[4/3] w-full cursor-grab touch-pan-y place-items-center overflow-hidden bg-ink select-none [--s:2.9rem] active:cursor-grabbing md:aspect-[14/13] md:[--s:clamp(4.6rem,6cqw,6.6rem)]"
      style={{ perspective: 620 }}
      onPointerDown={(e) => { drag.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); }}
      onPointerMove={move}
      onPointerUp={release}
      onPointerCancel={release}
    >
      <motion.div className="relative h-[var(--s)] w-[var(--s)]" style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
        {techs.slice(0, 6).map((t, i) => (
          <span
            key={t.id}
            className="absolute inset-0 grid place-items-center border border-brand bg-white p-[18%] backface-hidden"
            style={{ transform: `${FACES[i]} translateZ(calc(var(--s) / 2))` }}
          >
            <Image src={`/logos/tech/${t.id}.svg`} alt="" width={64} height={64} unoptimized draggable={false} className="h-full w-full object-contain" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
