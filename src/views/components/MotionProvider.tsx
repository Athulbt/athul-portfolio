"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Swaps movement for simple fades when a visitor has asked their device for less motion. */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
