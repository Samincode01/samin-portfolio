"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiOutlineEye, HiOutlineXMark } from "react-icons/hi2";
import { useSafeReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/cn";

type SlideOverDrawerProps = {
  open: boolean;
  title: string;
  subtitle?: string;
  size?: "md" | "lg";
  saving?: boolean;
  saveLabel?: string;
  onClose: () => void;
  onPreview?: () => void;
  onSubmit: (e: React.FormEvent) => void;
  children: React.ReactNode;
};

export default function SlideOverDrawer({
  open,
  title,
  subtitle,
  size = "md",
  saving = false,
  saveLabel = "Save Changes",
  onClose,
  onPreview,
  onSubmit,
  children,
}: SlideOverDrawerProps) {
  const reduce = useSafeReducedMotion();

  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.form
            onSubmit={onSubmit}
            onClick={(e) => e.stopPropagation()}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            transition={{
              duration: reduce ? 0 : 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
              "flex max-h-[85vh] w-full flex-col overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900 text-white shadow-[0_0_50px_rgba(0,0,0,0.65)]",
              size === "lg" ? "max-w-3xl" : "max-w-2xl",
            )}
          >
            {/* Sticky Header */}
            <div className="flex shrink-0 items-start justify-between gap-3 border-b border-slate-800 bg-slate-950/60 px-6 py-4">
              <div className="min-w-0">
                <h2 className="text-lg font-bold text-white">{title}</h2>
                {subtitle && (
                  <p className="mt-0.5 text-xs text-slate-400">{subtitle}</p>
                )}
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {onPreview && (
                  <button
                    type="button"
                    onClick={onPreview}
                    className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-3 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-400/20"
                  >
                    <HiOutlineEye size={15} />
                    <span>Preview</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
                >
                  <HiOutlineXMark size={18} />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div
              data-lenis-prevent
              className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-6 py-6"
            >
              {children}
            </div>

            {/* Sticky Footer */}
            <div className="flex shrink-0 items-center justify-end gap-3 border-t border-slate-800 bg-slate-950/60 px-6 py-4">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 cursor-pointer items-center rounded-full border border-white/15 bg-transparent px-5 text-xs font-semibold text-slate-300 transition hover:border-white/30 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-10 cursor-pointer items-center rounded-full bg-[#00eeff] px-6 text-xs font-semibold text-[#0f172a] shadow-[0_0_18px_rgba(0,238,255,0.28)] transition hover:bg-[#00d4e6] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? "Saving..." : saveLabel}
              </button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
