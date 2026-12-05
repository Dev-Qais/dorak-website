import { ArrowLeft, Package, PlayCircle } from "@phosphor-icons/react";
import { Link } from "react-router-dom";

/**
 * بوكس دليل اللعبة: صورة اللعبة معتّمة وفوقها زر تشغيل على اليمين،
 * وزر "افتح الدليل" على اليسار. يتبع اللعبة المختارة.
 */
function RulesVideoCard({ name, slug, image, gameIndex = 0 }) {
  // نمرّر اللعبة في الرابط أيضاً (لا في الحالة فقط) ليبقى الدليل صحيحاً عند التحديث أو المشاركة أو فتحه من QR.
  const guidePath = `/catalog/${encodeURIComponent(slug)}/guide?game=${gameIndex}`;

  return (
    <section
      dir="rtl"
      className="flex h-[87px] w-full items-center justify-between gap-3 rounded-[14px] border-[1.5px] border-[#EAD7C9] bg-[#FFF9F5] py-3 pr-3.5 pl-3.5"
    >
      <div className="flex min-w-0 items-center gap-3">
        <Link
          to={guidePath}
          state={{ gameIndex }}
          aria-label={`شاهد دليل قواعد ${name}`}
          className="group relative flex h-[60px] w-[88px] shrink-0 items-center justify-center overflow-hidden rounded-[10px] border-[1.5px] border-[#121F3B] bg-[#121F3B]"
        >
          {image ? (
            <img
              src={image}
              alt=""
              className="absolute inset-0 size-full object-cover opacity-55 transition-opacity group-hover:opacity-75"
            />
          ) : (
            <Package size={20} weight="bold" className="text-white/60" />
          )}

          <PlayCircle
            size={30}
            weight="fill"
            className="relative z-10 text-white transition-transform group-hover:scale-110"
          />
        </Link>

        <div className="min-w-0">
          <h2 className="truncate text-[15px] font-extrabold text-black">
            دليل شرح قواعد {name} بدقيقة
          </h2>

          <p className="mt-0.5 truncate text-[12px] font-semibold text-[#475569]">
            فيديو قصير وخطوات مكتوبة قبل ما تبدأ السهرة.
          </p>
        </div>
      </div>

      <Link
        to={guidePath}
        state={{ gameIndex }}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border-[1.5px] border-[#121F38] bg-[#FFF8F4] px-4 py-2.5 text-sm font-bold text-[#121F38] shadow-[-2px_2px_0_#121F38] transition-colors hover:bg-[#FFF2EB]"
      >
        <span>افتح الدليل</span>
        <ArrowLeft size={15} weight="bold" />
      </Link>
    </section>
  );
}

export default RulesVideoCard;
