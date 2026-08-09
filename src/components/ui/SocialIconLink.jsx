import { socialIconMap } from "@/lib/socialIcons";
import { cn } from "@/lib/cn";

export default function SocialIconLink({
  id,
  label,
  href,
  className = "",
  iconSize = 16,
}) {
  const Icon = socialIconMap[id];

  if (!Icon) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn(
        "flex items-center justify-center rounded-full border border-[#00eeff]/70 bg-white/[0.03] text-[#00eeff] backdrop-blur-sm transition-all duration-300",
        "hover:-translate-y-0.5 hover:border-[#00eeff] hover:bg-[#00eeff] hover:text-[#1f242d] hover:shadow-[0_0_14px_rgba(0,238,255,0.35)]",
        "active:scale-95",
        className,
      )}
    >
      <Icon size={iconSize} />
    </a>
  );
}
