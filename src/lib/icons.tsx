import type { ComponentType } from "react";
import {
  HiOutlineBolt,
  HiOutlineChatBubbleLeftRight,
  HiOutlineCheckBadge,
  HiOutlineCircleStack,
  HiOutlineCodeBracket,
  HiOutlineComputerDesktop,
  HiOutlineCpuChip,
  HiOutlineGlobeAlt,
  HiOutlineHandThumbUp,
  HiOutlinePaintBrush,
  HiOutlineRocketLaunch,
  HiOutlineServerStack,
  HiOutlineShieldCheck,
  HiOutlineSparkles,
  HiOutlineSquare3Stack3D,
} from "react-icons/hi2";

export type IconComponent = ComponentType<{
  size?: number;
  className?: string;
  "aria-hidden"?: boolean;
}>;

export type IconOption = {
  key: string;
  label: string;
  aliases: string[];
  Icon: IconComponent;
};

export const ICON_OPTIONS: IconOption[] = [
  {
    key: "Layout",
    label: "Monitor / UI",
    aliases: ["layout", "monitor", "desktop"],
    Icon: HiOutlineComputerDesktop,
  },
  {
    key: "Code2",
    label: "Code",
    aliases: ["code", "code2"],
    Icon: HiOutlineCodeBracket,
  },
  {
    key: "Sparkles",
    label: "AI / Sparkles",
    aliases: ["sparkles", "ai", "precision"],
    Icon: HiOutlineSparkles,
  },
  {
    key: "Server",
    label: "Server / API",
    aliases: ["server"],
    Icon: HiOutlineServerStack,
  },
  {
    key: "Database",
    label: "Database",
    aliases: ["database", "db"],
    Icon: HiOutlineCircleStack,
  },
  {
    key: "Layers",
    label: "Layers",
    aliases: ["layers"],
    Icon: HiOutlineSquare3Stack3D,
  },
  {
    key: "ShieldCheck",
    label: "Security",
    aliases: ["shield", "shieldcheck"],
    Icon: HiOutlineShieldCheck,
  },
  {
    key: "Rocket",
    label: "Rocket / Speed",
    aliases: ["rocket", "speed"],
    Icon: HiOutlineRocketLaunch,
  },
  {
    key: "Zap",
    label: "Zap / Fast",
    aliases: ["zap", "bolt"],
    Icon: HiOutlineBolt,
  },
  {
    key: "Palette",
    label: "Design",
    aliases: ["palette", "paint"],
    Icon: HiOutlinePaintBrush,
  },
  {
    key: "Cpu",
    label: "CPU / AI",
    aliases: ["cpu"],
    Icon: HiOutlineCpuChip,
  },
  {
    key: "Globe",
    label: "Globe / Web",
    aliases: ["globe"],
    Icon: HiOutlineGlobeAlt,
  },
  {
    key: "ThumbsUp",
    label: "Reliable",
    aliases: ["thumbsup", "handshake"],
    Icon: HiOutlineHandThumbUp,
  },
  {
    key: "MessageSquare",
    label: "Communication",
    aliases: ["message", "messagesquare"],
    Icon: HiOutlineChatBubbleLeftRight,
  },
  {
    key: "CheckCircle",
    label: "Quality",
    aliases: ["check", "checkcircle", "badge"],
    Icon: HiOutlineCheckBadge,
  },
];

const NORMALIZED_ICON_MAP: Record<string, IconOption> = {};
for (const option of ICON_OPTIONS) {
  NORMALIZED_ICON_MAP[option.key.toLowerCase()] = option;
  for (const alias of option.aliases) {
    NORMALIZED_ICON_MAP[alias.toLowerCase()] = option;
  }
}

export function resolveIconOption(name?: string | null): IconOption {
  if (!name) return ICON_OPTIONS[1]; // Code2 default
  return (
    NORMALIZED_ICON_MAP[name.trim().toLowerCase()] ?? ICON_OPTIONS[1]
  );
}

export function resolveIconKey(name?: string | null): string {
  return resolveIconOption(name).key;
}

type DynamicIconProps = {
  name?: string | null;
  size?: number;
  className?: string;
};

export function DynamicIcon({
  name,
  size = 20,
  className,
}: DynamicIconProps) {
  const { Icon } = resolveIconOption(name);
  return <Icon size={size} className={className} aria-hidden={true} />;
}
