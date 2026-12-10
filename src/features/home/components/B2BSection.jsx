import { useState } from "react";
import { Building2, CalendarDays, Users, MessageCircle, ArrowLeft } from "lucide-react";

import Button from "../../../components/ui/Button";
import B2BModal from "./B2BModal";

function B2BSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="w-full bg-white px-4 py-8 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        <div
          dir="rtl"
          className="
            mx-auto grid w-full max-w-[1180px]
            grid-cols-1 gap-5
            rounded-[20px] border-2 border-[#121F3B]
            bg-white p-5
            shadow-[3px_3px_0_#121F3B]
            md:gap-8 md:rounded-3xl md:border-2 md:bg-cream md:p-8
            md:shadow-[8px_8px_0px_#121f3b]
            lg:grid-cols-[minmax(0,1fr)_320px]
            lg:items-center lg:gap-12 lg:p-10
          "
        >
          {/* Right Content */}
          <div className="min-w-0 space-y-4 text-right md:space-y-5">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-navy bg-[#FBBF24] px-3 py-1.5 text-xs font-bold text-navy md:bg-[#FFC233] md:px-4 md:py-2 md:text-sm">
              <Building2 size={15} />
              <span>برامج الشركات والفعاليات B2B</span>
            </div>

            <div className="space-y-3">
              {/* عنوان الموبايل */}
              <h2 className="text-xl font-black leading-relaxed text-navy md:hidden">
                تجهيز فعاليات الشركات واشتراكات المقاهي
              </h2>

              <h2 className="hidden text-2xl font-bold leading-relaxed text-navy sm:text-3xl md:block lg:text-4xl">
                دورك أكبر مع فريقك!
              </h2>

              <p className="max-w-2xl text-sm leading-7 text-navy/75 md:text-lg md:leading-8">
                بدك تجهيز فعالية مميزة أو اشتراك مستمر لمقهى أو مدرسة؟ خلّي فريق
                دورك يهتم بالتفاصيل، وإنت استمتع بالتجربة.
              </p>
            </div>

            <div className="hidden items-center text-xs gap-3 pt-1 md:flex md:flex-row md:flex-wrap">
              <div className="flex items-center gap-2 text-sm font-semibold text-navy">
                <CalendarDays size={19} className="shrink-0 text-orange" />
                تبديل مستمر شهرياً
              </div>

              <div className="flex items-center gap-2 text-sm font-semibold text-navy">
                <Users size={19} className="shrink-0 text-orange" />
                شروحات فيديو جاهزة
              </div>

              <div className="flex items-center gap-2 text-sm font-semibold text-navy">
                <Building2 size={19} className="shrink-0 text-orange" />
                خصم للمجموعات والفعاليات
              </div>
            </div>
          </div>

          {/* Left Actions */}
          <div className="flex min-w-0 w-full flex-col items-stretch gap-4">
            <Button
              variant="secondary"
              size="lg"
              onClick={() => setIsModalOpen(true)}
              className="w-full gap-2 whitespace-normal text-center leading-relaxed bg-purple text-white hover:bg-purple/90 sm:whitespace-nowrap max-md:!h-[44px] max-md:!py-2.5 max-md:!text-base max-md:border-[1.5px] max-md:border-[#121F3B] max-md:shadow-[3px_3px_0_#121F3B]"
            >
              اطلب تجهيز فعالية أو اشتراك
              <ArrowLeft size={18} className="md:hidden" />
            </Button>

            <a
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center justify-center gap-2 text-sm font-bold text-purple transition-colors hover:text-orange md:inline-flex"
            >
              <MessageCircle size={18} />
              تواصل معنا عبر واتساب
            </a>
          </div>
        </div>
      </section>

      <B2BModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}

export default B2BSection;
