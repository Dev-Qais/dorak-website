import { useEffect, useState } from "react";
import { X, Check } from "lucide-react";

const PRODUCT_TYPES = [
  { id: "all", label: "الكل", countKey: "all", color: "text-orange" },
  { id: "bundle", label: "باقات", countKey: "bundle", color: "text-yellow" },
  {
    id: "strategy",
    label: "ألعاب استراتيجية",
    countKey: "strategy",
    color: "text-purple",
  },
];

const PLAYER_OPTIONS = [
  { id: "2", label: "2 لاعبين" },
  { id: "3-4", label: "3-4 لاعبين" },
  { id: "5+", label: "+5 لاعبين" },
];

const AGE_OPTIONS = [
  { id: 6, label: "+6" },
  { id: 8, label: "+8" },
  { id: 10, label: "+10" },
  { id: 12, label: "+12" },
];

const DEFAULT_SORT_OPTIONS = [
  { id: "available", label: "المتاح أولاً" },
  { id: "price_asc", label: "الأقل سعراً" },
  { id: "price_desc", label: "الأعلى سعراً" },
];

const DEFAULT_FILTERS = {
  availableOnly: false,
  productType: "all",
  categoryId: null,
  players: null,
  age: null,
};

function FilterChip({ selected, children, onClick, color }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`
        flex min-h-8 items-center justify-center gap-1
        rounded-[9px] border px-3 py-1.5
        text-[11px] transition-all
        ${
          selected
            ? "border-navy bg-white font-bold text-navy shadow-[-2px_2px_0_#121F3B]"
            : "border-border-warm bg-white font-medium text-navy hover:bg-cream"
        }
      `}
    >
      {color && <span className={`font-bold ${color}`}>#</span>}
      {children}
    </button>
  );
}

function FilterSection({ title, children }) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-[12px] font-bold text-navy">{title}</h3>
      {children}
    </section>
  );
}

