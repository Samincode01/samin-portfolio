"use client";

import { motion } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/motion";
import {
  HiOutlineCheckBadge,
  HiOutlineCodeBracket,
  HiOutlineCpuChip,
  HiOutlineDevicePhoneMobile,
  HiOutlineHandThumbUp,
  HiOutlineRocketLaunch,
  HiOutlineSparkles,
} from "react-icons/hi2";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import AccentText from "@/components/ui/AccentText";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/Reveal";
import { whyWorkWithMeData } from "@/data/whyWorkWithMe";
import { cn } from "@/lib/cn";

const iconMap = {
  code: HiOutlineCodeBracket,
  responsive: HiOutlineDevicePhoneMobile,
  speed: HiOutlineRocketLaunch,
  cpu: HiOutlineCpuChip,
  precision: HiOutlineSparkles,
  handshake: HiOutlineHandThumbUp,
  badge: HiOutlineCheckBadge,
};

function ValueCard({ item }) {
  const Icon = iconMap[item.icon] ?? HiOutlineSparkles;
  const reduce = useSafeReducedMotion();

  return (
    <motion.article
      className={cn(
        "group relative overflow-hidden rounded-2xl p-5 sm:p-6",
        "glass-panel glass-panel-hover",
      )}
      whileHover={
        reduce
          ? undefined
          : { y: -5, transition: { type: "spring", stiffness: 360, damping: 22 } }
      }
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#00eeff]/[0.06] blur-2xl transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative flex items-start gap-4">
        <motion.span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00eeff]/30 bg-[#00eeff]/10 text-[#00eeff]"
          whileHover={
            reduce
              ? undefined
              : {
                  scale: 1.1,
                  rotate: 6,
                  transition: { type: "spring", stiffness: 360, damping: 16 },
                }
          }
        >
          <Icon size={20} aria-hidden="true" />
        </motion.span>

        <div className="min-w-0">
          <h3 className="text-base font-bold text-white sm:text-lg">
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-[#9ca3af] sm:leading-7">
            {item.description}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export default function WhyWorkWithMe() {
  const reduce = useSafeReducedMotion();

  return (
    <Section id="why-work-with-me" aria-labelledby="why-work-heading">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-72 w-[min(90%,42rem)] rounded-full bg-[#00eeff]/[0.035] blur-3xl"
      />

      <Reveal>
        <SectionHeading
          id="why-work-heading"
          prefix="Why Work"
          accent="With Me"
        />
      </Reveal>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        <Reveal className="min-w-0">
          <p className="text-2xl font-bold leading-snug text-white sm:text-3xl lg:text-4xl lg:leading-tight">
            Built to impress.{" "}
            <AccentText>Engineered to last.</AccentText>
          </p>
          <p className="mt-5 max-w-md text-sm leading-7 text-[#9ca3af] sm:text-[15px] sm:leading-8">
            {whyWorkWithMeData.intro}
          </p>

          <RevealStagger className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
            {whyWorkWithMeData.stats.map((stat) => (
              <RevealItem key={stat.id}>
                <motion.div
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-4 text-center backdrop-blur-sm sm:px-5 sm:py-5"
                  whileHover={
                    reduce
                      ? undefined
                      : {
                          y: -3,
                          borderColor: "rgba(0,238,255,0.35)",
                          transition: { duration: 0.25 },
                        }
                  }
                >
                  <p className="text-lg font-bold text-[#00eeff] sm:text-xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#9ca3af] sm:text-xs">
                    {stat.label}
                  </p>
                </motion.div>
              </RevealItem>
            ))}
          </RevealStagger>
        </Reveal>

        <RevealStagger className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2">
          {whyWorkWithMeData.points.map((item) => (
            <RevealItem key={item.id} className="md:even:mt-4 lg:even:mt-6">
              <ValueCard item={item} />
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </Section>
  );
}
