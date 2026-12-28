"use client";

import { useState } from "react";
import {
  HiOutlineClock,
  HiOutlineComputerDesktop,
  HiOutlineDevicePhoneMobile,
  HiOutlineXMark,
} from "react-icons/hi2";
import { FiCalendar, FiUser } from "react-icons/fi";
import ProjectCard from "@/components/projects/ProjectCard";
import ServiceCard from "@/components/services/ServiceCard";
import SkillItem from "@/components/skills/SkillItem";
import ContactCard from "@/components/contact/ContactCard";
import TimelineItem from "@/components/timeline/TimelineItem";
import Footer from "@/components/footer/Footer";
import SocialIconList from "@/components/ui/SocialIconList";
import AccentText from "@/components/ui/AccentText";
import OptimizedImage from "@/components/ui/OptimizedImage";
import type { HydratedFooter } from "@/lib/portfolio-mapper";
import TechBadge from "@/components/ui/TechBadge";
import { DynamicIcon } from "@/lib/icons";
import { estimateReadingTime, formatBlogDate } from "@/lib/portfolio-mapper";
import { cn } from "@/lib/cn";

export type PreviewTarget =
  | {
      kind: "project";
      data: {
        id: string;
        name: string;
        description: string;
        image: string;
        category: string;
        technologies: string[];
        liveUrl: string;
        githubClientUrl: string;
      };
    }
  | {
      kind: "service";
      data: {
        title: string;
        description: string;
        icon: string;
      };
    }
  | {
      kind: "why-work";
      data: {
        title: string;
        description: string;
        icon: string;
      };
    }
  | {
      kind: "blog";
      data: {
        title: string;
        slug: string;
        coverImage: string;
        excerpt: string;
        content: string;
        tags: string[];
        isPublished?: boolean;
        publishedAt?: string;
        createdAt?: string;
      };
    }
  | {
      kind: "skill";
      data: {
        name: string;
        percentage: number;
        category: string;
        icon?: string;
      };
    }
  | {
      kind: "contact";
      data: {
        bio: string;
        email: string;
        linkedinLabel: string;
        linkedinUrl: string;
        githubUrl: string;
        facebookUrl: string;
        whatsappLabel: string;
        whatsappNumber: string;
      };
    }
  | {
      kind: "experience";
      data: {
        role: string;
        company: string;
        duration: string;
        location?: string;
        employmentType?: string;
        description?: string;
        responsibilities: string[];
      };
    }
  | {
      kind: "education";
      data: {
        degree: string;
        institute: string;
        session: string;
        location?: string;
        cgpa?: string;
        description?: string;
        highlights?: string[];
      };
    }
  | {
      kind: "footer";
      data: HydratedFooter;
    };

type PreviewModalProps = {
  target: PreviewTarget | null;
  onClose: () => void;
};

