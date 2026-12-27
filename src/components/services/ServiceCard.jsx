"use client";

import { motion } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/motion";
import { HiOutlineGlobeAlt, HiOutlineCodeBracket, HiOutlinePaintBrush } from "react-icons/hi2";
import ButtonLink from "@/components/ui/ButtonLink";
import { cn } from "@/lib/cn";

const iconMap = {
  globe: HiOutlineGlobeAlt,
  code: HiOutlineCodeBracket,
  paint: HiOutlinePaintBrush,
};

export default function ServiceCard({
  title,
  description,
  icon,
  featured = false,
  href = "#",
  buttonText = "Read More",
}) {
  const Icon = iconMap[icon];
  const reduce = useSafeReducedMotion();

  return (
    <motion.article
      className={cn(
        "group flex h-full flex-col items-center rounded-2xl px-6 py-10 text-center sm:px-8 sm:py-12",
        "glass-panel glass-panel-hover",
        featured && "border-[#00eeff]/45 shadow-[0_0_28px_rgba(0,238,255,0.12)]",
      )}
      whileHover={
        reduce
          ? undefined
          : { y: -8, transition: { type: "spring", stiffness: 340, damping: 22 } }
      }
    >
      <motion.div
        whileHover={
          reduce
            ? undefined
            : {
                scale: 1.1,
                rotate: -4,
                transition: { type: "spring", stiffness: 360, damping: 16 },
              }
        }
      >
        <Icon
          size={50}
          className="text-[#00eeff]"
          aria-hidden="true"
        />
      </motion.div>

      <h3 className="mt-5 text-xl font-bold text-[#00eeff] sm:mt-6 sm:text-2xl">
        {title}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-7 text-[#e8eaed] sm:mt-4 sm:text-[15px] sm:leading-8">
        {description}
      </p>

      <ButtonLink
        href={href}
        variant={featured ? "primaryOnCyan" : "whiteSolid"}
        size="lg"
        className="mt-8 w-full max-w-[180px]"
      >
        {buttonText}
      </ButtonLink>
    </motion.article>
  );
}
