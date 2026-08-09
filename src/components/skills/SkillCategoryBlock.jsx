"use client";

import SkillItem from "@/components/skills/SkillItem";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/Reveal";

export default function SkillCategoryBlock({ category }) {
  return (
    <div className="min-w-0">
      <Reveal>
        <h3 className="mb-6 text-lg font-semibold tracking-wide text-[#00eeff] sm:mb-8 sm:text-xl md:text-2xl">
          {category.title}
        </h3>
      </Reveal>

      <RevealStagger className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4 xl:grid-cols-4">
        {category.skills.map((skill) => (
          <RevealItem key={skill.name}>
            <SkillItem skill={skill} />
          </RevealItem>
        ))}
      </RevealStagger>
    </div>
  );
}
