"use client";

import { useCallback, useEffect, useState } from "react";
import {
  HiOutlineCodeBracket,
  HiOutlineEye,
  HiOutlinePencilSquare,
  HiOutlinePlus,
  HiOutlineTrash,
} from "react-icons/hi2";
import {
  createSkill,
  deleteSkill,
  getAdminSkills,
  updateSkill,
  type ApiSkill,
  type ApiSkillPayload,
} from "@/lib/api";
import { skillIconColors, skillIconMap } from "@/lib/skillIcons";
import SlideOverDrawer from "@/components/admin/SlideOverDrawer";
import type { PreviewTarget } from "@/components/admin/PreviewModal";
import { cn } from "@/lib/cn";

type Props = {
  showToast: (type: "success" | "error", text: string) => void;
  onPreview: (target: PreviewTarget) => void;
  onCountChange?: () => void;
};

const CATEGORIES = ["Frontend", "Backend", "Database", "Tools"];

const SKILL_ICON_OPTIONS = Object.keys(skillIconMap).map((key) => ({
  key,
  label: key,
}));

const EMPTY_FORM: ApiSkillPayload = {
  name: "",
  category: "Frontend",
  percentage: 88,
  icon: "react",
  order: 1,
};

const inputCls =
  "w-full rounded-xl border border-white/10 bg-[#1e293b]/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400";
const labelCls =
  "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300";

