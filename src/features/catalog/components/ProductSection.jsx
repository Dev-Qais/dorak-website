import { useState } from "react";
import { ArrowLeft } from "@phosphor-icons/react";
import ProductCard from "./ProductCard";

const INITIAL_VISIBLE = 3;

function ProductSection({
  title,
  products = [],
  accentColor = "#F47929",
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (products.length === 0) return null;

  const hasMore = products.length > INITIAL_VISIBLE;
  const visibleProducts = isExpanded
    ? products
    : products.slice(0, INITIAL_VISIBLE);

  return (
    <section dir="rtl" className="space-y-4">
      {/* ترويسة القسم */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block size-0 border-y-[6px] border-r-[10px] border-y-transparent border-r-[#F47929]"
            style={{ borderRightColor: accentColor }}
          />
          <h2 className="text-lg font-extrabold text-[#121F3B] sm:text-xl">
            {title}
          </h2>
          <span className="rounded-full bg-[#FFF2EB] px-2.5 py-0.5 text-xs font-bold text-[#F47929]">
            {products.length}
          </span>
        </div>

        {hasMore && (
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            className="inline-flex items-center gap-2 text-xs font-extrabold text-[#121F3B] transition-colors hover:text-[#F47929] sm:text-sm"
          >
            <span>{isExpanded ? "عرض أقل" : "عرض المزيد"}</span>
            <span className="flex size-7 items-center justify-center rounded-full border-[1.5px] border-[#121F3B] bg-white text-[#121F3B] shadow-[-1px_2px_0_#121F3B]">
              <ArrowLeft size={14} weight="bold" />
            </span>
          </button>
        )}
      </div>

      {/* شبكة البطاقات */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default ProductSection;