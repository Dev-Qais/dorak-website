
import {
  Building2,
  CalendarDays,
  Users,
  MessageCircle,
} from "lucide-react";

import Button from "../../../components/ui/Button";

function B2BSection() {
  return (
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
          <div className="inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-sm font-bold text-white">
            <Building2 size={16} />
            <span>B2B</span>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-bold leading-relaxed text-navy sm:text-3xl lg:text-4xl">
              دورك أكبر مع فريقك!
            </h2>

            <p className="max-w-2xl text-base leading-8 text-navy/75 sm:text-lg">
              بدك تجهيز فعالية مميزة أو اشتراك مستمر لمقهى أو مدرسة؟
              خلّي فريق دورك يهتم بالتفاصيل، وإنت استمتع بالتجربة.
            </p>
          </div>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
            <div className="flex items-center gap-2 text-sm font-semibold text-navy">
              <CalendarDays size={19} className="shrink-0 text-orange" />
              تجهيز فعاليات
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold text-navy">
              <Users size={19} className="shrink-0 text-orange" />
              اشتراكات للمقاهي والمدارس
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold text-navy">
              <Building2 size={19} className="shrink-0 text-orange" />
              حلول تناسب احتياجك
            </div>
          </div>
        </div>

        {/* Left Actions */}
        <div className="flex min-w-0 w-full flex-col items-stretch gap-4">
          <Button
            variant="secondary"
            size="lg"
            className="w-full whitespace-normal text-center leading-relaxed"
          >
            اطلب تجهيز فعالية أو اشتراك
          </Button>

          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 text-sm font-bold text-navy transition-colors hover:text-orange"
          >
            <MessageCircle size={18} />
            تواصل معنا عبر واتساب
          </a>
        </div>
      </div>
    </section>
  );
}

export default B2BSection;
