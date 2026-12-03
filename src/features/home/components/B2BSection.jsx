import { useState } from "react";
import { Building2, CalendarDays, Users, MessageCircle } from "lucide-react";

import Button from "../../../components/ui/Button";
import B2BModal from "./B2BModal";

function B2BSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="w-full bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        <div
          dir="rtl"
          className="
            mx-auto grid w-full max-w-[1180px]
            grid-cols-1 gap-8
            rounded-3xl border-2 border-navy
            bg-cream p-6
            shadow-[8px_8px_0px_#121f3b]
            sm:p-8
            lg:grid-cols-[minmax(0,1fr)_320px]
            lg:items-center lg:gap-12 lg:p-10
          "
        >
          {/* Right Content */}
          <div className="min-w-0 space-y-5 text-right">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-navy bg-[#FFC233] px-4 py-2 text-sm font-bold text-navy">
              <Building2 size={16} />
              <span>برامج الشركات و الفعاليات. B2B</span>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-bold leading-relaxed text-navy sm:text-3xl lg:text-4xl">
                دورك أكبر مع فريقك!
              </h2>

              <p className="max-w-2xl text-base leading-8 text-navy/75 sm:text-lg">
                بدك تجهيز فعالية مميزة أو اشتراك مستمر لمقهى أو مدرسة؟ خلّي فريق
                دورك يهتم بالتفاصيل، وإنت استمتع بالتجربة.
              </p>
            </div>

            <div className="flex items-center text-xs gap-3 pt-1 sm:flex-row sm:flex-wrap">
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
              className="w-full whitespace-normal text-center leading-relaxed bg-purple text-white hover:bg-purple/90 sm:whitespace-nowrap"
            >
              اطلب تجهيز فعالية أو اشتراك
            </Button>

            <a
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-sm font-bold text-purple transition-colors hover:text-orange"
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
