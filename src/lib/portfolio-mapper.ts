import {
  resolveResumeUrl,
  type ApiBlog,
  type ApiEducation,
  type ApiExperience,
  type ApiFooterQuickLink,
  type ApiPortfolioData,
  type ApiProject,
  type ApiService,
  type ApiSiteContent,
  type ApiSkill,
  type ApiWhyWorkItem,
} from "@/lib/api";
import { heroData } from "@/data/heroData";
import { aboutProfile } from "@/data/aboutData";
import { servicesData } from "@/data/services";
import {
  getFeaturedProjects,
  projectsData,
  type Project,
  type ProjectFilterCategory,
} from "@/data/projects";
import { whyWorkWithMeData } from "@/data/whyWorkWithMe";
import { blogsData, getFeaturedBlogs, type Blog } from "@/data/blogs";
import { contactData } from "@/data/contactData";
import { skillCategories as defaultSkillCategories } from "@/data/skills";
import { experienceData as defaultExperienceData } from "@/data/experience";
import { educationData as defaultEducationData } from "@/data/education";
import { navLinks } from "@/data/navLinks";
import { siteData } from "@/data/site";

export function splitTwoToneTitle(
  fullTitle: string | undefined,
  fallbackPrefix: string,
  fallbackAccent: string,
): { prefix: string; accent: string } {
  const trimmed = fullTitle?.trim();
  if (!trimmed) {
    return { prefix: fallbackPrefix, accent: fallbackAccent };
  }
  const words = trimmed.split(/\s+/);
  if (words.length === 1) {
    return { prefix: "", accent: words[0] };
  }
  const accent = words.pop() as string;
  return { prefix: words.join(" "), accent };
}

function inferFilterCategories(category: string): ProjectFilterCategory[] {
  const lower = category.toLowerCase();
  const tags = new Set<ProjectFilterCategory>();
  if (lower.includes("e-commerce") || lower.includes("ecommerce") || lower.includes("shop")) {
    tags.add("E-Commerce");
  }
  if (lower.includes("saas") || lower.includes("platform") || lower.includes("dashboard")) {
    tags.add("SaaS");
  }
  if (lower.includes("full") || lower.includes("web") || tags.size === 0) {
    tags.add("Full-Stack");
  }
  return Array.from(tags);
}

const DEFAULT_PROJECT_IMAGE = "/images/project_images/project-1.png";
const DEFAULT_BLOG_IMAGE =
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80";

export function normalizeImageUrl(src: string | undefined): string {
  if (!src) return "";
  const trimmed = src.trim();
  if (!trimmed) return "";
  if (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("/")
  ) {
    return trimmed;
  }
  return `/${trimmed.replace(/^\.?\//, "")}`;
}

export function isValidImageSrc(src: string | undefined): src is string {
  return Boolean(normalizeImageUrl(src));
}

export function mapApiProjectToProject(p: ApiProject): Project {
  const rawThumb =
    p.thumbnail ||
    (p as ApiProject & { image?: string; coverImage?: string; banner?: string })
      .image ||
    (p as ApiProject & { coverImage?: string }).coverImage ||
    (p as ApiProject & { banner?: string }).banner;
  const thumb = normalizeImageUrl(rawThumb) || DEFAULT_PROJECT_IMAGE;
  return {
    id: p._id,
    name: p.title,
    description: p.description,
    detailedDescription: p.details || p.description,
    challenges: [],
    futureImprovements: [],
    image: thumb,
    banner: thumb,
    category: p.category || "Full-Stack",
    filterCategories: inferFilterCategories(p.category || "Full-Stack"),
    featured: Boolean(p.isFeatured),
    technologies: Array.isArray(p.techStack) ? p.techStack : [],
    liveUrl: p.liveUrl || "#",
    githubClientUrl: p.githubUrl || "#",
    githubServerUrl: "",
  };
}

export function mapApiService(s: ApiService) {
  return {
    id: s._id,
    title: s.title,
    description: s.description,
    icon: s.icon || "code",
    href: "/#projects",
  };
}

export function mapApiWhyItem(w: ApiWhyWorkItem) {
  return {
    id: w._id,
    title: w.title,
    description: w.description,
    icon: w.icon || "code",
  };
}

