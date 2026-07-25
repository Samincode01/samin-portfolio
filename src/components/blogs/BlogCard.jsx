import { HiOutlineEye, HiOutlineClock } from "react-icons/hi2";
import { FiCalendar } from "react-icons/fi";
import OptimizedImage from "@/components/ui/OptimizedImage";
import TechBadge from "@/components/ui/TechBadge";
import ButtonLink from "@/components/ui/ButtonLink";

export default function BlogCard({
  slug,
  title,
  category,
  image,
  excerpt,
  publishDate,
  readingTime,
}) {
  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-transparent bg-[#323946] transition-all duration-300 hover:-translate-y-1 hover:border-[#00eeff]/40 hover:shadow-[0_0_28px_rgba(0,238,255,0.14)]">
      <div className="relative aspect-[16/10] overflow-hidden">
        <OptimizedImage
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute left-4 top-4">
          <TechBadge className="bg-[#1f242d]/80 backdrop-blur-sm">
            {category}
          </TechBadge>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#9ca3af] sm:text-[13px]">
          <span className="inline-flex items-center gap-1.5">
            <FiCalendar size={13} aria-hidden="true" />
            {publishDate}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <HiOutlineClock size={14} aria-hidden="true" />
            {readingTime}
          </span>
        </div>

        <h3 className="mt-3 break-words text-base font-bold text-white sm:text-lg">
          {title}
        </h3>

        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-[#9ca3af] sm:leading-7">
          {excerpt}
        </p>

        <div className="mt-5">
          <ButtonLink
            href={`/blogs/${slug}`}
            variant="ghost"
            size="sm"
            className="w-full sm:w-auto"
          >
            <HiOutlineEye size={15} />
            View Details
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
