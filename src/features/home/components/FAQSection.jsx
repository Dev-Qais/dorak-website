
import { useState } from "react";
import { Plus, Minus, ArrowLeft } from "lucide-react";

const faqs = [
  {
    question: "كيف أعمل فكرة + تجربة اللعبة قبل الشراء؟",
    answer:
      "مع دورك فيك تستأجر اللعبة لمدة أسبوع كامل وتجربها مع أصدقائك قبل ما تقرر تشتريها. بتدفع عند الاستلام، وبنهاية الأسبوع فيك ترجع البوكس مع المندوب أو تحتفظ باللعبة، وبينخصم مبلغ الإيجار من سعر الشراء.",
  },
  {
    question: "ما هي المحافظات المشمولة بالتوصيل وكم يبلغ رسم الدفع؟",
    answer:
      "دورك يعمل على توفير خدمة التوصيل حسب المحافظات المتاحة. فيك تشوف المحافظات المشمولة ورسوم التوصيل الخاصة بكل محافظة من خلال خيارات الطلب، قبل تأكيده.",
  },
  {
    question: "كيف أتعلم قواعد اللعبة بسرعة بدون قراءة كتيبات طويلة؟",
    answer:
      "كل لعبة معها تعليمات تساعدك تفهم طريقة اللعب وتبدأ بسرعة. وإذا احتجت مساعدة إضافية، فيك تتواصل مع فريق دورك ليساعدك ويوضحلك القواعد.",
  },
  {
    question: "ما هي سياسة الحفاظ على القطع وماذا لو فقدت قطعة؟",
    answer:
      "من المهم تحافظ على جميع قطع اللعبة ومحتويات البوكس خلال فترة الاستئجار. وإذا فقدت قطعة أو صار أي ضرر، تواصل مع فريق دورك حتى يساعدك بمعرفة الإجراء المناسب حسب الحالة.",
  },
  {
    question: "هل أحتاج لإنشاء حساب قبل تصفح الألعاب؟",
    answer:
      "لا، فيك تتصفح الألعاب وتكتشف مجموعتنا وتشوف تفاصيل الألعاب بدون إنشاء حساب. إنشاء الحساب بيكون مطلوباً عند استخدام الخدمات التي تحتاج بياناتك لإتمام الطلب.",
  },
];

const MOBILE_VISIBLE = 4;

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);

  return (
    <section
      id="faq"
      dir="rtl"
      className="w-full scroll-mt-24 px-4 py-8 sm:px-5 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[980px]">
        {/* Section Heading */}
        <div className="mb-7 text-center sm:mb-8">
          <div className="mb-2 flex items-center justify-center gap-2.5">
            {/* المثلث البرتقالي */}
            <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 shrink-0">
              <path d="M10 1 L10 11 L2 6 Z" fill="#F47929" />
            </svg>
            <h2 className="text-xl font-extrabold text-[#121f3b] sm:text-2xl lg:text-[28px]">
              الأسئلة الشائعة والسياسات
            </h2>
            {/* شرطتا // البنفسجيتان */}
            <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 shrink-0">
              <path d="M8 3 L4 15" stroke="#6D4092" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M15 3 L11 15" stroke="#6D4092" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>

          <p className="text-xs font-medium leading-6 text-[#7a869a] sm:text-sm">
            كل ما تحتاج معرفته عن دورك، الألعاب، والتوصيل قبل ما تبدأ تجربتك
          </p>
        </div>

        {/* FAQ Items */}
        <div className="flex flex-col gap-2.5 sm:gap-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            // في الموبايل نعرض 4 أسئلة فقط حتى الضغط على «عرض المزيد»
            const hiddenOnMobile = !showAll && index >= MOBILE_VISIBLE;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border-[1.5px] transition-all duration-300 sm:border-2 ${
                  hiddenOnMobile ? "hidden md:block" : ""
                } ${
                  isOpen
                    ? "border-[#121f3b] bg-[#fff8f4] shadow-[3px_3px_0_#f47929] sm:shadow-[0_3px_0_#f47929]"
                    : "border-[#121f3b] bg-white shadow-[3px_3px_0_#121f3b] sm:shadow-[0_2px_0_#121f3b]"
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex(isOpen ? -1 : index)
                  }
                  aria-expanded={isOpen}
                  className="flex min-h-[48px] w-full items-center justify-between gap-4 px-4 py-3 text-right sm:min-h-[52px] sm:px-5"
                >
                  <span className="text-[12px] font-bold leading-6 text-[#121f3b] sm:text-sm">
                    {faq.question}
                  </span>

                  <span
                    className={`flex size-[30px] shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                      isOpen
                        ? "border-[#f47929] bg-[#f47929] text-white"
                        : "border-[#121f3b] bg-white text-[#121f3b]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus size={16} strokeWidth={2} />
                    ) : (
                      <Plus size={16} strokeWidth={2} />
                    )}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-4 text-[11px] font-medium leading-7 text-[#596579] sm:px-5 sm:pb-5 sm:text-xs sm:leading-8">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* عرض المزيد (موبايل) — أسفل اليمين */}
        {!showAll && faqs.length > MOBILE_VISIBLE && (
          <div className="mt-4 flex justify-start md:hidden">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-1 text-sm font-black text-orange"
            >
              عرض المزيد
              <ArrowLeft size={16} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default FAQSection;
