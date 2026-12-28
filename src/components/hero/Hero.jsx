"use client";

import { motion } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/motion";
import OptimizedImage from "@/components/ui/OptimizedImage";
import SocialIconList from "@/components/ui/SocialIconList";
import ButtonLink from "@/components/ui/ButtonLink";
import AccentText from "@/components/ui/AccentText";
import Container from "@/components/ui/Container";
import HeroImage from "@/components/hero/HeroImage";
import { heroData } from "@/data/heroData";
import { IMAGE_SIZES } from "@/lib/constants";
import { fadeUp, fadeUpReduced } from "@/lib/motion";

export default function Hero({ data }) {
  const content = data ?? heroData;
  const reduce = useSafeReducedMotion();
  const variants = reduce ? fadeUpReduced : fadeUp;

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#1f242d] section-shell !pt-6 sm:!pt-10 lg:!pt-12"
      aria-labelledby="hero-name"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,238,255,0.07),_transparent_55%)]" />
        <div className="absolute left-1/2 top-1/4 h-64 w-64 -translate-x-1/2 rounded-full bg-[#00eeff]/[0.04] blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-[38%] sm:h-[42%] lg:h-[46%]">
          <OptimizedImage
            src="/images/hero-mountains.svg"
            alt=""
            fill
            sizes={IMAGE_SIZES.full}
            className="object-cover object-bottom opacity-90"
            quality={75}
          />
        </div>
        <div className="absolute -left-20 top-24 h-36 w-36 rounded-full border border-[#00eeff]/12 sm:-left-16 sm:top-28 sm:h-52 sm:w-52" />
        <div className="absolute -right-12 top-36 h-24 w-24 rotate-45 border border-[#00eeff]/15 sm:-right-10 sm:top-40 sm:h-36 sm:w-36" />
        <div className="absolute bottom-[38%] left-[46%] hidden h-16 w-16 rounded-full border border-[#00eeff]/10 lg:block" />
      </div>

      <Container className="relative z-10 grid min-h-[calc(100vh-5rem)] grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          className="order-2 text-center lg:order-1 lg:text-left"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: reduce ? 0 : 0.1, delayChildren: 0.05 },
            },
          }}
        >
          <motion.p
            variants={variants}
            className="mb-2 text-sm font-semibold tracking-wide text-[#00eeff] sm:mb-2.5 sm:text-base md:text-lg"
          >
            {content.greeting}
          </motion.p>

          <motion.h1
            id="hero-name"
            variants={variants}
            className="break-words text-3xl font-bold uppercase tracking-wide text-white sm:text-4xl md:text-5xl lg:text-6xl"
          >
            {content.name}
          </motion.h1>

          <motion.p
            variants={variants}
            className="mt-3 text-lg font-semibold text-white sm:mt-4 sm:text-xl md:text-2xl lg:text-3xl"
          >
            {content.designationPrefix}{" "}
            <AccentText>{content.designation}</AccentText>
          </motion.p>

          <motion.p
            variants={variants}
            className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#cfd5de] sm:mt-5 sm:text-[15px] sm:leading-8 lg:mx-0"
          >
            {content.introduction}
          </motion.p>

          <motion.div
            variants={variants}
            className="mt-8 flex justify-center sm:mt-9 lg:justify-start"
          >
            <SocialIconList
              socials={content.socials}
              className="justify-center gap-3.5 sm:gap-4 lg:justify-start"
              itemClassName="h-10 w-10 sm:h-11 sm:w-11"
            />
          </motion.div>

          <motion.div
            variants={variants}
            className="mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 lg:justify-start"
          >
            <ButtonLink
              href={content.resumeUrl}
              download={content.resumeFileName || true}
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              Download Resume
            </ButtonLink>

            <ButtonLink
              href={content.hireMeHref}
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              Hire Me
            </ButtonLink>
          </motion.div>
        </motion.div>

        <motion.div
          className="order-1 mx-auto w-full max-w-[280px] sm:max-w-[340px] lg:order-2 lg:max-w-none"
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        >
          <HeroImage image={content.image} alt={content.name} />
        </motion.div>
      </Container>
    </section>
  );
}
