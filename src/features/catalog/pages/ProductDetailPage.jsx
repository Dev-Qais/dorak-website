import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AlertTriangle, RotateCcw } from "lucide-react";

import ProductGallery from "../components/detail/ProductGallery";
import ProductPurchasePanel from "../components/detail/ProductPurchasePanel";
import RentalStepsCard from "../components/detail/RentalStepsCard";
import ProductAbout from "../components/detail/ProductAbout";
import RulesVideoCard from "../components/detail/RulesVideoCard";
import PackageContents from "../components/detail/PackageContents";
import ProductSection from "../components/ProductSection";

import { useCatalogProduct } from "../../../hooks/catalog/useCatalogProduct";
import { useCatalogProducts } from "../../../hooks/catalog/useCatalogProducts";

const MAX_SIMILAR = 6;

function ProductDetailPage() {
  const { slug } = useParams();
  const [gameSelection, setGameSelection] = useState({ slug: null, index: 0 });

  const {
    data: product,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useCatalogProduct(slug);

  const { data: allProducts = [] } = useCatalogProducts();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  const activeGameIndex =
    gameSelection.slug === slug
      ? Math.min(
          gameSelection.index,
          Math.max(0, (product?.games?.length || 1) - 1),
        )
      : 0;
  const selectedGame =
    product?.type === "bundle" ? product.games?.[activeGameIndex] : null;
  const aboutProduct = selectedGame
    ? {
        ...product,
        name: selectedGame.name || product.name,
        description: selectedGame.description || "",
      }
    : product;

  const galleryImages = useMemo(() => {
    if (!product) return [];

    const gameImages = (product.games || [])
      .map((game) => game.image)
      .filter(Boolean);

    return Array.from(new Set([...product.images, ...gameImages]));
  }, [product]);

  // منتجات مشابهة من نفس التصنيف ثم نفس النوع (بيانات الكتالوج نفسها).
  const similarProducts = useMemo(() => {
    if (!product) return [];

    const others = allProducts.filter((item) => item.id !== product.id);

    const sameCategory = others.filter(
      (item) =>
        product.categorySlug && item.categorySlug === product.categorySlug,
    );

    const sameType = others.filter(
      (item) => item.type === product.type && !sameCategory.includes(item),
    );

    const rest = others.filter(
      (item) => !sameCategory.includes(item) && !sameType.includes(item),
    );

    return [...sameCategory, ...sameType, ...rest].slice(0, MAX_SIMILAR);
  }, [allProducts, product]);

  const isNotFound = error?.response?.status === 404;

  return (
    <div
      dir="rtl"
      className="mx-auto w-full max-w-[1320px] px-4 pt-6 pb-16 sm:px-6 sm:pt-8 lg:px-8"
    >
      {/* مسار التنقل */}
      <nav
        aria-label="مسار التنقل"
        className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-[#47546A]"
      >
        <Link to="/" className="transition-colors hover:text-[#F47929]">
          الرئيسية
        </Link>

        <span aria-hidden="true">/</span>

        <Link to="/catalog" className="transition-colors hover:text-[#F47929]">
          الكتالوج
        </Link>

        {product && (
          <>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-semibold text-[#121F3B]">
              {product.name}
            </span>
          </>
        )}
      </nav>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]">
          <div className="h-[460px] animate-pulse rounded-[20px] border border-[#EFE6E0] bg-white" />
          <div className="h-[460px] animate-pulse rounded-[20px] border border-[#EFE6E0] bg-white" />
        </div>
      ) : isError ? (
        <div className="flex flex-col items-center justify-center rounded-[20px] border-[1.5px] border-[#121F3B] bg-white px-6 py-14 text-center shadow-[3px_3px_0_#121F3B]">
          <div className="flex size-14 items-center justify-center rounded-2xl border-[1.5px] border-[#121F3B] bg-[#FEF2F2] text-[#DC2626]">
            <AlertTriangle size={28} />
          </div>

          <h1 className="mt-4 text-lg font-extrabold text-[#121F3B]">
            {isNotFound ? "هذا المنتج غير موجود" : "تعذّر تحميل المنتج"}
          </h1>

          <p className="mt-1.5 max-w-md text-sm text-[#64748B]">
            {isNotFound
              ? "يبدو أن الرابط غير صحيح أو أن المنتج لم يعد متاحاً في الكتالوج."
              : error?.response?.data?.message ||
                "تحقّق من اتصالك بالإنترنت ثم أعد المحاولة."}
          </p>

          <div className="mt-5 flex flex-col items-stretch gap-3 sm:flex-row">
            <Link
              to="/catalog"
              className="inline-flex items-center justify-center gap-2 rounded-xl border-[1.5px] border-[#121F3B] bg-[#F47929] px-5 py-2.5 text-sm font-bold text-white shadow-[-2px_2px_0_#121F3B] transition-colors hover:bg-[#e06819]"
            >
              العودة للكتالوج
            </Link>

            {!isNotFound && (
              <button
                type="button"
                onClick={() => refetch()}
                disabled={isFetching}
                className="inline-flex items-center justify-center gap-2 rounded-xl border-[1.5px] border-[#121F3B] bg-white px-5 py-2.5 text-sm font-bold text-[#121F3B] shadow-[-2px_2px_0_#121F3B] transition-colors hover:bg-[#FFF2EB] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <RotateCcw size={16} />
                <span>{isFetching ? "جارٍ المحاولة..." : "إعادة المحاولة"}</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        product && (
          <>
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[340px_1fr]">
              <div className="space-y-6">
                <ProductPurchasePanel product={product} />
                <RentalStepsCard />
              </div>

              <div className="min-w-0 space-y-6">
                <ProductGallery
                  images={galleryImages}
                  name={product.name}
                  isAvailable={product.available}
                  isBundle={product.type === "bundle"}
                  games={product.games}
                  activeGameIndex={activeGameIndex}
                  onGameSelect={(index) =>
                    setGameSelection({ slug, index })
                  }
                  fallbackImage={product.cover}
                />

                <ProductAbout
                  product={aboutProduct}
                  title={
                    selectedGame
                      ? `عن لعبة ${selectedGame.name}`
                      : `عن لعبة ${product.name}`
                  }
                />

                <RulesVideoCard
                  url={selectedGame?.rulesVideoUrl || product.rulesVideoUrl}
                  name={selectedGame?.name || product.name}
                  slug={product.slug || product.id}
                  gameIndex={activeGameIndex}
                />

                {product.type === "bundle" && (
                  <PackageContents games={product.games} />
                )}
              </div>
            </div>

            {similarProducts.length > 0 && (
              <div className="mt-10">
                <ProductSection
                  title="باقات وألعاب مشابهة"
                  products={similarProducts}
                  accentColor="#8B5CF6"
                />
              </div>
            )}
          </>
        )
      )}
    </div>
  );
}

export default ProductDetailPage;