export default function SkillsTab({
  showToast,
  onPreview,
  onCountChange,
}: Props) {
  const [skills, setSkills] = useState<ApiSkill[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterCat, setFilterCat] = useState<string>("All");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ApiSkillPayload>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadSkills = useCallback(async () => {
    try {
      const data = await getAdminSkills();
      setSkills(data);
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to load skills.",
      );
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    let active = true;
    getAdminSkills()
      .then((data) => {
        if (active) setSkills(data);
      })
      .catch((err) => {
        if (active) {
          showToast(
            "error",
            err instanceof Error ? err.message : "Failed to load skills.",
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
    setForm({ ...EMPTY_FORM, order: skills.length + 1 });
    setDrawerOpen(true);
  };

  const openEdit = (skill: ApiSkill) => {
    setEditingId(skill._id);
    setForm({
      name: skill.name,
      category: skill.category || "Frontend",
      percentage: skill.percentage,
      icon: skill.icon || "react",
      order: skill.order ?? 1,
    });
    setDrawerOpen(true);
  };

  const handlePercentageChange = (raw: number) => {
    const clamped = Math.max(0, Math.min(100, Number.isNaN(raw) ? 0 : raw));
    setForm((prev) => ({ ...prev, percentage: clamped }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload: ApiSkillPayload = {
      name: form.name.trim(),
      category: form.category.trim() || "Frontend",
      percentage: Math.max(0, Math.min(100, Number(form.percentage) || 0)),
      icon: form.icon || "react",
      order: Number(form.order) || 1,
    };

    try {
      if (editingId) {
        await updateSkill(editingId, payload);
        showToast("success", "Skill updated.");
      } else {
        await createSkill(payload);
        showToast("success", "Skill created.");
      }
      setDrawerOpen(false);
      await loadSkills();
      onCountChange?.();
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to save skill.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (skill: ApiSkill) => {
    if (!window.confirm(`Delete skill "${skill.name}"?`)) return;
    try {
      await deleteSkill(skill._id);
      showToast("success", "Skill deleted.");
      await loadSkills();
      onCountChange?.();
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to delete skill.",
      );
    }
  };

  const visibleSkills =
    filterCat === "All"
      ? skills
      : skills.filter((s) => s.category === filterCat);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Skills &amp; Proficiency
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Manage your technical skills, categories, and proficiency ratings
            (0–100%).
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#00eeff] px-5 text-xs font-semibold text-[#0f172a] shadow-[0_0_18px_rgba(0,238,255,0.28)] transition hover:bg-[#00d4e6]"
        >
          <HiOutlinePlus size={16} />
          <span>Add Skill</span>
        </button>
      </div>

      {/* Category filter pills */}
      <div className="flex flex-wrap gap-2">
        {["All", ...CATEGORIES].map((cat) => {
          const isActive = filterCat === cat;
          const count =
            cat === "All"
              ? skills.length
              : skills.filter((s) => s.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(cat)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition",
                isActive
                  ? "border-cyan-400 bg-cyan-400/15 text-cyan-300"
                  : "border-white/10 bg-[#1e293b]/50 text-slate-300 hover:border-cyan-400/40",
              )}
            >
              <span>{cat}</span>
              <span className="text-[11px] opacity-75">({count})</span>
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-24 animate-pulse rounded-2xl bg-[#1e293b]/50"
            />
          ))}
        </div>
      ) : visibleSkills.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-[#1e293b]/30 p-10 text-center">
          <p className="text-sm text-slate-400">No skills in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {visibleSkills.map((skill) => {
            const Icon =
              (skill.icon && skillIconMap[skill.icon as keyof typeof skillIconMap]) ||
              HiOutlineCodeBracket;
            const colorClass =
              (skill.icon &&
                skillIconColors[skill.icon as keyof typeof skillIconColors]) ||
              "text-cyan-400";

            return (
              <div
                key={skill._id}
                className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#1e293b]/45 p-4 transition hover:border-cyan-400/35"
              >
                <span
                  className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]",
                    colorClass,
                  )}
                >
                  <Icon size={22} />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <h3 className="truncate text-sm font-bold text-white">
                        {skill.name}
                      </h3>
                      <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-medium text-slate-300">
                        {skill.category}
                      </span>
                    </div>
                    <span className="shrink-0 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-2 py-0.5 text-[11px] font-bold text-cyan-300">
                      {skill.percentage}%
                    </span>
                  </div>

                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-[#00eeff]"
                      style={{ width: `${Math.min(100, Math.max(0, skill.percentage))}%` }}
                    />
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      onPreview({
                        kind: "skill",
                        data: {
                          name: skill.name,
                          percentage: skill.percentage,
                          category: skill.category,
                          icon: skill.icon,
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
                    onClick={() => openEdit(skill)}
                    title="Edit"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300"
                  >
                    <HiOutlinePencilSquare size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(skill)}
                    title="Delete"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-red-400/30 bg-red-500/10 text-red-300 transition hover:border-red-400 hover:bg-red-500/20"
                  >
                    <HiOutlineTrash size={15} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <SlideOverDrawer
        open={drawerOpen}
        title={editingId ? "Edit Skill" : "Add Skill"}
        subtitle="Adjust the proficiency rating slider and preview how it appears on your site."
        saving={saving}
        saveLabel={editingId ? "Update Skill" : "Create Skill"}
        onClose={() => setDrawerOpen(false)}
        onPreview={() =>
          onPreview({
            kind: "skill",
            data: {
              name: form.name || "Skill Name",
              percentage: form.percentage,
              category: form.category,
              icon: form.icon,
            },
          })
        }
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Skill Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Next.js"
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
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Synced Range Slider + Number Input */}
        <div className="rounded-xl border border-white/10 bg-[#0f172a]/70 p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Proficiency Rating
            </label>
            <div className="flex items-center gap-1.5">
              <input
                type="number"
                min={0}
                max={100}
                value={form.percentage}
                onChange={(e) => handlePercentageChange(Number(e.target.value))}
                className="w-20 rounded-lg border border-cyan-400/40 bg-[#1e293b] px-2.5 py-1 text-center text-sm font-bold text-cyan-300 outline-none focus:border-cyan-400"
              />
              <span className="text-sm font-semibold text-cyan-300">%</span>
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={form.percentage}
            onChange={(e) => handlePercentageChange(Number(e.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-700 accent-[#00eeff]"
          />
          <div className="mt-1.5 flex justify-between text-[11px] text-slate-400">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </div>

        {/* Skill Icon Picker */}
        <div>
          <label className={labelCls}>Icon</label>
          <div className="grid grid-cols-4 gap-2">
            {SKILL_ICON_OPTIONS.map(({ key }) => {
              const Icon = skillIconMap[key as keyof typeof skillIconMap];
              const colorClass =
                skillIconColors[key as keyof typeof skillIconColors] ||
                "text-cyan-400";
              const selected = form.icon === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setForm({ ...form, icon: key })}
                  className={cn(
                    "flex cursor-pointer items-center gap-2 rounded-xl border px-2.5 py-2 text-xs font-medium capitalize transition",
                    selected
                      ? "border-cyan-400 bg-cyan-400/15 text-white shadow-[0_0_12px_rgba(34,211,238,0.18)]"
                      : "border-white/10 bg-[#1e293b]/70 text-slate-300 hover:border-cyan-400/40",
                  )}
                >
                  <Icon size={16} className={colorClass} />
                  <span className="truncate">{key}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className={labelCls}>Display Order</label>
          <input
            type="number"
            min={1}
            value={form.order ?? 1}
            onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
            className={inputCls}
          />
        </div>
      </SlideOverDrawer>
    </div>
  );
}
