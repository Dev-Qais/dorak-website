import { useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Trash2,
  Plus,
  Minus,
  Truck,
  ArrowLeft,
  Sparkles,
  MessageCircle,
  Package,
} from "lucide-react";

import Button from "../ui/Button";
import useCartStore from "../../store/cartStore";
import useAuthStore from "../../store/authStore";

const WHATSAPP_URL = "https://wa.me/";

function formatPrice(price) {
  const numericPrice = Number(price);

  return Number.isFinite(numericPrice)
    ? numericPrice.toLocaleString("en-US")
    : "0";
}

function weeksLabel(weeks) {
  return weeks === 1 ? "أسبوع" : "أسابيع";
}

function CartItem({ item, onRemove, onUpdateWeeks, onUpdateQuantity }) {
  return (
    <article className="rounded-2xl border-2 border-navy bg-white p-3 shadow-[3px_3px_0_#121F3B] sm:p-4">
      <div className="flex items-start gap-3">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="size-[76px] shrink-0 rounded-xl border border-border-warm object-cover sm:size-[84px]"
          />
        ) : (
          <div className="flex size-[76px] shrink-0 items-center justify-center rounded-xl border border-border-warm bg-cream text-orange sm:size-[84px]">
            <Package size={26} />
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="text-sm font-black text-navy sm:text-base">
                {item.name}
                {item.englishName && (
                  <span className="mr-1 font-english">
                    - {item.englishName}
                  </span>
                )}
              </h3>

              {item.category && (
                <span className="mt-1 inline-flex rounded-full bg-cream px-2.5 py-1 text-[10px] font-bold text-navy">
                  {item.category}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onRemove}
              aria-label={`حذف ${item.name} من السلة`}
              className="shrink-0 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 size={17} />
            </button>
          </div>

          {item.description && (
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-gray-600">
              {item.description}
            </p>
          )}

          {item.items?.length > 0 && (
            <p className="mt-1 text-xs text-gray-600">
              {item.items.join("، ")}
            </p>
          )}
        </div>
      </div>

      <div className="my-3 border-t border-border-warm" />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <strong className="text-sm font-black text-navy sm:text-base">
            {formatPrice(
              item.price *
                (item.mode === "buy" ? item.quantity || 1 : item.weeks),
            )}{" "}
            ل.س
        </strong>

        {item.mode === "buy" ? (
          <div className="flex items-center gap-2 rounded-xl border-2 border-navy px-2 py-1">
            <button
              type="button"
              onClick={() => onUpdateQuantity((item.quantity || 1) + 1)}
              aria-label="زيادة الكمية"
              className="flex size-6 items-center justify-center rounded-md text-navy transition-colors hover:bg-cream"
            >
              <Plus size={15} />
            </button>

            <span className="min-w-[58px] text-center text-xs font-bold text-navy">
              الكمية: {item.quantity || 1}
            </span>

            <button
              type="button"
              onClick={() => onUpdateQuantity((item.quantity || 1) - 1)}
              disabled={(item.quantity || 1) <= 1}
              aria-label="تقليل الكمية"
              className="flex size-6 items-center justify-center rounded-md text-navy transition-colors hover:bg-cream disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Minus size={15} />
            </button>
          </div>
        ) : (
        <div
          dir="rtl"
          className="flex items-center gap-3 rounded-xl border-2 border-navy px-2 py-1.5"
        >
          <button
            type="button"
            onClick={() => onUpdateWeeks(item.weeks + 1)}
            aria-label="زيادة أسابيع الإيجار"
            className="flex size-6 items-center justify-center rounded-md text-navy transition-colors hover:bg-cream"
          >
            <Plus size={15} />
          </button>

          <span className="min-w-[58px] text-center text-xs font-bold text-navy">
            {item.weeks} {weeksLabel(item.weeks)}
          </span>

          <button
            type="button"
            onClick={() => onUpdateWeeks(Math.max(1, item.weeks - 1))}
            disabled={item.weeks <= 1}
            aria-label="تقليل أسابيع الإيجار"
            className="flex size-6 items-center justify-center rounded-md text-navy transition-colors hover:bg-cream disabled:cursor-not-allowed disabled:opacity-30"
          >
            <Minus size={15} />
          </button>
        </div>
        )}
      </div>
    </article>
  );
}

function CartDrawer({ isOpen, onClose }) {
  const items = useCartStore((state) => state.items);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateWeeks = useCartStore((state) => state.updateWeeks);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const navigate = useNavigate();
  const location = useLocation();

  const cartCount = items.length;

  const subtotal = items.reduce(
    (total, item) =>
      total +
      item.price * (item.mode === "buy" ? item.quantity || 1 : item.weeks),
    0,
  );

  // رسالة واتساب جاهزة بتفاصيل الحجز (لا يوجد endpoint لإنشاء الطلبات بعد).
  const whatsappHref = useMemo(() => {
    const lines = items.map(
      (item) =>
        `• ${item.name}${
          item.englishName ? ` (${item.englishName})` : ""
        } — ${
          item.mode === "buy"
            ? `شراء مباشر، الكمية ${item.quantity || 1}`
            : `${item.weeks} ${weeksLabel(item.weeks)}`
        } — ${formatPrice(
          item.price *
            (item.mode === "buy" ? item.quantity || 1 : item.weeks),
        )} ل.س`,
    );

    const message = [
      "مرحباً، أرغب بتأكيد حجز الألعاب التالية من دورك:",
      ...lines,
      `الإجمالي التقديري: ${formatPrice(subtotal)} ل.س`,
    ].join("\n");

    return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
  }, [items, subtotal]);

  function handleLoginRedirect() {
    onClose();
    navigate("/login", { state: { from: location } });
  }

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex justify-end bg-navy/45"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.aside
            dir="rtl"
            role="dialog"
            aria-modal="true"
            aria-label="سلة التسوق"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
            className="flex h-full w-full max-w-[440px] flex-col border-l-2 border-navy bg-[#FFFBF8] shadow-[-8px_0_30px_rgba(18,31,59,0.12)]"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b-2 border-navy px-5 py-5 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="text-orange ">◀</span>
                <h2 className="text-xl font-black text-navy">سلة سهرتك</h2>

                <span className="flex size-7 items-center justify-center rounded-full border-2 border-navy bg-orange font-english text-xs font-black text-navy">
                  {cartCount}
                </span>

              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="إغلاق السلة"
                className="flex size-10 items-center justify-center rounded-xl border-2 border-navy bg-white text-navy transition-colors hover:bg-cream"
              >
                <X size={20} />
              </button>
            </div>

            {/* Delivery Notice */}
            <div className="shrink-0 px-5 pt-5 sm:px-6">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-orange/20 bg-cream px-3 py-3 text-xs font-bold text-navy sm:text-sm">
                <span>توصيل للمحافظات | دفع عند الاستلام | دليل QR</span>
                <Truck size={19} className="shrink-0 text-orange" />
              </div>
            </div>

            {/* Cart Items */}
            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
              {items.length > 0 ? (
                items.map((item) => (
                  <CartItem
                    key={item.cartKey}
                    item={item}
                    onRemove={() => removeFromCart(item.cartKey)}
                    onUpdateWeeks={(weeks) => updateWeeks(item.cartKey, weeks)}
                    onUpdateQuantity={(quantity) =>
                      updateQuantity(item.cartKey, quantity)
                    }
                  />
                ))
              ) : (
                <div className="flex h-full min-h-[260px] flex-col items-center justify-center text-center">
                  <div className="mb-4 flex size-16 items-center justify-center rounded-2xl bg-cream text-orange">
                    <Sparkles size={30} />
                  </div>

                  <h3 className="text-lg font-black text-navy">
                    سلتك لسه فاضية!
                  </h3>

                  <p className="mt-2 max-w-[240px] text-sm leading-relaxed text-gray-600">
                    اختار ألعابك المفضلة وجهّز سهرتك معنا.
                  </p>

                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-5 font-bold text-orange underline underline-offset-4"
                  >
                    متابعة التصفح
                  </button>
                </div>
              )}
            </div>

            {/* Summary */}
            {items.length > 0 && (
              <div className="shrink-0 border-t-2 border-navy bg-white px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3 text-sm font-bold text-gray-600">
                    <span>المجموع الفرعي ({cartCount} منتجات)</span>
                    <strong className="text-navy">
                      {formatPrice(subtotal)} ل.س
                    </strong>
                  </div>

                  <div className="flex items-center justify-between gap-3 text-sm font-bold text-gray-600">
                    <span>رسوم التوصيل</span>
                    <span className="text-xs text-purple-700">
                      تُحدد حسب المحافظة
                    </span>
                  </div>

                  <div className="border-t border-border-warm pt-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-lg font-black text-navy">
                        الإجمالي التقديري
                      </span>
                      <strong className="text-lg font-black text-orange">
                        {formatPrice(subtotal)} ل.س
                      </strong>
                    </div>
                  </div>
                </div>

                {isAuthenticated ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    onClick={onClose}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-navy bg-orange px-6 py-3 text-base font-bold text-white shadow-[3px_3px_0_#121F3B] transition-colors hover:bg-orange-active"
                  >
                    <MessageCircle size={19} />
                    <span>أكّد الحجز عبر واتساب</span>
                  </a>
                ) : (
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={handleLoginRedirect}
                    className="mt-4 w-full !rounded-xl border-2 border-navy shadow-[3px_3px_0_#121F3B]"
                  >
                    سجّل الدخول لإتمام الطلب
                    <ArrowLeft size={19} />
                  </Button>
                )}

                <div className="mt-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="text-sm font-black text-navy transition-colors hover:text-orange"
                  >
                    متابعة التصفح
                  </button>

                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs font-bold text-gray-500 underline underline-offset-4 transition-colors hover:text-red-600"
                  >
                    إفراغ السلة
                  </button>
                </div>

                <p className="mt-3 text-center text-[11px] leading-relaxed text-gray-500">
                  توصيل داخل حلب | تأكيد سريع عبر واتساب
                </p>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default CartDrawer;
