"use client";

import { motion } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/motion";
import { contactIconMap } from "@/lib/contactIcons";
import { cn } from "@/lib/cn";

export default function ContactCard({
  label,
  value,
  href,
  icon,
  external = false,
}) {
  const Icon = contactIconMap[icon];
  const reduce = useSafeReducedMotion();

  return (
    <motion.a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group flex min-w-0 items-center gap-3 rounded-2xl p-3.5 sm:gap-4 sm:p-4 md:gap-5 md:p-5",
        "glass-panel glass-panel-hover",
      )}
      whileHover={
        reduce
          ? undefined
          : { y: -4, transition: { type: "spring", stiffness: 360, damping: 22 } }
      }
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00eeff]/30 bg-[#00eeff]/10 text-[#00eeff] transition-all duration-300 group-hover:border-[#00eeff]/55 group-hover:bg-[#00eeff] group-hover:text-[#1f242d] sm:h-12 sm:w-12 md:h-14 md:w-14">
        <Icon size={18} aria-hidden="true" />
      </span>

      <span className="min-w-0">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9ca3af] sm:text-xs">
          {label}
        </span>
        <span className="mt-1 block truncate text-sm font-semibold text-white transition-colors duration-300 group-hover:text-[#00eeff] sm:text-base">
          {value}
        </span>
      </span>
    </motion.a>
  );
}
