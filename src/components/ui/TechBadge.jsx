import { cn } from "@/lib/cn";

export default function TechBadge({ children, className = "" }) {
  return (
    <span
      className={cn(
        "rounded-full border border-[#00eeff]/30 bg-[rgba(0,238,255,0.08)] px-2.5 py-1 text-[11px] font-medium text-[#00eeff] backdrop-blur-sm sm:px-3 sm:text-xs",
        className,
      )}
    >
      {children}
    </span>
  );
}
