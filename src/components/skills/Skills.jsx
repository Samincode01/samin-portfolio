"use client";

import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import SkillCategoryBlock from "@/components/skills/SkillCategoryBlock";
import { Reveal } from "@/components/ui/Reveal";
import { skillCategories } from "@/data/skills";

export default function Skills({ categories }) {
  const list =
    categories && categories.length > 0 ? categories : skillCategories;

  return (
    <Section id="skills" aria-labelledby="skills-heading">
      <Reveal>
        <SectionHeading id="skills-heading" prefix="My" accent="Skills" />
      </Reveal>
      <div className="space-y-12 sm:space-y-14 lg:space-y-16">
        {list.map((category) => (
          <SkillCategoryBlock key={category.id} category={category} />
        ))}
      </div>
    </Section>
  );
}
