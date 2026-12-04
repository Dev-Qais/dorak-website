import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const PRODUCT_TYPES = [
  { id: "all", label: "الكل", countKey: "all", color: "text-orange" },
  {
    id: "bundle",
    label: "باقات 3 ألعاب",
    countKey: "bundle",
    color: "text-yellow",
  },
  {
    id: "strategy",
    label: "ألعاب استراتيجية",
    countKey: "strategy",
    color: "text-purple",
  },
];

const PLAYER_OPTIONS = [
  { id: "5+", label: "+5 لاعبين" },
  { id: "3-4", label: "3-4 لاعبين" },
  { id: "2", label: "2 لاعبين" },
];

const AGE_OPTIONS = [
  { id: 12, label: "+12" },
  { id: 10, label: "+10" },
  { id: 8, label: "+8" },
  { id: 6, label: "+6" },
];

function SectionHeader({ title, isOpen, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      className="flex w-full items-center justify-between"
    >
      <span className="text-sm font-bold leading-[22px] text-navy">
        {title}
      </span>

      {isOpen ? (
        <ChevronUp size={17} strokeWidth={2} className="text-navy" />
      ) : (
        <ChevronDown size={17} strokeWidth={2} className="text-navy" />
      )}
    </button>
  );
}

function FilterOption({ label, count, selected, onClick, color }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex h-10 w-full items-center justify-between rounded-[10px] px-3.5 transition-all ${
        selected
          ? "border-[1.5px] border-navy bg-white font-bold text-navy shadow-[-2px_3px_0_#121f3b]"
          : "border border-transparent text-gray-600 hover:bg-cream"
      }`}
    >
      <span className="flex items-center gap-1.5 text-sm">
        {color && <span className={`font-bold ${color}`}>#</span>}
        <span className="font-bold">{label}</span>
      </span>

      {typeof count === "number" && (
        <span
          className={`text-xs ${
            selected ? "font-bold text-navy" : "text-gray-600"
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );
}

function FilterChips({ options, value, onChange }) {
  return (
    <div className="flex w-full flex-wrap justify-start gap-2">
      {options.map((option) => {
        const selected = value === option.id;

        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(selected ? null : option.id)}
            className={`flex h-9 items-center justify-center rounded-[10px] border px-3 text-xs transition-all ${
              selected
                ? "border-navy bg-cream font-bold text-navy shadow-[-2px_2px_0_#121f3b]"
                : "border-border-warm bg-white text-navy hover:bg-cream"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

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

  function renderSectionHeader(title, sectionKey) {
    return (
      <SectionHeader
        title={title}
        sectionKey={sectionKey}
        isOpen={openSections[sectionKey]}
        onToggle={() => toggleSection(sectionKey)}
      />
    );
  }

  return (
    <aside
      dir="rtl"
      aria-label="تصفية المنتجات"
      className="flex w-full flex-col gap-[18px] rounded-2xl border-[1.5px] border-navy bg-page p-5"
    >
      {/* Availability */}
      <div className="flex w-full items-center justify-between rounded-xl border border-border-warm bg-page px-3.5 py-3">
        <span className="text-sm font-bold text-navy">متاح الآن فقط</span>
        <button
          type="button"
          role="switch"
          aria-checked={filters.availableOnly}
          aria-label="متاح الآن فقط"
          onClick={() => updateFilter("availableOnly", !filters.availableOnly)}
          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors ${
            filters.availableOnly
              ? "border-orange bg-orange"
              : "border-border-warm bg-[#e5d4c8]"
          }`}
        >
          <span
            className={`size-[17px] rounded-full bg-white shadow-sm transition-transform ${
              filters.availableOnly ? "translate-x-0" : "-translate-x-[21px]"
            }`}
          />
        </button>
      </div>

      {/* Product Type */}
      <section className="flex flex-col gap-1.5">
        {renderSectionHeader("نوع المنتج", "productType")}

        {openSections.productType && (
          <div className="flex flex-col">
            {PRODUCT_TYPES.map((item) => (
              <FilterOption
                key={item.id}
                label={item.label}
                count={counts[item.countKey]}
                selected={filters.productType === item.id}
                color={item.color}
                onClick={() => updateFilter("productType", item.id)}
              />
            ))}
          </div>
        )}
      </section>

      <div className="h-px w-full bg-border-warm" />

      {/* Categories */}
      <section className="flex flex-col gap-1.5">
        {renderSectionHeader("التصنيفات", "category")}

        {openSections.category && (
          <div className="flex flex-col">
            {isLoadingCategories ? (
              Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="h-10 animate-pulse rounded-xl bg-cream"
                />
              ))
            ) : categories.length === 0 ? (
              <p className="px-3 py-3 text-xs text-gray-600">
                لا توجد تصنيفات متاحة حالياً
              </p>
            ) : (
              categories.map((cat) => (
                <FilterOption
                  key={cat.id}
                  label={cat.name}
                  count={counts.byCategory?.[cat.id]}
                  selected={filters.categoryId === cat.id}
                  onClick={() =>
                    updateFilter(
                      "categoryId",
                      filters.categoryId === cat.id ? null : cat.id,
                    )
                  }
                  color="text-gray-600"
                />
              ))
            )}
          </div>
        )}
      </section>

      <div className="h-px w-full bg-border-warm" />

      {/* Players */}
      <section className="flex flex-col gap-2.5">
        {renderSectionHeader("عدد اللاعبين", "players")}

        {openSections.players && (
          <FilterChips
            options={PLAYER_OPTIONS}
            value={filters.players}
            onChange={(value) => updateFilter("players", value)}
          />
        )}
      </section>

      <div className="h-px w-full bg-border-warm" />

      {/* Age */}
      <section className="flex flex-col gap-2.5">
        {renderSectionHeader("العمر المناسب", "age")}

        {openSections.age && (
          <FilterChips
            options={AGE_OPTIONS}
            value={filters.age}
            onChange={(value) => updateFilter("age", value)}
          />
        )}
      </section>
    </aside>
  );
}

export default CatalogFilters;
