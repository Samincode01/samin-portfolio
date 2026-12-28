"use client";

import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Timeline from "@/components/timeline/Timeline";
import { Reveal } from "@/components/ui/Reveal";
import { experienceData } from "@/data/experience";

export default function Experience({ items }) {
  const source = items && items.length > 0 ? items : experienceData;
  const timelineItems = source.map((item) => ({
    id: item.id,
    title: item.role,
    subtitle: [item.company, item.location].filter(Boolean).join(" • "),
    meta: item.duration,
    badge: item.employmentType || undefined,
    description: item.description || undefined,
    responsibilities: item.responsibilities,
  }));

  return (
    <Section id="experience" aria-labelledby="experience-heading">
      <Reveal>
        <SectionHeading id="experience-heading" prefix="My" accent="Experience" />
      </Reveal>
      <Reveal delay={0.06}>
        <Timeline items={timelineItems} variant="card" />
      </Reveal>
    </Section>
  );
}
