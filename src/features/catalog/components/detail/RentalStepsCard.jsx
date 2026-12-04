import { Link } from "react-router-dom";
import { ArrowLeft } from "@phosphor-icons/react";

const STEPS = [
  "اختر اللعبة أو الباقة وحدّد مدة الإيجار.",
  "نوصّلها لباب بيتك والدفع عند الاستلام.",
  "العب على راحتك طوال المدة المحجوزة.",
  "نستلمها منك، أو تتملّكها بسعر الشراء.",
];

function RentalStepsCard() {
  return (
    <section
      dir="rtl"
      className="rounded-[20px] border-[1.5px] border-[#121F3B] bg-[#FFF8F4] p-4 shadow-[3px_3px_0_#121F3B] sm:p-5"
    >
      <h2 className="text-[15px] font-extrabold text-[#121F3B]">
        كيف يعمل الإيجار الأسبوعي؟
      </h2>

      <ol className="mt-3 space-y-2.5">
        {STEPS.map((step, index) => (
          <li key={step} className="flex items-start gap-2.5">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-lg border border-[#121F3B] bg-white font-english text-[11px] font-bold text-[#121F3B]">
              {index + 1}
            </span>

            <span className="text-xs font-semibold leading-relaxed text-[#47546A]">
              {step}
            </span>
          </li>
        ))}
      </ol>

      <Link
        to="/catalog"
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border-[1.5px] border-[#121F3B] bg-white py-2.5 text-xs font-bold text-[#121F3B] shadow-[-2px_2px_0_#121F3B] transition-colors hover:bg-[#FFF2EB]"
      >
        <span>تصفّح باقات وألعاب أخرى</span>
        <ArrowLeft size={15} weight="bold" />
      </Link>
    </section>
  );
}

export default RentalStepsCard;
