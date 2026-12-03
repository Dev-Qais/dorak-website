import { RotateCcw, SearchX } from "lucide-react";

function CatalogEmptyState({ onReset }) {
  return (
    <div
      dir="rtl"
      className="flex flex-col items-center justify-center rounded-[20px] border-[1.5px] border-[#121F3B] bg-white px-6 py-14 text-center shadow-[3px_3px_0_#121F3B]"
    >
      <div className="flex size-14 items-center justify-center rounded-2xl border-[1.5px] border-[#121F3B] bg-[#FFF2EB] text-[#F47929]">
        <SearchX size={28} />
      </div>

      <h3 className="mt-4 text-lg font-extrabold text-[#121F3B]">
        ما لقينا ألعاب تطابق بحثك
      </h3>

      <p className="mt-1.5 max-w-md text-sm text-[#64748B]">
        جرّب تعديل كلمات البحث أو إزالة بعض الفلاتر المحددة لعرض جميع الباقات
        والألعاب المتوفرة.
      </p>

      <button
        type="button"
        onClick={onReset}
        className="mt-5 inline-flex items-center gap-2 rounded-xl border-[1.5px] border-[#121F3B] bg-[#F47929] px-5 py-2.5 text-sm font-bold text-white shadow-[-2px_2px_0_#121F3B] transition-colors hover:bg-[#e06819]"
      >
        <RotateCcw size={16} />
        <span>إعادة ضبط الفلاتر</span>
      </button>
    </div>
  );
}

export default CatalogEmptyState;