export function formatBlogDate(dateStr?: string): string {
  if (!dateStr) return "Recently";
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function estimateReadingTime(content?: string): string {
  if (!content) return "4 min read";
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

export function mapApiBlogToBlog(b: ApiBlog): Blog {
  const paragraphs = (b.content || b.excerpt || "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const rawCover =
    b.coverImage ||
    (b as ApiBlog & { image?: string; thumbnail?: string }).image ||
    (b as ApiBlog & { thumbnail?: string }).thumbnail;

  return {
    id: b._id,
    slug: b.slug,
    title: b.title,
    category: b.tags?.[0] || "Engineering",
    image: normalizeImageUrl(rawCover) || DEFAULT_BLOG_IMAGE,
    excerpt: b.excerpt,
    fullContent: paragraphs.length > 0 ? paragraphs : [b.excerpt],
    publishDate: formatBlogDate(b.publishedAt || b.createdAt),
    readingTime: estimateReadingTime(b.content || b.excerpt),
    tags: Array.isArray(b.tags) ? b.tags : [],
    author: "TARIF HASAN SAMIN",
    featured: Boolean(b.isPublished),
  };
}

function splitWhatsAppNumber(raw?: string): string[] {
  const digits = (raw || "").replace(/\D/g, "");
  if (!digits || digits.length < 8 || /^880100000/.test(digits)) {
    return ["880", "1788", "209", "907"];
  }
  return [
    digits.slice(0, 3),
    digits.slice(3, 7),
    digits.slice(7, 10),
    digits.slice(10),
  ].filter(Boolean);
}

function extractLinkedinHandle(url?: string): string {
  if (!url) return "in/tarif-hasan-samin";
  const match = url.match(/linkedin\.com\/(in\/[^/?#]+)/i);
  return match ? match[1] : "Connect & Direct Message";
}

export type HydratedSkillCategory = {
  id: string;
  title: string;
  skills: {
    name: string;
    percentage: number;
    icon: string;
  }[];
};

const CATEGORY_ORDER = ["Frontend", "Backend", "Database", "Tools"];

export function groupApiSkills(apiSkills?: ApiSkill[]): HydratedSkillCategory[] {
  if (!apiSkills || apiSkills.length === 0) {
    return defaultSkillCategories;
  }

  const sorted = [...apiSkills].sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
  const map = new Map<string, HydratedSkillCategory>();

  for (const s of sorted) {
    const title = s.category?.trim() || "Other";
    const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    if (!map.has(title)) {
      map.set(title, { id, title, skills: [] });
    }
    map.get(title)!.skills.push({
      name: s.name,
      percentage: Math.max(0, Math.min(100, Number(s.percentage) || 0)),
      icon: s.icon || s.name.toLowerCase().replace(/[^a-z0-9]/g, ""),
    });
  }

  return Array.from(map.values()).sort((a, b) => {
    const ia = CATEGORY_ORDER.indexOf(a.title);
    const ib = CATEGORY_ORDER.indexOf(b.title);
    if (ia === -1 && ib === -1) return a.title.localeCompare(b.title);
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });
}

export type HydratedExperience = {
  id: string;
  company: string;
  role: string;
  duration: string;
  location?: string;
  employmentType?: string;
  description?: string;
  responsibilities: string[];
  technologies?: string[];
};

export type HydratedEducation = {
  id: string;
  degree: string;
  institute: string;
  session: string;
  location?: string;
  cgpa?: string;
  description?: string;
  highlights?: string[];
};

export type HydratedFooter = {
  brandName: string;
  description: string;
  quickLinksHeading: string;
  socialLinksHeading: string;
  quickLinks: ApiFooterQuickLink[];
  socials: typeof contactData.socials;
  copyright: string;
};

export function mapApiExperiences(
  apiExperiences?: ApiExperience[],
): HydratedExperience[] {
  const visible = (apiExperiences || []).filter((e) => e.isVisible !== false);
  if (visible.length === 0) return defaultExperienceData;
  return [...visible]
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
    .map((e) => ({
      id: e._id,
      company: e.company,
      role: e.role,
      duration: e.duration,
      location: e.location,
      employmentType: e.employmentType,
      description: e.description,
      responsibilities: Array.isArray(e.responsibilities)
        ? e.responsibilities
        : [],
      technologies: Array.isArray(e.technologies) ? e.technologies : [],
    }));
}

export function mapApiEducation(
  apiEducation?: ApiEducation[],
): HydratedEducation[] {
  const visible = (apiEducation || []).filter((e) => e.isVisible !== false);
  if (visible.length === 0) return defaultEducationData;
  return [...visible]
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
    .map((e) => ({
      id: e._id,
      degree: e.degree,
      institute: e.institute,
      session: e.session,
      location: e.location,
      cgpa: e.cgpa,
      description: e.description,
      highlights: Array.isArray(e.highlights) ? e.highlights : [],
    }));
}

export function formatFooterCopyright(template?: string): string {
  const year = String(new Date().getFullYear());
  const raw = template?.trim() || siteData.copyright;
  return raw.replace(/\{year\}/gi, year);
}

export function mapFooterData(sc: ApiSiteContent | null): HydratedFooter {
  const defaultQuickLinks: ApiFooterQuickLink[] = navLinks.map((l) => ({
    label: l.label,
    href: `/#${l.id}`,
  }));

  const githubHref =
    sc?.contact?.githubUrl ||
    contactData.socials.find((s) => s.id === "github")?.href ||
    "https://github.com/Samincode01";
  const linkedinHref =
    sc?.contact?.linkedinUrl ||
    contactData.socials.find((s) => s.id === "linkedin")?.href ||
    "https://www.linkedin.com/in/tarif-hasan-samin/";
  const facebookHref =
    sc?.contact?.facebookUrl ||
    contactData.socials.find((s) => s.id === "facebook")?.href ||
    "https://www.facebook.com/tarif.hasan.samin";

  const socials = contactData.socials.map((s) => {
    if (s.id === "github") return { ...s, href: githubHref };
    if (s.id === "linkedin") return { ...s, href: linkedinHref };
    if (s.id === "facebook") return { ...s, href: facebookHref };
    return s;
  });

  return {
    brandName: sc?.footerBrandName?.trim() || siteData.brand,
    description: sc?.footerDescription?.trim() || siteData.tagline,
    quickLinksHeading: sc?.footerQuickLinksHeading?.trim() || "Quick Links",
    socialLinksHeading: sc?.footerSocialLinksHeading?.trim() || "Social Links",
    quickLinks:
      sc?.footerQuickLinks && sc.footerQuickLinks.length > 0
        ? sc.footerQuickLinks
        : defaultQuickLinks,
    socials,
    copyright: formatFooterCopyright(sc?.footerCopyright),
  };
}

export type HydratedPortfolio = {
  hero: typeof heroData & { resumeFileName?: string };
  aboutProfile: typeof aboutProfile;
  skillCategories: HydratedSkillCategory[];
  experiences: HydratedExperience[];
  education: HydratedEducation[];
  footer: HydratedFooter;
  servicesHeader: { prefix: string; accent: string; subtitle?: string };
  services: typeof servicesData;
  projectsHeader: { prefix: string; accent: string; subtitle: string };
  featuredProjects: Project[];
  whyHeader: { prefix: string; accent: string };
  whyLeft: {
    headline: string;
    intro: string;
    stats: { id: string; value: string; label: string }[];
  };
  whyPoints: typeof whyWorkWithMeData.points;
  blogsHeader: { prefix: string; accent: string; subtitle: string };
  featuredBlogs: Blog[];
  contactHeader: { prefix: string; accent: string };
  contact: typeof contactData;
};

export function hydratePortfolio(
  apiData: ApiPortfolioData | null,
): HydratedPortfolio {
  const sc: ApiSiteContent | null = apiData?.siteContent ?? null;

  // Hero: preserve current visual copy & layout, hydrate subtitle/greeting/CTA/resume if customized
  const hero = {
    ...heroData,
    greeting: sc?.hero?.greeting || heroData.greeting,
    name: sc?.hero?.name || heroData.name,
    designation: sc?.hero?.designation || heroData.designation,
    introduction: sc?.hero?.subtitle || heroData.introduction,
    image:
      normalizeImageUrl(sc?.heroImage || sc?.hero?.image) || heroData.image,
    resumeUrl: resolveResumeUrl(sc?.resumeUrl || sc?.hero?.resumeUrl),
    resumeFileName: sc?.resumeFileName || "Tarif_Hasan_Samin_Resume.pdf",
  };

  // About Profile Card
  const avatarCandidate = sc?.aboutCard?.avatarUrl;
  const about = {
    ...aboutProfile,
    name: sc?.aboutCard?.name || aboutProfile.name,
    role: sc?.aboutCard?.role || aboutProfile.role,
    education: sc?.aboutCard?.degree || aboutProfile.education,
    meta: sc?.aboutCard?.years || aboutProfile.meta,
    image:
      isValidImageSrc(avatarCandidate) && avatarCandidate !== "/images/avatar.png"
        ? avatarCandidate
        : aboutProfile.image,
  };

  // Services
  const servicesHeader = {
    ...splitTwoToneTitle(sc?.sectionHeaders?.services?.title, "My", "Services"),
    subtitle: sc?.sectionHeaders?.services?.subtitle,
  };
  const services =
    apiData?.services && apiData.services.length > 0
      ? apiData.services.map(mapApiService)
      : servicesData;

  // Featured Projects (strictly 3-column, 1-row max 3)
  const projectsHeader = {
    ...splitTwoToneTitle(
      sc?.sectionHeaders?.projects?.title,
      "Featured",
      "Projects",
    ),
    subtitle:
      sc?.sectionHeaders?.projects?.subtitle ||
      "Selected full-stack web applications showcasing clean architecture, responsive UI, and production-ready engineering.",
  };
  const featuredProjects =
    apiData?.featuredProjects && apiData.featuredProjects.length > 0
      ? apiData.featuredProjects.slice(0, 3).map(mapApiProjectToProject)
      : getFeaturedProjects();

  // Why Work With Me
  const whyHeader = splitTwoToneTitle(
    sc?.sectionHeaders?.whyWorkWithMe?.title,
    "Why Work",
    "With Me",
  );
  const apiBadges = sc?.whyLeft?.badges;
  const whyLeft = {
    headline: sc?.whyLeft?.headline || "Built to impress. Engineered to last.",
    intro: sc?.whyLeft?.subtitle || whyWorkWithMeData.intro,
    stats:
      apiBadges && apiBadges.length > 0
        ? apiBadges.map((b, idx) => ({
            id: `badge-${idx}`,
            value: b.title,
            label: b.subtitle,
          }))
        : whyWorkWithMeData.stats,
  };
  const whyPoints =
    apiData?.whyWorkWithMe && apiData.whyWorkWithMe.length > 0
      ? apiData.whyWorkWithMe.map(mapApiWhyItem)
      : whyWorkWithMeData.points;

  // Featured Blogs
  const blogsHeader = {
    ...splitTwoToneTitle(
      sc?.sectionHeaders?.blogs?.title,
      "Featured",
      "Blogs",
    ),
    subtitle:
      sc?.sectionHeaders?.blogs?.subtitle ||
      "Insights on frontend engineering, modern frameworks, and crafting polished user experiences.",
  };
  const featuredBlogs =
    apiData?.recentBlogs && apiData.recentBlogs.length > 0
      ? apiData.recentBlogs.slice(0, 3).map(mapApiBlogToBlog)
      : getFeaturedBlogs();

  // Contact
  const contactHeader = splitTwoToneTitle(
    sc?.sectionHeaders?.contact?.title,
    "Contact",
    "Me",
  );
  const emailVal = sc?.contact?.email || "samin990bd@gmail.com";
  const githubHref =
    sc?.contact?.githubUrl ||
    contactData.socials.find((s) => s.id === "github")?.href ||
    "https://github.com/Samincode01";
  const linkedinHref =
    sc?.contact?.linkedinUrl ||
    contactData.methods.find((m) => m.id === "linkedin")?.href ||
    "https://www.linkedin.com/in/tarif-hasan-samin/";
  const facebookHref =
    sc?.contact?.facebookUrl ||
    contactData.socials.find((s) => s.id === "facebook")?.href ||
    "https://www.facebook.com/tarif.hasan.samin";

  const hydratedSocials = contactData.socials.map((social) => {
    if (social.id === "github") return { ...social, href: githubHref };
    if (social.id === "linkedin") return { ...social, href: linkedinHref };
    if (social.id === "facebook") return { ...social, href: facebookHref };
    return social;
  });

  const contact = {
    ...contactData,
    message: sc?.contact?.bio || contactData.message,
    socials: hydratedSocials,
    methods: [
      {
        id: "email",
        label: "Email Address",
        value: emailVal,
        icon: "email",
        action: "copy",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        value:
          sc?.contact?.linkedinLabel?.trim() ||
          extractLinkedinHandle(linkedinHref),
        href: linkedinHref,
        icon: "linkedin",
        action: "link",
        external: true,
      },
      {
        id: "whatsapp",
        label: "WhatsApp",
        value: sc?.contact?.whatsappLabel?.trim() || "Chat on WhatsApp",
        icon: "whatsapp",
        action: "whatsapp",
        whatsappParts: splitWhatsAppNumber(
          sc?.contact?.whatsappUrl || sc?.contact?.whatsappNumber,
        ),
      },
    ],
  };

  const skillCategories = groupApiSkills(apiData?.skills);
  const experiences = mapApiExperiences(apiData?.experiences);
  const education = mapApiEducation(apiData?.education);
  const footer = mapFooterData(sc);

  return {
    hero,
    aboutProfile: about,
    skillCategories,
    experiences,
    education,
    footer,
    servicesHeader,
    services,
    projectsHeader,
    featuredProjects,
    whyHeader,
    whyLeft,
    whyPoints,
    blogsHeader,
    featuredBlogs,
    contactHeader,
    contact,
  };
}

export function mergeProjectsList(apiProjects: ApiProject[] | null): Project[] {
  if (apiProjects && apiProjects.length > 0) {
    return apiProjects.map(mapApiProjectToProject);
  }
  return projectsData;
}

export function mergeBlogsList(apiBlogs: ApiBlog[] | null): Blog[] {
  if (apiBlogs && apiBlogs.length > 0) {
    return apiBlogs.map(mapApiBlogToBlog);
  }
  return blogsData;
}
