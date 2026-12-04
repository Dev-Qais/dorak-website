import { Link } from "react-router-dom";
import { ArrowLeft, Package, QrCode, WhatsappLogo } from "@phosphor-icons/react";

const STEPS = [
  {
    icon: WhatsappLogo,
    title: "تأكيد سريع عبر واتساب",
    text: "يتواصل معك فريق دورك لتحديد الساعة المناسبة للتسليم في نفس اليوم أو اليوم التالي داخل حلب.",
  },
  {
    icon: Package,
    title: "استلِم الصندوق وادفع نقداً",
    text: "تفحص القطع والصندوق بحضور المندوب، وبعدها تدفع المبلغ نقداً.",
  },
  {
    icon: QrCode,
    title: "امسح كود QR وابدأ السهرة",
    text: "كل لعبة معها كود QR يفتح شرح القواعد بدقيقة.",
    link: { to: "/catalog", label: "استعرض دليل قواعدنا" },
  },
];

/** قسم "ماذا يحدث الآن؟" أسفل صفحة تأكيد الطلب. */
function WhatHappensNext() {
  return (
    <section dir="rtl" className="mt-8">
      <h2 className="flex items-center gap-2 text-[17px] font-extrabold text-[#121F3B]">
        <img
          src="/assets/catalog/hero-triangle.svg"
          alt=""
          aria-hidden="true"
          className="h-[18px] w-[15px] shrink-0"
        />
        <span>ماذا يحدث الآن؟</span>
      </h2>

      <ol className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {STEPS.map((step, index) => {
          const Icon = step.icon;

          return (
            <li
              key={step.title}
              className="rounded-[14px] border-[1.5px] border-[#EAD7C9] bg-[#FFF9F5] p-4"
            >
              <div className="flex items-center gap-2">
                <span className="flex size-6 items-center justify-center rounded-full border-[1.5px] border-[#F47929] text-[11px] font-bold text-[#F47929]">
                  {index + 1}
                </span>

                <Icon size={18} weight="bold" className="text-[#F47929]" />
              </div>

              <h3 className="mt-2.5 text-[13px] font-extrabold text-[#121F3B]">
                {step.title}
              </h3>

              <p className="mt-1 text-[12px] font-semibold leading-relaxed text-[#475569]">
                {step.text}
              </p>

              {step.link && (
                <Link
                  to={step.link.to}
                  className="mt-2.5 inline-flex items-center gap-1.5 text-[12px] font-bold text-[#F47929] transition-colors hover:text-[#e06819]"
                >
                  <span>{step.link.label}</span>
                  <ArrowLeft size={13} weight="bold" />
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default WhatHappensNext;
