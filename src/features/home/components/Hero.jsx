import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, Truck, Wallet } from "lucide-react";

import HeroScene from "./HeroScene";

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
        className="relative mx-auto flex max-w-[1360px] flex-col-reverse items-center gap-6 px-4 pt-6 pb-12 md:px-8 lg:flex-row lg:gap-10 lg:px-10 lg:py-12"
      >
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
          <h1 className="text-[clamp(2.4rem,3.9vw,4.2rem)] font-bold leading-[1.4] text-navy">
            سهرتك الجاية
            <span className="my-2 inline-flex md:max-xl:flex md:max-xl:w-fit -rotate-1 items-center rounded-xl border-2 border-navy bg-[#ffc233] px-4 py-1 text-purple shadow-[4px_4px_0_var(--color-navy)]">
              <span className="rotate-1">بوكس ألعاب كامل</span>
            </span>
            <span className="block">بأقل من سعر لعبة!</span>
          </h1>

          <p className="mt-7 max-w-[620px] text-base font-medium leading-8 text-gray-600 md:text-lg lg:text-base">
            استأجر باقة من 3 ألعاب طاولة لأسبوع كامل مع دليل فيديو QR، أو جرّب
            ألعابنا الاستراتيجية وتملكها بعد التجربة.
          </p>

          {/* Actions */}
          <div className="mt-10 flex w-full flex-wrap items-center gap-4">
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

          {/* Benefits */}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-bold text-gray-600">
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
