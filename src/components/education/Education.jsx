"use client";

import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Timeline from "@/components/timeline/Timeline";
import { Reveal } from "@/components/ui/Reveal";
import { educationData } from "@/data/education";

export default function Education({ items }) {
  const source = items && items.length > 0 ? items : educationData;
  const timelineItems = source.map((item) => ({
    id: item.id,
    title: item.degree,
    subtitle: [item.institute, item.location].filter(Boolean).join(" • "),
    meta: item.session,
    badge: item.cgpa || undefined,
    description: item.description || undefined,
    responsibilities: item.highlights?.length ? item.highlights : undefined,
  }));

  return (
    <Section id="education" aria-labelledby="education-heading">
      <Reveal>
        <SectionHeading id="education-heading" prefix="My" accent="Education" />
      </Reveal>
      <Reveal delay={0.06}>
        <Timeline items={timelineItems} />
      </Reveal>
    </Section>
  );
}
