import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { AlertTriangle, RotateCcw } from "lucide-react";

import BundleGameTabs from "../components/detail/BundleGameTabs";
import GameShowcase from "../components/detail/GameShowcase";
import ProductPurchasePanel from "../components/detail/ProductPurchasePanel";
import RentalStepsCard from "../components/detail/RentalStepsCard";
import ProductAbout from "../components/detail/ProductAbout";
import RulesVideoCard from "../components/detail/RulesVideoCard";
// import BoxContents from "../components/detail/BoxContents";
import ProductSection from "../components/ProductSection";

import { useCatalogProduct } from "../../../hooks/catalog/useCatalogProduct";
import { useCatalogProducts } from "../../../hooks/catalog/useCatalogProducts";

const MAX_SIMILAR = 6;

/**
 * عناصر شريط العرض في أعلى الصفحة:
 * - الباقة: كل لعبة من ألعابها عنصر (اسم + وصف + صورة + فيديو قواعدها).
 * - اللعبة المفردة: عنصر واحد لكل صورة من صور المنتج، بوصف المنتج نفسه.
 */
function buildShowcaseEntries(product) {
  if (!product) return [];

  if (product.type === "bundle" && product.games?.length) {
    return product.games.map((game, index) => ({
      key: `game-${game.slot ?? index}`,
      label: game.name || `لعبة ${index + 1}`,
      name: game.name || product.name,
      description: game.description || "",
      image: game.image || product.cover || null,
      rulesVideoUrl: game.rulesVideoUrl || product.rulesVideoUrl || "",
    }));
  }

  const images = product.images?.length
    ? product.images
    : [product.cover || null];

  return images.map((image, index) => ({
    key: `image-${index}`,
    label: product.name,
    name: product.name,
    description: product.description || "",
    image,
    rulesVideoUrl: product.rulesVideoUrl || "",
  }));
}

function ProductDetailPage() {
  const { slug } = useParams();
  const { hash } = useLocation();
  const [selection, setSelection] = useState({ slug: null, index: 0 });

  const {
    data: product,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useCatalogProduct(slug);

  const { data: productsData } = useCatalogProducts();

  const allProducts = Array.isArray(productsData)
    ? productsData
    : Array.isArray(productsData?.items)
      ? productsData.items
      : [];

  useEffect(() => {
    // لا نرجع للأعلى إذا طُلب قسم البدائل صراحةً عبر الرابط
    if (hash === "#similar-products") return;

    window.scrollTo({ top: 0 });
  }, [slug, hash]);

  const entries = useMemo(() => buildShowcaseEntries(product), [product]);

  // عند تغيّر المنتج نعود للعنصر الأول، ونحمي المؤشر من الخروج عن الحدود.
  const activeIndex =
    selection.slug === slug
      ? Math.min(selection.index, Math.max(0, entries.length - 1))
      : 0;

  const activeEntry = entries[activeIndex];

  // شريط تبويبات ألعاب الباقة يُعرض فوق الشبكة ليبدأ العمودان من نفس السطر.
  const showBundleTabs = product?.type === "bundle" && entries.length > 1;

  const aboutProduct = activeEntry
    ? { ...product, description: activeEntry.description }
    : product;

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

  // قسم البدائل يُرسم بعد وصول البيانات، فننزل إليه بعد اكتمال التخطيط
  useEffect(() => {
    if (hash !== "#similar-products" || similarProducts.length === 0) return;

    const scrollToSection = () => {
      document
        .getElementById("similar-products")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    // محاولة فور الرسم، ثم بعد استقرار ارتفاعات الصور واكتمال تحميل الصفحة
    const frame = requestAnimationFrame(scrollToSection);
    const timers = [300, 900].map((delay) =>
      setTimeout(scrollToSection, delay),
    );

    window.addEventListener("load", scrollToSection);

    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      window.removeEventListener("load", scrollToSection);
    };
  }, [hash, similarProducts.length]);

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
                <span>
                  {isFetching ? "جارٍ المحاولة..." : "إعادة المحاولة"}
                </span>
              </button>
            )}
          </div>
        </div>
      ) : (
        product && (
          <>
            {/* تبويبات ألعاب الباقة بعرض كامل فوق الشبكة (بلا هامش ثابت) */}
            {showBundleTabs && (
              <BundleGameTabs
                entries={entries}
                activeIndex={activeIndex}
                onChange={(index) => setSelection({ slug, index })}
                className="mb-3 w-full"
              />
            )}

            {/* العمود العريض (يمين في RTL) = عرض اللعبة، والعمود الضيق (يسار) = بطاقة الحجز */}
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_340px]">
              <div className="min-w-0 space-y-6">
                <GameShowcase
                  product={product}
                  entries={entries}
                  activeIndex={activeIndex}
                  onChange={(index) => setSelection({ slug, index })}
                />

                <ProductAbout
                  product={aboutProduct}
                  title={`عن لعبة ${activeEntry?.name || product.name}`}
                />

                <RulesVideoCard
                  name={activeEntry?.name || product.name}
                  image={activeEntry?.image}
                  slug={product.slug || product.id}
                  gameIndex={activeIndex}
                />

                {/* <BoxContents product={product} /> */}
              </div>

              <div className="space-y-6">
                <ProductPurchasePanel product={product} />
                <RentalStepsCard />
              </div>
            </div>

            {similarProducts.length > 0 && (
              <div id="similar-products" className="mt-10 scroll-mt-24">
                <ProductSection
                  title="باقات وألعاب مشابهة"
                  products={similarProducts}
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