export default function PreviewModal({ target, onClose }: PreviewModalProps) {
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");

  if (!target) return null;

  const isMobile = viewport === "mobile";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Live View Mode Preview"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-cyan-400/35 bg-[#0f172a] shadow-[0_0_50px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0b1120] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
            <h3 className="text-sm font-bold text-white">
              Live View Mode Preview
            </h3>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium capitalize text-slate-300">
              {target.kind.replace("-", " ")}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-full border border-white/10 bg-[#1e293b]/80 p-0.5">
              <button
                type="button"
                onClick={() => setViewport("desktop")}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition",
                  !isMobile
                    ? "bg-cyan-400 text-[#0f172a]"
                    : "text-slate-300 hover:text-white",
                )}
              >
                <HiOutlineComputerDesktop size={14} />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setViewport("mobile")}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition",
                  isMobile
                    ? "bg-cyan-400 text-[#0f172a]"
                    : "text-slate-300 hover:text-white",
                )}
              >
                <HiOutlineDevicePhoneMobile size={14} />
                <span>Mobile</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
            >
              <HiOutlineXMark size={18} />
            </button>
          </div>
        </div>

        {/* Preview Canvas */}
        <div
          data-lenis-prevent
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#1f242d] p-5 sm:p-8"
        >
          <div
            className={cn(
              "mx-auto transition-all duration-300",
              isMobile
                ? "max-w-[390px] rounded-2xl border border-white/10 bg-[#1f242d] p-4 shadow-2xl"
                : "max-w-4xl",
            )}
          >
            {target.kind === "project" && (
              <div className={cn("mx-auto", isMobile ? "w-full" : "max-w-[390px]")}>
                <ProjectCard
                  id={target.data.id || "preview"}
                  name={target.data.name || "Untitled Project"}
                  description={target.data.description || "Project description preview."}
                  image={target.data.image}
                  category={target.data.category || "Full-Stack"}
                  technologies={target.data.technologies}
                  liveUrl={target.data.liveUrl || "#"}
                  githubClientUrl={target.data.githubClientUrl || "#"}
                />
              </div>
            )}

            {target.kind === "service" && (
              <div className={cn("mx-auto", isMobile ? "w-full" : "max-w-[360px]")}>
                <ServiceCard
                  title={target.data.title || "Service Title"}
                  description={target.data.description || "Service description preview."}
                  icon={target.data.icon}
                  href="/#projects"
                />
              </div>
            )}

            {target.kind === "why-work" && (
              <div className={cn("mx-auto", isMobile ? "w-full" : "max-w-[380px]")}>
                <article className="glass-panel glass-panel-hover relative flex flex-col overflow-hidden rounded-2xl p-6">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#00eeff]/[0.06] blur-2xl"
                  />
                  <div className="relative mb-3 flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00eeff]/30 bg-[#00eeff]/10 text-[#00eeff]">
                      <DynamicIcon name={target.data.icon} size={20} />
                    </span>
                    <h3 className="min-w-0 text-base font-bold text-white sm:text-lg">
                      {target.data.title || "Feature Title"}
                    </h3>
                  </div>
                  <p className="relative text-sm leading-relaxed text-[#9ca3af]">
                    {target.data.description || "Feature description preview."}
                  </p>
                </article>
              </div>
            )}

            {target.kind === "skill" && (
              <div className={cn("mx-auto", isMobile ? "w-full max-w-[240px]" : "max-w-[260px]")}>
                <p className="mb-3 text-center text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  {target.data.category || "Frontend"}
                </p>
                <SkillItem
                  skill={{
                    name: target.data.name || "Skill Name",
                    percentage: Math.max(0, Math.min(100, Number(target.data.percentage) || 0)),
                    icon: target.data.icon || "react",
                  }}
                />
              </div>
            )}

            {target.kind === "contact" && (() => {
              const digits = (target.data.whatsappNumber || "").replace(/\D/g, "");
              const waParts = digits
                ? [digits.slice(0, 3), digits.slice(3, 7), digits.slice(7)]
                : ["880", "1788", "209907"];
              const socials = [
                {
                  id: "github",
                  label: "GitHub",
                  href: target.data.githubUrl || "https://github.com/Samincode01",
                  icon: "github",
                },
                {
                  id: "linkedin",
                  label: "LinkedIn",
                  href:
                    target.data.linkedinUrl ||
                    "https://www.linkedin.com/in/tarif-hasan-samin/",
                  icon: "linkedin",
                },
                {
                  id: "facebook",
                  label: "Facebook",
                  href:
                    target.data.facebookUrl ||
                    "https://www.facebook.com/tarif.hasan.samin",
                  icon: "facebook",
                },
              ];
              return (
                <div
                  className={cn(
                    "grid grid-cols-1 gap-8 rounded-2xl border border-white/10 bg-[#1f242d] p-6",
                    !isMobile && "lg:grid-cols-2 lg:gap-12",
                  )}
                >
                  <div>
                    <h2 className="text-2xl font-bold text-white">
                      Contact <AccentText>Me</AccentText>
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-[#9ca3af]">
                      {target.data.bio ||
                        "Feel free to reach out for collaborations or opportunities."}
                    </p>
                    <div className="mt-6">
                      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-white">
                        Social Profiles
                      </p>
                      <SocialIconList
                        socials={socials}
                        itemClassName="h-10 w-10"
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-base font-bold text-white">
                      Direct <AccentText>Contact</AccentText>
                    </h3>
                    <ContactCard
                      label="Email Address"
                      value={target.data.email || "samin990bd@gmail.com"}
                      href=""
                      icon="email"
                      action="copy"
                    />
                    <ContactCard
                      label="LinkedIn"
                      value={
                        target.data.linkedinLabel || "in/tarif-hasan-samin"
                      }
                      href={
                        target.data.linkedinUrl ||
                        "https://www.linkedin.com/in/tarif-hasan-samin/"
                      }
                      icon="linkedin"
                      action="link"
                      external
                    />
                    <ContactCard
                      label="WhatsApp"
                      value={target.data.whatsappLabel || "Chat on WhatsApp"}
                      href=""
                      icon="whatsapp"
                      action="whatsapp"
                      whatsappParts={waParts}
                    />
                  </div>
                </div>
              );
            })()}

            {target.kind === "experience" && (
              <ul className="mx-auto max-w-3xl list-none p-0">
                <TimelineItem
                  title={target.data.role}
                  subtitle={[target.data.company, target.data.location]
                    .filter(Boolean)
                    .join(" • ")}
                  meta={target.data.duration}
                  badge={target.data.employmentType || undefined}
                  description={target.data.description || undefined}
                  responsibilities={target.data.responsibilities}
                  variant="card"
                  isLast
                />
              </ul>
            )}

            {target.kind === "education" && (
              <ul className="mx-auto max-w-3xl list-none p-0">
                <TimelineItem
                  title={target.data.degree}
                  subtitle={[target.data.institute, target.data.location]
                    .filter(Boolean)
                    .join(" • ")}
                  meta={target.data.session}
                  badge={target.data.cgpa || undefined}
                  description={target.data.description || undefined}
                  responsibilities={
                    target.data.highlights?.length
                      ? target.data.highlights
                      : undefined
                  }
                  isLast
                />
              </ul>
            )}

            {target.kind === "footer" && (
              <div className="overflow-hidden rounded-2xl border border-white/10">
                <Footer data={target.data} hideBackToTop />
              </div>
            )}

            {target.kind === "blog" && (() => {
              const blocks = (target.data.content || target.data.excerpt || "")
                .split(/\n\s*\n/)
                .map((b) => b.trim())
                .filter(Boolean);
              return (
                <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#1f242d] text-white">
                  <div className="relative isolate min-h-[220px] overflow-hidden sm:min-h-[300px]">
                    <OptimizedImage
                      src={target.data.coverImage}
                      alt={target.data.title || "Blog cover"}
                      fill
                      sizes="(max-width: 768px) 100vw, 900px"
                      className="object-cover"
                      fallbackText="Add a cover image URL or upload via ImgBB"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1f242d] via-[#1f242d]/70 to-[#1f242d]/30" />
                    <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-8">
                      <TechBadge className="bg-[#1f242d]/75 backdrop-blur-sm">
                        {target.data.tags[0] || "Engineering"}
                      </TechBadge>
                      <h1 className="mt-3 text-xl font-bold text-white sm:text-3xl">
                        {target.data.title || "Untitled Blog Post"}
                      </h1>
                    </div>
                  </div>

                  <div className="p-5 sm:p-8">
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#9ca3af] sm:text-sm">
                      <span className="inline-flex items-center gap-1.5">
                        <FiUser size={14} /> TARIF HASAN SAMIN
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <FiCalendar size={14} />{" "}
                        {formatBlogDate(
                          target.data.publishedAt || target.data.createdAt,
                        )}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <HiOutlineClock size={15} />{" "}
                        {estimateReadingTime(target.data.content)}
                      </span>
                    </div>

                    <div className="mt-6 space-y-4">
                      {blocks.map((block, idx) =>
                        block.startsWith("## ") ? (
                          <h2
                            key={idx}
                            className="pt-2 text-lg font-bold text-white sm:text-xl"
                          >
                            {block.replace(/^##\s+/, "")}
                          </h2>
                        ) : (
                          <p
                            key={idx}
                            className="whitespace-pre-line text-sm leading-7 text-[#cfd5de]"
                          >
                            {block}
                          </p>
                        ),
                      )}
                    </div>

                    {target.data.tags.length > 0 && (
                      <div className="mt-8 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                        {target.data.tags.map((tag) => (
                          <TechBadge key={tag}>{tag}</TechBadge>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })()}
          </div>
        </div>
      </div>
    </div>
  );
}
