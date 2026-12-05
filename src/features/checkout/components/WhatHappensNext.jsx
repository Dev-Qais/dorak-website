import { Link } from "react-router-dom";
import { ArrowLeft, Money, QrCode, WhatsappLogo } from "@phosphor-icons/react";

/** اسم أول لعبة في المنتج (الباقة تحفظ أسماء ألعابها كنصوص). */
function firstGameName(product) {
  const game = product?.games?.[0];

  if (typeof game === "string") return game;

  return game?.name || product?.name || "";
}

/** قسم "ماذا يحدث الآن؟" أسفل صفحة تأكيد الطلب. */
function WhatHappensNext({ city = "حلب", product = null }) {
  const guideLabel = `استعرض دليل ${firstGameName(product) || "اللعبة"}`;
  const guideHref = product?.slug ? `/catalog/${product.slug}/guide` : null;

  const steps = [
    {
      icon: WhatsappLogo,
      title: "تأكيد سريع عبر واتساب",
      text: `يتواصل معك المندوب لتحديد الساعة الأنسب لاستلام الصندوق في ${city}.`,
    },
    {
      icon: Money,
      title: "الاستلام والدفع نقداً",
      text: "تفحص الصندوق وتتأكد من سلامته ثم تدفع المبلغ نقداً للمندوب.",
    },
    {
      icon: QrCode,
      title: "امسح كود QR وابدأ السهرة",
      text: "شاهد شرح القواعد واستمتع بأسبوع كامل من اللعب.",
      link: guideHref ? { to: guideHref, label: guideLabel } : null,
    },
  ];

  return (
    <section dir="rtl" className="mt-7">
      <h2 className="flex items-center gap-2 text-base font-extrabold text-[#121F3B]">
        <img
          src="/assets/catalog/hero-triangle.svg"
          alt=""
          aria-hidden="true"
          className="h-[18px] w-[15px] shrink-0"
        />
        <span>ماذا يحدث الآن؟</span>
      </h2>

      <ol className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-3">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <li
              key={step.title}
              className="flex flex-col justify-between rounded-2xl border-[2px] border-[#EFE6E0]  p-4 text-right"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="flex size-7 items-center justify-center rounded-full border-[1.5px] border-[#F47929] bg-[#FFF2EB]  text-xs font-extrabold text-[#F47929]">
                    {index + 1}
                  </span>

                  <Icon size={20} weight="bold" className="text-[#7C5DFA]" />
                </div>

                <h3 className="text-[13px] font-extrabold text-[#121F3B]">
                  {step.title}
                </h3>

                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                  {step.text}
                </p>
              </div>

              {step.link && (
                <Link
                  to={step.link.to}
                  className="mt-2 inline-flex items-center gap-1 text-xs font-bold !text-[#F47929] transition-opacity hover:opacity-75"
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
