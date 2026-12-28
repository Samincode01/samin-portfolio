"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineCodeBracket } from "react-icons/hi2";
import { useSafeReducedMotion } from "@/lib/motion";
import { skillIconColors, skillIconMap } from "@/lib/skillIcons";
import { cn } from "@/lib/cn";

export default function SkillItem({ skill }) {
  const [value, setValue] = useState(0);
  const itemRef = useRef(null);
  const reduce = useSafeReducedMotion();
  const Icon = skillIconMap[skill.icon] ?? HiOutlineCodeBracket;
  const colorClass = skillIconColors[skill.icon] ?? "text-[#00eeff]";

  useEffect(() => {
    const node = itemRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setValue(skill.percentage);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [skill.percentage]);

  return (
    <motion.div
      ref={itemRef}
      className={cn(
        "group relative flex h-full min-w-0 flex-col items-center rounded-2xl px-4 py-6 text-center sm:px-5 sm:py-7",
        "glass-panel glass-panel-hover",
      )}
      whileHover={
        reduce
          ? undefined
          : {
              y: -6,
              transition: { type: "spring", stiffness: 380, damping: 22 },
            }
      }
      whileTap={reduce ? undefined : { scale: 0.98 }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(0,238,255,0.1), transparent 65%)",
        }}
      />

      <motion.div
        className={cn(
          "relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] sm:h-16 sm:w-16",
          colorClass,
        )}
        whileHover={
          reduce
            ? undefined
            : {
                scale: 1.12,
                rotate: -6,
                transition: { type: "spring", stiffness: 360, damping: 18 },
              }
        }
      >
        <Icon size={28} className={cn(colorClass, "sm:hidden")} aria-hidden="true" />
        <Icon size={30} className={cn(colorClass, "hidden sm:block")} aria-hidden="true" />
      </motion.div>

      <h4 className="relative mt-4 truncate text-sm font-semibold tracking-wide text-white sm:text-[15px]">
        {skill.name}
      </h4>

      <div className="relative mt-3 w-full">
        <div className="mb-1.5 flex items-center justify-between gap-2 text-[11px] text-[#9ca3af] sm:text-xs">
          <span>Proficiency</span>
          <span className="font-semibold text-[#00eeff]">{skill.percentage}%</span>
        </div>
        <progress
          className="skill-progress progress h-1.5 w-full max-w-full bg-transparent"
          value={value}
          max={100}
          aria-label={`${skill.name} proficiency ${skill.percentage}%`}
        />
      </div>
    </motion.div>
  );
}
