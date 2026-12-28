"use client";

import { useCallback, useEffect, useState } from "react";
import {
  HiOutlineBriefcase,
  HiOutlineEye,
  HiOutlinePencilSquare,
  HiOutlinePlus,
  HiOutlineTrash,
} from "react-icons/hi2";
import {
  createExperience,
  deleteExperience,
  getAdminExperiences,
  updateExperience,
  type ApiExperience,
  type ApiExperiencePayload,
} from "@/lib/api";
import SlideOverDrawer from "@/components/admin/SlideOverDrawer";
import type { PreviewTarget } from "@/components/admin/PreviewModal";

type Props = {
  showToast: (type: "success" | "error", text: string) => void;
  onPreview: (target: PreviewTarget) => void;
  onCountChange?: () => void;
};

type ExperienceFormState = {
  role: string;
  company: string;
  duration: string;
  location: string;
  employmentType: string;
  description: string;
  responsibilitiesText: string;
  technologiesText: string;
  isCurrent: boolean;
  isVisible: boolean;
  order: number;
};

const EMPTY_FORM: ExperienceFormState = {
  role: "",
  company: "",
  duration: "",
  location: "",
  employmentType: "",
  description: "",
  responsibilitiesText: "",
  technologiesText: "",
  isCurrent: false,
  isVisible: true,
  order: 1,
};

const inputCls =
  "w-full rounded-xl border border-white/10 bg-[#1e293b]/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400";
const labelCls =
  "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300";

