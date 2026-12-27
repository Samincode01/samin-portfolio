"use client";

import { motion } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { HiOutlineEye } from "react-icons/hi2";
import OptimizedImage from "@/components/ui/OptimizedImage";
import ButtonLink from "@/components/ui/ButtonLink";
import { IMAGE_SIZES } from "@/lib/constants";
import { cn } from "@/lib/cn";

const MAX_VISIBLE_TECHS = 4;

export default function ProjectCard({
  id,
  name,
  description,
  image,
  category,
  technologies = [],
  liveUrl,
  githubClientUrl,
}) {
  const reduce = useSafeReducedMotion();
  const visibleTechs = technologies.slice(0, MAX_VISIBLE_TECHS);
  const remainingCount = Math.max(0, technologies.length - MAX_VISIBLE_TECHS);

  return (
    <motion.article
      className={cn(
        "group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl",
        "glass-panel glass-panel-hover",
      )}
      whileHover={
        reduce
          ? undefined
          : { y: -6, transition: { type: "spring", stiffness: 360, damping: 24 } }
      }
    >
      <div className="relative aspect-video overflow-hidden border-b border-white/[0.08] bg-[#1a1f27]">
        <OptimizedImage
          src={image}
          alt={name}
          fill
          sizes={IMAGE_SIZES.projectCard}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10"
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#00eeff]/90 via-[#00eeff]/75 to-[#00eeff]/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <p className="px-4 text-center text-base font-bold text-white sm:text-lg">
            {category}
          </p>
          <span className="mt-3 flex h-10 w-10 items-center justify-center rounded-lg border border-white/30 bg-[#00eeff]/30 text-white backdrop-blur-sm">
            <FaExternalLinkAlt size={13} aria-hidden="true" />
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="break-words text-base font-bold text-white sm:text-lg">
          {name}
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-6 text-[#9ca3af]">
          {description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {visibleTechs.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-[#cbd5e1]"
            >
              {tech}
            </span>
          ))}
          {remainingCount > 0 && (
            <span
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-[#9ca3af]"
              title={technologies.slice(MAX_VISIBLE_TECHS).join(", ")}
            >
              +{remainingCount}
            </span>
          )}
        </div>

        <div className="mt-auto grid grid-cols-3 gap-2 pt-5">
          <ButtonLink
            href={liveUrl}
            external
            variant="primary"
            size="sm"
            className="flex h-10 w-full items-center justify-center gap-1.5 whitespace-nowrap px-2 text-xs font-medium"
          >
            <FaExternalLinkAlt className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Live</span>
          </ButtonLink>

          <ButtonLink
            href={githubClientUrl}
            external
            variant="ghost"
            size="sm"
            aria-label="GitHub Repository"
            className="flex h-10 w-full items-center justify-center gap-1.5 whitespace-nowrap px-2 text-xs font-medium"
          >
            <FaGithub className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>GitHub</span>
          </ButtonLink>

          <ButtonLink
            href={`/projects/${id}`}
            variant="ghost"
            size="sm"
            aria-label={`View details for ${name}`}
            className="flex h-10 w-full items-center justify-center gap-1.5 whitespace-nowrap px-2 text-xs font-medium"
          >
            <HiOutlineEye className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Details</span>
          </ButtonLink>
        </div>
      </div>
    </motion.article>
  );
}
