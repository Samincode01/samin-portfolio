export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "") ||
  "http://localhost:5000";

export type ApiResponse<T> = {
  success: boolean;
  data: T;
  message?: string;
};

export type ApiHeroContent = {
  headline?: string;
  subtitle?: string;
  ctaPrimary?: string;
  ctaSecondary?: string;
  greeting?: string;
  name?: string;
  designationPrefix?: string;
  designation?: string;
  image?: string;
  resumeUrl?: string;
};

export type ApiAboutCardContent = {
  name?: string;
  role?: string;
  degree?: string;
  years?: string;
  avatarUrl?: string;
};

export type ApiSectionHeader = {
  title?: string;
  subtitle?: string;
};

export type ApiWhyBadge = {
  title: string;
  subtitle: string;
};

export type ApiFooterQuickLink = {
  label: string;
  href: string;
};

export type ApiSiteContent = {
  _id?: string;
  hero: ApiHeroContent;
  aboutCard: ApiAboutCardContent;
  sectionHeaders: {
    services?: ApiSectionHeader;
    projects?: ApiSectionHeader;
    whyWorkWithMe?: ApiSectionHeader;
    blogs?: ApiSectionHeader;
    contact?: ApiSectionHeader;
  };
  whyLeft: {
    headline?: string;
    subtitle?: string;
    badges?: ApiWhyBadge[];
  };
  contact: {
    bio?: string;
    email?: string;
    linkedinUrl?: string;
    linkedinLabel?: string;
    githubUrl?: string;
    facebookUrl?: string;
    whatsappNumber?: string;
    whatsappLabel?: string;
    whatsappUrl?: string;
  };
  heroImage?: string;
  resumeUrl?: string;
  resumeFileName?: string;
  resumeSize?: number;
  resumeUpdatedAt?: string;
  footerBrandName?: string;
  footerDescription?: string;
  footerQuickLinksHeading?: string;
  footerSocialLinksHeading?: string;
  footerQuickLinks?: ApiFooterQuickLink[];
  footerCopyright?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type ApiProject = {
  _id: string;
  title: string;
  description: string;
  thumbnail: string;
  techStack: string[];
  category: string;
  liveUrl: string;
  githubUrl: string;
  details?: string;
  isFeatured: boolean;
  order?: number;
  createdAt?: string;
  updatedAt?: string;
};

export type ApiProjectPayload = {
  title: string;
  description: string;
  thumbnail: string;
  techStack: string[];
  category: string;
  liveUrl: string;
  githubUrl: string;
  details?: string;
  isFeatured: boolean;
  order?: number;
};

export type ApiService = {
  _id: string;
  title: string;
  description: string;
  icon: string;
  order?: number;
  createdAt?: string;
  updatedAt?: string;
};

export type ApiServicePayload = {
  title: string;
  description: string;
  icon: string;
  order?: number;
};

export type ApiWhyWorkItem = {
  _id: string;
  title: string;
  description: string;
  icon: string;
  order?: number;
  createdAt?: string;
  updatedAt?: string;
};

export type ApiWhyWorkPayload = {
  title: string;
  description: string;
  icon: string;
  order?: number;
};

export type ApiBlog = {
  _id: string;
  title: string;
  slug: string;
  coverImage: string;
  excerpt: string;
  content?: string;
  tags: string[];
  isPublished: boolean;
  publishedAt?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type ApiBlogPayload = {
  title: string;
  slug: string;
  coverImage: string;
  excerpt: string;
  content: string;
  tags: string[];
  isPublished: boolean;
  publishedAt?: string;
};

export type ApiSkill = {
  _id: string;
  name: string;
  percentage: number;
  category: string;
  icon?: string;
  order?: number;
  createdAt?: string;
  updatedAt?: string;
};

export type ApiSkillPayload = {
  name: string;
  percentage: number;
  category: string;
  icon?: string;
  order?: number;
};

export type ApiExperience = {
  _id: string;
  role: string;
  company: string;
  duration: string;
  location?: string;
  employmentType?: string;
  description?: string;
  responsibilities: string[];
  technologies: string[];
  isCurrent: boolean;
  isVisible: boolean;
  order?: number;
  createdAt?: string;
  updatedAt?: string;
};

export type ApiExperiencePayload = {
  role: string;
  company: string;
  duration: string;
  location?: string;
  employmentType?: string;
  description?: string;
  responsibilities: string[];
  technologies: string[];
  isCurrent: boolean;
  isVisible?: boolean;
  order?: number;
};

export type ApiEducation = {
  _id: string;
  degree: string;
  institute: string;
  session: string;
  location?: string;
  cgpa?: string;
  description?: string;
  highlights: string[];
  isCurrent: boolean;
  isVisible: boolean;
  order?: number;
  createdAt?: string;
  updatedAt?: string;
};

export type ApiEducationPayload = {
  degree: string;
  institute: string;
  session: string;
  location?: string;
  cgpa?: string;
  description?: string;
  highlights: string[];
  isCurrent: boolean;
  isVisible?: boolean;
  order?: number;
};

export type ApiPortfolioData = {
  siteContent: ApiSiteContent | null;
  featuredProjects: ApiProject[];
  projectsCount: number;
  services: ApiService[];
  whyWorkWithMe: ApiWhyWorkItem[];
  recentBlogs: ApiBlog[];
  skills?: ApiSkill[];
  experiences?: ApiExperience[];
  education?: ApiEducation[];
};

async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const url = `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  const headers = new Headers(options.headers);
  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(url, {
    ...options,
    headers,
    credentials: "include",
    cache: options.cache ?? "no-store",
  });

  const text = await response.text();
  let json: ApiResponse<T> | { message?: string; error?: string } | null = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = null;
  }

  if (!response.ok) {
    const message =
      (json && "message" in json && json.message) ||
      (json && "error" in json && json.error) ||
      `Request failed (${response.status})`;
    throw new Error(message);
  }

  if (json && "data" in json) {
    return json.data;
  }

  return json as T;
}

// ---------------------------------------------------------------------------
// Public endpoints (graceful fallback on failure)
// ---------------------------------------------------------------------------

export async function getPortfolio(): Promise<ApiPortfolioData | null> {
  try {
    return await apiFetch<ApiPortfolioData>("/api/portfolio");
  } catch {
    return null;
  }
}

export async function getProjects(): Promise<ApiProject[] | null> {
  try {
    return await apiFetch<ApiProject[]>("/api/projects");
  } catch {
    return null;
  }
}

export async function getBlogs(): Promise<ApiBlog[] | null> {
  try {
    return await apiFetch<ApiBlog[]>("/api/blogs");
  } catch {
    return null;
  }
}

export async function getBlogBySlugApi(slug: string): Promise<ApiBlog | null> {
  try {
    return await apiFetch<ApiBlog>(`/api/blogs/${encodeURIComponent(slug)}`);
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Admin CRUD endpoints
// ---------------------------------------------------------------------------

export async function getAdminSiteContent(): Promise<ApiSiteContent> {
  return apiFetch<ApiSiteContent>("/api/admin/site-content");
}

export async function updateSiteContent(
  payload: Partial<ApiSiteContent>,
): Promise<ApiSiteContent> {
  return apiFetch<ApiSiteContent>("/api/admin/site-content", {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

// Projects
export async function getAdminProjects(): Promise<ApiProject[]> {
  return apiFetch<ApiProject[]>("/api/admin/projects");
}

export async function createProject(
  payload: ApiProjectPayload,
): Promise<ApiProject> {
  return apiFetch<ApiProject>("/api/admin/projects", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateProject(
  id: string,
  payload: Partial<ApiProjectPayload>,
): Promise<ApiProject> {
  return apiFetch<ApiProject>(`/api/admin/projects/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function deleteProject(id: string): Promise<void> {
  await apiFetch<unknown>(`/api/admin/projects/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

// Services
export async function getAdminServices(): Promise<ApiService[]> {
  return apiFetch<ApiService[]>("/api/admin/services");
}

export async function createService(
  payload: ApiServicePayload,
): Promise<ApiService> {
  return apiFetch<ApiService>("/api/admin/services", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateService(
  id: string,
  payload: Partial<ApiServicePayload>,
): Promise<ApiService> {
  return apiFetch<ApiService>(`/api/admin/services/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function deleteService(id: string): Promise<void> {
  await apiFetch<unknown>(`/api/admin/services/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

// Why Work With Me
export async function getAdminWhyWorkWithMe(): Promise<ApiWhyWorkItem[]> {
  return apiFetch<ApiWhyWorkItem[]>("/api/admin/why-work-with-me");
}

export async function createWhyWorkWithMe(
  payload: ApiWhyWorkPayload,
): Promise<ApiWhyWorkItem> {
  return apiFetch<ApiWhyWorkItem>("/api/admin/why-work-with-me", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateWhyWorkWithMe(
  id: string,
  payload: Partial<ApiWhyWorkPayload>,
): Promise<ApiWhyWorkItem> {
  return apiFetch<ApiWhyWorkItem>(
    `/api/admin/why-work-with-me/${encodeURIComponent(id)}`,
    {
      method: "PUT",
      body: JSON.stringify(payload),
    },
  );
}

export async function deleteWhyWorkWithMe(id: string): Promise<void> {
  await apiFetch<unknown>(
    `/api/admin/why-work-with-me/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
    },
  );
}

// Blogs
export async function getAdminBlogs(): Promise<ApiBlog[]> {
  return apiFetch<ApiBlog[]>("/api/admin/blogs");
}

export async function createBlog(payload: ApiBlogPayload): Promise<ApiBlog> {
  return apiFetch<ApiBlog>("/api/admin/blogs", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateBlog(
  id: string,
  payload: Partial<ApiBlogPayload>,
): Promise<ApiBlog> {
  return apiFetch<ApiBlog>(`/api/admin/blogs/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function deleteBlog(id: string): Promise<void> {
  await apiFetch<unknown>(`/api/admin/blogs/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

// Skills
export async function getAdminSkills(): Promise<ApiSkill[]> {
  return apiFetch<ApiSkill[]>("/api/admin/skills");
}

export async function createSkill(payload: ApiSkillPayload): Promise<ApiSkill> {
  return apiFetch<ApiSkill>("/api/admin/skills", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateSkill(
  id: string,
  payload: Partial<ApiSkillPayload>,
): Promise<ApiSkill> {
  return apiFetch<ApiSkill>(`/api/admin/skills/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function deleteSkill(id: string): Promise<void> {
  await apiFetch<unknown>(`/api/admin/skills/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

// Experience
export async function getAdminExperiences(): Promise<ApiExperience[]> {
  return apiFetch<ApiExperience[]>("/api/admin/experiences");
}

export async function createExperience(
  payload: ApiExperiencePayload,
): Promise<ApiExperience> {
  return apiFetch<ApiExperience>("/api/admin/experiences", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateExperience(
  id: string,
  payload: Partial<ApiExperiencePayload>,
): Promise<ApiExperience> {
  return apiFetch<ApiExperience>(
    `/api/admin/experiences/${encodeURIComponent(id)}`,
    {
      method: "PUT",
      body: JSON.stringify(payload),
    },
  );
}

export async function deleteExperience(id: string): Promise<void> {
  await apiFetch<unknown>(`/api/admin/experiences/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

// Education
export async function getAdminEducation(): Promise<ApiEducation[]> {
  return apiFetch<ApiEducation[]>("/api/admin/education");
}

export async function createEducation(
  payload: ApiEducationPayload,
): Promise<ApiEducation> {
  return apiFetch<ApiEducation>("/api/admin/education", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateEducation(
  id: string,
  payload: Partial<ApiEducationPayload>,
): Promise<ApiEducation> {
  return apiFetch<ApiEducation>(
    `/api/admin/education/${encodeURIComponent(id)}`,
    {
      method: "PUT",
      body: JSON.stringify(payload),
    },
  );
}

export async function deleteEducation(id: string): Promise<void> {
  await apiFetch<unknown>(`/api/admin/education/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

// Admin Access & Users
export type ApiAllowedUser = {
  _id?: string;
  id?: string;
  email: string;
  name?: string;
  role?: string;
  addedBy?: string;
  isOwner?: boolean;
  createdAt?: string | null;
};

export type ApiRegisteredUser = {
  _id?: string;
  id?: string;
  name?: string;
  email: string;
  activeSessionCount?: number;
  emailVerified?: boolean;
  isOwner?: boolean;
  createdAt?: string | null;
};

export type ApiAdminUsersResponse = {
  allowedUsers: ApiAllowedUser[];
  registeredUsers: ApiRegisteredUser[];
};

export type ApiAddAllowedUserPayload = {
  email: string;
  name?: string;
  password?: string;
};

export async function getAdminUsers(): Promise<ApiAdminUsersResponse> {
  const raw = await apiFetch<{
    allowedEmails?: ApiAllowedUser[];
    allowedUsers?: ApiAllowedUser[];
    registeredUsers?: ApiRegisteredUser[];
  }>("/api/admin/access");

  return {
    allowedUsers: raw?.allowedEmails || raw?.allowedUsers || [],
    registeredUsers: raw?.registeredUsers || [],
  };
}

export async function addAllowedUser(
  payload: ApiAddAllowedUserPayload,
): Promise<unknown> {
  return apiFetch<unknown>("/api/admin/access/allow", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function removeAllowedUser(email: string): Promise<void> {
  await apiFetch<unknown>("/api/admin/access/revoke", {
    method: "DELETE",
    body: JSON.stringify({ email, deleteAccount: false }),
  });
}

export function resolveResumeUrl(rawUrl?: string): string {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return "/resume/resume.pdf";
  if (trimmed.startsWith("/api/")) {
    return `${API_BASE_URL}${trimmed}`;
  }
  if (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("/")
  ) {
    return trimmed;
  }
  return `/${trimmed.replace(/^\.?\//, "")}`;
}

export type UploadedResumeResult = {
  resumeUrl: string;
  resumeFileName: string;
  resumeSize?: number;
  resumeUpdatedAt?: string;
};

export async function uploadResumePdf(
  file: File,
): Promise<UploadedResumeResult> {
  const formData = new FormData();
  formData.append("resume", file);
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}/api/admin/upload-resume`, {
    method: "POST",
    body: formData,
    credentials: "include",
  });

  const text = await response.text();
  let json: Record<string, unknown> | null = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = null;
  }

  if (!response.ok) {
    const message =
      (json && typeof json.message === "string" && json.message) ||
      (json && typeof json.error === "string" && json.error) ||
      `Resume upload failed (${response.status})`;
    throw new Error(message);
  }

  const data = (
    json && typeof json.data === "object" && json.data !== null
      ? json.data
      : json || {}
  ) as Record<string, unknown>;

  const resumeUrl =
    (typeof data.resumeUrl === "string" && data.resumeUrl) ||
    (typeof data.url === "string" && data.url) ||
    "/api/resume";

  const resumeFileName =
    (typeof data.resumeFileName === "string" && data.resumeFileName) ||
    (typeof data.fileName === "string" && data.fileName) ||
    file.name;

  const resumeSize =
    typeof data.resumeSize === "number"
      ? data.resumeSize
      : typeof data.size === "number"
        ? data.size
        : file.size;

  const resumeUpdatedAt =
    (typeof data.resumeUpdatedAt === "string" && data.resumeUpdatedAt) ||
    (typeof data.updatedAt === "string" && data.updatedAt) ||
    new Date().toISOString();

  return { resumeUrl, resumeFileName, resumeSize, resumeUpdatedAt };
}

export async function revokeAdminUser(
  email: string,
  deleteAccount = true,
): Promise<void> {
  await apiFetch<unknown>("/api/admin/access/revoke", {
    method: "DELETE",
    body: JSON.stringify({ email, deleteAccount }),
  });
}

export async function changeAdminPassword(payload: {
  currentPassword: string;
  newPassword: string;
  revokeOtherSessions: boolean;
}): Promise<void> {
  await apiFetch<unknown>("/api/auth/change-password", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
