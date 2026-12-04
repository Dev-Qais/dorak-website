
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useCatalogSearch } from "../../hooks/catalog/useCatalogSearch";
import searchIcon from "../../assets/icons/search.svg";

const suggestions = ["باقة سهرة العائلة", "كاتان", "للاعبَين"];

function HeaderSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const searchRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchValue.trim());
    }, 300);

    return () => clearTimeout(timer);
  }, [searchValue]);

  const {
    data: searchData,
    isFetching,
    isError,
  } = useCatalogSearch(debouncedSearch);

  const searchResults = searchData?.items || [];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const submitSearch = (value) => {
    const query = value.trim();

    setIsOpen(false);

    navigate(
      query ? `/catalog?q=${encodeURIComponent(query)}` : "/catalog",
    );
  };

  const openProduct = (slug) => {
    if (!slug) return;

    setIsOpen(false);
    setSearchValue("");
    setDebouncedSearch("");

    navigate(`/catalog/${slug}`);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    submitSearch(searchValue);
  };

  const isWaitingForDebounce =
    searchValue.trim() !== debouncedSearch;

  
return (
  <div ref={searchRef} className="relative">
    <button
      type="button"
      onClick={() => setIsOpen((current) => !current)}
      aria-label={isOpen ? "إغلاق البحث" : "فتح البحث"}
      aria-expanded={isOpen}
      className={`flex size-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 ${
        isOpen
          ? "border-orange bg-cream"
          : "border-navy/80 bg-white hover:border-orange hover:bg-cream"
      }`}
    >
      <img src={searchIcon} alt="" className="size-[19px]" />
    </button>

    {isOpen && (
      <div className="fixed inset-x-0 top-[73px] z-[80] w-full border-y border-navy/10 bg-white shadow-xl shadow-navy/10">
        <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-10">
          <form
            dir="rtl"
            onSubmit={handleSubmit}
            className="flex items-center gap-3 rounded-xl border border-navy/30 px-4 py-3 transition-colors focus-within:border-orange"
          >
            <img src={searchIcon} alt="" className="size-5 opacity-60" />

            <input
              type="search"
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="ابحث عن لعبة أو باقة..."
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent text-right text-sm text-navy outline-none placeholder:text-gray-600"
            />

            {searchValue && (
              <button
                type="button"
                onClick={() => {
                  setSearchValue("");
                  setDebouncedSearch("");
                }}
                aria-label="مسح البحث"
                className="text-xl text-navy"
              >
                ×
              </button>
            )}
          </form>

          {searchValue.trim() ? (
            <div
              dir="rtl"
              className="mt-4 overflow-hidden rounded-xl border border-navy/10"
            >
              {isWaitingForDebounce || (isFetching && !searchData) ? (
                <p className="px-4 py-6 text-center text-sm text-gray-500">
                  جاري البحث...
                </p>
              ) : isError ? (
                <p className="px-4 py-6 text-center text-sm text-red-500">
                  حدث خطأ أثناء البحث. حاول مرة أخرى.
                </p>
              ) : searchResults.length > 0 ? (
                <div className="max-h-64 overflow-y-auto">
                  {searchResults.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => openProduct(product.slug)}
                      className="flex w-full items-center gap-3 border-b border-navy/5 px-4 py-3 text-right transition-colors last:border-b-0 hover:bg-cream"
                    >
                      <div className="size-12 shrink-0 overflow-hidden rounded-lg bg-cream">
                        {product.cover ? (
                          <img
                            src={product.cover}
                            alt={product.name}
                            className="size-full object-cover"
                          />
                        ) : (
                          <div className="flex size-full items-center justify-center text-xs font-bold text-navy">
                            {product.name?.charAt(0)}
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-navy">
                          {product.name}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {product.type === "bundle"
                            ? "باقة ألعاب"
                            : "لعبة استراتيجية"}
                        </p>
                      </div>

                      <span className="text-xs text-orange">
                        عرض المنتج
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="px-4 py-6 text-center text-sm text-gray-500">
                  ما لقينا نتائج مطابقة لبحثك.
                </p>
              )}
            </div>
          ) : (
            <div
              dir="rtl"
              className="mt-5 flex flex-wrap items-center gap-3 text-sm"
            >
              <span className="font-bold text-gray-600">اقتراحات:</span>

              {suggestions.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => submitSearch(item)}
                  className="rounded-full border border-navy/15 px-5 py-2 text-navy transition-colors hover:border-orange hover:text-orange"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    )}
  </div>
);

}

export default HeaderSearch;
