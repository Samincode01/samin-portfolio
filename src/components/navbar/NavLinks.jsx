"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGroup, motion } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/cn";

export default function NavLinks({
  links,
  activeId,
  onNavigate,
  className = "",
  linkClassName = "",
  ariaLabel = "Primary",
  indicatorId = "nav",
}) {
  const pathname = usePathname();
  const reduce = useSafeReducedMotion();

  return (
    <LayoutGroup id={`nav-group-${indicatorId}`}>
      <nav className={className} aria-label={ariaLabel}>
        {links.map((link) => {
          const href = link.href ?? `/#${link.id}`;
          const isPageLink = Boolean(link.href);
          const isActive = isPageLink
            ? pathname === link.href || pathname.startsWith(`${link.href}/`)
            : pathname === "/" && activeId === link.id;

          return (
            <Link
              key={link.id}
              href={href}
              className={cn(
                "relative z-0 inline-flex items-center justify-center rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-300 xl:px-3.5 xl:text-sm",
                isActive
                  ? "text-[#00eeff]"
                  : "text-white/85 hover:text-[#00eeff]",
                linkClassName,
              )}
              onClick={() => onNavigate?.(link.id)}
              aria-current={isActive ? "page" : undefined}
            >
              {isActive ? (
                <motion.span
                  layoutId={`nav-active-pill-${indicatorId}`}
                  className="absolute inset-0 -z-10 rounded-full border border-[#00eeff]/35 bg-[#00eeff]/15 shadow-[0_0_16px_rgba(0,238,255,0.12)]"
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 380, damping: 32, mass: 0.6 }
                  }
                />
              ) : null}
              <motion.span
                className="relative z-10"
                animate={
                  reduce
                    ? undefined
                    : {
                        opacity: isActive ? 1 : 0.88,
                        scale: isActive ? 1 : 0.985,
                      }
                }
                transition={{ duration: 0.2 }}
              >
                {link.label}
              </motion.span>
            </Link>
          );
        })}
      </nav>
    </LayoutGroup>
  );
}
