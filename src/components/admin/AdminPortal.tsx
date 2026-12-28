"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  HiArrowLeftOnRectangle,
  HiOutlineAcademicCap,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineBars3,
  HiOutlineBriefcase,
  HiOutlineChartBar,
  HiOutlineCheckCircle,
  HiOutlineChevronDoubleLeft,
  HiOutlineChevronDoubleRight,
  HiOutlineClock,
  HiOutlineDocumentText,
  HiOutlineExclamationCircle,
  HiOutlineFolder,
  HiOutlineLockClosed,
  HiOutlineNewspaper,
  HiOutlineShieldCheck,
  HiOutlineSparkles,
  HiOutlineXMark,
} from "react-icons/hi2";
import { signIn, signOut, useSession } from "@/lib/auth-client";
import {
  getAdminBlogs,
  getAdminEducation,
  getAdminExperiences,
  getAdminProjects,
  getAdminServices,
  getAdminSkills,
  getAdminUsers,
  getAdminWhyWorkWithMe,
} from "@/lib/api";
import SiteTextsTab from "@/components/admin/SiteTextsTab";
import ProjectsTab from "@/components/admin/ProjectsTab";
import ServicesTab from "@/components/admin/ServicesTab";
import WhyWorkTab from "@/components/admin/WhyWorkTab";
import BlogsTab from "@/components/admin/BlogsTab";
import SkillsTab from "@/components/admin/SkillsTab";
import ExperienceTab from "@/components/admin/ExperienceTab";
import EducationTab from "@/components/admin/EducationTab";
import UsersTab from "@/components/admin/UsersTab";
import PreviewModal, { type PreviewTarget } from "@/components/admin/PreviewModal";
import { cn } from "@/lib/cn";

type TabId =
  | "site-texts"
  | "skills"
  | "experience"
  | "education"
  | "projects"
  | "services"
  | "why-work"
  | "blogs"
  | "users";

export type ToastMessage = {
  type: "success" | "error";
  text: string;
};

type Counts = {
  skills: number;
  experiences: number;
  education: number;
  projects: number;
  services: number;
  whyWork: number;
  blogs: number;
  users: number;
};

const SIDEBAR_STORAGE_KEY = "samin-cms-sidebar-collapsed";
const sidebarListeners = new Set<() => void>();

function subscribeSidebar(callback: () => void) {
  sidebarListeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === SIDEBAR_STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    sidebarListeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getSidebarSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function getSidebarServerSnapshot(): boolean {
  return false;
}

function setSidebarCollapsed(next: boolean) {
  try {
    window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next));
  } catch {
    // ignore storage errors
  }
  sidebarListeners.forEach((cb) => cb());
}

const NAV_ITEMS: {
  id: TabId;
  label: string;
  countKey?: keyof Counts;
  icon: React.ComponentType<{ size?: number }>;
}[] = [
  { id: "site-texts", label: "Site Texts", icon: HiOutlineDocumentText },
  {
    id: "skills",
    label: "Skills & Proficiency",
    countKey: "skills",
    icon: HiOutlineChartBar,
  },
  {
    id: "experience",
    label: "Experience",
    countKey: "experiences",
    icon: HiOutlineClock,
  },
  {
    id: "education",
    label: "Education",
    countKey: "education",
    icon: HiOutlineAcademicCap,
  },
  {
    id: "projects",
    label: "Projects",
    countKey: "projects",
    icon: HiOutlineFolder,
  },
  {
    id: "services",
    label: "Services",
    countKey: "services",
    icon: HiOutlineBriefcase,
  },
  {
    id: "why-work",
    label: "Why Work With Me",
    countKey: "whyWork",
    icon: HiOutlineSparkles,
  },
  {
    id: "blogs",
    label: "Blogs",
    countKey: "blogs",
    icon: HiOutlineNewspaper,
  },
  {
    id: "users",
    label: "Access & Users",
    countKey: "users",
    icon: HiOutlineShieldCheck,
  },
];

