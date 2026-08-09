"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const INTERACTIVE =
  "a, button, [role='button'], input, textarea, select, label, summary, .btn";
const CARD = "article, .glass-panel, [data-cursor='card']";

const SCALE = {
  default: 1,
  card: 1.35,
  interactive: 1.7,
};

function getHoverVariant(target) {
  if (!(target instanceof Element)) return "default";
  if (target.closest(INTERACTIVE)) return "interactive";
  if (target.closest(CARD)) return "card";
  return "default";
}

export default function CursorFollower() {
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const variantRef = useRef("default");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const orbSpring = { damping: 26, stiffness: 240, mass: 0.35 };
  const trailSpring = { damping: 38, stiffness: 120, mass: 0.55 };
  const scaleSpring = { damping: 22, stiffness: 280, mass: 0.3 };

  const x = useSpring(mouseX, orbSpring);
  const y = useSpring(mouseY, orbSpring);
  const trailX = useSpring(mouseX, trailSpring);
  const trailY = useSpring(mouseY, trailSpring);
  const scale = useSpring(SCALE.default, scaleSpring);

  useEffect(() => {
    if (reduceMotion) return undefined;

    const coarse = window.matchMedia("(pointer: coarse)");
    const fine = window.matchMedia("(pointer: fine)");

    const canEnable = () => fine.matches && !coarse.matches;

    if (!canEnable()) return undefined;

    setEnabled(true);

    let isVisible = false;

    const onMove = (event) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);

      if (!isVisible) {
        isVisible = true;
        setVisible(true);
      }

      const next = getHoverVariant(event.target);
      if (next !== variantRef.current) {
        variantRef.current = next;
        scale.set(SCALE[next]);
      }
    };

    const onLeave = () => {
      isVisible = false;
      setVisible(false);
      variantRef.current = "default";
      scale.set(SCALE.default);
    };

    const onMediaChange = () => {
      if (!canEnable()) {
        setEnabled(false);
        setVisible(false);
      } else {
        setEnabled(true);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    coarse.addEventListener("change", onMediaChange);
    fine.addEventListener("change", onMediaChange);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      coarse.removeEventListener("change", onMediaChange);
      fine.removeEventListener("change", onMediaChange);
    };
  }, [reduceMotion, mouseX, mouseY, scale]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] hidden md:block"
    >
      {/* Soft trailing glow */}
      <motion.div
        className="pointer-events-none absolute left-0 top-0 will-change-transform"
        style={{
          x: trailX,
          y: trailY,
          scale,
          opacity: visible ? 0.45 : 0,
        }}
      >
        <div className="-translate-x-1/2 -translate-y-1/2">
          <div
            className="h-10 w-10 rounded-full blur-md transition-opacity duration-300"
            style={{
              background:
                "radial-gradient(circle, rgba(0,238,255,0.35) 0%, rgba(0,180,255,0.12) 45%, transparent 70%)",
            }}
          />
        </div>
      </motion.div>

      {/* Primary orb + rings */}
      <motion.div
        className="pointer-events-none absolute left-0 top-0 will-change-transform"
        style={{
          x,
          y,
          scale,
          opacity: visible ? 1 : 0,
        }}
        transition={{ opacity: { duration: 0.2 } }}
      >
        <div className="relative -translate-x-1/2 -translate-y-1/2">
          {/* Outer ring */}
          <div
            className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#00eeff]/25"
            style={{
              boxShadow: "0 0 18px rgba(0,238,255,0.18)",
            }}
          />

          {/* Inner ring */}
          <div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#00eeff]/45" />

          {/* Core */}
          <div
            className="relative h-2.5 w-2.5 rounded-full bg-[#00eeff]"
            style={{
              boxShadow:
                "0 0 10px rgba(0,238,255,0.85), 0 0 22px rgba(0,180,255,0.4)",
            }}
          />
        </div>
      </motion.div>
    </div>
  );
}
