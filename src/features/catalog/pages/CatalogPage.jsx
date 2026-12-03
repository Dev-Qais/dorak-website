import { useMemo, useState } from "react";
import CatalogHero from "../components/CatalogHero";
import CatalogFilters from "../components/CatalogFilters";
import CatalogToolbar from "../components/CatalogToolbar";
import ProductSection from "../components/ProductSection";
import CatalogEmptyState from "../components/CatalogEmptyState";
import { useCatalogCategories } from "../../../hooks/catalog/useCatalogCategories";
import { useCatalogProducts } from "../../../hooks/catalog/useCatalogProducts";

const INITIAL_FILTERS = {
  q: "",
  availableOnly: false,
  productType: "all",
  categoryId: null,
  players: null,
  age: null,
};

function CatalogPage() {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [sortBy, setSortBy] = useState("popular");

  // 1. جلب التصنيفات الحقيقية
  const { data: categories = [], isLoading: isLoadingCategories } =
    useCatalogCategories();

  // 2. جلب المنتجات المفلترة من السيرفر
  const { data: productsData, isLoading: isLoadingProducts } =
    useCatalogProducts({
      q: filters.q,
      productType: filters.productType,
      categoryId: filters.categoryId,
    });

  // 3. جلب القائمة الكاملة لحساب الأعداد الحقيقية بجانب الفلاتر
  const { data: allProductsData } = useCatalogProducts({ limit: 100 });

  const counts = useMemo(() => {
    const allItems = allProductsData?.items || [];
    const byCategory = {};

    allItems.forEach((item) => {
      if (item.categoryId) {
        byCategory[item.categoryId] = (byCategory[item.categoryId] || 0) + 1;
      }
    });

    return {
      all: allItems.length,
      bundle: allItems.filter((item) => item.type === "bundle").length,
      strategy: allItems.filter((item) => item.type === "strategy").length,
      byCategory,
    };
  }, [allProductsData]);

  // 4. تطبيق فلاتر التوفر وعدد اللاعبين والعمر ثم الترتيب
  const sortedProducts = useMemo(() => {
    const items = productsData?.items || [];

    const filtered = items.filter((product) => {
      if (filters.availableOnly && !product.available) {
        return false;
      }

      if (filters.players === "2") {
        if (!(product.playersMin <= 2 && product.playersMax >= 2)) return false;
      } else if (filters.players === "3-4") {
        if (!(product.playersMin <= 4 && product.playersMax >= 3)) return false;
      } else if (filters.players === "5+") {
        if (product.playersMax < 5) return false;
      }

      if (filters.age !== null && product.ageMin < filters.age) {
        return false;
      }

      return true;
    });

    if (sortBy === "price_asc") {
      return [...filtered].sort((a, b) => a.rentalPrice - b.rentalPrice);
    }
    if (sortBy === "price_desc") {
      return [...filtered].sort((a, b) => b.rentalPrice - a.rentalPrice);
    }

    return filtered;
  }, [
    productsData,
    filters.availableOnly,
    filters.players,
    filters.age,
    sortBy,
  ]);

  const bundleProducts = useMemo(
    () => sortedProducts.filter((item) => item.type === "bundle"),
    [sortedProducts],
  );

  const strategyProducts = useMemo(
    () => sortedProducts.filter((item) => item.type === "strategy"),
    [sortedProducts],
  );

  function handleResetFilters() {
    setFilters(INITIAL_FILTERS);
    setSortBy("popular");
  }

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
            onChange={setFilters}
            categories={categories}
            isLoadingCategories={isLoadingCategories}
            counts={counts}
          />
        </div>

        {/* العمود الأيسر: الهيرو + شريط الترتيب + أقسام البطاقات */}
        <div className="min-w-0 space-y-6">
          <CatalogHero
            onSearch={(value) =>
              setFilters((prev) => ({ ...prev, q: value }))
            }
          />

          <CatalogToolbar
            shownCount={sortedProducts.length}
            totalCount={counts.all || sortedProducts.length}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />

          {isLoadingProducts ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="h-[340px] animate-pulse rounded-[20px] border border-[#EFE6E0] bg-white"
                />
              ))}
            </div>
          ) : sortedProducts.length === 0 ? (
            <CatalogEmptyState onReset={handleResetFilters} />
          ) : (
            <div className="space-y-8">
              <ProductSection
                title="باقات 3 ألعاب"
                products={bundleProducts}
              />

              <ProductSection
                title="ألعاب استراتيجية"
                products={strategyProducts}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CatalogPage;