export default function AdminPortal() {
  const { data: session, isPending, refetch } = useSession();
  const user = (session as { user?: { email?: string; name?: string } } | null)
    ?.user;

  const collapsed = useSyncExternalStore(
    subscribeSidebar,
    getSidebarSnapshot,
    getSidebarServerSnapshot,
  );

  const [activeTab, setActiveTab] = useState<TabId>("site-texts");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [previewTarget, setPreviewTarget] = useState<PreviewTarget | null>(null);
  const [counts, setCounts] = useState<Counts>({
    skills: 0,
    experiences: 0,
    education: 0,
    projects: 0,
    services: 0,
    whyWork: 0,
    blogs: 0,
    users: 0,
  });

  // Login form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const showToast = useCallback((type: "success" | "error", text: string) => {
    setToast({ type, text });
    setTimeout(() => {
      setToast((current) => (current?.text === text ? null : current));
    }, 3500);
  }, []);

  const refreshCounts = useCallback(async () => {
    try {
      const [sk, exp, edu, p, s, w, b, u] = await Promise.all([
        getAdminSkills().catch(() => []),
        getAdminExperiences().catch(() => []),
        getAdminEducation().catch(() => []),
        getAdminProjects().catch(() => []),
        getAdminServices().catch(() => []),
        getAdminWhyWorkWithMe().catch(() => []),
        getAdminBlogs().catch(() => []),
        getAdminUsers().catch(() => ({ allowedUsers: [], registeredUsers: [] })),
      ]);
      setCounts({
        skills: sk.length,
        experiences: exp.length,
        education: edu.length,
        projects: p.length,
        services: s.length,
        whyWork: w.length,
        blogs: b.length,
        users: u.allowedUsers.length,
      });
    } catch {
      // ignore count fetch errors
    }
  }, []);

  useEffect(() => {
    if (!user) return;
    let active = true;
    Promise.all([
      getAdminSkills().catch(() => []),
      getAdminExperiences().catch(() => []),
      getAdminEducation().catch(() => []),
      getAdminProjects().catch(() => []),
      getAdminServices().catch(() => []),
      getAdminWhyWorkWithMe().catch(() => []),
      getAdminBlogs().catch(() => []),
      getAdminUsers().catch(() => ({ allowedUsers: [], registeredUsers: [] })),
    ]).then(([sk, exp, edu, p, s, w, b, u]) => {
      if (active) {
        setCounts({
          skills: sk.length,
          experiences: exp.length,
          education: edu.length,
          projects: p.length,
          services: s.length,
          whyWork: w.length,
          blogs: b.length,
          users: u.allowedUsers.length,
        });
      }
    });
    return () => {
      active = false;
    };
  }, [user]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const res = await signIn.email({
        email: email.trim(),
        password,
      });
      if (res.error) {
        setLoginError(res.error.message || "Invalid email or password.");
      } else {
        await refetch();
        showToast("success", "Signed in to Admin Portal.");
      }
    } catch (err) {
      setLoginError(
        err instanceof Error ? err.message : "Failed to connect to auth server.",
      );
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut({});
      await refetch();
      setEmail("");
      setPassword("");
      showToast("success", "Signed out.");
    } catch {
      showToast("error", "Could not sign out cleanly.");
    }
  };

  if (isPending) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#00eeff] border-t-transparent" />
          <p className="text-sm text-slate-400">Checking session...</p>
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-12 text-white">
        <div className="w-full max-w-md rounded-2xl border border-cyan-400/35 bg-gradient-to-b from-[#161f2e] to-[#0f172a] p-6 shadow-[0_0_40px_rgba(34,211,238,0.14)] sm:p-8">
          <div className="mb-6 flex flex-col items-center text-center">
            <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-400/10 text-cyan-400">
              <HiOutlineLockClosed size={22} />
            </span>
            <h1 className="text-2xl font-bold tracking-wide text-white">
              Admin <span className="text-cyan-400">Portal</span>
            </h1>
            <p className="mt-1.5 text-sm text-slate-400">
              Authorized access only. Sign in with your admin credentials.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full rounded-xl border border-white/10 bg-[#1e293b]/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-white/10 bg-[#1e293b]/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400"
              />
            </div>

            {loginError && (
              <div className="flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
                <HiOutlineExclamationCircle size={16} className="shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="mt-2 flex h-11 w-full cursor-pointer items-center justify-center rounded-full bg-[#00eeff] text-sm font-semibold text-[#0f172a] shadow-[0_0_20px_rgba(0,238,255,0.28)] transition hover:bg-[#00d4e6] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loggingIn ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </main>
    );
  }

  const renderSidebarBody = (isMini: boolean, isMobileDrawer: boolean) => (
    <div className="flex h-full flex-col">
      {/* Sidebar Header */}
      <div
        className={cn(
          "flex shrink-0 items-center border-b border-white/10 py-4",
          isMini ? "justify-center px-2" : "justify-between px-4",
        )}
      >
        {!isMini && (
          <div className="min-w-0 pr-2">
            <p className="truncate text-base font-bold tracking-wide text-white">
              SAMIN <span className="text-cyan-400">CMS</span>
            </p>
            <p className="mt-0.5 truncate text-[11px] text-slate-400">
              {user.email}
            </p>
          </div>
        )}

        {isMobileDrawer ? (
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close navigation"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-slate-300 hover:border-cyan-400/50 hover:text-white"
          >
            <HiOutlineXMark size={18} />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setSidebarCollapsed(!collapsed)}
            title={isMini ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={isMini ? "Expand sidebar" : "Collapse sidebar"}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
          >
            {isMini ? (
              <HiOutlineChevronDoubleRight size={16} />
            ) : (
              <HiOutlineChevronDoubleLeft size={16} />
            )}
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <nav
        data-lenis-prevent
        className="flex-1 min-h-0 space-y-1.5 overflow-y-auto overscroll-contain px-2.5 py-4"
        aria-label="CMS sections"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const badgeCount = item.countKey ? counts[item.countKey] : null;
          return (
            <button
              key={item.id}
              type="button"
              title={
                isMini
                  ? badgeCount !== null
                    ? `${item.label} (${badgeCount})`
                    : item.label
                  : undefined
              }
              onClick={() => {
                setActiveTab(item.id);
                setMobileNavOpen(false);
              }}
              className={cn(
                "group relative flex w-full cursor-pointer items-center rounded-xl py-2.5 text-sm font-medium transition",
                isMini
                  ? "justify-center px-0"
                  : "justify-between px-3.5 text-left",
                isActive
                  ? "border border-cyan-400/40 bg-cyan-400/15 text-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.12)]"
                  : "border border-transparent text-slate-300 hover:bg-white/[0.04] hover:text-white",
              )}
            >
              <span className="flex items-center gap-3">
                <Icon size={19} />
                {!isMini && <span className="truncate">{item.label}</span>}
              </span>
              {!isMini && badgeCount !== null && (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                    isActive
                      ? "bg-cyan-400/20 text-cyan-200"
                      : "bg-white/[0.06] text-slate-400",
                  )}
                >
                  {badgeCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="shrink-0 space-y-2 border-t border-white/10 p-2.5">
        <Link
          href="/"
          target="_blank"
          title={isMini ? "View Live Site" : undefined}
          aria-label="View Live Site"
          className={cn(
            "flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] py-2.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300",
            isMini ? "px-0" : "px-3.5",
          )}
        >
          <HiOutlineArrowTopRightOnSquare size={16} />
          {!isMini && <span>View Live Site</span>}
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          title={isMini ? "Logout" : undefined}
          aria-label="Logout"
          className={cn(
            "flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-400/30 bg-red-500/10 py-2.5 text-xs font-semibold text-red-300 transition hover:border-red-400 hover:bg-red-500/20",
            isMini ? "px-0" : "px-3.5",
          )}
        >
          <HiArrowLeftOnRectangle size={16} />
          {!isMini && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-40 flex h-dvh w-screen overflow-hidden bg-slate-950 text-white">
      {/* Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={cn(
            "fixed right-4 top-4 z-[70] flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium shadow-2xl backdrop-blur-md",
            toast.type === "success"
              ? "border-cyan-400/50 bg-[#0b1120]/95 text-cyan-300"
              : "border-red-500/50 bg-[#0b1120]/95 text-red-300",
          )}
        >
          {toast.type === "success" ? (
            <HiOutlineCheckCircle size={18} className="shrink-0" />
          ) : (
            <HiOutlineExclamationCircle size={18} className="shrink-0" />
          )}
          <span>{toast.text}</span>
        </div>
      )}

      {/* Desktop Collapsible Sidebar */}
      <aside
        className={cn(
          "hidden h-full min-h-0 shrink-0 flex-col border-r border-white/10 bg-[#0b1120] transition-all duration-300 lg:flex",
          collapsed ? "w-20" : "w-64",
        )}
      >
        {renderSidebarBody(collapsed, false)}
      </aside>

      {/* Mobile Slide-In Drawer */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/65 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        >
          <aside
            className="flex h-full min-h-0 w-64 shrink-0 flex-col border-r border-white/10 bg-[#0b1120] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {renderSidebarBody(false, true)}
          </aside>
        </div>
      )}

      {/* Right Column: Mobile Top Bar + Scrollable Main Content */}
      <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col transition-all duration-300">
        <header className="flex shrink-0 items-center justify-between border-b border-white/10 bg-[#0b1120]/95 px-4 py-3 backdrop-blur-md lg:hidden">
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            aria-label="Open navigation"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200"
          >
            <HiOutlineBars3 size={20} />
          </button>
          <span className="text-sm font-bold tracking-wide text-white">
            SAMIN <span className="text-cyan-400">CMS</span>
          </span>
          <Link
            href="/"
            target="_blank"
            aria-label="View live site"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-cyan-300"
          >
            <HiOutlineArrowTopRightOnSquare size={16} />
          </Link>
        </header>

        <main
          data-lenis-prevent
          className="h-full min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#0f172a]"
        >
          <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            {activeTab === "site-texts" && (
              <SiteTextsTab
                showToast={showToast}
                onPreview={setPreviewTarget}
              />
            )}
            {activeTab === "skills" && (
              <SkillsTab
                showToast={showToast}
                onPreview={setPreviewTarget}
                onCountChange={refreshCounts}
              />
            )}
            {activeTab === "experience" && (
              <ExperienceTab
                showToast={showToast}
                onPreview={setPreviewTarget}
                onCountChange={refreshCounts}
              />
            )}
            {activeTab === "education" && (
              <EducationTab
                showToast={showToast}
                onPreview={setPreviewTarget}
                onCountChange={refreshCounts}
              />
            )}
            {activeTab === "projects" && (
              <ProjectsTab
                showToast={showToast}
                onPreview={setPreviewTarget}
                onCountChange={refreshCounts}
              />
            )}
            {activeTab === "services" && (
              <ServicesTab
                showToast={showToast}
                onPreview={setPreviewTarget}
                onCountChange={refreshCounts}
              />
            )}
            {activeTab === "why-work" && (
              <WhyWorkTab
                showToast={showToast}
                onPreview={setPreviewTarget}
                onCountChange={refreshCounts}
              />
            )}
            {activeTab === "blogs" && (
              <BlogsTab
                showToast={showToast}
                onPreview={setPreviewTarget}
                onCountChange={refreshCounts}
              />
            )}
            {activeTab === "users" && (
              <UsersTab
                currentUserEmail={user.email}
                showToast={showToast}
                onCountChange={refreshCounts}
              />
            )}
          </div>
        </main>
      </div>

      {/* View Mode Preview Modal */}
      <PreviewModal
        target={previewTarget}
        onClose={() => setPreviewTarget(null)}
      />
    </div>
  );
}
