import { useState } from "react";
import { CaretLeft, CaretRight, Package } from "@phosphor-icons/react";

function ProductGallery({ images = [], name = "", isAvailable = true }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const hasImages = images.length > 0;
  const total = images.length;

  function goTo(nextIndex) {
    if (total === 0) return;
    setActiveIndex((nextIndex + total) % total);
  }

  return (
    <section dir="rtl" className="space-y-3">
      <div className="relative flex h-[300px] w-full items-center justify-center overflow-hidden rounded-[20px] border-[1.5px] border-[#121F3B] bg-[#FFF8F4] shadow-[3px_3px_0_#121F3B] sm:h-[420px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-repeat opacity-20"
          style={{
            backgroundImage: "url('/assets/catalog/catalog-pattern.svg')",
            backgroundSize: "320px",
          }}
        />

        {hasImages ? (
          <img
            src={images[activeIndex]}
            alt={name}
            className={`relative z-10 max-h-[250px] rounded-xl border-[1.5px] border-[#121F3B] bg-white object-contain shadow-[3px_3px_0_#121F3B] sm:max-h-[350px] ${
              isAvailable ? "" : "opacity-60 grayscale-[35%]"
            }`}
          />
        ) : (
          <div className="relative z-10 flex size-[160px] items-center justify-center rounded-xl border-[1.5px] border-[#121F3B] bg-white text-[#94A3B8]">
            <Package size={48} weight="bold" />
          </div>
        )}

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="الصورة التالية"
              className="absolute right-3 top-1/2 z-20 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-[#121F3B] bg-white text-[#121F3B] shadow-[-2px_2px_0_#121F3B] transition-colors hover:bg-[#FFF2EB]"
            >
              <CaretRight size={16} weight="bold" />
            </button>

            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="الصورة السابقة"
              className="absolute left-3 top-1/2 z-20 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-[#121F3B] bg-white text-[#121F3B] shadow-[-2px_2px_0_#121F3B] transition-colors hover:bg-[#FFF2EB]"
            >
              <CaretLeft size={16} weight="bold" />
            </button>

            <span className="absolute bottom-3 left-3 z-20 rounded-full border border-[#121F3B] bg-white px-2.5 py-1 font-english text-[11px] font-bold text-[#121F3B]">
              {activeIndex + 1}/{total}
            </span>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="flex flex-wrap items-center gap-2">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`عرض الصورة ${index + 1}`}
              aria-current={index === activeIndex}
              className={`size-[62px] overflow-hidden rounded-xl border-[1.5px] bg-white transition-all ${
                index === activeIndex
                  ? "border-[#F47929] shadow-[-2px_2px_0_#F47929]"
                  : "border-[#121F3B]/30 hover:border-[#121F3B]"
              }`}
            >
              <img
                src={image}
                alt=""
                className="size-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductGallery;
