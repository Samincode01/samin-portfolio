export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://samin-portfolio-one.vercel.app"
).replace(/\/+$/, "");

export const SITE_NAME = "Tarif Hasan Samin";

export const DEFAULT_TITLE = "Tarif Hasan Samin | Full-Stack Developer";

export const DEFAULT_DESCRIPTION =
  "Portfolio of Tarif Hasan Samin, a Full-Stack Developer building fast, responsive, and scalable web applications with React, Next.js, Node.js, and MongoDB.";

export const DEFAULT_OG_IMAGE_PATH = "/images/og-default.png";

export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}${DEFAULT_OG_IMAGE_PATH}`,
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Tarif Hasan Samin — Full-Stack Developer",
} as const;

export function absoluteUrl(path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean === "/" ? SITE_URL : `${SITE_URL}${clean}`;
}

export function truncateDescription(
  raw: string | undefined,
  maxLength = 158,
): string {
  const cleaned = (raw || "")
    .replace(/^#+\s+/gm, "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleaned) return DEFAULT_DESCRIPTION;
  if (cleaned.length <= maxLength) return cleaned;

  const sliced = cleaned.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  const boundary = lastSpace > maxLength * 0.6 ? sliced.slice(0, lastSpace) : sliced;
  return `${boundary.replace(/[.,;:!?-]+$/, "")}…`;
}

export function toValidIsoDate(value?: string | Date | null): string | undefined {
  if (!value) return undefined;
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return undefined;
  return date.toISOString();
}

export type SocialImageEntry = {
  url: string;
  width?: number;
  height?: number;
  type?: string;
  alt: string;
};

/**
 * Validates that a candidate image URL is a raster image suitable for Open Graph
 * and Twitter/X scrapers (WhatsApp, LinkedIn, Facebook).
 * Rejects empty strings, `.svg` files (ignoring query params), and non-direct
 * `ibb.co/...` HTML viewer pages (allows direct `i.ibb.co/...` / `i.ibb.co.com/...`).
 */
export function resolveSocialImage(
  candidate: string | undefined | null,
  altText?: string,
): SocialImageEntry {
  const alt = altText?.trim() || DEFAULT_OG_IMAGE.alt;
  const trimmed = candidate?.trim();

  if (!trimmed) {
    return { ...DEFAULT_OG_IMAGE, alt };
  }

  // Local public/ path
  if (trimmed.startsWith("/")) {
    const pathname = trimmed.split(/[?#]/)[0].toLowerCase();
    if (pathname.endsWith(".svg")) {
      return { ...DEFAULT_OG_IMAGE, alt };
    }
    if (pathname === DEFAULT_OG_IMAGE_PATH) {
      return { ...DEFAULT_OG_IMAGE, alt };
    }
    return {
      url: absoluteUrl(trimmed),
      alt,
    };
  }

  // External URL validation
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") {
      return { ...DEFAULT_OG_IMAGE, alt };
    }

    const host = parsed.hostname.toLowerCase();
    const pathname = parsed.pathname.toLowerCase();

    // Reject SVG assets
    if (pathname.endsWith(".svg")) {
      return { ...DEFAULT_OG_IMAGE, alt };
    }

    // Reject non-direct ImgBB HTML viewer pages (ibb.co/xyz instead of i.ibb.co/...)
    if (host === "ibb.co" || host === "www.ibb.co") {
      return { ...DEFAULT_OG_IMAGE, alt };
    }

    return {
      url: parsed.toString(),
      alt,
    };
  } catch {
    return { ...DEFAULT_OG_IMAGE, alt };
  }
}
