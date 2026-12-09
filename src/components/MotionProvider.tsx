"use client";
import { LazyMotion } from "motion/react";

const load = () => import("./motion-features").then((r) => r.default);

/** Every animated element uses the slim `m` component; the features arrive in a separate chunk. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={load} strict>
      {children}
    </LazyMotion>
  );
}
