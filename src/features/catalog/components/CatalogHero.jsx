import { useState } from "react";
import { Search } from "lucide-react";

function CatalogHero({ onSearch }) {
  const [searchValue, setSearchValue] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const query = searchValue.trim();

    if (query) {
      onSearch?.(query);
    }
  }

  return (
    <section
      dir="rtl"
      lang="ar"
      aria-labelledby="catalog-hero-title"
      className="
        relative isolate mx-auto grid
        min-h-[227px] w-full max-w-[988px]
        grid-cols-[1.35fr_0.9fr] items-center gap-4
        overflow-hidden rounded-[20px]
        border-2 border-[#121F3B] bg-[#FFF2EB]
        px-8 py-6 shadow-[4px_4px_0_#121F3B]
        max-sm:min-h-[144px]
        max-sm:grid-cols-[1fr_0.8fr]
        max-sm:px-[18px] max-sm:py-3
      "
    >
      {/* 1. طبقة النقشة على كامل خلفية البانر */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.12]"
        style={{
          backgroundImage: "url('public/assets/catalog/catalog-pattern.svg')",
          backgroundRepeat: "repeat",
          backgroundSize: "180px",
        }}
      />

      {/* 2. تدرّج ناعم خلف النص لزيادة وضوح القراءة */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-l from-[#FFF2EB]/90 via-[#FFF2EB]/55 to-transparent"
      />

      {/* 3. عمود النص والبحث */}
      <div className="relative z-10 flex min-w-0 flex-col items-start">
        {/* Breadcrumb */}
        <nav
          aria-label="مسار التنقل"
          className="
            mb-2.5 flex items-center gap-2
            text-xs font-medium text-[#47546A]
            max-sm:mb-1.5 max-sm:text-[10px]
          "
        >
          <a href="/" className="transition-colors hover:text-[#F47929]">
            الرئيسية
          </a>

          <span aria-hidden="true">/</span>

          <span aria-current="page" className="font-semibold text-[#121F3B]">
            الكتالوج
          </span>
        </nav>

        {/* العنوان مع المثلث البرتقالي والوصف */}
        <div className="mb-4 max-sm:mb-2">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="
                inline-block size-0 shrink-0
                border-y-[7px] border-r-[11px]
                border-y-transparent border-r-[#F47929]
                max-sm:border-y-[5px] max-sm:border-r-[8px]
              "
            />

            <h1
              id="catalog-hero-title"
              className="
                text-[28px] font-bold leading-[1.4]
                text-[#121F3B]
                max-sm:text-[18px] max-sm:leading-[1.3]
              "
            >
              تصفّح الباقات والألعاب
            </h1>
          </div>

          <p
            className="
              mt-1.5 max-w-[440px]
              text-[14px] leading-[1.7] text-[#47546A]
              max-sm:hidden
            "
          >
            استأجر باقة من 3 ألعاب سهرة لأسبوع كامل، أو اختر لعبة
            استراتيجية كبيرة بالإيجار أو الشراء المباشر.
          </p>
        </div>

        {/* شريط البحث */}
        <form
          onSubmit={handleSubmit}
          role="search"
          className="
            flex h-[46px] w-full max-w-[460px]
            items-center gap-3 rounded-[12px]
            border border-[#121F3B]/20 bg-white
            px-4 shadow-xs
            focus-within:border-[#F47929]
            focus-within:ring-2 focus-within:ring-[#F47929]/20
            max-sm:h-[42px] max-sm:max-w-none
            max-sm:gap-2 max-sm:px-3
          "
        >
          <input
            type="search"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            placeholder="ابحث عن باقة أو لعبة..."
            aria-label="ابحث عن باقة أو لعبة"
            className="
              min-w-0 flex-1 bg-transparent
              text-right text-sm text-[#121F3B]
              outline-none placeholder:text-[#94A3B8]
              max-sm:text-xs
            "
          />

          <button
            type="submit"
            aria-label="بحث"
            className="
              flex size-8 shrink-0 items-center justify-center
              rounded-lg text-[#121F3B]
              transition-colors hover:bg-[#FFF2EB]
              focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-[#F47929]
            "
          >
            <Search size={20} aria-hidden="true" />
          </button>
        </form>
      </div>

      {/* 4. رسمة الألعاب ثلاثية الأبعاد */}
      <div
        aria-hidden="true"
        className="
          relative z-10 flex h-full min-w-0
          items-center justify-center
        "
      >
        <img
          src="public/assets/catalog/catalog-hero-art.png"
          alt=""
          className="
            block max-h-[205px] w-full
            max-w-[360px] object-contain
            max-sm:max-h-[125px]
          "
        />
      </div>
    </section>
  );
}

export default CatalogHero;