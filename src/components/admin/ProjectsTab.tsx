"use client";

import { useCallback, useEffect, useState } from "react";
import {
  HiOutlineEye,
  HiOutlinePencilSquare,
  HiOutlinePlus,
  HiOutlineStar,
  HiOutlineTrash,
  HiStar,
} from "react-icons/hi2";
import {
  createProject,
  deleteProject,
  getAdminProjects,
  updateProject,
  type ApiProject,
  type ApiProjectPayload,
} from "@/lib/api";
import OptimizedImage from "@/components/ui/OptimizedImage";
import ImageUploader from "@/components/admin/ImageUploader";
import SlideOverDrawer from "@/components/admin/SlideOverDrawer";
import type { PreviewTarget } from "@/components/admin/PreviewModal";

type Props = {
  showToast: (type: "success" | "error", text: string) => void;
  onPreview: (target: PreviewTarget) => void;
  onCountChange?: () => void;
};

const EMPTY_FORM: ApiProjectPayload & { techStackText: string } = {
  title: "",
  description: "",
  thumbnail: "",
  techStack: [],
  techStackText: "Next.js, TypeScript, Tailwind CSS, Node.js",
  category: "Full-Stack",
  liveUrl: "",
  githubUrl: "",
  details: "",
  isFeatured: true,
  order: 1,
};

const inputCls =
  "w-full rounded-xl border border-white/10 bg-[#1e293b]/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400";
const labelCls =
  "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300";

