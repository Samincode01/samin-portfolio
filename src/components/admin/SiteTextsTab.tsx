"use client";

import { useEffect, useRef, useState } from "react";
import {
  HiOutlineArrowDown,
  HiOutlineArrowPath,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineArrowUp,
  HiOutlineArrowUpTray,
  HiOutlineChevronDown,
  HiOutlineDocumentText,
  HiOutlineEye,
  HiOutlinePlus,
  HiOutlineTrash,
} from "react-icons/hi2";
import OptimizedImage from "@/components/ui/OptimizedImage";
import {
  getAdminSiteContent,
  resolveResumeUrl,
  updateSiteContent,
  uploadResumePdf,
  type ApiFooterQuickLink,
  type ApiSiteContent,
  type ApiWhyBadge,
} from "@/lib/api";
import {
  formatBlogDate,
  formatFooterCopyright,
} from "@/lib/portfolio-mapper";
import { contactData } from "@/data/contactData";
import ImageUploader from "@/components/admin/ImageUploader";
import type { PreviewTarget } from "@/components/admin/PreviewModal";
import { cn } from "@/lib/cn";

type Props = {
  showToast: (type: "success" | "error", text: string) => void;
  onPreview?: (target: PreviewTarget) => void;
};

type SectionKey =
  | "hero"
  | "profile"
  | "headers"
  | "whyLeft"
  | "contact"
  | "footer";

const DEFAULT_QUICK_LINKS: ApiFooterQuickLink[] = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Education", href: "/#education" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/#contact" },
];

const EMPTY_BADGES: ApiWhyBadge[] = [
  { title: "Full-Stack", subtitle: "Frontend to Database" },
  { title: "AI-Ready", subtitle: "LLM & API Integration" },
  { title: "Responsive", subtitle: "Mobile-First UI" },
  { title: "Production", subtitle: "Deployed & Tested" },
];

const INITIAL_STATE: ApiSiteContent = {
  hero: {
    headline: "TARIF HASAN SAMIN",
    subtitle: "",
    ctaPrimary: "Download Resume",
    ctaSecondary: "Hire Me",
  },
  aboutCard: {
    name: "TARIF HASAN SAMIN",
    role: "Full-Stack Developer",
    degree: "B.Sc. in Computer Science & Engineering",
    years: "2024 - 2028",
    avatarUrl: "/images/profile.jpg",
  },
  sectionHeaders: {
    services: { title: "My Services", subtitle: "" },
    projects: { title: "Featured Projects", subtitle: "" },
    whyWorkWithMe: { title: "Why Work With Me", subtitle: "" },
    blogs: { title: "Featured Blogs", subtitle: "" },
    contact: { title: "Contact Me", subtitle: "" },
  },
  whyLeft: {
    headline: "Built to impress. Engineered to last.",
    subtitle: "",
    badges: EMPTY_BADGES,
  },
  contact: {
    bio: "",
    email: "samin990bd@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/tarif-hasan-samin/",
    linkedinLabel: "in/tarif-hasan-samin",
    githubUrl: "https://github.com/Samincode01",
    facebookUrl: "https://www.facebook.com/tarif.hasan.samin",
    whatsappNumber: "+8801788209907",
    whatsappLabel: "Chat on WhatsApp",
  },
  heroImage: "",
  resumeUrl: "/resume/resume.pdf",
  resumeFileName: "Tarif_Hasan_Samin_Resume.pdf",
  footerBrandName: "SAMIN",
  footerDescription:
    "Full-stack developer building modern, responsive, and scalable web applications with a focus on clean code and seamless user experiences.",
  footerQuickLinksHeading: "QUICK LINKS",
  footerSocialLinksHeading: "SOCIAL LINKS",
  footerQuickLinks: DEFAULT_QUICK_LINKS,
  footerCopyright: "Copyright © {year} by SAMIN | All Rights Reserved.",
};

const HEX_CLIP =
  "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)";
const DEFAULT_HERO_IMAGE = "/images/hero.jpg";

