import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  Hourglass,
  Minus,
  Plus,
  ShoppingCart,
  Sparkle,
  Stack,
} from "@phosphor-icons/react";

import useCartStore from "../../../../store/cartStore";
import { isProductAvailable } from "../../../../api/catalog/availability";

function formatPrice(value) {
  return Number(value || 0).toLocaleString("en-US");
}

function weeksLabel(weeks) {
  return weeks === 1 ? "أسبوع" : "أسابيع";
}

const SERVICE_POINTS = [
  "توصيل سريع | الدفع عند الاستلام",
  "ضمان نظافة واكتمال 100% من القطع",
  "كود QR لشرح القواعد بدقيقة داخل البوكس",
];

/** بطاقة الحجز (buy box) في العمود الأيسر من صفحة التفاصيل. */
function ProductPurchasePanel({ product }) {
  const addToCart = useCartStore((state) => state.addToCart);
  const navigate = useNavigate();

  const [mode, setMode] = useState("rent");
  const [weeks, setWeeks] = useState(1);

  const isBundle = product.type === "bundle";

  // نفس حساب التوفر المستخدم في بطاقة الكتالوج (الكمية 0 = غير متاح)
  const isAvailable = isProductAvailable(product);

  const isRent = isBundle || mode === "rent";
  const canChooseMode = !isBundle;
  const canBuy = product.purchasePrice > 0;

  const unitPrice = isRent ? product.rentalPrice : product.purchasePrice;
  const total = isRent ? unitPrice * weeks : unitPrice;

  const gameNames = (product.games || []).map((game) => game.name).filter(Boolean);

  const subtitle = isBundle
    ? `تشمل ${product.games?.length || 0} ألعاب: ${gameNames.join("، ")}`
    : "إيجار أسبوعي أو شراء مباشر";

  function handleAddToCart() {
    // حماية إضافية: لا نضيف للسلة أبداً إذا كانت اللعبة مؤجرة حالياً
    if (!isAvailable) return;

    addToCart(product, { mode: isBundle ? "rent" : mode, weeks });
    navigate("/cart");
  }

  // ينقل المستخدم إلى قسم البدائل المشابهة أسفل الصفحة، أو للكتالوج إن لم يوجد
  function goToAlternatives(event) {
    const section = document.getElementById("similar-products");

    if (!section) {
      event.preventDefault();
      navigate("/catalog");
      return;
    }

    event.preventDefault();
    section.scrollIntoView({ behavior: "smooth", block: "start" });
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
            isBundle ? "bg-[#FFC233] text-[#121F3B]" : "bg-[#6D4092] text-white"
          }`}
        >
          {isBundle ? (
            <>
              <Stack size={13} weight="bold" />
              <span>باقة {product.games?.length || 0} ألعاب</span>
            </>
          ) : (
            <>
              <Sparkle size={13} weight="bold" />
              <span>لعبة استراتيجية</span>
            </>
          )}
        </span>

        {isAvailable ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#EAD7C9] bg-[#FFF9F5] px-2.5 py-1 text-[11px] font-bold text-black">
            <span
              aria-hidden="true"
              className="size-[7px] rounded-full bg-[#F47929]"
            />
            <span>متاح للحجز</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#47546A] px-2.5 py-1 text-[11px] font-bold text-white">
            <Hourglass size={13} weight="bold" />
            <span>مؤجرة حالياً</span>
          </span>
        )}
      </div>

      <h1 className="mt-3 text-[22px] font-extrabold leading-snug text-[#121F3B]">
        {product.name}
      </h1>

      <p className="mt-1 text-xs font-semibold leading-relaxed text-[#64748B]">
        {subtitle}
      </p>

      {/* اختيار الإيجار أو الشراء — للألعاب الاستراتيجية فقط */}
      {canChooseMode && (
        <div className="mt-4 flex items-center gap-1 rounded-xl border-[1.5px] border-[#121F3B] bg-[#FFF9F5] p-1">
          <button
            type="button"
            onClick={() => setMode("rent")}
            disabled={!isAvailable}
            aria-pressed={isRent}
            className={`h-[38px] flex-1 rounded-[9px] text-[13px] font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
              isRent ? "bg-[#F47929] text-white" : "text-[#121F3B] hover:bg-white"
            }`}
          >
            إيجار أسبوعي
          </button>

          <button
            type="button"
            onClick={() => setMode("buy")}
            disabled={!canBuy || !isAvailable}
            aria-pressed={!isRent}
            className={`h-[38px] flex-1 rounded-[9px] text-[13px] font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
              !isRent ? "bg-[#121F3B] text-white" : "text-[#121F3B] hover:bg-white"
            }`}
          >
            شراء مباشر
          </button>
        </div>
      )}

      {/* السعر */}
      <div className="mt-4">
        <div className="flex items-baseline gap-2">
          <strong className="text-[38px] font-extrabold leading-none text-[#F47929]">
            {formatPrice(unitPrice)}
          </strong>
          <span className="text-sm font-bold text-[#121F3B]">
            {isRent ? "ل.س / أسبوع" : "ل.س"}
          </span>
        </div>

        {isRent && canBuy && (
          <p className="mt-2 text-[12px] font-bold leading-relaxed text-[#6D4092]">
            {isBundle
              ? "أعجبتك لعبة منها؟ يمكنك شراءها بعد التجربة"
              : "أعجبتك اللعبة؟ يمكنك شراءها بعد التجربة"}
          </p>
        )}
      </div>

      {/* مدة الإيجار — العبارة والزر على نفس السطر */}
      {isRent && (
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-sm font-bold text-[#121F3B]">مدة الإيجار</p>

          <div className="flex items-center gap-2 rounded-xl border-[1.5px] border-[#121F3B] px-2 py-1.5">
            <button
              type="button"
              onClick={() => setWeeks((current) => Math.min(12, current + 1))}
              disabled={weeks >= 12 || !isAvailable}
              aria-label="زيادة عدد الأسابيع"
              className="flex size-6 items-center justify-center rounded-lg text-[#121F3B] transition-colors hover:bg-[#FFF2EB] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Plus size={14} weight="bold" />
            </button>

            <span className="min-w-[62px] text-center text-[13px] font-bold text-[#121F3B]">
              {weeks} {weeksLabel(weeks)}
            </span>

            <button
              type="button"
              onClick={() => setWeeks((current) => Math.max(1, current - 1))}
              disabled={weeks <= 1 || !isAvailable}
              aria-label="تقليل عدد الأسابيع"
              className="flex size-6 items-center justify-center rounded-lg text-[#121F3B] transition-colors hover:bg-[#FFF2EB] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Minus size={14} weight="bold" />
            </button>
          </div>
        </div>
      )}

      {isRent && weeks > 1 && (
        <p className="mt-2 text-xs font-bold text-[#47546A]">
          الإجمالي: {formatPrice(total)} ل.س
        </p>
      )}

      {/* زر الإضافة — معطّل بالكامل عند عدم التوفر */}
      {isAvailable ? (
        <button
          type="button"
          onClick={handleAddToCart}
          className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl border-[1.5px] border-[#121F3B] py-3 text-sm font-bold shadow-[-2px_3px_0_#121F3B] transition-all active:translate-y-0.5 ${
            isRent
              ? "bg-[#F47929] text-white hover:bg-[#e06819]"
              : "bg-[#121F3B] text-white hover:bg-[#1c2e54]"
          }`}
        >
          <ShoppingCart size={17} weight="bold" />
          <span>{isBundle ? "أضف الباقة للسلة" : "أضف للسلة"}</span>
        </button>
      ) : (
        <>
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="mt-4 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border-[1.5px] border-[#121F3B]/30 bg-[#E2E8F0] py-3 text-sm font-bold text-[#64748B]"
          >
            <Hourglass size={17} weight="bold" />
            <span>مؤجرة حالياً — غير متاحة للحجز</span>
          </button>

          <a
            href="#similar-products"
            onClick={goToAlternatives}
            className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-xl border-[1.5px] border-[#121F3B] bg-white py-2.5 text-[13px] font-bold text-[#121F3B] transition-colors hover:bg-[#F8FAFC]"
          >
            <span>استعرض بدائل مشابهة</span>
            <ArrowLeft size={15} weight="bold" />
          </a>
        </>
      )}

      {/* مزايا الخدمة */}
      <ul className="mt-4 space-y-2 text-[12px] font-semibold text-[#47546A]">
        {SERVICE_POINTS.map((point) => (
          <li key={point} className="flex items-start gap-2">
            <Check size={14} weight="bold" className="mt-0.5 shrink-0 text-[#F47929]" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ProductPurchasePanel;
