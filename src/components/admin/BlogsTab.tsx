"use client";

import { useCallback, useEffect, useState } from "react";
import {
  HiOutlineCalendarDays,
  HiOutlineCheckCircle,
  HiOutlineClock,
  HiOutlineEye,
  HiOutlinePencilSquare,
  HiOutlinePlus,
  HiOutlineTrash,
} from "react-icons/hi2";
import {
  createBlog,
  deleteBlog,
  getAdminBlogs,
  updateBlog,
  type ApiBlog,
  type ApiBlogPayload,
} from "@/lib/api";
import { formatBlogDate } from "@/lib/portfolio-mapper";
import OptimizedImage from "@/components/ui/OptimizedImage";
import ImageUploader from "@/components/admin/ImageUploader";
import SlideOverDrawer from "@/components/admin/SlideOverDrawer";
import type { PreviewTarget } from "@/components/admin/PreviewModal";

type Props = {
  showToast: (type: "success" | "error", text: string) => void;
  onPreview: (target: PreviewTarget) => void;
  onCountChange?: () => void;
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function toDateInputValue(dateStr?: string): string {
  const date = dateStr ? new Date(dateStr) : new Date();
  if (Number.isNaN(date.getTime())) {
    const now = new Date();
    return now.toISOString().slice(0, 10);
  }
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const EMPTY_FORM: ApiBlogPayload & { tagsText: string; publishedAt: string } = {
  title: "",
  slug: "",
  coverImage: "",
  excerpt: "",
  content: "",
  tags: [],
  tagsText: "Next.js, Full-Stack",
  isPublished: true,
  publishedAt: toDateInputValue(),
};

const inputCls =
  "w-full rounded-xl border border-white/10 bg-[#1e293b]/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400";
const labelCls =
  "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300";

export default function BlogsTab({
  showToast,
  onPreview,
  onCountChange,
}: Props) {
  const [blogs, setBlogs] = useState<ApiBlog[]>([]);
  const [loading, setLoading] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadBlogs = useCallback(async () => {
    try {
      const data = await getAdminBlogs();
      setBlogs(data);
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to load blogs.",
      );
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    let active = true;
    getAdminBlogs()
      .then((data) => {
        if (active) setBlogs(data);
      })
      .catch((err) => {
        if (active) {
          showToast(
            "error",
            err instanceof Error ? err.message : "Failed to load blogs.",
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
    setForm({ ...EMPTY_FORM, publishedAt: toDateInputValue() });
    setDrawerOpen(true);
  };

  const openEdit = (blog: ApiBlog) => {
    setEditingId(blog._id);
    setForm({
      title: blog.title,
      slug: blog.slug,
      coverImage: blog.coverImage,
      excerpt: blog.excerpt,
      content: blog.content || "",
      tags: blog.tags,
      tagsText: blog.tags.join(", "),
      isPublished: blog.isPublished,
      publishedAt: toDateInputValue(blog.publishedAt || blog.createdAt),
    });
    setDrawerOpen(true);
  };

  const handleTitleChange = (title: string) => {
    setForm((prev) => ({
      ...prev,
      title,
      slug: editingId ? prev.slug : slugify(title),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload: ApiBlogPayload = {
      title: form.title.trim(),
      slug: form.slug.trim() || slugify(form.title),
      coverImage: form.coverImage.trim(),
      excerpt: form.excerpt.trim(),
      content: form.content.trim(),
      tags: form.tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      isPublished: form.isPublished,
      publishedAt: form.publishedAt
        ? new Date(`${form.publishedAt}T12:00:00.000Z`).toISOString()
        : undefined,
    };

    try {
      if (editingId) {
        await updateBlog(editingId, payload);
        showToast("success", "Blog post updated.");
      } else {
        await createBlog(payload);
        showToast("success", "Blog post created.");
      }
      setDrawerOpen(false);
      await loadBlogs();
      onCountChange?.();
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to save blog post.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (blog: ApiBlog) => {
    try {
      await updateBlog(blog._id, { isPublished: !blog.isPublished });
      showToast(
        "success",
        blog.isPublished ? "Moved to Draft." : "Published blog post.",
      );
      await loadBlogs();
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to toggle publish status.",
      );
    }
  };

  const handleDelete = async (blog: ApiBlog) => {
    if (!window.confirm(`Delete blog "${blog.title}"? This cannot be undone.`)) {
      return;
    }
    try {
      await deleteBlog(blog._id);
      showToast("success", "Blog post deleted.");
      await loadBlogs();
      onCountChange?.();
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to delete blog post.",
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Blogs</h1>
          <p className="mt-1 text-sm text-slate-400">
            Write, preview, publish, or draft technical articles with ImgBB
            cover images.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#00eeff] px-5 text-xs font-semibold text-[#0f172a] shadow-[0_0_18px_rgba(0,238,255,0.28)] transition hover:bg-[#00d4e6]"
        >
          <HiOutlinePlus size={16} />
          <span>New Article</span>
        </button>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-28 animate-pulse rounded-2xl bg-[#1e293b]/50"
            />
          ))}
        </div>
      ) : blogs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-[#1e293b]/30 p-10 text-center">
          <p className="text-sm text-slate-400">No blog posts yet.</p>
          <button
            type="button"
            onClick={openCreate}
            className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-cyan-400/50 px-5 py-2 text-xs font-semibold text-cyan-300 hover:bg-cyan-400/10"
          >
            <HiOutlinePlus size={15} /> Write your first article
          </button>
        </div>
      ) : (
        <div className="space-y-3.5">
          {blogs.map((blog) => (
            <div
              key={blog._id}
              className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#1e293b]/45 p-4 transition hover:border-cyan-400/35 sm:flex-row sm:items-center"
            >
              <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#0b1120] sm:h-24 sm:w-40 sm:aspect-auto">
                <OptimizedImage
                  src={blog.coverImage}
                  alt={blog.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 160px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="truncate text-sm font-bold text-white sm:text-base">
                    {blog.title}
                  </h3>
                  <span
                    className={
                      blog.isPublished
                        ? "shrink-0 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-2.5 py-0.5 text-[10px] font-semibold text-cyan-300"
                        : "shrink-0 rounded-full border border-amber-400/40 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300"
                    }
                  >
                    {blog.isPublished ? "Published" : "Draft"}
                  </span>
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-slate-400">
                  <span className="truncate">/blogs/{blog.slug}</span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-slate-300">
                    <HiOutlineCalendarDays size={13} className="text-cyan-400" />
                    {formatBlogDate(blog.publishedAt || blog.createdAt)}
                  </span>
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs text-slate-300">
                  {blog.excerpt}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 self-end sm:self-center">
                <button
                  type="button"
                  onClick={() =>
                    onPreview({
                      kind: "blog",
                      data: {
                        title: blog.title,
                        slug: blog.slug,
                        coverImage: blog.coverImage,
                        excerpt: blog.excerpt,
                        content: blog.content || blog.excerpt,
                        tags: blog.tags,
                        isPublished: blog.isPublished,
                        publishedAt: blog.publishedAt,
                        createdAt: blog.createdAt,
                      },
                    })
                  }
                  title="Preview article"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-cyan-300 transition hover:border-cyan-400/50"
                >
                  <HiOutlineEye size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => handleTogglePublish(blog)}
                  title={blog.isPublished ? "Switch to Draft" : "Publish"}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-emerald-300 transition hover:border-emerald-400/50"
                >
                  {blog.isPublished ? (
                    <HiOutlineCheckCircle size={15} />
                  ) : (
                    <HiOutlineClock size={15} />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(blog)}
                  title="Edit"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  <HiOutlinePencilSquare size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(blog)}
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
        title={editingId ? "Edit Blog Post" : "Create Blog Post"}
        subtitle="Use Preview to inspect desktop and mobile reading layouts before publishing."
        saving={saving}
        saveLabel={editingId ? "Update Post" : "Create Post"}
        onClose={() => setDrawerOpen(false)}
        onPreview={() =>
          onPreview({
            kind: "blog",
            data: {
              title: form.title || "Untitled Article",
              slug: form.slug || "preview",
              coverImage: form.coverImage,
              excerpt: form.excerpt,
              content: form.content || form.excerpt,
              tags: form.tagsText
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean),
              isPublished: form.isPublished,
              publishedAt: form.publishedAt
                ? `${form.publishedAt}T12:00:00.000Z`
                : undefined,
            },
          })
        }
        onSubmit={handleSubmit}
      >
        <ImageUploader
          label="Blog Cover Image"
          value={form.coverImage}
          onChange={(url) => setForm({ ...form, coverImage: url })}
          aspectClass="aspect-[16/10]"
          placeholder="https://i.ibb.co/..."
        />

        <div>
          <label className={labelCls}>Title</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="Building Scalable Next.js Apps"
            className={inputCls}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Slug</label>
            <input
              type="text"
              required
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              placeholder="building-scalable-nextjs-apps"
              className={inputCls}
            />
          </div>

          <div>
            <label className={labelCls}>Publish Date</label>
            <input
              type="date"
              value={form.publishedAt}
              onChange={(e) =>
                setForm({ ...form, publishedAt: e.target.value })
              }
              className={`${inputCls} [color-scheme:dark]`}
            />
          </div>
        </div>

        <div>
          <label className={labelCls}>Tags (comma separated)</label>
          <input
            type="text"
            value={form.tagsText}
            onChange={(e) => setForm({ ...form, tagsText: e.target.value })}
            placeholder="Node.js, Express, MongoDB, Architecture"
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>Excerpt</label>
          <textarea
            rows={2}
            required
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>
            Content (blank lines = paragraphs, `## Heading` supported)
          </label>
          <textarea
            rows={10}
            required
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            className={`${inputCls} font-mono text-xs leading-relaxed`}
          />
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-slate-200">
          <input
            type="checkbox"
            checked={form.isPublished}
            onChange={(e) =>
              setForm({ ...form, isPublished: e.target.checked })
            }
            className="h-4 w-4 accent-[#00eeff]"
          />
          <span>Published (visible on public /blogs)</span>
        </label>
      </SlideOverDrawer>
    </div>
  );
}
