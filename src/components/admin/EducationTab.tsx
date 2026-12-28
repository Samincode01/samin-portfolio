"use client";

import { useCallback, useEffect, useState } from "react";
import {
  HiOutlineAcademicCap,
  HiOutlineEye,
  HiOutlinePencilSquare,
  HiOutlinePlus,
  HiOutlineTrash,
} from "react-icons/hi2";
import {
  createEducation,
  deleteEducation,
  getAdminEducation,
  updateEducation,
  type ApiEducation,
  type ApiEducationPayload,
} from "@/lib/api";
import SlideOverDrawer from "@/components/admin/SlideOverDrawer";
import type { PreviewTarget } from "@/components/admin/PreviewModal";

type Props = {
  showToast: (type: "success" | "error", text: string) => void;
  onPreview: (target: PreviewTarget) => void;
  onCountChange?: () => void;
};

type EducationFormState = {
  degree: string;
  institute: string;
  session: string;
  location: string;
  cgpa: string;
  description: string;
  highlightsText: string;
  isCurrent: boolean;
  isVisible: boolean;
  order: number;
};

const EMPTY_FORM: EducationFormState = {
  degree: "",
  institute: "",
  session: "",
  location: "",
  cgpa: "",
  description: "",
  highlightsText: "",
  isCurrent: false,
  isVisible: true,
  order: 1,
};

const inputCls =
  "w-full rounded-xl border border-white/10 bg-[#1e293b]/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400";
const labelCls =
  "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300";

export default function EducationTab({
  showToast,
  onPreview,
  onCountChange,
}: Props) {
  const [items, setItems] = useState<ApiEducation[]>([]);
  const [loading, setLoading] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<EducationFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadItems = useCallback(async () => {
    try {
      const data = await getAdminEducation();
      setItems(data);
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to load education.",
      );
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    let active = true;
    getAdminEducation()
      .then((data) => {
        if (active) setItems(data);
      })
      .catch((err) => {
        if (active) {
          showToast(
            "error",
            err instanceof Error ? err.message : "Failed to load education.",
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

  const openEdit = (item: ApiEducation) => {
    setEditingId(item._id);
    setForm({
      degree: item.degree,
      institute: item.institute,
      session: item.session,
      location: item.location || "",
      cgpa: item.cgpa || "",
      description: item.description || "",
      highlightsText: (item.highlights || []).join("\n"),
      isCurrent: Boolean(item.isCurrent),
      isVisible: item.isVisible !== false,
      order: item.order ?? 1,
    });
    setDrawerOpen(true);
  };

  const buildPayload = (): ApiEducationPayload => ({
    degree: form.degree.trim(),
    institute: form.institute.trim(),
    session: form.session.trim(),
    location: form.location.trim(),
    cgpa: form.cgpa.trim(),
    description: form.description.trim(),
    highlights: form.highlightsText
      .split("\n")
      .map((line) => line.trim())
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
        await updateEducation(editingId, payload);
        showToast("success", "Education entry updated.");
      } else {
        await createEducation(payload);
        showToast("success", "Education entry added.");
      }
      setDrawerOpen(false);
      await loadItems();
      onCountChange?.();
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to save education.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: ApiEducation) => {
    if (
      !window.confirm(
        `Delete education "${item.degree}" at "${item.institute}"? This cannot be undone.`,
      )
    ) {
      return;
    }
    try {
      await deleteEducation(item._id);
      showToast("success", "Education entry deleted.");
      await loadItems();
      onCountChange?.();
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to delete education.",
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Education</h1>
          <p className="mt-1 text-sm text-slate-400">
            Manage degrees, institutions, sessions, grades, and academic
            highlights.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#00eeff] px-5 text-xs font-semibold text-[#0f172a] shadow-[0_0_18px_rgba(0,238,255,0.28)] transition hover:bg-[#00d4e6]"
        >
          <HiOutlinePlus size={16} />
          <span>Add Education</span>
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
          <p className="text-sm text-slate-400">No education entries yet.</p>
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
                  <HiOutlineAcademicCap size={20} />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold text-white sm:text-base">
                      {item.degree}
                    </h3>
                    <span className="rounded-full border border-white/10 bg-white/[0.05] px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                      #{item.order ?? 1}
                    </span>
                    {item.cgpa && (
                      <span className="rounded-full border border-cyan-400/35 bg-cyan-400/10 px-2 py-0.5 text-[10px] font-semibold text-cyan-300">
                        {item.cgpa}
                      </span>
                    )}
                    {item.isCurrent && (
                      <span className="rounded-full border border-emerald-400/35 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-cyan-300">
                    {item.institute}
                    {item.location ? ` • ${item.location}` : ""} ·{" "}
                    <span className="text-slate-300">{item.session}</span>
                  </p>
                  {item.description && (
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 self-end sm:self-start">
                <button
                  type="button"
                  onClick={() =>
                    onPreview({
                      kind: "education",
                      data: {
                        degree: item.degree,
                        institute: item.institute,
                        session: item.session,
                        location: item.location,
                        cgpa: item.cgpa,
                        description: item.description,
                        highlights: item.highlights || [],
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
        title={editingId ? "Edit Education" : "Add Education"}
        subtitle="Preview how this academic entry renders on your public Education timeline."
        saving={saving}
        saveLabel={editingId ? "Update Education" : "Create Education"}
        onClose={() => setDrawerOpen(false)}
        onPreview={() => {
          const p = buildPayload();
          onPreview({
            kind: "education",
            data: {
              degree: p.degree || "Degree Title",
              institute: p.institute || "Institution Name",
              session: p.session || "2024 - 2028",
              location: p.location,
              cgpa: p.cgpa,
              description: p.description,
              highlights: p.highlights,
            },
          });
        }}
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelCls}>Degree / Certificate</label>
            <input
              type="text"
              required
              value={form.degree}
              onChange={(e) => setForm({ ...form, degree: e.target.value })}
              placeholder="Bachelor of Science in CSE"
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Institution</label>
            <input
              type="text"
              required
              value={form.institute}
              onChange={(e) => setForm({ ...form, institute: e.target.value })}
              placeholder="Daffodil International University"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Session / Period</label>
            <input
              type="text"
              required
              value={form.session}
              onChange={(e) => setForm({ ...form, session: e.target.value })}
              placeholder="2025 - Present"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Grade / CGPA (Optional)</label>
            <input
              type="text"
              value={form.cgpa}
              onChange={(e) => setForm({ ...form, cgpa: e.target.value })}
              placeholder="CGPA 3.83 / 4.00"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Location (Optional)</label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="Dhaka, Bangladesh"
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
          <label className={labelCls}>Description</label>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Focus areas, projects, and academic foundations..."
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>
            Coursework / Highlights (optional, one per line)
          </label>
          <textarea
            rows={3}
            value={form.highlightsText}
            onChange={(e) =>
              setForm({ ...form, highlightsText: e.target.value })
            }
            placeholder="Data Structures & Algorithms&#10;Database Management Systems"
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
            <span>Currently enrolled</span>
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
