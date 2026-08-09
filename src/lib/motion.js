"use client";

import { useReducedMotion } from "framer-motion";

export const easeOut = [0.22, 1, 0.36, 1];

export function useMotionConfig() {
  const reduce = useReducedMotion();
  return {
    reduce: Boolean(reduce),
    transition: reduce
      ? { duration: 0 }
      : { duration: 0.55, ease: easeOut },
    revealY: reduce ? 0 : 24,
  };
}

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeOut },
  },
};

export const fadeUpReduced = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.01 } },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.08,
    },
  },
};

export const staggerContainerReduced = {
  hidden: {},
  visible: { transition: { staggerChildren: 0, delayChildren: 0 } },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: easeOut },
  },
};
