import { useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";

function CatalogHero({ query = "", onSearch }) {
  const [searchValue, setSearchValue] = useState(query);

  function handleSubmit(event) {
    event.preventDefault();
    onSearch?.(searchValue.trim());
  }

  return (
    <section
      dir="rtl"
      lang="ar"
      aria-labelledby="catalog-hero-title"
      className="
        relative isolate mx-auto grid min-h-[227px] w-full
        max-w-[988px] grid-cols-[644px_300px]
        items-center gap-[22px] overflow-hidden
        rounded-[20px] border-2 border-navy
        bg-cream px-[22px] py-6
        shadow-[4px_4px_0_#121F3B]
        max-lg:grid-cols-[1fr_0.8fr]
        max-sm:min-h-[144px] max-sm:grid-cols-1
        max-sm:gap-0 max-sm:rounded-[14px]
        max-sm:px-3 max-sm:py-2.5
      "
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-repeat"
        style={{
          backgroundImage: "url('/assets/catalog/catalog-pattern.svg')",
          backgroundSize: "auto",
        }}
      />

      {/* Text Content */}
      <div
        className="
        relative z-10 flex min-w-0 flex-col items-start
        max-sm:items-center
      "
      >
        <nav
          aria-label="مسار التنقل"
          className="
            mb-2.5 flex items-center gap-2
            text-xs font-medium text-muted
            max-sm:mb-1.5 max-sm:w-full
            max-sm:justify-start max-sm:text-[9px]
          "
        >
          <Link to="/" className="transition-colors hover:text-orange">
            الرئيسية
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="font-semibold text-navy">
            الكتالوج
          </span>
        </nav>

        <div className="mb-4 w-full max-sm:mb-2">
          <div className="w-full">
            <div className="flex w-full items-center gap-2.5 max-sm:gap-1.5">
              <img
                src="/assets/catalog/hero-triangle.svg"
                alt=""
                aria-hidden="true"
                className="h-[17px] w-[14px] shrink-0 max-sm:h-3 max-sm:w-2.5"
              />

              <h1
                id="catalog-hero-title"
                className="
    w-full flex-1 text-right
    text-[28px] font-bold leading-[1.4] text-navy
    max-sm:text-[14px] max-sm:leading-[1.3]
  "
              >
                تصفّح الباقات والألعاب
              </h1>
            </div>

            <span
              aria-hidden="true"
              className="mt-1.5 block h-[5px] w-[140px] rounded-full bg-yellow max-sm:mt-1 max-sm:h-[3px] max-sm:w-[90px]"
            />
          </div>

          <p
            className="
            mt-1.5 max-w-[650px] text-[14px]
            leading-[1.7] text-muted
            max-sm:hidden
          "
          >
            استأجر باقة من 3 ألعاب سهرة لأسبوع كامل، أو اختر لعبة استراتيجية
            كبيرة بالإيجار أو الشراء المباشر.
          </p>
        </div>

        {/* Search */}
        <form
          onSubmit={handleSubmit}
          role="search"
          className="
            flex h-[46px] w-full max-w-[500px]
            items-center gap-3 rounded-[12px]
            border border-border-warm bg-white px-4
            focus-within:border-orange
            max-sm:h-[34px] max-sm:max-w-none
            max-sm:gap-2 max-sm:rounded-[8px]
            max-sm:px-2.5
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
              text-start text-sm text-navy
              outline-none placeholder:text-muted
              max-sm:text-[10px]
            "
          />

          <button
            type="submit"
            aria-label="بحث"
            className="
              flex size-8 shrink-0 items-center
              justify-center rounded-lg text-navy
              transition-colors hover:bg-cream
              focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-orange
              max-sm:size-6
            "
          >
            <Search size={20} aria-hidden="true" className="max-sm:size-3.5" />
          </button>
        </form>
      </div>

      {/* Hero Artwork */}
      <div
        aria-hidden="true"
        className="
          relative z-10 flex h-full min-w-0
          translate-x-19 items-center justify-center
          max-sm:hidden
        "
      >
        <img
          src="/assets/catalog/catalog-hero-art.png"
          alt=""
          className="block h-[175px] w-[300px] object-contain"
        />
      </div>
    </section>
  );
}

export default CatalogHero;
