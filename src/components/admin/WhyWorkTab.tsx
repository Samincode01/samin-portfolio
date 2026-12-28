"use client";

import { useCallback, useEffect, useState } from "react";
import {
  HiOutlineEye,
  HiOutlinePencilSquare,
  HiOutlinePlus,
  HiOutlineTrash,
} from "react-icons/hi2";
import {
  createWhyWorkWithMe,
  deleteWhyWorkWithMe,
  getAdminWhyWorkWithMe,
  updateWhyWorkWithMe,
  type ApiWhyWorkItem,
  type ApiWhyWorkPayload,
} from "@/lib/api";
import { DynamicIcon, ICON_OPTIONS, resolveIconKey } from "@/lib/icons";
import SlideOverDrawer from "@/components/admin/SlideOverDrawer";
import type { PreviewTarget } from "@/components/admin/PreviewModal";
import { cn } from "@/lib/cn";

type Props = {
  showToast: (type: "success" | "error", text: string) => void;
  onPreview: (target: PreviewTarget) => void;
  onCountChange?: () => void;
};

const EMPTY_FORM: ApiWhyWorkPayload = {
  title: "",
  description: "",
  icon: "Code2",
  order: 1,
};

const inputCls =
  "w-full rounded-xl border border-white/10 bg-[#1e293b]/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400";
const labelCls =
  "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300";

export default function WhyWorkTab({
  showToast,
  onPreview,
  onCountChange,
}: Props) {
  const [items, setItems] = useState<ApiWhyWorkItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ApiWhyWorkPayload>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadItems = useCallback(async () => {
    try {
      const data = await getAdminWhyWorkWithMe();
      setItems(data);
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to load cards.",
      );
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    let active = true;
    getAdminWhyWorkWithMe()
      .then((data) => {
        if (active) setItems(data);
      })
      .catch((err) => {
        if (active) {
          showToast(
            "error",
            err instanceof Error ? err.message : "Failed to load cards.",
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

  const openEdit = (item: ApiWhyWorkItem) => {
    setEditingId(item._id);
    setForm({
      title: item.title,
      description: item.description,
      icon: resolveIconKey(item.icon),
      order: item.order ?? 1,
    });
    setDrawerOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload: ApiWhyWorkPayload = {
      title: form.title.trim(),
      description: form.description.trim(),
      icon: form.icon,
      order: Number(form.order) || 1,
    };
    try {
      if (editingId) {
        await updateWhyWorkWithMe(editingId, payload);
        showToast("success", "Card updated.");
      } else {
        await createWhyWorkWithMe(payload);
        showToast("success", "Card created.");
      }
      setDrawerOpen(false);
      await loadItems();
      onCountChange?.();
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to save card.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: ApiWhyWorkItem) => {
    if (!window.confirm(`Delete card "${item.title}"?`)) return;
    try {
      await deleteWhyWorkWithMe(item._id);
      showToast("success", "Card deleted.");
      await loadItems();
      onCountChange?.();
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to delete card.",
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Why Work With Me</h1>
          <p className="mt-1 text-sm text-slate-400">
            Manage the 2×2 engineering value cards shown beside your highlight
            badges.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#00eeff] px-5 text-xs font-semibold text-[#0f172a] shadow-[0_0_18px_rgba(0,238,255,0.28)] transition hover:bg-[#00d4e6]"
        >
          <HiOutlinePlus size={16} />
          <span>Add Feature Card</span>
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
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-[#1e293b]/30 p-10 text-center">
          <p className="text-sm text-slate-400">No feature cards found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {items.map((item) => (
            <div
              key={item._id}
              className="flex flex-col rounded-2xl border border-white/10 bg-[#1e293b]/45 p-5 transition hover:border-cyan-400/35"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-400">
                    <DynamicIcon name={item.icon} size={20} />
                  </span>
                    <h3 className="text-sm font-bold text-white sm:text-base">
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        onPreview({
                          kind: "why-work",
                          data: {
                            title: item.title,
                            description: item.description,
                            icon: item.icon,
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
                <p className="mt-3 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  {item.description}
                </p>
              </div>
          ))}
        </div>
      )}

      <SlideOverDrawer
        open={drawerOpen}
        title={editingId ? "Edit Feature Card" : "Add Feature Card"}
        saving={saving}
        saveLabel={editingId ? "Update Card" : "Create Card"}
        onClose={() => setDrawerOpen(false)}
        onPreview={() =>
          onPreview({
            kind: "why-work",
            data: {
              title: form.title || "Feature Title",
              description: form.description || "Feature description preview.",
              icon: form.icon,
            },
          })
        }
        onSubmit={handleSubmit}
      >
        <div>
          <label className={labelCls}>Title</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Clean, Scalable Architecture"
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>Description</label>
          <textarea
            rows={4}
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>Icon Picker</label>
          <div className="grid grid-cols-3 gap-2">
            {ICON_OPTIONS.map(({ key, label }) => {
              const selected = resolveIconKey(form.icon) === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setForm({ ...form, icon: key })}
                  className={cn(
                    "flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium transition",
                    selected
                      ? "border-cyan-400 bg-cyan-400/15 text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.18)]"
                      : "border-white/10 bg-[#1e293b]/70 text-slate-300 hover:border-cyan-400/40",
                  )}
                >
                  <DynamicIcon name={key} size={16} />
                  <span className="truncate">{label}</span>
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
