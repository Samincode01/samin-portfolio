"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/motion";
import { HiArrowUpRight } from "react-icons/hi2";
import { heroData } from "@/data/heroData";
import { cn } from "@/lib/cn";

export default function HireMeButton({ className = "", onClick }) {
  const reduce = useSafeReducedMotion();

  return (
    <motion.div
      className={cn("inline-flex shrink-0", className)}
      whileHover={
        reduce
          ? undefined
          : {
              y: -1.5,
              scale: 1.03,
              transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
            }
      }
      whileTap={
        reduce
          ? undefined
          : { scale: 0.97, transition: { duration: 0.12 } }
      }
    >
      <Link
        href={heroData.hireMeHref}
        onClick={onClick}
        className={cn(
          "group relative inline-flex h-9 items-center justify-center gap-1.5 overflow-hidden rounded-full px-4 text-[13px] font-semibold leading-none tracking-wide text-[#062026]",
          "border border-white/30",
          "bg-[linear-gradient(135deg,#7af6ff_0%,#00eeff_42%,#00c8d9_100%)]",
          "shadow-[0_0_0_1px_rgba(0,238,255,0.18),0_4px_14px_rgba(0,0,0,0.18),0_0_20px_rgba(0,238,255,0.22)]",
          "transition-[box-shadow,filter] duration-200 ease-out",
          "hover:shadow-[0_0_0_1px_rgba(0,238,255,0.28),0_6px_18px_rgba(0,0,0,0.22),0_0_28px_rgba(0,238,255,0.34)]",
          "hover:brightness-[1.03]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00eeff]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1f242d]",
        )}
      >
        {/* Soft inner highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-px rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.45)_0%,rgba(255,255,255,0.08)_38%,transparent_62%)]"
        />

        {/* Subtle depth tint */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_50%)]"
        />

        {/* Hover light sweep */}
        {!reduce && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 transition-[transform,opacity] duration-500 ease-out group-hover:translate-x-[220%] group-hover:opacity-100"
          />
        )}

        <span className="relative z-10 inline-flex items-center gap-1.5">
          <span className="whitespace-nowrap">Hire Me</span>
          <HiArrowUpRight
            size={14}
            strokeWidth={2.25}
            className="shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </Link>
    </motion.div>
  );
}
