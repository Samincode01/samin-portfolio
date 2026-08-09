import Link from "next/link";
import { cn } from "@/lib/cn";

const variants = {
  primary:
    "border-none bg-[#00eeff] text-[#1f242d] shadow-[0_0_18px_rgba(0,238,255,0.22)] hover:bg-[#00d4e6] hover:shadow-[0_0_22px_rgba(0,238,255,0.38)] active:scale-[0.98]",
  primaryOnCyan:
    "border-none bg-[#00eeff] text-white shadow-[0_0_18px_rgba(0,238,255,0.22)] hover:bg-[#00d4e6] hover:shadow-[0_0_22px_rgba(0,238,255,0.38)] active:scale-[0.98]",
  outline:
    "border border-[#00eeff]/80 bg-transparent text-[#00eeff] hover:border-[#00eeff] hover:bg-[#00eeff]/10 hover:shadow-[0_0_18px_rgba(0,238,255,0.18)] active:scale-[0.98]",
  ghost:
    "border border-white/25 bg-white/[0.03] text-white backdrop-blur-sm hover:border-[#00eeff]/55 hover:bg-[#00eeff]/10 hover:text-[#00eeff] active:scale-[0.98]",
  whiteSolid:
    "border-none bg-white text-[#1f242d] hover:bg-[#00eeff] hover:text-[#1f242d] hover:shadow-[0_0_18px_rgba(0,238,255,0.28)] active:scale-[0.98]",
  whiteOutline:
    "border border-white/70 bg-transparent text-white hover:border-[#00eeff] hover:bg-[#00eeff]/10 hover:text-[#00eeff] active:scale-[0.98]",
};

const sizes = {
  sm: "h-10 min-h-10 px-4 text-xs",
  md: "h-11 min-h-11 px-6 text-sm",
  lg: "h-11 min-h-11 px-8 text-sm",
};

function shouldUseNextLink(href, { download, external }) {
  if (download || external) return false;
  return (
    href.startsWith("/#") ||
    href.startsWith("/projects/") ||
    href === "/blogs" ||
    href.startsWith("/blogs/")
  );
}

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  external = false,
  download = false,
  ...props
}) {
  const classes = cn(
    "btn rounded-full font-semibold transition-all duration-300",
    variants[variant],
    sizes[size],
    className,
  );

  if (shouldUseNextLink(href, { download, external })) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      download={download || undefined}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
    </a>
  );
}
