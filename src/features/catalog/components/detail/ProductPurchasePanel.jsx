import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Check,
  CheckCircle,
  Hourglass,
  Minus,
  Plus,
  ShoppingCart,
  Sparkle,
  Stack,
} from "@phosphor-icons/react";

import useCartStore from "../../../../store/cartStore";

function formatPrice(value) {
  return Number(value || 0).toLocaleString("en-US");
}

function weeksLabel(weeks) {
  return weeks === 1 ? "أسبوع" : "أسابيع";
}

function ProductPurchasePanel({ product }) {
  const addToCart = useCartStore((state) => state.addToCart);
  const navigate = useNavigate();

  const [mode, setMode] = useState("rent");
  const [weeks, setWeeks] = useState(1);

  const isBundle = product.type === "bundle";
  const isAvailable = product.available;
  const isRent = isBundle || mode === "rent";
  const canChooseMode = product.type === "strategy";
  const canBuy = product.purchasePrice > 0;

  const unitPrice = isRent ? product.rentalPrice : product.purchasePrice;
  const total = isRent ? unitPrice * weeks : unitPrice;

  function handleAddToCart() {
    addToCart(product, { mode: isBundle ? "rent" : mode, weeks });
    navigate("/cart");
  }

  return (
    <section
      dir="rtl"
      className="rounded-[20px] border-2 border-[#121F3B] bg-white p-4 shadow-[4px_4px_0_#121F3B] sm:p-5"
    >
      {/* الشارات */}
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
            isAvailable
              ? "bg-[#DCFCE7] text-[#166534]"
              : "bg-[#F1F5F9] text-[#47546A]"
          }`}
        >
          {isAvailable ? (
            <>
              <CheckCircle size={13} weight="bold" />
              <span>متاح الآن للحجز</span>
            </>
          ) : (
            <>
              <Hourglass size={13} weight="bold" />
              <span>مؤجّرة حالياً</span>
            </>
          )}
        </span>

        <span
          className={`inline-flex items-center gap-1 rounded-full border border-[#121F3B] px-2.5 py-1 text-[11px] font-bold shadow-[-2px_2px_0_#121F3B] ${
            isBundle
              ? "bg-[#FBBF24] text-[#121F3B]"
              : "bg-[#6D4092] text-white"
          }`}
        >
          {isBundle ? (
            <>
              <Stack size={13} weight="bold" />
              <span>باقة ألعاب</span>
            </>
          ) : (
            <>
              <Sparkle size={13} weight="bold" />
              <span>لعبة استراتيجية</span>
            </>
          )}
        </span>

      </div>

      <h1 className="mt-3 text-[22px] font-extrabold leading-snug text-[#121F3B]">
        {product.name}
      </h1>

      {(product.description || product.categoryName) && (
        <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
          {product.description || product.categoryName}
        </p>
      )}

      {/* اختيار الإيجار أو الشراء */}
      {canChooseMode && (
        <div className="mt-4 flex items-center gap-1 rounded-xl border-[1.5px] border-[#121F3B] bg-[#FFF8F4] p-1">
          <button
            type="button"
            onClick={() => setMode("rent")}
            aria-pressed={isRent}
            className={`h-[38px] flex-1 rounded-[9px] text-[13px] font-bold transition-colors ${
              isRent
                ? "bg-[#F47929] text-white"
                : "text-[#121F3B] hover:bg-white"
            }`}
          >
            إيجار أسبوعي
          </button>

          <button
            type="button"
            onClick={() => setMode("buy")}
            disabled={!canBuy}
            aria-pressed={!isRent}
            className={`h-[38px] flex-1 rounded-[9px] text-[13px] font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
              !isRent
                ? "bg-[#121F3B] text-white"
                : "text-[#121F3B] hover:bg-white"
            }`}
          >
            شراء مباشر
          </button>
        </div>
      )}

      {/* السعر */}
      <div className="mt-4 rounded-xl border border-[#EFE6E0] bg-[#FFF8F4] px-4 py-3">
        <div className="flex items-baseline gap-1.5">
          <strong className="text-[26px] font-extrabold text-[#F47929]">
            {formatPrice(unitPrice)}
          </strong>
          <span className="text-xs font-bold text-[#64748B]">
            {isRent ? "ل.س / أسبوع" : "ل.س"}
          </span>
        </div>

        {isBundle && (
          <p className="mt-1.5 flex items-start gap-1.5 text-[11px] font-semibold leading-relaxed text-[#C2410C]">
            <Sparkle size={13} weight="bold" className="mt-0.5 shrink-0" />
            <span>تملكها بعد التجربة بسعر مخفض</span>
          </p>
        )}

        {isRent && canBuy && (
          <p className="mt-1.5 flex items-start gap-1.5 text-[11px] font-semibold leading-relaxed text-[#C2410C]">
            <Sparkle size={13} weight="bold" className="mt-0.5 shrink-0" />
            <span>
              تقدر تتملّكها بعد التجربة بسعر {formatPrice(product.purchasePrice)} ل.س
            </span>
          </p>
        )}
      </div>

      {/* مدة الإيجار */}
      {isRent && (
        <div className="mt-4">
          <p className="mb-2 text-sm font-bold text-[#121F3B]">مدة الإيجار</p>

          <div className="flex items-center justify-between gap-3 rounded-xl border-[1.5px] border-[#121F3B] px-3 py-2">
            <button
              type="button"
              onClick={() => setWeeks((current) => Math.min(12, current + 1))}
              disabled={weeks >= 12}
              aria-label="زيادة عدد الأسابيع"
              className="flex size-7 items-center justify-center rounded-lg text-[#121F3B] transition-colors hover:bg-[#FFF2EB] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Plus size={15} weight="bold" />
            </button>

            <span className="text-sm font-bold text-[#121F3B]">
              {weeks} {weeksLabel(weeks)}
            </span>

            <button
              type="button"
              onClick={() => setWeeks((current) => Math.max(1, current - 1))}
              disabled={weeks <= 1}
              aria-label="تقليل عدد الأسابيع"
              className="flex size-7 items-center justify-center rounded-lg text-[#121F3B] transition-colors hover:bg-[#FFF2EB] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Minus size={15} weight="bold" />
            </button>
          </div>

          {weeks > 1 && (
            <p className="mt-2 text-xs font-bold text-[#47546A]">
              الإجمالي: {formatPrice(total)} ل.س
            </p>
          )}
        </div>
      )}

      {/* زر الإضافة */}
      <button
        type="button"
        onClick={handleAddToCart}
        disabled={!isAvailable}
        className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl border-[1.5px] border-[#121F3B] py-3 text-sm font-bold shadow-[-2px_3px_0_#121F3B] transition-all active:translate-y-0.5 disabled:cursor-not-allowed disabled:bg-[#F1F5F9] disabled:text-[#47546A] disabled:shadow-none ${
          isRent
            ? "bg-[#F47929] text-white hover:bg-[#e06819]"
            : "bg-[#121F3B] text-white hover:bg-[#1c2e54]"
        }`}
      >
        {!isAvailable ? (
          <>
            <Hourglass size={17} weight="bold" />
            <span>غير متاحة حالياً</span>
          </>
        ) : (
          <>
            <ShoppingCart size={17} weight="bold" />
            <span>{isRent ? "أضف للإيجار في السلة" : "أضف للشراء في السلة"}</span>
          </>
        )}
      </button>

      {/* مزايا الخدمة */}
      <ul className="mt-4 space-y-2 text-[12px] font-semibold text-[#47546A]">
        <li className="flex items-start gap-2">
          <Check size={14} weight="bold" className="mt-0.5 shrink-0 text-[#16A34A]" />
          <span>توصيل لكل المحافظات — الدفع عند الاستلام</span>
        </li>

        <li className="flex items-start gap-2">
          <Check size={14} weight="bold" className="mt-0.5 shrink-0 text-[#16A34A]" />
          <span>ضمان نظافة واكتمال القطع قبل التسليم</span>
        </li>

        {product.rulesVideoUrl && (
          <li className="flex items-start gap-2">
            <Check size={14} weight="bold" className="mt-0.5 shrink-0 text-[#16A34A]" />
            <span>دليل شرح القواعد بالفيديو</span>
          </li>
        )}
      </ul>
    </section>
  );
}

export default ProductPurchasePanel;
