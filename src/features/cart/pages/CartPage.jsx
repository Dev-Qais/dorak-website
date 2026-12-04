import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Trash,
} from "@phosphor-icons/react";
import useCartStore from "../../../store/cartStore";
import useAuthStore from "../../../store/authStore";

function formatPrice(value) {
  return Number(value || 0).toLocaleString("en-US");
}

function CartPage() {
  const items = useCartStore((state) => state.items);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateWeeks = useCartStore((state) => state.updateWeeks);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const navigate = useNavigate();
  const location = useLocation();

  const subtotal = items.reduce((total, item) => {
    const units = item.mode === "buy" ? item.quantity || 1 : item.weeks;
    return total + item.price * units;
  }, 0);

  return (
    <main
      dir="rtl"
      className="mx-auto min-h-[65vh] w-full max-w-[1180px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
    >
      <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-[#6D4092]">سهرتك تبدأ من هنا</p>
          <h1 className="mt-1 text-3xl font-extrabold text-[#121F3B]">
            سلة سهرتك
          </h1>
        </div>
        <Link
          to="/catalog"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#121F3B] transition-colors hover:text-[#F47929]"
        >
          متابعة التسوق
          <ArrowLeft size={17} weight="bold" />
        </Link>
      </header>

      {items.length === 0 ? (
        <section className="flex flex-col items-center rounded-[20px] border-2 border-[#121F3B] bg-[#FFF8F4] px-5 py-14 text-center shadow-[4px_4px_0_#121F3B]">
          <span className="flex size-16 items-center justify-center rounded-2xl border-[1.5px] border-[#121F3B] bg-white text-[#F47929]">
            <ShoppingBag size={30} weight="bold" />
          </span>
          <h2 className="mt-4 text-xl font-extrabold text-[#121F3B]">
            سلتك فارغة حالياً
          </h2>
          <p className="mt-2 text-sm text-[#64748B]">
            اختر لعبة أو باقة وجهّز سهرتك القادمة.
          </p>
          <Link
            to="/catalog"
            className="mt-5 inline-flex items-center gap-2 rounded-xl border-[1.5px] border-[#121F3B] bg-[#F47929] px-5 py-3 text-sm font-bold text-white shadow-[-2px_2px_0_#121F3B] transition-colors hover:bg-[#e06819]"
          >
            تصفح الكتالوج
            <ArrowLeft size={16} weight="bold" />
          </Link>
        </section>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
          <section aria-label="منتجات السلة" className="space-y-4">
            {items.map((item) => {
              const quantity = Math.max(1, item.quantity || 1);
              const count =
                item.mode === "buy"
                  ? quantity
                  : Math.max(1, item.weeks || 1);
              const itemTotal = item.price * count;
              const productPath = `/catalog/${encodeURIComponent(
                item.slug || item.id,
              )}`;

              return (
                <article
                  key={item.cartKey}
                  className="rounded-2xl border-[1.5px] border-[#121F3B] bg-white p-4 shadow-[3px_3px_0_#121F3B] sm:p-5"
                >
                  <div className="flex items-start gap-4">
                    <Link
                      to={productPath}
                      aria-label={`تفاصيل ${item.name}`}
                      className="flex size-[76px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#121F3B] bg-[#FFF8F4] sm:size-[88px]"
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt=""
                          className="size-full object-cover"
                        />
                      ) : (
                        <ShoppingBag
                          size={27}
                          weight="bold"
                          className="text-[#94A3B8]"
                        />
                      )}
                    </Link>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <Link
                            to={productPath}
                            className="line-clamp-1 font-extrabold text-[#121F3B] hover:text-[#F47929]"
                          >
                            {item.name}
                          </Link>
                          <span className="mt-1 inline-flex rounded-full bg-[#FFF2EB] px-2.5 py-1 text-[11px] font-bold text-[#6D4092]">
                            {item.mode === "buy" ? "شراء مباشر" : "إيجار أسبوعي"}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.cartKey)}
                          aria-label={`حذف ${item.name} من السلة`}
                          className="flex size-9 shrink-0 items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash size={18} weight="bold" />
                        </button>
                      </div>

                      {item.description && (
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#64748B]">
                          {item.description}
                        </p>
                      )}

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <div className="inline-flex items-center gap-3 rounded-xl border border-[#121F3B]/20 bg-[#FFF8F4] px-2 py-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              item.mode === "buy"
                                ? updateQuantity(item.cartKey, count + 1)
                                : updateWeeks(item.cartKey, count + 1)
                            }
                            aria-label={
                              item.mode === "buy"
                                ? "زيادة الكمية"
                                : "زيادة أسابيع الإيجار"
                            }
                            className="flex size-7 items-center justify-center rounded-lg text-[#121F3B] transition-colors hover:bg-white"
                          >
                            <Plus size={15} weight="bold" />
                          </button>

                          <span className="min-w-[75px] text-center text-xs font-bold text-[#121F3B]">
                            {item.mode === "buy"
                              ? `${count} ${count === 1 ? "قطعة" : "قطع"}`
                              : `${count} ${count === 1 ? "أسبوع" : "أسابيع"}`}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              item.mode === "buy"
                                ? updateQuantity(item.cartKey, count - 1)
                                : updateWeeks(item.cartKey, count - 1)
                            }
                            disabled={count <= 1}
                            aria-label={
                              item.mode === "buy"
                                ? "تقليل الكمية"
                                : "تقليل أسابيع الإيجار"
                            }
                            className="flex size-7 items-center justify-center rounded-lg text-[#121F3B] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            <Minus size={15} weight="bold" />
                          </button>
                        </div>

                        <strong className="text-sm font-extrabold text-[#F47929]">
                          {formatPrice(itemTotal)} ل.س
                        </strong>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>

          <aside className="rounded-2xl border-[1.5px] border-[#121F3B] bg-white p-5 shadow-[3px_3px_0_#121F3B] lg:sticky lg:top-24">
            <h2 className="text-lg font-extrabold text-[#121F3B]">
              ملخص الطلب
            </h2>
            <div className="mt-4 flex items-center justify-between gap-3 text-sm font-semibold text-[#47546A]">
              <span>المنتجات</span>
              <span>{items.length}</span>
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#EFE6E0] pt-4">
              <span className="font-bold text-[#121F3B]">الإجمالي</span>
              <strong className="text-lg font-extrabold text-[#F47929]">
                {formatPrice(subtotal)} ل.س
              </strong>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#64748B]">
              رسوم التوصيل تُحدد حسب المحافظة وتُضاف عند تأكيد الطلب.
            </p>

            {isAuthenticated ? (
              <Link
                to="/checkout"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border-[1.5px] border-[#121F3B] bg-[#F47929] py-3 text-sm font-bold text-white shadow-[-2px_2px_0_#121F3B] transition-colors hover:bg-[#e06819]"
              >
                <span>متابعة إلى إتمام الطلب</span>
                <ArrowLeft size={17} weight="bold" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => navigate("/login", { state: { from: location } })}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border-[1.5px] border-[#121F3B] bg-[#121F3B] py-3 text-sm font-bold text-white shadow-[-2px_2px_0_#121F3B] transition-colors hover:bg-[#1c2e54]"
              >
                <span>سجّل الدخول لإتمام الطلب</span>
                <ArrowLeft size={17} weight="bold" />
              </button>
            )}
            <button
              type="button"
              onClick={clearCart}
              className="mt-3 w-full rounded-xl border border-[#121F3B]/25 bg-[#FFF8F4] py-2.5 text-sm font-bold text-[#47546A] transition-colors hover:border-red-300 hover:text-red-600"
            >
              إفراغ السلة
            </button>
          </aside>
        </div>
      )}
    </main>
  );
}

export default CartPage;
