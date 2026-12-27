"use client";

import { motion } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/motion";
import {
  HiOutlineComputerDesktop,
  HiOutlineCodeBracket,
  HiOutlineSparkles,
} from "react-icons/hi2";
import ButtonLink from "@/components/ui/ButtonLink";
import { cn } from "@/lib/cn";

const iconMap = {
  monitor: HiOutlineComputerDesktop,
  code: HiOutlineCodeBracket,
  sparkles: HiOutlineSparkles,
};

export default function ServiceCard({
  title,
  description,
  icon,
  href = "/#projects",
  buttonText = "Read More",
}) {
  const Icon = iconMap[icon] ?? HiOutlineCodeBracket;
  const reduce = useSafeReducedMotion();

  return (
    <motion.article
      className={cn(
        "group flex h-full flex-col items-center rounded-2xl px-6 py-10 text-center sm:px-8 sm:py-12",
        "glass-panel glass-panel-hover",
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
        <Icon size={50} className="text-[#00eeff]" aria-hidden="true" />
      </motion.div>

      <h3 className="mt-5 text-xl font-bold text-[#00eeff] sm:mt-6 sm:text-2xl">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-[#e8eaed] sm:mt-4 sm:text-[15px] sm:leading-8">
        {description}
      </p>

      <div className="mt-auto flex w-full justify-center pt-8">
        <ButtonLink
          href={href}
          variant="outline"
          size="lg"
          className="w-full max-w-[180px] border-[#00eeff]/70 text-[#00eeff] hover:border-[#00eeff] hover:bg-[#00eeff] hover:text-[#1f242d] hover:shadow-[0_0_20px_rgba(0,238,255,0.28)]"
        >
          {buttonText}
        </ButtonLink>
      </div>
    </motion.article>
  );
}
