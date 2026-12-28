"use client";

import Link from "next/link";
import { HiArrowRight } from "react-icons/hi2";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/projects/ProjectCard";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/Reveal";
import { getFeaturedProjects } from "@/data/projects";

export default function Projects({ projects, header }) {
  const featuredProjects =
    projects && projects.length > 0 ? projects.slice(0, 3) : getFeaturedProjects();
  const prefix = header?.prefix ?? "Featured";
  const accent = header?.accent ?? "Projects";
  const subtitle =
    header?.subtitle ??
    "Selected full-stack web applications showcasing clean architecture, responsive UI, and production-ready engineering.";

  return (
    <Section id="projects" aria-labelledby="projects-heading">
      <Reveal>
        <SectionHeading
          id="projects-heading"
          prefix={prefix}
          accent={accent}
        />
      </Reveal>

      <Reveal>
        <p className="mx-auto mb-10 max-w-2xl text-center text-sm leading-7 text-[#9ca3af] sm:mb-12 sm:text-[15px] sm:leading-8">
          {subtitle}
        </p>
      </Reveal>

      <RevealStagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featuredProjects.map((project) => (
          <RevealItem key={project.id} className="h-full">
            <ProjectCard
              id={project.id}
              name={project.name}
              description={project.description}
              image={project.image}
              category={project.category}
              technologies={project.technologies}
              liveUrl={project.liveUrl}
              githubClientUrl={project.githubClientUrl}
            />
          </RevealItem>
        ))}
      </RevealStagger>

      <Reveal className="mt-10 flex justify-center sm:mt-12">
        <Link
          href="/projects"
          scroll
          className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#00eeff]/70 bg-transparent px-6 text-sm font-semibold text-[#00eeff] transition-all duration-300 hover:border-[#00eeff] hover:bg-[#00eeff] hover:text-[#1f242d] hover:shadow-[0_0_20px_rgba(0,238,255,0.28)] active:scale-[0.98]"
        >
          <span>View All Projects</span>
          <HiArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </Reveal>
    </Section>
  );
}
