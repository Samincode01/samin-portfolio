"use client";

import { useRef, useState } from "react";
import {
  HiOutlineArrowPath,
  HiOutlineCloudArrowUp,
  HiOutlineExclamationCircle,
  HiOutlineLink,
  HiOutlineTrash,
} from "react-icons/hi2";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { cn } from "@/lib/cn";

type ImageUploaderProps = {
  label: string;
  value: string;
  onChange: (url: string) => void;
  aspectClass?: string;
  helperText?: string;
  placeholder?: string;
};

export default function ImageUploader({
  label,
  value,
  onChange,
  aspectClass = "aspect-video",
  helperText = "Upload directly to ImgBB (PNG, JPG, WebP up to 10 MB) or paste a local / external URL.",
  placeholder = "https://i.ibb.co/... or /images/...",
}: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadFile = async (file: File) => {
    setError(null);
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success || !data?.url) {
        throw new Error(data?.message || "Image upload failed.");
      }

      onChange(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) void uploadFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void uploadFile(file);
  };

  return (
    <div className="space-y-2.5">
      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
        {label}
      </label>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {value.trim() ? (
        <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0b1120]">
          <div className={cn("relative w-full", aspectClass)}>
            <OptimizedImage
              src={value}
              alt={`${label} preview`}
              fill
              sizes="(max-width: 768px) 100vw, 520px"
              className="object-cover"
              fallbackText="Image could not be loaded"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0f172a]/95 px-3 py-2">
            <span className="min-w-0 flex-1 truncate text-[11px] text-slate-400">
              {value}
            </span>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-1 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-400/20 disabled:opacity-50"
              >
                <HiOutlineArrowPath
                  size={13}
                  className={uploading ? "animate-spin" : ""}
                />
                <span>{uploading ? "Uploading..." : "Replace"}</span>
              </button>
              <button
                type="button"
                disabled={uploading}
                onClick={() => onChange("")}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-red-400/30 bg-red-500/10 px-2.5 py-1 text-xs font-semibold text-red-300 transition hover:bg-red-500/20 disabled:opacity-50"
              >
                <HiOutlineTrash size={13} />
                <span>Remove</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          onClick={() => !uploading && fileInputRef.current?.click()}
          className={cn(
            "flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-7 text-center transition",
            dragActive
              ? "border-cyan-400 bg-cyan-400/10"
              : "border-white/15 bg-[#0b1120]/70 hover:border-cyan-400/50 hover:bg-[#161f2e]/60",
          )}
        >
          {uploading ? (
            <>
              <div className="h-7 w-7 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent" />
              <p className="mt-2.5 text-xs font-semibold text-cyan-300">
                Uploading to ImgBB...
              </p>
            </>
          ) : (
            <>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-400">
                <HiOutlineCloudArrowUp size={20} />
              </span>
              <p className="mt-2.5 text-sm font-semibold text-white">
                Click to upload or drag &amp; drop
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Uploads directly to ImgBB and fills URL automatically
              </p>
            </>
          )}
        </div>
      )}

      {/* Manual URL fallback */}
      <div className="relative">
        <HiOutlineLink
          size={15}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => {
            setError(null);
            onChange(e.target.value);
          }}
          placeholder={placeholder}
          className="w-full rounded-xl border border-white/10 bg-[#1e293b]/70 py-2.5 pl-9 pr-3.5 text-xs text-white placeholder-slate-500 outline-none transition focus:border-cyan-400"
        />
      </div>

      {error ? (
        <p className="flex items-center gap-1.5 text-xs text-red-300">
          <HiOutlineExclamationCircle size={14} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : (
        <p className="text-[11px] text-slate-400">{helperText}</p>
      )}
    </div>
  );
}
