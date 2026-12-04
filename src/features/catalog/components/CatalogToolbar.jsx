import { useEffect, useRef, useState } from "react";
import { ArrowUpDown, Check, ChevronDown } from "lucide-react";

const SORT_OPTIONS = [
  { id: "available", label: "المتاح أولاً" },
  { id: "price_asc", label: "الأقل سعراً" },
  { id: "price_desc", label: "الأعلى سعراً" },
];

function CatalogToolbar({ shownCount, totalCount, sortBy, onSortChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const activeOption =
    SORT_OPTIONS.find((opt) => opt.id === sortBy) || SORT_OPTIONS[0];

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      dir="rtl"
      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EFE6E0] bg-white px-4 py-3"
    >
      {/* عداد المنتجات */}
      <p className="text-sm font-semibold text-[#47546A]">
        عرض{" "}
        <span className="font-bold text-[#121F3B]">{shownCount}</span> من أصل{" "}
        <span className="font-bold text-[#121F3B]">{totalCount}</span> منتج
      </p>

      {/* قائمة الترتيب المنسدلة */}
      <div ref={dropdownRef} className="relative">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          className="flex items-center gap-2 rounded-xl border-[1.5px] border-[#121F3B] bg-white px-3.5 py-2 text-xs font-bold text-[#121F3B] shadow-[-2px_2px_0_#121F3B] transition-colors hover:bg-[#FFF8F4]"
        >
          <ArrowUpDown size={14} className="text-[#F47929]" />
          <span className="text-[#64748B]">ترتيب حسب:</span>
          <span>{activeOption.label}</span>
          <ChevronDown
            size={15}
            className={`transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <ul
            role="listbox"
            className="absolute left-0 z-30 mt-2 w-48 overflow-hidden rounded-xl border-[1.5px] border-[#121F3B] bg-white py-1 shadow-[-3px_3px_0_#121F3B]"
          >
            {SORT_OPTIONS.map((option) => {
              const isSelected = option.id === sortBy;

              return (
                <li key={option.id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onSortChange?.(option.id);
                      setIsOpen(false);
                    }}
                    className={`flex w-full items-center justify-between px-3.5 py-2.5 text-right text-xs transition-colors ${
                      isSelected
                        ? "bg-[#FFF2EB] font-bold text-[#121F3B]"
                        : "font-semibold text-[#47546A] hover:bg-[#FFF8F4]"
                    }`}
                  >
                    <span>{option.label}</span>
                    {isSelected && (
                      <Check size={14} className="text-[#F47929]" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

export default CatalogToolbar;