import { WhatsappLogo } from "@phosphor-icons/react";

const STEPS = [
  "اطلب الباقة: تأكيد سريع وتوصيل لباب بيتك.",
  "العب لأسبوع كامل: مع كود QR لشرح القواعد بدقيقة.",
  "رجّعها أو تملّكها: بدّلها بباقة جديدة أو اشترِ ما أعجبك.",
];

/** بوكس "كيف يعمل الإيجار الأسبوعي؟" أسفل بطاقة الحجز. */
function RentalStepsCard() {
  return (
    <section
      dir="rtl"
      className="rounded-[20px] border-[1.5px] border-[#EAD7C9] bg-[#FFF9F5] p-4 sm:p-5"
    >
      <h2 className="text-[15px] font-extrabold text-[#121F3B]">
        كيف يعمل الإيجار الأسبوعي؟
      </h2>

      <ol className="mt-3 space-y-3">
        {STEPS.map((step, index) => (
          <li key={step} className="flex items-start gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#F47929] bg-transparent text-[11px] font-bold text-[#F47929]">
              {index + 1}
            </span>

            <span className="text-xs font-semibold leading-relaxed text-[#475569]">
              {step}
            </span>
          </li>
        ))}
      </ol>

      {/* خط رفيع متوسط البوكس */}
      <span
        aria-hidden="true"
        className="mx-auto mt-4 block h-px w-1/2 bg-[#EAD7C9]"
      />

      <a
        href="https://wa.me/"
        target="_blank"
        rel="noreferrer"
        className="mt-3 flex items-center justify-center gap-2 text-xs font-bold text-[#475569] transition-colors hover:text-[#F47929]"
      >
        <WhatsappLogo size={16} weight="fill" className="text-[#F47929]" />
        <span>محتار بالاختيار؟ اسألنا عبر واتساب</span>
      </a>
    </section>
  );
}

export default RentalStepsCard;