function FilterSheetOverlay({
  isOpen,
  onClose,
  filters,
  onApply,
  categories = [],
  counts = {},
  isLoadingCategories = false,
  resultsCount,
  sortBy = "available",
  sortOptions = DEFAULT_SORT_OPTIONS,
}) {
  const [draftFilters, setDraftFilters] = useState({
    ...DEFAULT_FILTERS,
    ...filters,
  });

  const [draftSortBy, setDraftSortBy] = useState(sortBy);

  useEffect(() => {
    if (isOpen) {
      setDraftFilters({
        ...DEFAULT_FILTERS,
        ...filters,
      });
      setDraftSortBy(sortBy);
    }
  }, [isOpen, filters, sortBy]);

  useEffect(() => {
    if (!isOpen) return;

    function handleEscape(event) {
      if (event.key === "Escape") onClose?.();
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function updateFilter(key, value) {
    setDraftFilters((previous) => ({
      ...previous,
      [key]: value,
    }));
  }

  function clearFilters() {
    setDraftFilters({ ...DEFAULT_FILTERS });
    setDraftSortBy(sortOptions[0]?.id ?? "available");
  }

  function handleApply() {
    onApply?.(draftFilters, draftSortBy);
    onClose?.();
  }

  return (
    <div
      dir="rtl"
      className="
        fixed inset-0 z-50 flex items-end justify-center
        bg-navy/40 p-2
        sm:items-center
      "
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="filter-sheet-title"
        className="
          flex max-h-[92dvh] w-full max-w-[430px]
          flex-col overflow-hidden rounded-[16px]
          border-[1.5px] border-navy bg-page
          shadow-[-3px_3px_0_#121F3B]
        "
      >
        {/* Header */}
        <header className="relative flex shrink-0 items-center justify-between px-4 pb-2 pt-3">
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1.5 h-[3px] w-10 -translate-x-1/2 rounded-full bg-[#C9C3BF]"
          />

          <h2
            id="filter-sheet-title"
            className="pt-2 text-[16px] font-bold text-navy"
          >
            تصفية الكتالوج
          </h2>

          <button
            type="button"
            onClick={clearFilters}
            className="pt-2 text-[11px] font-bold text-orange hover:underline"
          >
            مسح الكل
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق الفلاتر"
            className="absolute left-3 top-3 hidden size-7 items-center justify-center rounded-full text-navy hover:bg-cream sm:flex"
          >
            <X size={17} />
          </button>
        </header>

        {/* Filter Content */}
        <div className="flex-1 space-y-3 overflow-y-auto px-4 pb-3 pt-1">
          {/* Product Type */}
          <FilterSection title="التصنيف">
            <div className="flex flex-wrap gap-2">
              {PRODUCT_TYPES.map((item) => (
                <FilterChip
                  key={item.id}
                  selected={draftFilters.productType === item.id}
                  color={item.id === "all" ? item.color : undefined}
                  onClick={() => updateFilter("productType", item.id)}
                >
                  {item.label}
                  {typeof counts[item.countKey] === "number" && (
                    <span className="text-[10px]">
                      ({counts[item.countKey]})
                    </span>
                  )}
                </FilterChip>
              ))}
            </div>

            {isLoadingCategories ? (
              <div className="flex flex-wrap gap-2">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="h-8 w-20 animate-pulse rounded-lg bg-cream"
                  />
                ))}
              </div>
            ) : (
              categories.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <FilterChip
                      key={category.id}
                      selected={draftFilters.categoryId === category.id}
                      onClick={() =>
                        updateFilter(
                          "categoryId",
                          draftFilters.categoryId === category.id
                            ? null
                            : category.id,
                        )
                      }
                    >
                      {category.name}
                      {typeof counts.byCategory?.[category.id] === "number" && (
                        <span className="text-[10px]">
                          ({counts.byCategory[category.id]})
                        </span>
                      )}
                    </FilterChip>
                  ))}
                </div>
              )
            )}
          </FilterSection>

          {/* Players */}
          <FilterSection title="عدد اللاعبين">
            <div className="flex flex-wrap gap-2">
              {PLAYER_OPTIONS.map((option) => (
                <FilterChip
                  key={option.id}
                  selected={draftFilters.players === option.id}
                  onClick={() =>
                    updateFilter(
                      "players",
                      draftFilters.players === option.id ? null : option.id,
                    )
                  }
                >
                  {option.label}
                </FilterChip>
              ))}
            </div>
          </FilterSection>

          {/* Age */}
          <FilterSection title="العمر المناسب">
            <div className="flex flex-wrap gap-2">
              {AGE_OPTIONS.map((option) => (
                <FilterChip
                  key={option.id}
                  selected={draftFilters.age === option.id}
                  onClick={() =>
                    updateFilter(
                      "age",
                      draftFilters.age === option.id ? null : option.id,
                    )
                  }
                >
                  {option.label}
                </FilterChip>
              ))}
            </div>
          </FilterSection>

          {/* Sorting */}
          <FilterSection title="الترتيب">
            <div className="flex flex-col gap-1.5">
              {sortOptions.map((option) => {
                const selected = draftSortBy === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setDraftSortBy(option.id)}
                    className={`
                      flex min-h-9 w-full items-center
                      justify-between rounded-[9px] border
                      px-3 text-[11px] transition-all
                      ${
                        selected
                          ? "border-navy bg-cream font-bold text-navy shadow-[-2px_2px_0_#121F3B]"
                          : "border-border-warm bg-white text-navy hover:bg-cream"
                      }
                    `}
                  >
                    <span>{option.label}</span>

                    <span
                      className={`
                        flex size-3 items-center justify-center
                        rounded-full border
                        ${selected ? "border-orange" : "border-[#64748B]"}
                      `}
                    >
                      {selected && (
                        <span className="size-1.5 rounded-full bg-orange" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </FilterSection>
        </div>

        {/* Footer */}
        <footer className="shrink-0 border-t border-border-warm bg-page px-4 py-3">
          <button
            type="button"
            onClick={handleApply}
            className="
              flex h-10 w-full items-center justify-center
              gap-2 rounded-[9px] border-[1.5px]
              border-navy bg-orange text-[12px]
              font-bold text-white
              shadow-[-2px_2px_0_#121F3B]
              transition-transform hover:-translate-y-0.5
              active:translate-y-0
            "
          >
            عرض النتائج
            {typeof resultsCount === "number" && <span>({resultsCount})</span>}
          </button>
        </footer>
      </div>
    </div>
  );
}

export default FilterSheetOverlay;
