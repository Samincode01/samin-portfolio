"use client";

import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ProfileCard from "@/components/about/ProfileCard";
import AboutTabs from "@/components/about/AboutTabs";
import { Reveal } from "@/components/ui/Reveal";

export default function About({ profile }) {
  return (
    <Section id="about" aria-labelledby="about-heading">
      <Reveal>
        <SectionHeading id="about-heading" prefix="About" accent="Me" />
      </Reveal>
      <div className="grid grid-cols-1 items-start gap-10 md:gap-12 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[300px_minmax(0,1fr)]">
        <Reveal>
          <ProfileCard profile={profile} />
        </Reveal>
        <Reveal delay={0.08}>
          <AboutTabs />
        </Reveal>
      </div>
    </Section>
  );
}
