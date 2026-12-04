import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AlertTriangle, RotateCcw, SlidersHorizontal } from "lucide-react";

import CatalogHero from "../components/CatalogHero";
import CatalogFilters from "../components/CatalogFilters";
import CatalogToolbar from "../components/CatalogToolbar";
import FilterSheetOverlay from "../components/FilterSheetOverlay";
import ProductSection from "../components/ProductSection";
import CatalogEmptyState from "../components/CatalogEmptyState";

import { useCatalogCategories } from "../../../hooks/catalog/useCatalogCategories";
import { useCatalogProducts } from "../../../hooks/catalog/useCatalogProducts";

const PRODUCT_TYPES = [
  { id: "strategy", label: "استراتيجية", countKey: "strategy" },
  { id: "bundle", label: "باقات", countKey: "bundle" },
  { id: "all", label: "الكل", countKey: "all" },
];

const DEFAULT_SORT = "available";

const INITIAL_LOCAL_FILTERS = {
  availableOnly: false,
  categoryId: null,
  players: null,
  age: null,
};

const INITIAL_FILTERS = {
  ...INITIAL_LOCAL_FILTERS,
  productType: "all",
};

function matchesPlayers(product, players) {
  if (!players) return true;

  if (players === "2") {
    return product.playersMin <= 2 && product.playersMax >= 2;
  }

  if (players === "3-4") {
    return product.playersMin <= 4 && product.playersMax >= 3;
  }

  if (players === "5+") {
    return product.playersMax >= 5;
  }

  return true;
}

