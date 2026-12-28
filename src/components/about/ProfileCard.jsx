import OptimizedImage from "@/components/ui/OptimizedImage";
import { aboutProfile } from "@/data/aboutData";
import { IMAGE_SIZES } from "@/lib/constants";

export default function ProfileCard({ profile }) {
  const data = profile ?? aboutProfile;
  return (
    <div className="relative mx-auto w-full max-w-[260px] pt-[4.5rem] sm:max-w-[280px] sm:pt-16 lg:max-w-[300px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-4 h-36 w-36 -translate-x-1/2 rounded-full bg-cyan-400/20 blur-3xl sm:h-40 sm:w-40"
      />

      <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2">
        <div className="relative h-[130px] w-[130px] overflow-hidden rounded-full ring-2 ring-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.45)] sm:h-[140px] sm:w-[140px] lg:h-[150px] lg:w-[150px]">
          <OptimizedImage
            src={data.image}
            alt={data.name}
            fill
            sizes={IMAGE_SIZES.profile}
            className="object-cover"
          />
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-cyan-400/50 bg-gradient-to-b from-[#161f2e] to-[#0f172a] px-5 pb-9 pt-[4.75rem] text-center shadow-[0_0_30px_rgba(34,211,238,0.18)] sm:px-6 sm:pb-10 sm:pt-[5.25rem]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-12 mx-auto h-32 w-48 rounded-full bg-cyan-400/15 blur-2xl"
        />

        <h3 className="relative text-lg font-bold uppercase tracking-wide text-white sm:text-xl lg:text-2xl">
          {data.name}
        </h3>
        <p className="relative mt-2.5 text-sm font-semibold leading-6 text-cyan-400 sm:text-[15px]">
          {data.role}
        </p>
        <p className="relative mt-2 text-sm font-medium leading-6 text-slate-300 sm:text-[15px]">
          {data.education}
        </p>
        <span className="relative mt-3 inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1 text-sm font-medium text-cyan-300">
          {data.meta}
        </span>
      </div>
    </div>
  );
}
