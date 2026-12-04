import { ArrowDown, Sparkles, PartyPopper } from "lucide-react";

function EventsHero() {
  const scrollToForm = () => {
    document.getElementById("events-form")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      dir="rtl"
      className="relative isolate overflow-hidden bg-[#121f3b] px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-[#6d4092]/30 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 size-96 rounded-full bg-[#f47929]/20 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-2 text-sm font-bold text-[#ffc233] backdrop-blur-md">
            <Sparkles size={16} />
            <span>تجارب دورك الاستثنائية</span>
          </div>

          <h1 className="text-4xl leading-[1.4] font-black text-white sm:text-5xl md:text-6xl lg:text-7xl">
            سهرتك الجاية؟
            <span className="mt-2 block text-[#ffc233]">خليها على دورك!</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/65 sm:text-lg sm:leading-9">
            من سهرات الأصدقاء إلى الفعاليات الكبيرة، ومن المقاهي إلى المدارس...
            نحنا منجهّزلك تجربة ألعاب مختلفة، مليانة حماس وذكريات حلوة.
          </p>

          <button
            type="button"
            onClick={scrollToForm}
            className="group mt-10 inline-flex items-center gap-3 rounded-2xl bg-[#f47929] px-8 py-4 font-extrabold text-white shadow-[0_8px_30px_rgba(244,121,41,0.25)] transition duration-300 hover:-translate-y-1 hover:bg-[#ff8b3e] hover:shadow-[0_12px_35px_rgba(244,121,41,0.35)]"
          >
            <PartyPopper size={20} />
            <span>خلينا نجهّز تجربتك</span>
            <ArrowDown
              size={18}
              className="transition-transform group-hover:translate-y-1"
            />
          </button>

          <div className="mt-16 flex items-center gap-3 text-xs font-semibold tracking-wider text-white/35 sm:mt-20">
            <span className="h-px w-10 bg-white/20" />
            <span>LET THE FUN BEGIN</span>
            <span className="h-px w-10 bg-white/20" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default EventsHero;
