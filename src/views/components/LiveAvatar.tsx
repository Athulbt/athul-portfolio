"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { AVATAR } from "@/models/media.model";

/** My 3D avatar as a cinemagraph: the hand waves from the wrist. */
export default function LiveAvatar({ className = "", sizes = "120px" }: { className?: string; sizes?: string }) {
  const reduce = useReducedMotion();
  const h = AVATAR.handBox;

  return (
    <div aria-hidden className={`overflow-hidden bg-[#2b2b2b] ${className}`}>
      <div className="relative w-full" style={{ aspectRatio: AVATAR.aspect }}>
        <Image src={AVATAR.base} alt="" fill sizes={sizes} className="object-cover" />
        <motion.div
          className="absolute"
          style={{ left: `${h.left}%`, top: `${h.top}%`, width: `${h.width}%`, height: `${h.height}%`, originX: h.originX, originY: h.originY }}
          animate={reduce ? undefined : { rotate: [0, -14, 6, -14, 6, 0, 0] }}
          transition={{ duration: 2.6, times: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 1], repeat: Infinity, repeatDelay: 1.2, ease: "easeInOut" }}
        >
          <Image src={AVATAR.hand} alt="" fill sizes={sizes} className="object-contain" />
        </motion.div>
      </div>
    </div>
  );
}
