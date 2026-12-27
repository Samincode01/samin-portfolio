"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  HiArrowUpRight,
  HiOutlineCheck,
  HiOutlineClipboardDocument,
} from "react-icons/hi2";
import { useSafeReducedMotion } from "@/lib/motion";
import { contactIconMap } from "@/lib/contactIcons";
import { cn } from "@/lib/cn";

export default function ContactCard({
  label,
  value,
  href,
  icon,
  external = false,
  action = "link",
  whatsappParts = [],
}) {
  const Icon = contactIconMap[icon];
  const reduce = useSafeReducedMotion();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const input = document.createElement("textarea");
        input.value = value;
        input.setAttribute("readonly", "");
        input.style.position = "absolute";
        input.style.left = "-9999px";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleWhatsApp = () => {
    const number = whatsappParts.join("");
    if (!number) return;
    window.open(`https://wa.me/${number}`, "_blank", "noopener,noreferrer");
  };

  const cardClasses = cn(
    "group flex w-full min-w-0 cursor-pointer items-center gap-3 rounded-2xl p-3.5 text-left sm:gap-4 sm:p-4 md:gap-5 md:p-5",
    "glass-panel glass-panel-hover",
  );

  const hoverAnim = reduce
    ? undefined
    : { y: -4, transition: { type: "spring", stiffness: 360, damping: 22 } };

  const content = (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00eeff]/30 bg-[#00eeff]/10 text-[#00eeff] transition-all duration-300 group-hover:border-[#00eeff]/55 group-hover:bg-[#00eeff] group-hover:text-[#1f242d] sm:h-12 sm:w-12 md:h-14 md:w-14">
        <Icon size={18} aria-hidden="true" />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9ca3af] sm:text-xs">
          {label}
        </span>
        <span className="mt-1 block truncate text-sm font-semibold text-white transition-colors duration-300 group-hover:text-[#00eeff] sm:text-base">
          {value}
        </span>
      </span>

      {action === "copy" ? (
        <span
          className={cn(
            "ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all duration-200",
            copied
              ? "border-[#00eeff]/50 bg-[#00eeff]/15 text-[#00eeff]"
              : "border-white/10 bg-white/[0.03] text-[#9ca3af] group-hover:border-[#00eeff]/40 group-hover:text-[#00eeff]",
          )}
          aria-live="polite"
        >
          {copied ? (
            <>
              <HiOutlineCheck size={15} aria-hidden="true" />
              <span>Copied!</span>
            </>
          ) : (
            <HiOutlineClipboardDocument size={16} aria-hidden="true" />
          )}
        </span>
      ) : (
        <span className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#9ca3af] transition-all duration-200 group-hover:border-[#00eeff]/40 group-hover:text-[#00eeff]">
          <HiArrowUpRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      )}
    </>
  );

  if (action === "copy") {
    return (
      <motion.button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Email copied to clipboard" : `Copy ${value}`}
        className={cardClasses}
        whileHover={hoverAnim}
      >
        {content}
      </motion.button>
    );
  }

  if (action === "whatsapp") {
    return (
      <motion.button
        type="button"
        onClick={handleWhatsApp}
        aria-label="Chat on WhatsApp"
        className={cardClasses}
        whileHover={hoverAnim}
      >
        {content}
      </motion.button>
    );
  }

  return (
    <motion.a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cardClasses}
      whileHover={hoverAnim}
    >
      {content}
    </motion.a>
  );
}
