import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, Truck, Wallet } from "lucide-react";

import HeroScene from "./HeroScene";

// شرطتان كرتونيتان صغيرتان (//) بجانب الشارة
function MotionDashes({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`pointer-events-none absolute size-6 ${className}`}
    >
      <path d="M8 4 L4 12" stroke="#121F3B" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M15 4 L11 12" stroke="#121F3B" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        backgroundColor: "#fffbf8",
        backgroundImage:
          "radial-gradient(circle, rgba(18, 31, 59, 0.09) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <div
        dir="ltr"
        className="relative mx-auto flex max-w-[1360px] flex-col-reverse items-center gap-4 px-4 pt-6 pb-8 md:gap-6 md:px-8 md:pb-12 lg:flex-row lg:gap-10 lg:px-10 lg:py-12"
      >
        {/* الموبايل فقط: الأزرار وعلامات الصح أسفل صندوق الألعاب مباشرة
            (أول عنصر في DOM لأن الحاوية flex-col-reverse) */}
        <div dir="rtl" className="w-full md:hidden">
          <div className="grid grid-cols-2 gap-2.5">
            <Link
              to="/catalog?type=bundle"
              className="inline-flex h-12 items-center justify-center gap-1.5 rounded-xl border-2 border-navy bg-orange px-2 text-sm font-bold !text-white shadow-[2px_2px_0_#121F3B] transition-colors active:bg-orange-active"
            >
              تصفح الباقات
              <ArrowLeft size={16} />
            </Link>

            <a
              href="#how-it-works"
              className="inline-flex h-12 items-center justify-center rounded-xl border-2 border-navy bg-white px-2 text-sm font-bold text-navy shadow-[2px_2px_0_#121F3B] transition-colors active:bg-cream"
            >
              كيف تعمل دورك؟
            </a>
          </div>

          <div className="mt-3 flex items-center justify-center gap-2.5 text-xs font-bold text-gray-600">
            <span className="flex items-center gap-1">
              <Check size={14} className="text-orange" />
              دفع عند الاستلام
            </span>
            <span className="text-border-warm">|</span>
            <span className="flex items-center gap-1">
              <Check size={14} className="text-orange" />
              قطع كاملة
            </span>
          </div>
        </div>

        {/* Left: 3D Visual */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ containerType: "inline-size" }}
          className="relative flex aspect-[343/280] w-full max-w-[600px] min-w-0 flex-1 items-center justify-center lg:aspect-auto lg:h-[500px]"
        >
          <HeroScene />
        </motion.div>

        {/* Right: Content */}
        <motion.div
          dir="rtl"
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex w-full min-w-0 flex-1 flex-col items-start text-right"
        >
          <h1 className="text-[32px] font-bold leading-[1.45] text-navy md:text-[clamp(2.4rem,3.9vw,4.2rem)] md:leading-[1.4]">
            <span className="block md:inline">سهرتك الجاية</span>

            {/* شارة الموبايل بالمقاسات الدقيقة */}
            <span className="relative my-2 block w-fit md:hidden">
             <span className="my-2 inline-flex rotate-[1.5deg] items-center justify-center rounded-[10px] border-[1.5px] border-[#121F3B] bg-[#ffc233] px-3 py-1 text-[#6D4092] shadow-[-2px_4px_0_#121F3B] md:px-4">
              <span>بوكس ألعاب كامل</span>
            </span>
              <MotionDashes className="-left-5 -top-4" />
            </span>

            {/* شارة الديسكتوب */}
            <span className="my-2 hidden -rotate-1 items-center rounded-xl border-2 border-navy bg-[#ffc233] px-4 py-1 text-purple shadow-[4px_4px_0_var(--color-navy)] md:inline-flex md:max-xl:flex md:max-xl:w-fit">
              <span className="rotate-1">بوكس ألعاب كامل</span>
            </span>

            <span className="block">بأقل من سعر لعبة!</span>
          </h1>

          {/* نص فرعي مختصر للموبايل */}
          <p className="mt-3 text-sm font-medium leading-7 text-gray-600 md:hidden mb-5">
            استأجر باقة 3 ألعاب لأسبوع مع دليل QR، أو جرّب ألعابنا الاستراتيجية
            وتملّكها بعد التجربة.
          </p>

          {/* النص الكامل للديسكتوب */}
          <p className="mt-7 hidden max-w-[620px] text-base font-medium leading-8 text-gray-600 md:block md:text-lg lg:text-base">
            استأجر باقة من 3 ألعاب طاولة لأسبوع كامل مع دليل فيديو QR، أو جرّب
            ألعابنا الاستراتيجية وتملكها بعد التجربة.
          </p>

          {/* Actions (ديسكتوب) */}
          <div className="mt-10 hidden w-full flex-wrap items-center gap-4 md:flex">
            <Link
              to="/catalog"
              className="inline-flex items-center justify-center gap-3 rounded-xl border-2 border-navy bg-orange px-7 py-3.5 font-bold text-white transition-colors hover:bg-orange-active"
            >
              تصفح الكتالوج
              <ArrowLeft size={20} />
            </Link>

            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-xl border-2 border-navy bg-white px-7 py-3.5 font-bold text-navy transition-colors hover:bg-cream"
            >
              كيف تعمل دورك؟
            </a>
          </div>

          {/* Benefits (ديسكتوب) */}
          <div className="mt-5 hidden flex-wrap items-center gap-x-5 gap-y-3 text-sm font-bold text-gray-600 md:flex">
            <span className="flex items-center gap-2">
              <Check size={17} className="text-orange" />
              توصيل لكل المحافظات
              <Truck size={17} className="text-orange" />
            </span>

            <span className="hidden text-border-warm sm:inline">|</span>

            <span className="flex items-center gap-2">
              <Check size={17} className="text-orange" />
              دفع عند الاستلام
              <Wallet size={17} className="text-orange" />
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
