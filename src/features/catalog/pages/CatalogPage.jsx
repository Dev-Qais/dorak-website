import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AlertTriangle, RotateCcw } from "lucide-react";

import CatalogHero from "../components/CatalogHero";
import CatalogFilters from "../components/CatalogFilters";
import CatalogToolbar from "../components/CatalogToolbar";
import ProductSection from "../components/ProductSection";
import CatalogEmptyState from "../components/CatalogEmptyState";

import { useCatalogCategories } from "../../../hooks/catalog/useCatalogCategories";
import { useCatalogProducts } from "../../../hooks/catalog/useCatalogProducts";

const PRODUCT_TYPES = ["all", "bundle", "strategy"];
const DEFAULT_SORT = "available";

const INITIAL_LOCAL_FILTERS = {
  availableOnly: false,
  categoryId: null,
  players: null,
  age: null,
};

// تطبيع النص العربي ليعمل البحث مع الهمزات والتشكيل.
function normalizeText(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[ً-ْـ]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .trim();
}

function matchesQuery(product, query) {
  if (!query) return true;

  const haystack = normalizeText(
    [
      product.name,
      product.description,
      product.categoryName,
      ...(product.games || []).map((game) => game?.name),
    ]
      .filter(Boolean)
      .join(" "),
  );

  return normalizeText(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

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

  // البحث ونوع المنتج يعيشان في الـ URL ليعملا من الهيدر والفوتر أيضاً.
  const query = searchParams.get("q")?.trim() || "";
  const typeParam = searchParams.get("type");
  const productType = PRODUCT_TYPES.includes(typeParam) ? typeParam : "all";

  const { data: rawCategories = [], isLoading: isLoadingCategories } =
    useCatalogCategories();

  // قائمة المنتجات تعرّف التصنيف بالـ slug فقط، فنوحّد المفتاح هنا.
  const categories = useMemo(
    () =>
      rawCategories.map((category) => ({
        ...category,
        id: category.slug || category.id,
      })),
    [rawCategories],
  );

  const {
    data: products = [],
    isLoading: isLoadingProducts,
    isError: isProductsError,
    error: productsError,
    refetch: refetchProducts,
    isFetching: isFetchingProducts,
  } = useCatalogProducts();

  const updateUrlFilters = useCallback(
    (next) => {
      const nextQuery = next.q !== undefined ? next.q.trim() : query;
      const nextType =
        next.productType !== undefined ? next.productType : productType;

      const params = new URLSearchParams();

      if (nextQuery) params.set("q", nextQuery);
      if (nextType && nextType !== "all") params.set("type", nextType);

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

  // أعداد الفلاتر الجانبية تُحسب من الكتالوج الكامل لا من نتائج الفلترة.
  const counts = useMemo(() => {
    const byCategory = {};

    products.forEach((product) => {
      const key = product.categorySlug || product.categoryId;

      if (key) {
        byCategory[key] = (byCategory[key] || 0) + 1;
      }
    });

    return {
      all: products.length,
      bundle: products.filter((product) => product.type === "bundle").length,
      strategy: products.filter((product) => product.type === "strategy")
        .length,
      byCategory,
    };
  }, [products]);

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      if (productType !== "all" && product.type !== productType) return false;
      if (localFilters.availableOnly && !product.available) return false;
      if (
        localFilters.categoryId &&
        (product.categorySlug || product.categoryId) !== localFilters.categoryId
      ) {
        return false;
      }
      if (!matchesPlayers(product, localFilters.players)) return false;
      if (localFilters.age !== null && product.ageMin < localFilters.age) {
        return false;
      }

      return matchesQuery(product, query);
    });

    const sorted = [...filtered];

    if (sortBy === "price_asc") {
      sorted.sort((a, b) => a.rentalPrice - b.rentalPrice);
    } else if (sortBy === "price_desc") {
      sorted.sort((a, b) => b.rentalPrice - a.rentalPrice);
    } else {
      // الافتراضي: المتاح أولاً ثم ترتيب أبجدي.
      sorted.sort((a, b) => {
        if (a.available !== b.available) return a.available ? -1 : 1;
        return String(a.name).localeCompare(String(b.name), "ar");
      });
    }

    return sorted;
  }, [localFilters, productType, products, query, sortBy]);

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

  // إبقاء التمرير في الأعلى عند تغيّر البحث القادم من الهيدر.
  useEffect(() => {
    if (query) window.scrollTo({ top: 0, behavior: "smooth" });
  }, [query]);

  return (
    <div
      dir="rtl"
      className="mx-auto w-full max-w-[1320px] px-4 pt-6 pb-16 sm:px-6 sm:pt-8 lg:px-8"
    >
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[270px_1fr]">
        {/* العمود الأيمن: الفلاتر الجانبية */}
        <div className="hidden lg:block">
          <CatalogFilters
            filters={filters}
            onChange={handleFiltersChange}
            categories={categories}
            isLoadingCategories={isLoadingCategories}
            counts={counts}
          />
        </div>

        {/* العمود الأيسر: الهيرو + شريط الترتيب + أقسام البطاقات */}
        <div className="min-w-0 space-y-6">
          {/* key يعيد تهيئة حقل البحث عند وصول استعلام من الهيدر */}
          <CatalogHero
            key={query}
            query={query}
            onSearch={(value) => updateUrlFilters({ q: value })}
          />

          <CatalogToolbar
            shownCount={visibleProducts.length}
            totalCount={counts.all}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />

          {isProductsError ? (
            <div className="flex flex-col items-center justify-center rounded-[20px] border-[1.5px] border-[#121F3B] bg-white px-6 py-14 text-center shadow-[3px_3px_0_#121F3B]">
              <div className="flex size-14 items-center justify-center rounded-2xl border-[1.5px] border-[#121F3B] bg-[#FEF2F2] text-[#DC2626]">
                <AlertTriangle size={28} />
              </div>

              <h3 className="mt-4 text-lg font-extrabold text-[#121F3B]">
                تعذّر تحميل الكتالوج
              </h3>

              <p className="mt-1.5 max-w-md text-sm text-[#64748B]">
                {productsError?.response?.data?.message ||
                  "تحقّق من اتصالك بالإنترنت ثم أعد المحاولة."}
              </p>

              <button
                type="button"
                onClick={() => refetchProducts()}
                disabled={isFetchingProducts}
                className="mt-5 inline-flex items-center gap-2 rounded-xl border-[1.5px] border-[#121F3B] bg-[#F47929] px-5 py-2.5 text-sm font-bold text-white shadow-[-2px_2px_0_#121F3B] transition-colors hover:bg-[#e06819] disabled:cursor-not-allowed disabled:opacity-60"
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
                  className="h-[340px] animate-pulse rounded-[20px] border border-[#EFE6E0] bg-white"
                />
              ))}
            </div>
          ) : visibleProducts.length === 0 ? (
            <CatalogEmptyState onReset={handleResetFilters} />
          ) : (
            <div className="space-y-8">
              <ProductSection
                title="باقات الـ 3 ألعاب"
                products={bundleProducts}
                accentColor="#F47929"
              />

              <ProductSection
                title="ألعاب استراتيجية"
                products={strategyProducts}
                accentColor="#8B5CF6"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CatalogPage;