export default function ExperienceTab({
  showToast,
  onPreview,
  onCountChange,
}: Props) {
  const [items, setItems] = useState<ApiExperience[]>([]);
  const [loading, setLoading] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ExperienceFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadItems = useCallback(async () => {
    try {
      const data = await getAdminExperiences();
      setItems(data);
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to load experiences.",
      );
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    let active = true;
    getAdminExperiences()
      .then((data) => {
        if (active) setItems(data);
      })
      .catch((err) => {
        if (active) {
          showToast(
            "error",
            err instanceof Error ? err.message : "Failed to load experiences.",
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
    setForm({ ...EMPTY_FORM, order: items.length + 1 });
    setDrawerOpen(true);
  };

  const openEdit = (item: ApiExperience) => {
    setEditingId(item._id);
    setForm({
      role: item.role,
      company: item.company,
      duration: item.duration,
      location: item.location || "",
      employmentType: item.employmentType || "",
      description: item.description || "",
      responsibilitiesText: (item.responsibilities || []).join("\n"),
      technologiesText: (item.technologies || []).join(", "),
      isCurrent: Boolean(item.isCurrent),
      isVisible: item.isVisible !== false,
      order: item.order ?? 1,
    });
    setDrawerOpen(true);
  };

  const buildPayload = (): ApiExperiencePayload => ({
    role: form.role.trim(),
    company: form.company.trim(),
    duration: form.duration.trim(),
    location: form.location.trim(),
    employmentType: form.employmentType.trim(),
    description: form.description.trim(),
    responsibilities: form.responsibilitiesText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean),
    technologies: form.technologiesText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean),
    isCurrent: form.isCurrent,
    isVisible: form.isVisible,
    order: Number(form.order) || 1,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload = buildPayload();
    try {
      if (editingId) {
        await updateExperience(editingId, payload);
        showToast("success", "Experience updated.");
      } else {
        await createExperience(payload);
        showToast("success", "Experience added.");
      }
      setDrawerOpen(false);
      await loadItems();
      onCountChange?.();
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to save experience.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: ApiExperience) => {
    if (
      !window.confirm(
        `Delete experience "${item.role} at ${item.company}"? This cannot be undone.`,
      )
    ) {
      return;
    }
    try {
      await deleteExperience(item._id);
      showToast("success", "Experience deleted.");
      await loadItems();
      onCountChange?.();
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to delete experience.",
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Experience</h1>
          <p className="mt-1 text-sm text-slate-400">
            Manage work roles, timelines, highlights, and tech stacks shown in
            your Experience section.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#00eeff] px-5 text-xs font-semibold text-[#0f172a] shadow-[0_0_18px_rgba(0,238,255,0.28)] transition hover:bg-[#00d4e6]"
        >
          <HiOutlinePlus size={16} />
          <span>Add Experience</span>
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-28 animate-pulse rounded-2xl bg-[#1e293b]/50"
            />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-[#1e293b]/30 p-10 text-center">
          <p className="text-sm text-slate-400">No experience entries yet.</p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {items.map((item) => (
            <div
              key={item._id}
              className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#1e293b]/45 p-5 transition hover:border-cyan-400/35 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="flex min-w-0 items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-400">
                  <HiOutlineBriefcase size={20} />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold text-white sm:text-base">
                      {item.role}
                    </h3>
                    <span className="rounded-full border border-white/10 bg-white/[0.05] px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                      #{item.order ?? 1}
                    </span>
                    {item.isCurrent && (
                      <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-2 py-0.5 text-[10px] font-semibold text-cyan-300">
                        Current
                      </span>
                    )}
                    {item.isVisible === false && (
                      <span className="rounded-full border border-amber-400/40 bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                        Hidden
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-cyan-300">
                    {item.company}
                    {item.location ? ` • ${item.location}` : ""} ·{" "}
                    <span className="text-slate-300">{item.duration}</span>
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                    {item.description || item.responsibilities?.[0] || ""}
                  </p>
                  {item.technologies?.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {item.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 self-end sm:self-start">
                <button
                  type="button"
                  onClick={() =>
                    onPreview({
                      kind: "experience",
                      data: {
                        role: item.role,
                        company: item.company,
                        duration: item.duration,
                        location: item.location,
                        employmentType: item.employmentType,
                        description: item.description,
                        responsibilities: item.responsibilities || [],
                      },
                    })
                  }
                  title="Preview"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-cyan-300 transition hover:border-cyan-400/50"
                >
                  <HiOutlineEye size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  title="Edit"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  <HiOutlinePencilSquare size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item)}
                  title="Delete"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-red-400/30 bg-red-500/10 text-red-300 transition hover:border-red-400 hover:bg-red-500/20"
                >
                  <HiOutlineTrash size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <SlideOverDrawer
        open={drawerOpen}
        size="lg"
        title={editingId ? "Edit Experience" : "Add Experience"}
        subtitle="Preview how this timeline entry renders on your public Experience section."
        saving={saving}
        saveLabel={editingId ? "Update Experience" : "Create Experience"}
        onClose={() => setDrawerOpen(false)}
        onPreview={() => {
          const p = buildPayload();
          onPreview({
            kind: "experience",
            data: {
              role: p.role || "Role Title",
              company: p.company || "Company Name",
              duration: p.duration || "2026 - Present",
              location: p.location,
              employmentType: p.employmentType,
              description: p.description,
              responsibilities: p.responsibilities,
            },
          });
        }}
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Role / Title</label>
            <input
              type="text"
              required
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              placeholder="Software Engineer"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Company / Organization</label>
            <input
              type="text"
              required
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              placeholder="EVU, Inc."
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Duration / Period</label>
            <input
              type="text"
              required
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
              placeholder="2026 - Present"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Location (Optional)</label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="Remote / Dhaka"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Employment Type (Optional)</label>
            <input
              type="text"
              value={form.employmentType}
              onChange={(e) =>
                setForm({ ...form, employmentType: e.target.value })
              }
              placeholder="Full-time / Contract"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Display Order</label>
            <input
              type="number"
              min={1}
              value={form.order}
              onChange={(e) =>
                setForm({ ...form, order: Number(e.target.value) })
              }
              className={inputCls}
            />
          </div>
        </div>

        <div>
          <label className={labelCls}>Summary (Optional)</label>
          <textarea
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Brief overview of your role and impact..."
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>
            Responsibilities / Highlights (one per line)
          </label>
          <textarea
            rows={5}
            value={form.responsibilitiesText}
            onChange={(e) =>
              setForm({ ...form, responsibilitiesText: e.target.value })
            }
            placeholder="Developed full-stack web applications using React, Next.js, and Node.js..."
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>Tech Stack (comma separated)</label>
          <input
            type="text"
            value={form.technologiesText}
            onChange={(e) =>
              setForm({ ...form, technologiesText: e.target.value })
            }
            placeholder="React.js, Next.js, Node.js, MongoDB, Tailwind CSS"
            className={inputCls}
          />
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-slate-200">
            <input
              type="checkbox"
              checked={form.isCurrent}
              onChange={(e) =>
                setForm({ ...form, isCurrent: e.target.checked })
              }
              className="h-4 w-4 accent-[#00eeff]"
            />
            <span>Current role</span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-slate-200">
            <input
              type="checkbox"
              checked={form.isVisible}
              onChange={(e) =>
                setForm({ ...form, isVisible: e.target.checked })
              }
              className="h-4 w-4 accent-[#00eeff]"
            />
            <span>Visible on public portfolio</span>
          </label>
        </div>
      </SlideOverDrawer>
    </div>
  );
}