function formatFileSize(bytes?: number): string | null {
  if (!bytes || bytes <= 0) return null;
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

const inputCls =
  "w-full rounded-xl border border-white/10 bg-[#1e293b]/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400";
const labelCls =
  "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300";

function CollapsibleCard({
  title,
  description,
  open,
  onToggle,
  children,
}: {
  title: string;
  description: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#1e293b]/40">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-white/[0.02] sm:px-6"
      >
        <div>
          <h3 className="text-base font-bold text-white">{title}</h3>
          <p className="mt-0.5 text-xs text-slate-400">{description}</p>
        </div>
        <HiOutlineChevronDown
          size={18}
          className={cn(
            "shrink-0 text-cyan-400 transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>
      {open && (
        <div className="border-t border-white/10 px-5 py-5 sm:px-6">
          {children}
        </div>
      )}
    </section>
  );
}

export default function SiteTextsTab({ showToast, onPreview }: Props) {
  const [form, setForm] = useState<ApiSiteContent>(INITIAL_STATE);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);
  const resumeInputRef = useRef<HTMLInputElement | null>(null);
  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>({
    hero: true,
    profile: true,
    headers: false,
    whyLeft: false,
    contact: false,
    footer: false,
  });

  const toggleSection = (key: SectionKey) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  useEffect(() => {
    let active = true;
    getAdminSiteContent()
      .then((data) => {
        if (!active || !data) return;
        const badges = data.whyLeft?.badges?.length
          ? [...data.whyLeft.badges]
          : [...EMPTY_BADGES];
        while (badges.length < 4) {
          badges.push({ title: "", subtitle: "" });
        }
        setForm({
          hero: { ...INITIAL_STATE.hero, ...data.hero },
          aboutCard: { ...INITIAL_STATE.aboutCard, ...data.aboutCard },
          sectionHeaders: {
            services: {
              ...INITIAL_STATE.sectionHeaders.services,
              ...data.sectionHeaders?.services,
            },
            projects: {
              ...INITIAL_STATE.sectionHeaders.projects,
              ...data.sectionHeaders?.projects,
            },
            whyWorkWithMe: {
              ...INITIAL_STATE.sectionHeaders.whyWorkWithMe,
              ...data.sectionHeaders?.whyWorkWithMe,
            },
            blogs: {
              ...INITIAL_STATE.sectionHeaders.blogs,
              ...data.sectionHeaders?.blogs,
            },
            contact: {
              ...INITIAL_STATE.sectionHeaders.contact,
              ...data.sectionHeaders?.contact,
            },
          },
          whyLeft: {
            ...INITIAL_STATE.whyLeft,
            ...data.whyLeft,
            badges: badges.slice(0, 4),
          },
          contact: { ...INITIAL_STATE.contact, ...data.contact },
          heroImage: data.heroImage || "",
          resumeUrl: data.resumeUrl || INITIAL_STATE.resumeUrl,
          resumeFileName: data.resumeFileName || INITIAL_STATE.resumeFileName,
          resumeSize: data.resumeSize,
          resumeUpdatedAt: data.resumeUpdatedAt,
          footerBrandName:
            data.footerBrandName || INITIAL_STATE.footerBrandName,
          footerDescription:
            data.footerDescription || INITIAL_STATE.footerDescription,
          footerQuickLinksHeading:
            data.footerQuickLinksHeading ||
            INITIAL_STATE.footerQuickLinksHeading,
          footerSocialLinksHeading:
            data.footerSocialLinksHeading ||
            INITIAL_STATE.footerSocialLinksHeading,
          footerQuickLinks:
            data.footerQuickLinks && data.footerQuickLinks.length > 0
              ? data.footerQuickLinks
              : DEFAULT_QUICK_LINKS,
          footerCopyright:
            data.footerCopyright || INITIAL_STATE.footerCopyright,
        });
      })
      .catch((err) => {
        if (active) {
          showToast(
            "error",
            err instanceof Error ? err.message : "Failed to load site texts.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [showToast]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const cleanedBadges = (form.whyLeft.badges || []).filter(
        (b) => b.title.trim() || b.subtitle.trim(),
      );
      const cleanedQuickLinks = (form.footerQuickLinks || [])
        .map((l) => ({ label: l.label.trim(), href: l.href.trim() }))
        .filter((l) => l.label && l.href);

      await updateSiteContent({
        hero: form.hero,
        aboutCard: form.aboutCard,
        sectionHeaders: form.sectionHeaders,
        whyLeft: {
          ...form.whyLeft,
          badges: cleanedBadges,
        },
        contact: form.contact,
        heroImage: form.heroImage?.trim() || "",
        resumeUrl: form.resumeUrl?.trim() || "/resume/resume.pdf",
        resumeFileName:
          form.resumeFileName?.trim() || "Tarif_Hasan_Samin_Resume.pdf",
        footerBrandName: form.footerBrandName?.trim() || "SAMIN",
        footerDescription: form.footerDescription?.trim() || "",
        footerQuickLinksHeading:
          form.footerQuickLinksHeading?.trim() || "QUICK LINKS",
        footerSocialLinksHeading:
          form.footerSocialLinksHeading?.trim() || "SOCIAL LINKS",
        footerQuickLinks:
          cleanedQuickLinks.length > 0 ? cleanedQuickLinks : DEFAULT_QUICK_LINKS,
        footerCopyright:
          form.footerCopyright?.trim() ||
          "Copyright © {year} by SAMIN | All Rights Reserved.",
      });
      showToast("success", "Site texts saved successfully.");
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to save site texts.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      showToast("error", "Please select a valid PDF file.");
      return;
    }
    setUploadingResume(true);
    try {
      const uploaded = await uploadResumePdf(file);
      setForm((prev) => ({
        ...prev,
        resumeUrl: uploaded.resumeUrl,
        resumeFileName: uploaded.resumeFileName,
        resumeSize: uploaded.resumeSize,
        resumeUpdatedAt: uploaded.resumeUpdatedAt,
      }));
      showToast("success", `Uploaded ${uploaded.resumeFileName}.`);
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to upload resume PDF.",
      );
    } finally {
      setUploadingResume(false);
      if (resumeInputRef.current) {
        resumeInputRef.current.value = "";
      }
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-24 animate-pulse rounded-2xl bg-[#1e293b]/50" />
        <div className="h-44 animate-pulse rounded-2xl bg-[#1e293b]/50" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Site Texts</h1>
          <p className="mt-1 text-sm text-slate-400">
            Manage global copy, profile image, section headings, and contact
            links.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex h-10 cursor-pointer items-center rounded-full bg-[#00eeff] px-6 text-xs font-semibold text-[#0f172a] shadow-[0_0_18px_rgba(0,238,255,0.28)] transition hover:bg-[#00d4e6] disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      <CollapsibleCard
        title="Hero Section"
        description="Headline, introduction copy, and primary CTA button labels."
        open={openSections.hero}
        onToggle={() => toggleSection("hero")}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className={labelCls}>Headline</label>
            <input
              type="text"
              value={form.hero.headline || ""}
              onChange={(e) =>
                setForm({
                  ...form,
                  hero: { ...form.hero, headline: e.target.value },
                })
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Primary CTA Label</label>
            <input
              type="text"
              value={form.hero.ctaPrimary || ""}
              onChange={(e) =>
                setForm({
                  ...form,
                  hero: { ...form.hero, ctaPrimary: e.target.value },
                })
              }
              className={inputCls}
            />
          </div>
          <div className="md:col-span-2">
            <label className={labelCls}>Subtitle / Introduction</label>
            <textarea
              rows={3}
              value={form.hero.subtitle || ""}
              onChange={(e) =>
                setForm({
                  ...form,
                  hero: { ...form.hero, subtitle: e.target.value },
                })
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Secondary CTA Label</label>
            <input
              type="text"
              value={form.hero.ctaSecondary || ""}
              onChange={(e) =>
                setForm({
                  ...form,
                  hero: { ...form.hero, ctaSecondary: e.target.value },
                })
              }
              className={inputCls}
            />
          </div>

          {/* Attached Resume File Manager */}
          <div className="md:col-span-2">
            <div className="rounded-xl border border-cyan-400/25 bg-[#0f172a]/80 p-4 sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex min-w-0 items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-400/10 text-cyan-400">
                    <HiOutlineDocumentText size={22} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                      Attached Resume File
                    </p>
                    <p className="mt-0.5 truncate text-sm font-bold text-white">
                      {form.resumeFileName || "resume.pdf"}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-slate-400">
                      {formatFileSize(form.resumeSize) && (
                        <span>{formatFileSize(form.resumeSize)}</span>
                      )}
                      {form.resumeUpdatedAt && (
                        <span>
                          Updated {formatBlogDate(form.resumeUpdatedAt)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    ref={resumeInputRef}
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleResumeUpload}
                    className="hidden"
                  />
                  <a
                    href={resolveResumeUrl(form.resumeUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300"
                  >
                    <span>Preview / Open PDF</span>
                    <HiOutlineArrowTopRightOnSquare size={14} />
                  </a>

                  <button
                    type="button"
                    disabled={uploadingResume}
                    onClick={() => resumeInputRef.current?.click()}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#00eeff] px-3.5 text-xs font-semibold text-[#0f172a] shadow-[0_0_14px_rgba(0,238,255,0.25)] transition hover:bg-[#00d4e6] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {uploadingResume ? (
                      <>
                        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#0f172a] border-t-transparent" />
                        <span>Uploading...</span>
                      </>
                    ) : (
                      <>
                        <HiOutlineArrowUpTray size={14} />
                        <span>Upload New PDF</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 border-t border-white/10 pt-4 sm:grid-cols-2">
                <div>
                  <label className={labelCls}>Resume File Path / URL</label>
                  <input
                    type="text"
                    value={form.resumeUrl || ""}
                    onChange={(e) =>
                      setForm({ ...form, resumeUrl: e.target.value })
                    }
                    placeholder="/api/resume or /resume/resume.pdf"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Download File Name</label>
                  <input
                    type="text"
                    value={form.resumeFileName || ""}
                    onChange={(e) =>
                      setForm({ ...form, resumeFileName: e.target.value })
                    }
                    placeholder="Tarif_Hasan_Samin_Resume.pdf"
                    className={inputCls}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Hero Portrait Image Manager */}
          <div className="md:col-span-2">
            <div className="rounded-xl border border-cyan-400/25 bg-[#0f172a]/80 p-4 sm:p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                    Hero Portrait Image
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Displayed inside the hexagonal portrait frame on the homepage
                    hero. Active:{" "}
                    <code className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[11px] text-slate-200">
                      {form.heroImage?.trim() || DEFAULT_HERO_IMAGE}
                    </code>
                  </p>
                </div>

                {form.heroImage?.trim() && (
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, heroImage: "" })}
                    className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300"
                  >
                    <HiOutlineArrowPath size={13} />
                    <span>Reset to Default</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[200px_minmax(0,1fr)]">
                {/* Live Hexagonal Preview */}
                <div className="mx-auto w-full max-w-[190px]">
                  <div className="relative aspect-[5/6] w-full drop-shadow-[0_0_20px_rgba(0,238,255,0.3)]">
                    <div
                      className="absolute inset-0 bg-[#00eeff]"
                      style={{ clipPath: HEX_CLIP }}
                    />
                    <div
                      className="absolute inset-[4px] overflow-hidden bg-white"
                      style={{ clipPath: HEX_CLIP }}
                    >
                      <OptimizedImage
                        src={form.heroImage?.trim() || DEFAULT_HERO_IMAGE}
                        alt="Hero hexagon portrait preview"
                        fill
                        sizes="200px"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                  <p className="mt-2.5 text-center text-[11px] text-slate-400">
                    Live Hexagon Preview
                  </p>
                </div>

                <ImageUploader
                  label="Upload or Paste Hero Image URL"
                  value={form.heroImage || ""}
                  onChange={(url) => setForm({ ...form, heroImage: url })}
                  aspectClass="aspect-[5/6] max-h-56"
                  placeholder={`${DEFAULT_HERO_IMAGE} or https://i.ibb.co/...`}
                  helperText="Leave empty to use the default local /images/hero.jpg portrait."
                />
              </div>
            </div>
          </div>
        </div>
      </CollapsibleCard>

      <CollapsibleCard
        title="About / Profile Card"
        description="Name, role, degree, years badge, and circular profile avatar."
        open={openSections.profile}
        onToggle={() => toggleSection("profile")}
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-[1.2fr_0.8fr]">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={labelCls}>Name</label>
              <input
                type="text"
                value={form.aboutCard.name || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    aboutCard: { ...form.aboutCard, name: e.target.value },
                  })
                }
                className={inputCls}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Role</label>
              <input
                type="text"
                value={form.aboutCard.role || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    aboutCard: { ...form.aboutCard, role: e.target.value },
                  })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Degree / Education</label>
              <input
                type="text"
                value={form.aboutCard.degree || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    aboutCard: { ...form.aboutCard, degree: e.target.value },
                  })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Years Badge</label>
              <input
                type="text"
                value={form.aboutCard.years || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    aboutCard: { ...form.aboutCard, years: e.target.value },
                  })
                }
                className={inputCls}
              />
            </div>
          </div>

          <ImageUploader
            label="Profile Avatar"
            value={form.aboutCard.avatarUrl || ""}
            onChange={(url) =>
              setForm({
                ...form,
                aboutCard: { ...form.aboutCard, avatarUrl: url },
              })
            }
            aspectClass="aspect-square max-h-56"
            placeholder="/images/profile.jpg or https://i.ibb.co/..."
          />
        </div>
      </CollapsibleCard>

      <CollapsibleCard
        title="Section Headers"
        description="Two-tone titles and subtitles for Services, Projects, Why Work With Me, Blogs, and Contact."
        open={openSections.headers}
        onToggle={() => toggleSection("headers")}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {(
            [
              ["services", "Services"],
              ["projects", "Projects"],
              ["whyWorkWithMe", "Why Work With Me"],
              ["blogs", "Blogs"],
              ["contact", "Contact"],
            ] as const
          ).map(([key, label]) => (
            <div
              key={key}
              className="rounded-xl border border-white/10 bg-[#0f172a]/70 p-4"
            >
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-cyan-400">
                {label}
              </p>
              <div className="space-y-3">
                <div>
                  <label className={labelCls}>Title</label>
                  <input
                    type="text"
                    value={form.sectionHeaders[key]?.title || ""}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        sectionHeaders: {
                          ...form.sectionHeaders,
                          [key]: {
                            ...form.sectionHeaders[key],
                            title: e.target.value,
                          },
                        },
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Subtitle</label>
                  <input
                    type="text"
                    value={form.sectionHeaders[key]?.subtitle || ""}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        sectionHeaders: {
                          ...form.sectionHeaders,
                          [key]: {
                            ...form.sectionHeaders[key],
                            subtitle: e.target.value,
                          },
                        },
                      })
                    }
                    className={inputCls}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </CollapsibleCard>

      <CollapsibleCard
        title="Why Work With Me (Left Column & Badges)"
        description="Headline, intro copy, and the 4 highlight proof-point badges."
        open={openSections.whyLeft}
        onToggle={() => toggleSection("whyLeft")}
      >
        <div className="space-y-4">
          <div>
            <label className={labelCls}>Headline</label>
            <input
              type="text"
              value={form.whyLeft.headline || ""}
              onChange={(e) =>
                setForm({
                  ...form,
                  whyLeft: { ...form.whyLeft, headline: e.target.value },
                })
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Subtitle</label>
            <textarea
              rows={2}
              value={form.whyLeft.subtitle || ""}
              onChange={(e) =>
                setForm({
                  ...form,
                  whyLeft: { ...form.whyLeft, subtitle: e.target.value },
                })
              }
              className={inputCls}
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(form.whyLeft.badges || []).map((badge, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-white/10 bg-[#0f172a]/70 p-3.5"
              >
                <p className="mb-2 text-xs font-semibold text-cyan-400">
                  Badge {idx + 1}
                </p>
                <div className="space-y-2">
                  <input
                    type="text"
                    placeholder="Title (e.g. Full-Stack)"
                    value={badge.title}
                    onChange={(e) => {
                      const next = [...(form.whyLeft.badges || [])];
                      next[idx] = { ...next[idx], title: e.target.value };
                      setForm({
                        ...form,
                        whyLeft: { ...form.whyLeft, badges: next },
                      });
                    }}
                    className={inputCls}
                  />
                  <input
                    type="text"
                    placeholder="Subtitle (e.g. Frontend to Database)"
                    value={badge.subtitle}
                    onChange={(e) => {
                      const next = [...(form.whyLeft.badges || [])];
                      next[idx] = { ...next[idx], subtitle: e.target.value };
                      setForm({
                        ...form,
                        whyLeft: { ...form.whyLeft, badges: next },
                      });
                    }}
                    className={inputCls}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </CollapsibleCard>

      <CollapsibleCard
        title="Contact Me & Socials"
        description="Contact bio, Social Profile URLs (GitHub, LinkedIn, Facebook), and Direct Contact cards."
        open={openSections.contact}
        onToggle={() => toggleSection("contact")}
      >
        <div className="space-y-5">
          {onPreview && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  onPreview({
                    kind: "contact",
                    data: {
                      bio: form.contact.bio || "",
                      email: form.contact.email || "",
                      linkedinLabel:
                        form.contact.linkedinLabel || "in/tarif-hasan-samin",
                      linkedinUrl: form.contact.linkedinUrl || "",
                      githubUrl: form.contact.githubUrl || "",
                      facebookUrl: form.contact.facebookUrl || "",
                      whatsappLabel:
                        form.contact.whatsappLabel || "Chat on WhatsApp",
                      whatsappNumber:
                        form.contact.whatsappUrl ||
                        form.contact.whatsappNumber ||
                        "",
                    },
                  })
                }
                className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-3 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-400/20"
              >
                <HiOutlineEye size={15} />
                <span>Preview Contact Section</span>
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className={labelCls}>Contact Bio / Description</label>
              <textarea
                rows={2}
                value={form.contact.bio || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    contact: { ...form.contact, bio: e.target.value },
                  })
                }
                className={inputCls}
              />
            </div>

            <div>
              <label className={labelCls}>GitHub Profile URL</label>
              <input
                type="url"
                value={form.contact.githubUrl || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    contact: { ...form.contact, githubUrl: e.target.value },
                  })
                }
                className={inputCls}
              />
            </div>

            <div>
              <label className={labelCls}>Facebook Profile URL</label>
              <input
                type="url"
                value={form.contact.facebookUrl || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    contact: { ...form.contact, facebookUrl: e.target.value },
                  })
                }
                className={inputCls}
              />
            </div>

            <div>
              <label className={labelCls}>LinkedIn URL</label>
              <input
                type="url"
                value={form.contact.linkedinUrl || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    contact: { ...form.contact, linkedinUrl: e.target.value },
                  })
                }
                className={inputCls}
              />
            </div>

            <div>
              <label className={labelCls}>LinkedIn Display Label</label>
              <input
                type="text"
                value={form.contact.linkedinLabel || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    contact: { ...form.contact, linkedinLabel: e.target.value },
                  })
                }
                placeholder="in/tarif-hasan-samin"
                className={inputCls}
              />
            </div>

            <div>
              <label className={labelCls}>Direct Email Address</label>
              <input
                type="email"
                value={form.contact.email || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    contact: { ...form.contact, email: e.target.value },
                  })
                }
                className={inputCls}
              />
            </div>

            <div>
              <label className={labelCls}>WhatsApp Display Label</label>
              <input
                type="text"
                value={form.contact.whatsappLabel || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    contact: { ...form.contact, whatsappLabel: e.target.value },
                  })
                }
                placeholder="Chat on WhatsApp"
                className={inputCls}
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelCls}>
                WhatsApp Number or wa.me URL (Never Shown Publicly)
              </label>
              <input
                type="text"
                value={form.contact.whatsappNumber || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    contact: { ...form.contact, whatsappNumber: e.target.value },
                  })
                }
                placeholder="+8801788209907 or https://wa.me/8801788209907"
                className={inputCls}
              />
            </div>
          </div>
        </div>
      </CollapsibleCard>

      <CollapsibleCard
        title="Footer"
        description="Brand name, tagline, Quick Links list, Social Links heading, and dynamic {year} copyright."
        open={openSections.footer}
        onToggle={() => toggleSection("footer")}
      >
        <div className="space-y-5">
          {onPreview && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  const previewSocials = contactData.socials.map((s) => {
                    if (s.id === "github")
                      return {
                        ...s,
                        href: form.contact.githubUrl || s.href,
                      };
                    if (s.id === "linkedin")
                      return {
                        ...s,
                        href: form.contact.linkedinUrl || s.href,
                      };
                    if (s.id === "facebook")
                      return {
                        ...s,
                        href: form.contact.facebookUrl || s.href,
                      };
                    return s;
                  });
                  onPreview({
                    kind: "footer",
                    data: {
                      brandName: form.footerBrandName || "SAMIN",
                      description: form.footerDescription || "",
                      quickLinksHeading:
                        form.footerQuickLinksHeading || "QUICK LINKS",
                      socialLinksHeading:
                        form.footerSocialLinksHeading || "SOCIAL LINKS",
                      quickLinks:
                        form.footerQuickLinks &&
                        form.footerQuickLinks.length > 0
                          ? form.footerQuickLinks
                          : DEFAULT_QUICK_LINKS,
                      socials: previewSocials,
                      copyright: formatFooterCopyright(form.footerCopyright),
                    },
                  });
                }}
                className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-3 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-400/20"
              >
                <HiOutlineEye size={15} />
                <span>Preview Footer</span>
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className={labelCls}>Brand Name</label>
              <input
                type="text"
                value={form.footerBrandName || ""}
                onChange={(e) =>
                  setForm({ ...form, footerBrandName: e.target.value })
                }
                placeholder="SAMIN"
                className={inputCls}
              />
            </div>

            <div>
              <label className={labelCls}>Social Links Heading</label>
              <input
                type="text"
                value={form.footerSocialLinksHeading || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    footerSocialLinksHeading: e.target.value,
                  })
                }
                placeholder="SOCIAL LINKS"
                className={inputCls}
              />
              <p className="mt-1 text-[11px] text-slate-400">
                GitHub, LinkedIn, and Facebook URLs sync automatically from{" "}
                <strong className="text-slate-300">Contact Me &amp; Socials</strong>.
              </p>
            </div>

            <div className="md:col-span-2">
              <label className={labelCls}>Footer Description</label>
              <textarea
                rows={2}
                value={form.footerDescription || ""}
                onChange={(e) =>
                  setForm({ ...form, footerDescription: e.target.value })
                }
                className={inputCls}
              />
            </div>

            <div>
              <label className={labelCls}>Quick Links Heading</label>
              <input
                type="text"
                value={form.footerQuickLinksHeading || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    footerQuickLinksHeading: e.target.value,
                  })
                }
                placeholder="QUICK LINKS"
                className={inputCls}
              />
            </div>

            <div>
              <label className={labelCls}>Copyright Text</label>
              <input
                type="text"
                value={form.footerCopyright || ""}
                onChange={(e) =>
                  setForm({ ...form, footerCopyright: e.target.value })
                }
                placeholder="Copyright © {year} by SAMIN | All Rights Reserved."
                className={inputCls}
              />
              <p className="mt-1 text-[11px] text-slate-400">
                Use <code className="text-cyan-300">{"{year}"}</code> to render
                the current year dynamically (
                {new Date().getFullYear()}).
              </p>
            </div>
          </div>

          {/* Editable Quick Links */}
          <div className="rounded-xl border border-white/10 bg-[#0f172a]/70 p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                Quick Links ({(form.footerQuickLinks || []).length})
              </p>
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    footerQuickLinks: [
                      ...(form.footerQuickLinks || []),
                      { label: "", href: "/#" },
                    ],
                  })
                }
                className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-3 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-400/20"
              >
                <HiOutlinePlus size={14} />
                <span>Add Link</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {(form.footerQuickLinks || []).map((link, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_auto]"
                >
                  <input
                    type="text"
                    placeholder="Label (e.g. Projects)"
                    value={link.label}
                    onChange={(e) => {
                      const next = [...(form.footerQuickLinks || [])];
                      next[idx] = { ...next[idx], label: e.target.value };
                      setForm({ ...form, footerQuickLinks: next });
                    }}
                    className={inputCls}
                  />
                  <input
                    type="text"
                    placeholder="Href (e.g. /#projects or /blogs)"
                    value={link.href}
                    onChange={(e) => {
                      const next = [...(form.footerQuickLinks || [])];
                      next[idx] = { ...next[idx], href: e.target.value };
                      setForm({ ...form, footerQuickLinks: next });
                    }}
                    className={inputCls}
                  />
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => {
                        const next = [...(form.footerQuickLinks || [])];
                        [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                        setForm({ ...form, footerQuickLinks: next });
                      }}
                      title="Move up"
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300 disabled:opacity-30"
                    >
                      <HiOutlineArrowUp size={14} />
                    </button>
                    <button
                      type="button"
                      disabled={idx === (form.footerQuickLinks || []).length - 1}
                      onClick={() => {
                        const next = [...(form.footerQuickLinks || [])];
                        [next[idx + 1], next[idx]] = [next[idx], next[idx + 1]];
                        setForm({ ...form, footerQuickLinks: next });
                      }}
                      title="Move down"
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300 disabled:opacity-30"
                    >
                      <HiOutlineArrowDown size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const next = (form.footerQuickLinks || []).filter(
                          (_, i) => i !== idx,
                        );
                        setForm({ ...form, footerQuickLinks: next });
                      }}
                      title="Remove link"
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-red-400/30 bg-red-500/10 text-red-300 transition hover:border-red-400 hover:bg-red-500/20"
                    >
                      <HiOutlineTrash size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CollapsibleCard>
    </form>
  );
}
