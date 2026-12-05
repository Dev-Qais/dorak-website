/**
 * شريط تبويبات معاينة ألعاب الباقة (C-03_Product_Details):
 * يُعرض بعرض كامل فوق شبكة العمودين، حتى يبدأ إطار المعرض (يمين)
 * وبطاقة الحجز (يسار) على نفس الخط الأفقي تماماً بلا هوامش ثابتة.
 * يُستخدم للباقات فقط (product.type === "bundle") وعند وجود أكثر من لعبة.
 */
function BundleGameTabs({ entries = [], activeIndex = 0, onChange, className = "" }) {
  if (entries.length <= 1) return null;

  return (
    <div
      dir="rtl"
      className={`flex flex-wrap items-center gap-2 ${className}`}
    >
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
  );
}

export default BundleGameTabs;
