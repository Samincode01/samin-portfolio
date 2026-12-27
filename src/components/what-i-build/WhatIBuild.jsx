"use client";

import { motion } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/motion";
import {
  HiOutlineBolt,
  HiOutlineCloud,
  HiOutlineCpuChip,
  HiOutlineDevicePhoneMobile,
  HiOutlineServerStack,
  HiOutlineSparkles,
  HiOutlineSquare3Stack3D,
} from "react-icons/hi2";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/Reveal";
import { whatIBuildData } from "@/data/whatIBuild";
import { cn } from "@/lib/cn";

const iconMap = {
  layers: HiOutlineSquare3Stack3D,
  sparkles: HiOutlineSparkles,
  cloud: HiOutlineCloud,
  server: HiOutlineServerStack,
  devices: HiOutlineDevicePhoneMobile,
  bolt: HiOutlineBolt,
  cpu: HiOutlineCpuChip,
};

function BuildCard({ item }) {
  const Icon = iconMap[item.icon] ?? HiOutlineSparkles;
  const reduce = useSafeReducedMotion();

  return (
    <motion.article
      className={cn(
        "group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl p-5 sm:p-6",
        "glass-panel glass-panel-hover",
      )}
      whileHover={
        reduce
          ? undefined
          : { y: -6, transition: { type: "spring", stiffness: 360, damping: 22 } }
      }
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle at 20% 0%, rgba(0,238,255,0.12), transparent 55%)",
        }}
      />

      <motion.div
        className="relative mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#00eeff]/25 bg-[#00eeff]/10 text-[#00eeff] sm:h-14 sm:w-14"
        whileHover={
          reduce
            ? undefined
            : {
                scale: 1.08,
                rotate: -4,
                transition: { type: "spring", stiffness: 360, damping: 16 },
              }
        }
      >
        <Icon size={24} aria-hidden="true" />
      </motion.div>

      <h3 className="relative text-base font-bold text-white sm:text-lg">
        {item.title}
      </h3>
      <p className="relative mt-2 flex-1 text-sm leading-6 text-[#9ca3af] sm:leading-7">
        {item.description}
      </p>

      <div
        aria-hidden="true"
        className="relative mt-5 h-px w-12 bg-gradient-to-r from-[#00eeff]/70 to-transparent transition-all duration-300 group-hover:w-20"
      />
    </motion.article>
  );
}

export default function WhatIBuild() {
  return (
    <Section id="what-i-build" aria-labelledby="what-i-build-heading">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-16 h-56 w-56 -translate-x-1/2 rounded-full bg-[#00eeff]/[0.04] blur-3xl"
      />

      <Reveal>
        <SectionHeading
          id="what-i-build-heading"
          prefix="What I"
          accent="Build"
        />
      </Reveal>

      <Reveal>
        <p className="mx-auto mb-10 max-w-2xl text-center text-sm leading-7 text-[#9ca3af] sm:mb-12 sm:text-[15px] sm:leading-8">
          From polished interfaces to scalable systems — products designed to
          look premium, perform smoothly, and grow with your vision.
        </p>
      </Reveal>

      <RevealStagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        {whatIBuildData.map((item) => (
          <RevealItem key={item.id}>
            <BuildCard item={item} />
          </RevealItem>
        ))}
      </RevealStagger>
    </Section>
  );
}
