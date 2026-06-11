"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type FadeUpProps = {
  children: ReactNode;
  className?: string;
  /** Stagger helper — seconds of delay before this block animates in. */
  delay?: number;
};

/**
 * Fade + rise on scroll into view. Honors prefers-reduced-motion by rendering
 * the final state immediately (no transform/opacity animation).
 */
export default function FadeUp({ children, className, delay = 0 }: FadeUpProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.5, 0.27, 0.99] }}
    >
      {children}
    </motion.div>
  );
}