export default function ProjectsTab({
  showToast,
  onPreview,
  onCountChange,
}: Props) {
  const [projects, setProjects] = useState<ApiProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadProjects = useCallback(async () => {
    try {
      const data = await getAdminProjects();
      setProjects(data);
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to load projects.",
      );
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    let active = true;
    getAdminProjects()
      .then((data) => {
        if (active) setProjects(data);
      })
      .catch((err) => {
        if (active) {
          showToast(
            "error",
            err instanceof Error ? err.message : "Failed to load projects.",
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

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, order: projects.length + 1 });
    setDrawerOpen(true);
  };

  const openEdit = (project: ApiProject) => {
    setEditingId(project._id);
    setForm({
      title: project.title,
      description: project.description,
      thumbnail: project.thumbnail,
      techStack: project.techStack,
      techStackText: project.techStack.join(", "),
      category: project.category,
      liveUrl: project.liveUrl,
      githubUrl: project.githubUrl,
      details: project.details || "",
      isFeatured: project.isFeatured,
      order: project.order ?? 1,
    });
    setDrawerOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload: ApiProjectPayload = {
      title: form.title.trim(),
      description: form.description.trim(),
      thumbnail: form.thumbnail.trim(),
      techStack: form.techStackText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      category: form.category.trim() || "Full-Stack",
      liveUrl: form.liveUrl.trim(),
      githubUrl: form.githubUrl.trim(),
      details: form.details?.trim() || "",
      isFeatured: form.isFeatured,
      order: Number(form.order) || 1,
    };

    try {
      if (editingId) {
        await updateProject(editingId, payload);
        showToast("success", "Project updated.");
      } else {
        await createProject(payload);
        showToast("success", "Project created.");
      }
      setDrawerOpen(false);
      await loadProjects();
      onCountChange?.();
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to save project.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleToggleFeatured = async (project: ApiProject) => {
    try {
      await updateProject(project._id, { isFeatured: !project.isFeatured });
      showToast(
        "success",
        project.isFeatured ? "Removed from featured." : "Marked as featured.",
      );
      await loadProjects();
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to toggle featured.",
      );
    }
  };

  const handleDelete = async (project: ApiProject) => {
    if (
      !window.confirm(`Delete project "${project.title}"? This cannot be undone.`)
    ) {
      return;
    }
    try {
      await deleteProject(project._id);
      showToast("success", "Project deleted.");
      await loadProjects();
      onCountChange?.();
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to delete project.",
      );
    }
  };

  const previewProject = (project: ApiProject) => {
    onPreview({
      kind: "project",
      data: {
        id: project._id,
        name: project.title,
        description: project.description,
        image: project.thumbnail,
        category: project.category,
        technologies: project.techStack,
        liveUrl: project.liveUrl,
        githubClientUrl: project.githubUrl,
      },
    });
  };

  const previewForm = () => {
    onPreview({
      kind: "project",
      data: {
        id: editingId || "preview",
        name: form.title || "Untitled Project",
        description: form.description || "Project description preview.",
        image: form.thumbnail,
        category: form.category || "Full-Stack",
        technologies: form.techStackText
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        liveUrl: form.liveUrl || "#",
        githubClientUrl: form.githubUrl || "#",
      },
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Projects</h1>
          <p className="mt-1 text-sm text-slate-400">
            Manage portfolio projects, featured homepage slots, and cover images.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#00eeff] px-5 text-xs font-semibold text-[#0f172a] shadow-[0_0_18px_rgba(0,238,255,0.28)] transition hover:bg-[#00d4e6]"
        >
          <HiOutlinePlus size={16} />
          <span>Add Project</span>
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-32 animate-pulse rounded-2xl bg-[#1e293b]/50"
            />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-[#1e293b]/30 p-10 text-center">
          <p className="text-sm text-slate-400">No projects added yet.</p>
          <button
            type="button"
            onClick={openCreate}
            className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-cyan-400/50 px-5 py-2 text-xs font-semibold text-cyan-300 hover:bg-cyan-400/10"
          >
            <HiOutlinePlus size={15} /> Create your first project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project._id}
              className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#1e293b]/45 p-4 transition hover:border-cyan-400/35 sm:flex-row sm:items-center"
            >
              <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#0b1120] sm:h-24 sm:w-36 sm:aspect-auto">
                <OptimizedImage
                  src={project.thumbnail}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 144px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="truncate text-sm font-bold text-white">
                    {project.title}
                  </h3>
                  {project.isFeatured && (
                    <span className="shrink-0 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-2 py-0.5 text-[10px] font-semibold text-cyan-300">
                      Featured
                    </span>
                  )}
                </div>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-400">
                  {project.description}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  {project.techStack.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="text-[10px] text-slate-400">
                      +{project.techStack.length - 3}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 self-end sm:flex-col sm:self-center">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => previewProject(project)}
                    title="Preview"
                    aria-label={`Preview ${project.title}`}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-cyan-300 transition hover:border-cyan-400/50 hover:bg-cyan-400/10"
                  >
                    <HiOutlineEye size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleFeatured(project)}
                    title={project.isFeatured ? "Unfeature" : "Mark featured"}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-amber-300 transition hover:border-amber-400/50"
                  >
                    {project.isFeatured ? (
                      <HiStar size={15} />
                    ) : (
                      <HiOutlineStar size={15} />
                    )}
                  </button>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEdit(project)}
                    title="Edit"
                    aria-label={`Edit ${project.title}`}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300"
                  >
                    <HiOutlinePencilSquare size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(project)}
                    title="Delete"
                    aria-label={`Delete ${project.title}`}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-red-400/30 bg-red-500/10 text-red-300 transition hover:border-red-400 hover:bg-red-500/20"
                  >
                    <HiOutlineTrash size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <SlideOverDrawer
        open={drawerOpen}
        size="lg"
        title={editingId ? "Edit Project" : "Add New Project"}
        subtitle="Changes go live on the portfolio immediately after saving."
        saving={saving}
        saveLabel={editingId ? "Update Project" : "Create Project"}
        onClose={() => setDrawerOpen(false)}
        onPreview={previewForm}
        onSubmit={handleSubmit}
      >
        <ImageUploader
          label="Project Cover / Thumbnail"
          value={form.thumbnail}
          onChange={(url) => setForm({ ...form, thumbnail: url })}
          aspectClass="aspect-video"
          placeholder="https://i.ibb.co/... or /images/project_images/project-1.png"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelCls}>Title</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="EduNexus - School Management System"
              className={inputCls}
            />
          </div>

          <div>
            <label className={labelCls}>Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className={inputCls}
            >
              <option value="Full-Stack">Full-Stack</option>
              <option value="SaaS">SaaS</option>
              <option value="E-Commerce">E-Commerce</option>
              <option value="Web App">Web App</option>
            </select>
          </div>

          <div>
            <label className={labelCls}>Display Order</label>
            <input
              type="number"
              min={1}
              value={form.order ?? 1}
              onChange={(e) =>
                setForm({ ...form, order: Number(e.target.value) })
              }
              className={inputCls}
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelCls}>Short Description</label>
            <textarea
              rows={2}
              required
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className={inputCls}
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelCls}>Tech Stack (comma separated)</label>
            <input
              type="text"
              required
              value={form.techStackText}
              onChange={(e) =>
                setForm({ ...form, techStackText: e.target.value })
              }
              placeholder="Next.js, TypeScript, MongoDB, Tailwind CSS"
              className={inputCls}
            />
          </div>

          <div>
            <label className={labelCls}>Live URL</label>
            <input
              type="url"
              required
              value={form.liveUrl}
              onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
              placeholder="https://..."
              className={inputCls}
            />
          </div>

          <div>
            <label className={labelCls}>GitHub URL</label>
            <input
              type="url"
              required
              value={form.githubUrl}
              onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
              placeholder="https://github.com/..."
              className={inputCls}
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelCls}>Detailed Overview</label>
            <textarea
              rows={4}
              value={form.details || ""}
              onChange={(e) => setForm({ ...form, details: e.target.value })}
              className={inputCls}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-slate-200">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) =>
                  setForm({ ...form, isFeatured: e.target.checked })
                }
                className="h-4 w-4 accent-[#00eeff]"
              />
              <span>Feature on Homepage (3-column row)</span>
            </label>
          </div>
        </div>
      </SlideOverDrawer>
    </div>
  );
}
