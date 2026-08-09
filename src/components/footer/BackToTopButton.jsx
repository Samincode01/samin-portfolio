import Link from "next/link";
import { FaArrowUp } from "react-icons/fa";

export default function BackToTopButton() {
  return (
    <Link
      href="/#home"
      aria-label="Back to top"
      className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00eeff]/70 bg-white/[0.03] text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00eeff] hover:bg-[#00eeff] hover:text-[#1f242d] hover:shadow-[0_0_14px_rgba(0,238,255,0.32)]"
    >
      <FaArrowUp size={14} aria-hidden="true" />
    </Link>
  );
}
