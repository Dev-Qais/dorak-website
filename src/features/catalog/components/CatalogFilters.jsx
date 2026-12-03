import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const PRODUCT_TYPES = [
  { id: "all", label: "الكل", countKey: "all", hashColor: "text-[#F47929]" },
  { id: "bundle", label: "باقات 3 ألعاب", countKey: "bundle", hashColor: "text-[#F59E0B]" },
  { id: "strategy", label: "ألعاب استراتيجية", countKey: "strategy", hashColor: "text-[#8B5CF6]" },
];

const PLAYER_OPTIONS = [
  { id: "3-4", label: "3–4 لاعبين" },
  { id: "5+", label: "+5 لاعبين" },
  { id: "2", label: "2 لاعبين" },
];

const AGE_OPTIONS = [
  { id: 6, label: "+6" },
  { id: 8, label: "+8" },
  { id: 10, label: "+10" },
  { id: 12, label: "+12" },
];

function CatalogFilters({
  filters,
  onChange,
  categories = [],
  isLoadingCategories = false,
  counts = {},
}) {
  const [openSections, setOpenSections] = useState({
    productType: true,
    category: true,
    players: true,
    age: true,
  });

  function updateFilter(key, value) {
    onChange?.({
      ...filters,
      [key]: value,
    });
  }

  function toggleSection(sectionKey) {
    setOpenSections((prev) => ({
      ...prev,
      [sectionKey]: !prev[sectionKey],
    }));
  }

  return (
    <aside
      dir="rtl"
      aria-label="تصفية المنتجات"
      className="w-full rounded-[20px] border-[1.5px] border-[#121F3B] bg-white p-4"
    >
      {/* 1. بطاقة متاح الآن فقط */}
      <div className="flex items-center justify-between rounded-xl border border-[#F2E3D9] bg-[#FFF8F4] px-4 py-3">
        <span className="text-[15px] font-bold text-[#121F3B]">
          متاح الآن فقط
        </span>

        <button
          type="button"
          dir="ltr"
          role="switch"
          aria-checked={filters.availableOnly}
          aria-label="متاح الآن فقط"
          onClick={() => updateFilter("availableOnly", !filters.availableOnly)}
          className={`relative inline-flex h-[24px] w-[44px] shrink-0 cursor-pointer items-center rounded-full border-[1.5px] border-[#121F3B] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47929] ${
            filters.availableOnly ? "bg-[#F47929]" : "bg-[#E5D4C8]"
          }`}
        >
          <span
            className={`pointer-events-none block size-[17px] rounded-full bg-white shadow-xs transition-transform duration-200 ${
              filters.availableOnly ? "translate-x-[21px]" : "translate-x-[2px]"
            }`}
          />
        </button>
      </div>

      {/* 2. قسم نوع المنتج */}
      <div className="mt-4">
        <button
          type="button"
          onClick={() => toggleSection("productType")}
          aria-expanded={openSections.productType}
          className="flex w-full items-center justify-between py-1 text-right"
        >
          <span className="text-[15px] font-bold text-[#121F3B]">
            نوع المنتج
          </span>
          {openSections.productType ? (
            <ChevronUp size={18} className="text-[#121F3B]" />
          ) : (
            <ChevronDown size={18} className="text-[#121F3B]" />
          )}
        </button>

        {openSections.productType && (
          <ul className="mt-2.5 space-y-1.5">
            {PRODUCT_TYPES.map((item) => {
              const isSelected = filters.productType === item.id;
              const itemCount = counts[item.countKey];

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => updateFilter("productType", item.id)}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-all ${
                      isSelected
                        ? "border-[1.5px] border-[#121F3B] bg-white font-bold text-[#121F3B] shadow-[-2px_3px_0_#121F3B]"
                        : "border border-transparent font-semibold text-[#47546A] hover:bg-[#FFF8F4]"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className={`font-bold ${item.hashColor}`}>#</span>
                      <span>{item.label}</span>
                    </span>

                    {typeof itemCount === "number" && (
                      <span
                        className={`text-xs ${
                          isSelected
                            ? "font-bold text-[#121F3B]"
                            : "font-semibold text-[#94A3B8]"
                        }`}
                      >
                        {itemCount}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <hr className="my-4 border-[#EFE6E0]" />

      {/* 3. قسم التصنيفات (ديناميكي من GET /categories) */}
      <div>
        <button
          type="button"
          onClick={() => toggleSection("category")}
          aria-expanded={openSections.category}
          className="flex w-full items-center justify-between py-1 text-right"
        >
          <span className="text-[15px] font-bold text-[#121F3B]">
            التصنيفات
          </span>
          {openSections.category ? (
            <ChevronUp size={18} className="text-[#121F3B]" />
          ) : (
            <ChevronDown size={18} className="text-[#121F3B]" />
          )}
        </button>

        {openSections.category && (
          <ul className="mt-2.5 space-y-1.5">
            {isLoadingCategories ? (
              Array.from({ length: 4 }).map((_, index) => (
                <li
                  key={index}
                  className="h-9 animate-pulse rounded-xl bg-[#FFF8F4]"
                />
              ))
            ) : categories.length === 0 ? (
              <li className="px-3 py-2 text-xs text-[#94A3B8]">
                لا توجد تصنيفات متاحة حالياً
              </li>
            ) : (
              categories.map((cat) => {
                const isSelected = filters.categoryId === cat.id;
                const catCount = counts.byCategory?.[cat.id];

                return (
                  <li key={cat.id}>
                    <button
                      type="button"
                      onClick={() =>
                        updateFilter("categoryId", isSelected ? null : cat.id)
                      }
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-all ${
                        isSelected
                          ? "border-[1.5px] border-[#121F3B] bg-white font-bold text-[#121F3B] shadow-[-2px_3px_0_#121F3B]"
                          : "border border-transparent font-semibold text-[#47546A] hover:bg-[#FFF8F4]"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className={`font-bold ${
                            isSelected ? "text-[#F47929]" : "text-[#94A3B8]"
                          }`}
                        >
                          #
                        </span>
                        <span>{cat.name}</span>
                      </span>

                      {typeof catCount === "number" && (
                        <span
                          className={`text-xs ${
                            isSelected
                              ? "font-bold text-[#121F3B]"
                              : "font-semibold text-[#94A3B8]"
                          }`}
                        >
                          {catCount}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        )}
      </div>

      <hr className="my-4 border-[#EFE6E0]" />

      {/* 4. قسم عدد اللاعبين */}
      <div>
        <button
          type="button"
          onClick={() => toggleSection("players")}
          aria-expanded={openSections.players}
          className="flex w-full items-center justify-between py-1 text-right"
        >
          <span className="text-[15px] font-bold text-[#121F3B]">
            عدد اللاعبين
          </span>
          {openSections.players ? (
            <ChevronUp size={18} className="text-[#121F3B]" />
          ) : (
            <ChevronDown size={18} className="text-[#121F3B]" />
          )}
        </button>

        {openSections.players && (
          <div className="mt-3 flex flex-wrap gap-2">
            {PLAYER_OPTIONS.map((option) => {
              const isSelected = filters.players === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() =>
                    updateFilter("players", isSelected ? null : option.id)
                  }
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold text-[#121F3B] transition-all ${
                    isSelected
                      ? "border-[1.5px] border-[#121F3B] bg-[#FFF2EB] shadow-[-2px_2px_0_#121F3B]"
                      : "border border-[#EAE0D8] bg-white hover:border-[#121F3B]/40 hover:bg-[#FFF8F4]"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <hr className="my-4 border-[#EFE6E0]" />

      {/* 5. قسم العمر المناسب */}
      <div>
        <button
          type="button"
          onClick={() => toggleSection("age")}
          aria-expanded={openSections.age}
          className="flex w-full items-center justify-between py-1 text-right"
        >
          <span className="text-[15px] font-bold text-[#121F3B]">
            العمر المناسب
          </span>
          {openSections.age ? (
            <ChevronUp size={18} className="text-[#121F3B]" />
          ) : (
            <ChevronDown size={18} className="text-[#121F3B]" />
          )}
        </button>

        {openSections.age && (
          <div className="mt-3 flex flex-wrap gap-2">
            {AGE_OPTIONS.map((option) => {
              const isSelected = filters.age === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() =>
                    updateFilter("age", isSelected ? null : option.id)
                  }
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold text-[#121F3B] transition-all ${
                    isSelected
                      ? "border-[1.5px] border-[#121F3B] bg-[#FFF2EB] shadow-[-2px_2px_0_#121F3B]"
                      : "border border-[#EAE0D8] bg-white hover:border-[#121F3B]/40 hover:bg-[#FFF8F4]"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
}

export default CatalogFilters;