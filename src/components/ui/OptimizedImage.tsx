"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { HiOutlinePhoto } from "react-icons/hi2";
import { cn } from "@/lib/cn";

type OptimizedImageProps = Omit<ImageProps, "src" | "alt"> & {
  src?: string | null;
  alt: string;
  className?: string;
  fallbackText?: string;
};

function normalizeSrc(raw?: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("data:") ||
    trimmed.startsWith("/")
  ) {
    return trimmed;
  }
  return `/${trimmed.replace(/^\.?\//, "")}`;
}

export default function OptimizedImage({
  src,
  alt,
  fill = false,
  width,
  height,
  sizes,
  priority = false,
  className = "",
  quality = 85,
  fallbackText,
  onError,
  ...props
}: OptimizedImageProps) {
  const normalized = normalizeSrc(src);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const isBroken = !normalized || failedSrc === normalized;

  if (isBroken) {
    return (
      <div
        role="img"
        aria-label={alt || "Image placeholder"}
        className={cn(
          "flex flex-col items-center justify-center bg-gradient-to-br from-[#161f2e] via-[#1f242d] to-[#0f172a] text-slate-500",
          fill ? "absolute inset-0 h-full w-full" : "h-full w-full",
          className,
        )}
        style={!fill && width && height ? { width, height } : undefined}
      >
        <HiOutlinePhoto size={28} className="text-cyan-400/40" aria-hidden="true" />
        {fallbackText && (
          <span className="mt-1.5 px-2 text-center text-[11px] font-medium text-slate-400">
            {fallbackText}
          </span>
        )}
      </div>
    );
  }

  const handleError: ImageProps["onError"] = (event) => {
    setFailedSrc(normalized);
    onError?.(event);
  };

  const sharedProps = {
    src: normalized,
    alt,
    sizes,
    priority,
    quality,
    className: cn(className),
    onError: handleError,
    ...props,
  };

  if (fill) {
    return <Image {...sharedProps} alt={alt} fill />;
  }

  return (
    <Image
      {...sharedProps}
      alt={alt}
      width={width as number}
      height={height as number}
    />
  );
}
