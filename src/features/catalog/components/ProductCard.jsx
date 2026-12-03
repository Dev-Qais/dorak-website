import { useState } from "react";
import { Link } from "react-router-dom";
import { Clock, Package, Sparkles, UserCheck, Users } from "lucide-react";

function ProductCard({ product }) {
  const [imgError, setImgError] = useState(false);

  const isBundle = product.type === "bundle";
  const productUrl = `/catalog/${product.slug || product.id}`;

  const gamesSummary =
    isBundle && Array.isArray(product.games) && product.games.length > 0
      ? product.games.map((g) => g.name).join(" · ")
      : product.description;

  return (
    <article
      dir="rtl"
      className="group flex flex-col overflow-hidden rounded-[20px] border-[1.5px] border-[#121F3B] bg-white shadow-[3px_3px_0_#121F3B] transition-transform duration-200 hover:-translate-y-1"
    >
      {/* 1. صورة المنتج والشارات العلوية */}
      <Link
        to={productUrl}
        className="relative block h-[175px] w-full overflow-hidden border-b-[1.5px] border-[#121F3B] bg-[#FFF8F4]"
      >
        {product.cover && !imgError ? (
          <img
            src={product.cover}
            alt={product.name}
            onError={() => setImgError(true)}
            className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
              !product.available ? "opacity-65 grayscale-[30%]" : ""
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#94A3B8]">
            <Package size={32} strokeWidth={1.6} />
            <span className="text-xs font-semibold">صورة اللعبة</span>
          </div>
        )}

        {/* شارة نوع المنتج (أعلى اليمين) */}
        <span
          className={`absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-[#121F3B] px-2.5 py-1 text-[11px] font-bold shadow-[-1px_2px_0_#121F3B] ${
            isBundle
              ? "bg-[#FEF3C7] text-[#92400E]"
              : "bg-[#F3E8FF] text-[#6B21A8]"
          }`}
        >
          {isBundle ? "3 ألعاب" : "استراتيجية"}
        </span>

        {/* شارة عدم التوفر (أعلى اليسار) */}
        {!product.available && (
          <span className="absolute top-3 left-3 rounded-full border border-[#121F3B] bg-[#FEE2E2] px-2.5 py-1 text-[11px] font-bold text-[#B91C1C]">
            غير متاح حالياً
          </span>
        )}
      </Link>

      {/* 2. محتوى البطاقة */}
      <div className="flex flex-1 flex-col p-4">
        {/* الاسم وسعر الإيجار */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-1 text-[16px] font-bold text-[#121F3B]">
            <Link to={productUrl} className="hover:text-[#F47929]">
              {product.name}
            </Link>
          </h3>

          <div className="shrink-0 text-left">
            <span className="text-[15px] font-extrabold text-[#F47929]">
              {product.rentalPrice.toLocaleString("en-US")}
            </span>
            <span className="mr-1 text-[11px] font-semibold text-[#64748B]">
              ل.س/أسبوع
            </span>
          </div>
        </div>

        {/* الألعاب الثلاث للباقة أو الوصف المختصر */}
        <p className="mt-1.5 line-clamp-1 min-h-[18px] text-xs font-medium text-[#64748B]">
          {gamesSummary}
        </p>

        {/* مواصفات اللعب (المدة، اللاعبون، العمر) */}
        <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#47546A]">
          <span className="inline-flex items-center gap-1 rounded-lg bg-[#F8FAFC] px-2 py-1">
            <Clock size={13} className="text-[#F47929]" />
            <span>{product.playTime} د</span>
          </span>

          <span className="inline-flex items-center gap-1 rounded-lg bg-[#F8FAFC] px-2 py-1">
            <Users size={13} className="text-[#F47929]" />
            <span>
              {product.playersMin === product.playersMax
                ? `${product.playersMin} لاعبين`
                : `${product.playersMin}-${product.playersMax}`}
            </span>
          </span>

          <span className="inline-flex items-center gap-1 rounded-lg bg-[#F8FAFC] px-2 py-1">
            <UserCheck size={13} className="text-[#F47929]" />
            <span>+{product.ageMin}</span>
          </span>
        </div>

        {/* شارة التملك أو سعر الشراء */}
        <div className="mt-3">
          {isBundle ? (
            <div className="flex items-center justify-center gap-1.5 rounded-xl bg-[#FFF2EB] px-3 py-1.5 text-xs font-bold text-[#C2410C]">
              <Sparkles size={13} />
              <span>تملكها بعد التجربة</span>
            </div>
          ) : (
            <div className="flex items-center justify-center rounded-xl bg-[#F5F3FF] px-3 py-1.5 text-xs font-bold text-[#6D28D9]">
              <span>
                شراء مباشر: {product.purchasePrice.toLocaleString("en-US")} ل.س
              </span>
            </div>
          )}
        </div>

        {/* زر التفاصيل والحجز */}
        <Link
          to={productUrl}
          className="mt-3.5 flex w-full items-center justify-center rounded-xl border-[1.5px] border-[#121F3B] bg-[#F47929] py-2.5 text-sm font-bold text-white shadow-[-2px_2px_0_#121F3B] transition-all hover:bg-[#e06819] active:translate-y-0.5"
        >
          التفاصيل والحجز
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;