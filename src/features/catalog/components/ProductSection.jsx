import { useState } from "react";
import { ChevronLeft } from "lucide-react";
import ProductCard from "./ProductCard";

const INITIAL_VISIBLE = 3;

function ProductSection({ title, products = [] }) {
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
            className="inline-flex items-center gap-1 text-xs font-bold text-[#F47929] transition-colors hover:text-[#121F3B] sm:text-sm"
          >
            <span>{isExpanded ? "عرض أقل" : "عرض المزيد"}</span>
            <ChevronLeft
              size={16}
              className={`transition-transform ${
                isExpanded ? "rotate-90" : ""
              }`}
            />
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