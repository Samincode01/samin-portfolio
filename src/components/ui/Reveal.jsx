"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  fadeUp,
  fadeUpReduced,
  staggerContainer,
  staggerContainerReduced,
} from "@/lib/motion";
import { cn } from "@/lib/cn";

export function Reveal({
  children,
  className = "",
  delay = 0,
  as = "div",
  once = true,
  amount = 0.2,
}) {
  const reduce = useReducedMotion();
  const Component = motion[as] ?? motion.div;
  const variants = reduce ? fadeUpReduced : fadeUp;

  return (
    <Component
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={variants}
      transition={
        reduce
          ? { duration: 0 }
          : { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }
      }
    >
      {children}
    </Component>
  );
}

export function RevealStagger({
  children,
  className = "",
  once = true,
  amount = 0.15,
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={reduce ? staggerContainerReduced : staggerContainer}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, className = "" }) {
  const reduce = useReducedMotion();
  const variants = reduce ? fadeUpReduced : fadeUp;

  return (
    <motion.div className={cn(className)} variants={variants}>
      {children}
    </motion.div>
  );
}