function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [localFilters, setLocalFilters] = useState(INITIAL_LOCAL_FILTERS);
  const [sortBy, setSortBy] = useState(DEFAULT_SORT);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const [draftFilters, setDraftFilters] = useState(INITIAL_FILTERS);
  const [draftSortBy, setDraftSortBy] = useState(DEFAULT_SORT);

  const query = searchParams.get("q")?.trim() || "";
  const typeParam = searchParams.get("type");

  const productType = ["all", "bundle", "strategy"].includes(typeParam)
    ? typeParam
    : "all";

  const { data: rawCategories = [], isLoading: isLoadingCategories } =
    useCatalogCategories();

  const categories = useMemo(
    () =>
      rawCategories.map((category) => ({
        ...category,
        id: category.slug || category.id,
      })),
    [rawCategories],
  );

  // تجهيز معاملات الفلترة التي يدعمها الـ API.
  const apiParams = useMemo(
    () => ({
      page: 1,
      limit: 100,
      productType,
      categorySlug: localFilters.categoryId || "",
      age: localFilters.age,
      availableOnly: localFilters.availableOnly,
      q: query,
      sortBy: sortBy === "available" ? "newest" : sortBy,
    }),
    [localFilters, productType, query, sortBy],
  );

  const {
    data: productsResponse,
    isLoading: isLoadingProducts,
    isError: isProductsError,
    error: productsError,
    refetch: refetchProducts,
    isFetching: isFetchingProducts,
  } = useCatalogProducts(apiParams);

  const products = productsResponse?.items ?? [];
  const totalCount = productsResponse?.total ?? 0;

  const updateUrlFilters = useCallback(
    (next) => {
      const nextQuery = next.q !== undefined ? next.q.trim() : query;
      const nextType =
        next.productType !== undefined ? next.productType : productType;

      const params = new URLSearchParams();

      if (nextQuery) params.set("q", nextQuery);

      if (nextType && nextType !== "all") {
        params.set("type", nextType);
      }

      setSearchParams(params, { replace: true });
    },
    [productType, query, setSearchParams],
  );

  const filters = useMemo(
    () => ({ ...localFilters, q: query, productType }),
    [localFilters, productType, query],
  );

  const handleFiltersChange = useCallback(
    (next) => {
      const { q: nextQuery, productType: nextType, ...rest } = next;

      setLocalFilters(rest);
      updateUrlFilters({ q: nextQuery, productType: nextType });
    },
    [updateUrlFilters],
  );

  // الأعداد محسوبة من النتائج التي أعادها طلب البحث الحالي.
  const counts = useMemo(() => {
    const byCategory = {};

    products.forEach((product) => {
      const key = product.categorySlug || product.categoryId;

      if (key) {
        byCategory[key] = (byCategory[key] || 0) + 1;
      }
    });

    return {
      all: totalCount,
      bundle: products.filter((product) => product.type === "bundle").length,
      strategy: products.filter((product) => product.type === "strategy")
        .length,
      byCategory,
    };
  }, [products, totalCount]);

  // فلتر اللاعبين محلياً لأن خيارات الواجهة نطاقات.
  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) =>
      matchesPlayers(product, localFilters.players),
    );

    if (sortBy === "available") {
      return [...filtered].sort((a, b) => {
        if (a.available !== b.available) {
          return a.available ? -1 : 1;
        }

        return String(a.name).localeCompare(String(b.name), "ar");
      });
    }

    return filtered;
  }, [products, localFilters.players, sortBy]);

  const bundleProducts = useMemo(
    () => visibleProducts.filter((item) => item.type === "bundle"),
    [visibleProducts],
  );

  const strategyProducts = useMemo(
    () => visibleProducts.filter((item) => item.type === "strategy"),
    [visibleProducts],
  );

  const handleResetFilters = useCallback(() => {
    setLocalFilters(INITIAL_LOCAL_FILTERS);
    setSortBy(DEFAULT_SORT);
    setSearchParams(new URLSearchParams(), { replace: true });
  }, [setSearchParams]);

  const handleMobileTypeChange = (type) => {
    updateUrlFilters({ productType: type });
  };

  const handleAvailabilityChange = () => {
    setLocalFilters((prev) => ({
      ...prev,
      availableOnly: !prev.availableOnly,
    }));
  };

  const openMobileFilters = () => {
    setDraftFilters({ ...filters });
    setDraftSortBy(sortBy);
    setIsMobileFiltersOpen(true);
  };

  const applyMobileFilters = (nextFilters, nextSortBy) => {
    const {
      productType: nextProductType,
      availableOnly,
      categoryId,
      players,
      age,
    } = nextFilters;

    setLocalFilters({
      availableOnly,
      categoryId,
      players,
      age,
    });

    setSortBy(nextSortBy);

    if (nextProductType !== productType) {
      updateUrlFilters({ productType: nextProductType });
    }
  };

  useEffect(() => {
    if (query) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [query]);

  useEffect(() => {
    if (!isMobileFiltersOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileFiltersOpen]);

  return (
    <main
      dir="rtl"
      className="mx-auto w-full max-w-[1320px] px-4 pt-5 pb-16 sm:px-6 sm:pt-8 lg:px-8"
    >
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[270px_1fr]">
        {/* Desktop Filters */}
        <div className="hidden lg:block">
          <CatalogFilters
            filters={filters}
            onChange={handleFiltersChange}
            categories={categories}
            isLoadingCategories={isLoadingCategories}
            counts={counts}
          />
        </div>

        <div className="min-w-0 space-y-5 sm:space-y-6">
          <CatalogHero
            key={query}
            query={query}
            onSearch={(value) => updateUrlFilters({ q: value })}
          />

          {/* Mobile Type Tabs */}
          <div className="grid grid-cols-3 gap-2 lg:hidden">
            {PRODUCT_TYPES.map((item) => {
              const selected = productType === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleMobileTypeChange(item.id)}
                  className={`flex h-[38px] items-center justify-center gap-1 rounded-[10px] border-[1.5px] px-2 text-[13px] transition-colors ${
                    selected
                      ? "border-navy bg-navy text-white"
                      : "border-navy bg-white text-navy"
                  }`}
                >
                  <span className="font-bold">{item.label}</span>
                  <span className="font-english">
                    ({counts[item.countKey] ?? 0})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile Quick Controls */}
          <div className="flex items-center justify-between gap-3 lg:hidden">
            <div className="flex items-center gap-2">
              <button
                type="button"
                role="switch"
                aria-checked={localFilters.availableOnly}
                aria-label="متاح الآن"
                onClick={handleAvailabilityChange}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors ${
                  localFilters.availableOnly
                    ? "border-orange bg-orange"
                    : "border-border-warm bg-[#E5D4C8]"
                }`}
              >
                <span
                  className={`size-[17px] rounded-full bg-white shadow-sm transition-transform ${
                    localFilters.availableOnly
                      ? "translate-x-0"
                      : "-translate-x-[21px]"
                  }`}
                />
              </button>

              <span className="text-[13px] font-bold text-navy">متاح الآن</span>
            </div>

            <button
              type="button"
              onClick={openMobileFilters}
              className="inline-flex h-[38px] items-center gap-2 rounded-[10px] border-[1.5px] border-navy bg-white px-3 text-[13px] font-bold text-navy transition-colors hover:bg-cream"
            >
              <span>تصفية وترتيب</span>
              <SlidersHorizontal size={16} />
            </button>
          </div>

          {/* Desktop Toolbar */}
          <div className="hidden lg:block">
            <CatalogToolbar
              shownCount={visibleProducts.length}
              totalCount={totalCount}
              sortBy={sortBy}
              onSortChange={setSortBy}
            />
          </div>

          {/* Products */}
          {isProductsError ? (
            <div className="flex flex-col items-center justify-center rounded-[20px] border-[1.5px] border-navy bg-white px-6 py-14 text-center shadow-[3px_3px_0_#121F3B]">
              <div className="flex size-14 items-center justify-center rounded-2xl border-[1.5px] border-navy bg-[#FEF2F2] text-[#DC2626]">
                <AlertTriangle size={28} />
              </div>

              <h3 className="mt-4 text-lg font-extrabold text-navy">
                تعذّر تحميل الكتالوج
              </h3>

              <p className="mt-1.5 max-w-md text-sm text-gray-600">
                {productsError?.response?.data?.message ||
                  "تحقّق من اتصالك بالإنترنت ثم أعد المحاولة."}
              </p>

              <button
                type="button"
                onClick={() => refetchProducts()}
                disabled={isFetchingProducts}
                className="mt-5 inline-flex items-center gap-2 rounded-xl border-[1.5px] border-navy bg-orange px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-orange-active disabled:cursor-not-allowed disabled:opacity-60"
              >
                <RotateCcw size={16} />
                <span>
                  {isFetchingProducts ? "جارٍ المحاولة..." : "إعادة المحاولة"}
                </span>
              </button>
            </div>
          ) : isLoadingProducts ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="h-[340px] animate-pulse rounded-[20px] border border-border-warm bg-white"
                />
              ))}
            </div>
          ) : visibleProducts.length === 0 ? (
            <CatalogEmptyState onReset={handleResetFilters} />
          ) : (
            <div className="space-y-8">
              {bundleProducts.length > 0 && (
                <ProductSection
                  title="باقات الـ 3 ألعاب"
                  products={bundleProducts}
                  accentColor="#F47929"
                />
              )}

              {strategyProducts.length > 0 && (
                <ProductSection
                  title="ألعاب استراتيجية"
                  products={strategyProducts}
                  accentColor="#8B5CF6"
                />
              )}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Sheet */}
      <FilterSheetOverlay
        isOpen={isMobileFiltersOpen}
        onClose={() => setIsMobileFiltersOpen(false)}
        filters={draftFilters}
        sortBy={draftSortBy}
        categories={categories}
        isLoadingCategories={isLoadingCategories}
        counts={counts}
        resultsCount={totalCount}
        onApply={applyMobileFilters}
      />
    </main>
  );
}

export default CatalogPage;
