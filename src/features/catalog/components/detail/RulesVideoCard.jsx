import { PlayCircle } from "@phosphor-icons/react";
import { Link } from "react-router-dom";

// يدعم youtu.be/ID و youtube.com/watch?v=ID و /embed/ID
function getYoutubeId(url) {
  try {
    const parsed = new URL(url);

    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.slice(1) || null;
    }

    if (parsed.hostname.includes("youtube.com")) {
      return (
        parsed.searchParams.get("v") ||
        parsed.pathname.split("/embed/")[1] ||
        null
      );
    }

    return null;
  } catch {
    return null;
  }
}

function RulesVideoCard({ url, name, slug, gameIndex = 0 }) {
  const videoId = getYoutubeId(url);
  const thumbnail = videoId
    ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
    : null;
  const guidePath = `/catalog/${encodeURIComponent(slug)}/guide`;

  return (
    <section
      dir="rtl"
      className="rounded-[20px] border-[1.5px] border-[#121F3B] bg-white p-4 shadow-[3px_3px_0_#121F3B] sm:p-5"
    >
      <h2 className="text-[17px] font-extrabold text-[#121F3B]">
        دليل وشرح قواعد {name} بدقيقة
      </h2>

      <Link
        to={guidePath}
        state={{ gameIndex }}
        className="group mt-3 flex items-center gap-4 rounded-xl border border-[#EFE6E0] bg-[#FFF8F4] p-3 transition-colors hover:border-[#F47929]"
      >
        <span className="relative flex h-[72px] w-[120px] shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#121F3B] bg-[#121F3B]">
          {thumbnail && (
            <img
              src={thumbnail}
              alt=""
              className="absolute inset-0 size-full object-cover opacity-80"
            />
          )}

          <PlayCircle
            size={34}
            weight="bold"
            className="relative z-10 text-white transition-transform group-hover:scale-110"
          />
        </span>

        <span className="min-w-0">
          <span className="block text-sm font-bold text-[#121F3B]">
            افتح الدليل
          </span>

          <span className="mt-1 block text-xs font-semibold text-[#64748B]">
            تعلّم قواعد {name} بسرعة قبل ما تبدأ السهرة.
          </span>
        </span>
      </Link>
    </section>
  );
}

export default RulesVideoCard;
