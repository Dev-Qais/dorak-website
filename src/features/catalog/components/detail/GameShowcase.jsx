import { CaretLeft, CaretRight, Clock, Package, Sparkle, Stack, User, Users } from "@phosphor-icons/react";

const CHIP = "inline-flex items-center gap-1.5 rounded-xl border-[1.5px] border-[#EAD7C9] bg-[#FFF9F5] px-3 py-1.5 text-[12px] font-bold text-black";

/**
 * عرض اللعبة أعلى صفحة التفاصيل (C-03_Product_Details):
 * - الباقة: سطر "معاينة ألعاب الباقة:" + أزرار مرقّمة بأسماء الألعاب، وأسهم وعدّاد على الصورة.
 * - اللعبة الاستراتيجية: الصورة لحالها بلا أزرار ولا أسهم.
 * المصغّرات وشرائح المواصفات خارج بوردر الكرت.
 */
function GameShowcase({ product, entries = [], activeIndex = 0, onChange }) {
  const total = entries.length;
  const active = entries[activeIndex];
  const isBundle = product.type === "bundle";
  const hasTabs = isBundle && total > 1;

  function goTo(nextIndex) {
    if (total === 0) return;
    onChange?.((nextIndex + total) % total);
  }

  const playersLabel =
    product.playersMin === product.playersMax
      ? `${product.playersMin} لاعبين`
      : `${product.playersMin}-${product.playersMax} لاعبين`;

  return (
    <div dir="rtl">
      {/* معاينة ألعاب الباقة — للباقات فقط */}
      {hasTabs && (
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="text-[13px] font-extrabold text-[#121F3B]">
            معاينة ألعاب الباقة:
          </span>

          {entries.map((entry, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={entry.key}
                type="button"
                onClick={() => onChange?.(index)}
                aria-pressed={isActive}
                className={`rounded-xl border-[1.5px] px-3 py-1.5 text-[12px] font-bold transition-all ${
                  isActive
                    ? "border-[#121F3B] bg-[#121F3B] text-white shadow-[-2px_2px_0_#F47929]"
                    : "border-[#EAD7C9] bg-[#FFF9F5] text-black hover:border-[#F47929]"
                }`}
              >
                {index + 1}. {entry.label}
              </button>
            );
          })}
        </div>
      )}

      {/* الكرت الكبير */}
      <section className="relative flex h-[300px] w-full items-center justify-center overflow-hidden rounded-[20px] border-[1.5px] border-[#121F3B] bg-[#FFF8F4] shadow-[3px_3px_0_#121F3B] sm:h-[420px]">
        {/* النقشة من أعلى الكرت حتى منتصفه تماماً */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-1/2 bg-repeat opacity-25"
          style={{
            backgroundImage: "url('/assets/catalog/catalog-pattern.svg')",
            backgroundSize: "300px",
          }}
        />

        {active?.image ? (
          <img
            src={active.image}
            alt={active.name}
            className={`relative z-10 max-h-[240px] rounded-xl border-[1.5px] border-[#121F3B] bg-white object-contain shadow-[3px_3px_0_#121F3B] sm:max-h-[340px] ${
              product.available ? "" : "opacity-60 grayscale-[35%]"
            }`}
          />
        ) : (
          <div className="relative z-10 flex size-[150px] items-center justify-center rounded-xl border-[1.5px] border-[#121F3B] bg-white text-[#94A3B8]">
            <Package size={44} weight="bold" />
          </div>
        )}

        <span
          className={`absolute top-3 right-3 z-20 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
            isBundle ? "bg-[#FFC233] text-[#121F3B]" : "bg-[#6D4092] text-white"
          }`}
        >
          {isBundle ? (
            <>
              <Stack size={13} weight="bold" />
              <span>باقة {total} ألعاب</span>
            </>
          ) : (
            <>
              <Sparkle size={13} weight="bold" />
              <span>لعبة استراتيجية</span>
            </>
          )}
        </span>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="التالي"
              className="absolute right-3 top-1/2 z-20 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-[#EAD7C9] bg-[#FFF9F5] text-[#121F3B] transition-colors hover:border-[#F47929]"
            >
              <CaretRight size={16} weight="bold" />
            </button>

            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="السابق"
              className="absolute left-3 top-1/2 z-20 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-[#EAD7C9] bg-[#FFF9F5] text-[#121F3B] transition-colors hover:border-[#F47929]"
            >
              <CaretLeft size={16} weight="bold" />
            </button>

            <span className="absolute bottom-3 left-3 z-20 rounded-full border-[1.5px] border-[#EAD7C9] bg-[#FFF9F5] px-2.5 py-1 text-[11px] font-bold text-black">
              {activeIndex + 1}/{total}
            </span>
          </>
        )}
      </section>

      {/* المصغّرات — خارج بوردر الكرت */}
      {total > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {entries.map((entry, index) => (
            <button
              key={`thumb-${entry.key}`}
              type="button"
              onClick={() => onChange?.(index)}
              aria-label={`عرض ${entry.label}`}
              className={`h-[60px] w-[88px] overflow-hidden rounded-[10px] border-[1.5px] bg-white transition-all ${
                index === activeIndex
                  ? "border-[#F47929] shadow-[-2px_2px_0_#F47929]"
                  : "border-[#EAD7C9] hover:border-[#121F3B]"
              }`}
            >
              {entry.image ? (
                <img src={entry.image} alt="" className="size-full object-cover" />
              ) : (
                <span className="flex size-full items-center justify-center text-[#94A3B8]">
                  <Package size={18} weight="bold" />
                </span>
              )}
            </button>
          ))}
        </div>
      )}

      {/* شرائح المواصفات — خارج البوردر */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className={CHIP}>
          <Users size={14} weight="bold" className="text-[#F47929]" />
          {playersLabel}
        </span>

        {product.playTime > 0 && (
          <span className={CHIP}>
            <Clock size={14} weight="bold" className="text-[#F47929]" />
            {product.playTime} دقيقة
          </span>
        )}

        <span className={CHIP}>
          <User size={14} weight="bold" className="text-[#F47929]" />
          +{product.ageMin} سنة
        </span>
      </div>
    </div>
  );
}

export default GameShowcase;
