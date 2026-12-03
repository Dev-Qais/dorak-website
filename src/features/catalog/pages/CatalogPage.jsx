import { useMemo, useState } from "react";
import CatalogHero from "../components/CatalogHero";
import CatalogFilters from "../components/CatalogFilters";
import { useCatalogCategories } from "../../../hooks/catalog/useCatalogCategories";
import { useCatalogProducts } from "../../../hooks/catalog/useCatalogProducts";

function CatalogPage() {
  const [filters, setFilters] = useState({
    q: "",
    availableOnly: false,
    productType: "all",
    categoryId: null,
    players: null,
    age: null,
  });

  // 1. جلب التصنيفات الحقيقية
  const { data: categories = [], isLoading: isLoadingCategories } =
    useCatalogCategories();

  // 2. جلب المنتجات المفلترة من السيرفر (النوع، التصنيف، البحث)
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

  // 4. تطبيق فلاتر التوفر وعدد اللاعبين والعمر على النتائج
  const filteredProducts = useMemo(() => {
    const items = productsData?.items || [];

    return items.filter((product) => {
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
  }, [productsData, filters.availableOnly, filters.players, filters.age]);

  return (
    <div
      dir="rtl"
      className="mx-auto w-full max-w-[1320px] px-4 pt-6 pb-16 sm:px-6 sm:pt-8 lg:px-8"
    >
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[270px_1fr]">
        {/* العمود الأيمن: الفلاتر المربوطة بالـ API */}
        <CatalogFilters
          filters={filters}
          onChange={setFilters}
          categories={categories}
          isLoadingCategories={isLoadingCategories}
          counts={counts}
        />

        {/* العمود الأيسر: الهيرو + بقية مكونات الكتالوج */}
        <div className="min-w-0 space-y-6">
          <CatalogHero
            onSearch={(value) =>
              setFilters((prev) => ({ ...prev, q: value }))
            }
          />

          {/* الخطوة القادمة: نمرر filteredProducts و isLoadingProducts إلى CatalogToolbar و ProductSection */}
        </div>
      </div>
    </div>
  );
}

export default CatalogPage;