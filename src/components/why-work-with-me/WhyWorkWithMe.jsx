"use client";

import { motion } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/motion";
import { DynamicIcon } from "@/lib/icons";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import AccentText from "@/components/ui/AccentText";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/Reveal";
import { whyWorkWithMeData } from "@/data/whyWorkWithMe";
import { cn } from "@/lib/cn";

function ValueCard({ item }) {
  const reduce = useSafeReducedMotion();

  return (
    <motion.article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl p-6",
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

      <div className="relative mb-3 flex items-center gap-3.5">
        <motion.span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00eeff]/30 bg-[#00eeff]/10 text-[#00eeff]"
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
          <DynamicIcon name={item.icon} size={20} />
        </motion.span>

        <h3 className="min-w-0 text-base font-bold text-white sm:text-lg">
          {item.title}
        </h3>
      </div>

      <p className="relative text-sm leading-relaxed text-[#9ca3af]">
        {item.description}
      </p>
    </motion.article>
  );
}

export default function WhyWorkWithMe({ points, leftContent, header }) {
  const reduce = useSafeReducedMotion();
  const cards = points && points.length > 0 ? points : whyWorkWithMeData.points;
  const stats =
    leftContent?.stats && leftContent.stats.length > 0
      ? leftContent.stats
      : whyWorkWithMeData.stats;
  const intro = leftContent?.intro || whyWorkWithMeData.intro;
  const headline = leftContent?.headline || "Built to impress. Engineered to last.";
  const prefix = header?.prefix ?? "Why Work";
  const accent = header?.accent ?? "With Me";

  const dotIdx = headline.indexOf(". ");
  const headlineLead = dotIdx > -1 ? headline.slice(0, dotIdx + 1) : headline;
  const headlineAccent = dotIdx > -1 ? headline.slice(dotIdx + 2) : "";

  return (
    <Section id="why-work-with-me" aria-labelledby="why-work-heading">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-72 w-[min(90%,42rem)] rounded-full bg-[#00eeff]/[0.035] blur-3xl"
      />

      <Reveal>
        <SectionHeading
          id="why-work-heading"
          prefix={prefix}
          accent={accent}
        />
      </Reveal>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
        <Reveal className="min-w-0">
          <p className="text-2xl font-bold leading-snug text-white sm:text-3xl lg:text-4xl lg:leading-tight">
            {headlineLead}{" "}
            {headlineAccent && <AccentText>{headlineAccent}</AccentText>}
          </p>
          <p className="mt-5 max-w-md text-sm leading-7 text-[#9ca3af] sm:text-[15px] sm:leading-8">
            {intro}
          </p>

          <RevealStagger className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
            {stats.map((stat) => (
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

        <RevealStagger className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {cards.map((item) => (
            <RevealItem key={item.id} className="h-full">
              <ValueCard item={item} />
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </Section>
  );
}
