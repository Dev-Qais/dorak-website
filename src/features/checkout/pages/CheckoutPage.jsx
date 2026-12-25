import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  CheckCircle,
  CreditCard,
  Info,
  Lock,
  Money,
  ShoppingBag,
  Warning,
} from "@phosphor-icons/react";

import CheckoutStepper from "../components/CheckoutStepper";
import OrderSummaryCard from "../components/OrderSummaryCard";

import useCartStore from "../../../store/cartStore";
import useAuthStore from "../../../store/authStore";
import useGovernorates from "../../../hooks/useGovernorates";
import { useCartQuote } from "../../../hooks/orders/useCartQuote";
import { useCreateOrder } from "../../../hooks/orders/useCreateOrder";
import { useCheckout } from "../../../hooks/payments/useCheckout";

import { toOrderItems, governorateName } from "../../../api/orders/orderMapper";

import { buildConfirmedOrder, saveConfirmedOrder } from "../confirmedOrder";

const MAX_ORDER_ITEMS = 6;

const FIELD =
  "w-full rounded-xl border-[1.5px] border-[#EAD7C9] bg-[#FFF9F5] px-3 py-2.5 text-[13px] font-semibold text-[#121F3B] outline-none transition-colors placeholder:text-[#94A3B8] focus:border-[#F47929]";

function Label({ children, hint }) {
  return (
    <span className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-[#121F3B]">
      {children}
      {hint && <span className="font-semibold text-[#94A3B8]">{hint}</span>}
    </span>
  );
}

function itemMeta(item) {
  const kind = item.items?.length ? `${item.items.length} ألعاب` : "لعبة";
  const mode = item.mode === "buy" ? "شراء" : "إيجار";

  const units =
    item.mode === "buy"
      ? `${item.quantity || 1} قطعة`
      : `${item.weeks || 1} ${item.weeks === 1 ? "أسبوع" : "أسابيع"}`;

  return `${kind} | ${mode} | ${units}`;
}

/** C-04_Checkout — صفحة إتمام الطلب. */
function CheckoutPage() {
  const navigate = useNavigate();

  const cartItems = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const { data: governorates = [] } = useGovernorates();

  const createOrder = useCreateOrder();
  const checkoutMutation = useCheckout();

  const [district, setDistrict] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState("");

  // طريقة الدفع المختارة
  const [paymentMethod, setPaymentMethod] = useState("COD");

  // الطلب الذي تم إنشاؤه وننتظر إتمام Checkout له
  const [paymentOrder, setPaymentOrder] = useState(null);

  const customerName =
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.name ||
    "";

  const customerPhone = user?.phone || "";
  const customerEmail = user?.email || "";

  const governorateKey = user?.governorate || "Aleppo";
  const cityLabel = governorateName(governorateKey);

  const orderItems = useMemo(() => toOrderItems(cartItems), [cartItems]);

  const quote = useCartQuote({
    items: orderItems,
    governorate: governorateKey,
    enabled: orderItems.length > 0 && orderItems.length <= MAX_ORDER_ITEMS,
  });

  // الحساب المحلي في حال عدم توفر تسعيرة الخادم
  const localSubtotal = cartItems.reduce((sum, item) => {
    const units = item.mode === "buy" ? item.quantity || 1 : item.weeks || 1;

    return sum + item.price * units;
  }, 0);

  const localDeliveryFee = Number(
    governorates.find((item) => item.key === governorateKey)?.deliveryFee ?? 0,
  );

  const hasServerQuote = quote.isSuccess && quote.data?.total > 0;

  const subtotal = hasServerQuote ? quote.data.subtotal : localSubtotal;

  const deliveryFee = hasServerQuote
    ? quote.data.deliveryFee
    : localDeliveryFee;

  const total = hasServerQuote
    ? quote.data.total
    : localSubtotal + localDeliveryFee;

  const summaryItems = cartItems.map((item) => ({
    key: item.cartKey,
    name: item.name,
    meta: itemMeta(item),
    price:
      item.price * (item.mode === "buy" ? item.quantity || 1 : item.weeks || 1),
    image: item.image,
  }));

  const tooManyItems = cartItems.length > MAX_ORDER_ITEMS;

  // استدعاء Checkout لطلب تم إنشاؤه مسبقاً
  function handleCheckout(order) {
    if (!order?.id) {
      return;
    }

    checkoutMutation.mutate(order.id, {
      onSuccess: (data) => {
        if (!data?.checkoutUrl) {
          return;
        }

        window.location.assign(data.checkoutUrl);
      },
    });
  }

  function handleRetryCheckout() {
    if (!paymentOrder?.id) return;

    handleCheckout(paymentOrder);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setFormError("");

    if (!district.trim() || address.trim().length < 5) {
      setFormError("يرجى تعبئة الحي والعنوان التفصيلي (5 أحرف على الأقل).");
      return;
    }

    if (tooManyItems) {
      setFormError(`الحد الأقصى ${MAX_ORDER_ITEMS} منتجات في الطلب الواحد.`);
      return;
    }

    if (paymentOrder) {
      setFormError(
        "تم إنشاء الطلب مسبقاً. أعد محاولة الدفع بدلاً من إنشاء طلب جديد.",
      );
      return;
    }

    // الباك يقبل حقلاً نصياً واحداً للعنوان
    const addressDetails = [
      `${cityLabel} - ${district.trim()}`,
      address.trim(),
      notes.trim() ? `ملاحظات: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("، ")
      .slice(0, 500);

    createOrder.mutate(
      {
        items: orderItems,
        addressDetails,
        acceptTerms: true,
        paymentMethod,
      },
      {
        onSuccess: (order) => {
          // تجهيز بيانات صفحة التأكيد
          const confirmedOrder = buildConfirmedOrder({
            order,
            cartItems,
            customerName,
            customerPhone,
            city: cityLabel,
            district: district.trim(),
            addressDetails,
            subtotal,
            deliveryFee,
            total,
          });

          saveConfirmedOrder(confirmedOrder);

          if (paymentMethod === "NEXI") {
            // نحفظ الطلب حتى لا ننشئ طلباً مكرراً عند فشل الدفع
            setPaymentOrder(order);
            clearCart();

            // بدء جلسة الدفع الإلكتروني
            handleCheckout(order);

            return;
          }

          // الدفع عند الاستلام: السلوك السابق كما هو
          clearCart();

          navigate(
            order.id
              ? `/checkout/confirmation/${order.id}`
              : "/checkout/confirmation",
            {
              state: {
                order: confirmedOrder,
              },
            },
          );
        },
      },
    );
  }

  if (cartItems.length === 0 && !paymentOrder) {
    return (
      <main
        dir="rtl"
        className="mx-auto flex min-h-[55vh] w-full max-w-[1180px] flex-col items-center justify-center px-4 py-12"
      >
        <span className="flex size-16 items-center justify-center rounded-2xl border-[1.5px] border-[#121F3B] bg-white text-[#F47929]">
          <ShoppingBag size={30} weight="bold" />
        </span>

        <h1 className="mt-4 text-xl font-extrabold text-[#121F3B]">
          سلتك فارغة
        </h1>

        <p className="mt-2 text-sm text-[#64748B]">
          اختر لعبة أو باقة قبل إتمام الطلب.
        </p>

        <Link
          to="/catalog"
          className="mt-5 inline-flex items-center gap-2 rounded-xl border-[1.5px] border-[#121F3B] bg-[#F47929] px-5 py-3 text-sm font-bold text-white shadow-[-2px_2px_0_#121F3B] transition-colors hover:bg-[#e06819]"
        >
          تصفّح الكتالوج
          <ArrowLeft size={16} weight="bold" />
        </Link>
      </main>
    );
  }

  const apiError = createOrder.error?.response?.data?.message;

  const checkoutError =
    checkoutMutation.error?.response?.data?.message ||
    checkoutMutation.error?.message;

  return (
    <main
      dir="rtl"
      className="mx-auto w-full max-w-[1180px] px-4 pt-6 pb-16 sm:px-6 sm:pt-8 lg:px-8"
    >
      <nav
        aria-label="مسار التنقل"
        className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-[#47546A]"
      >
        <Link to="/" className="transition-colors hover:text-[#F47929]">
          الرئيسية
        </Link>

        <span aria-hidden="true">/</span>

        <Link to="/cart" className="transition-colors hover:text-[#F47929]">
          السلة
        </Link>

        <span aria-hidden="true">/</span>

        <span aria-current="page" className="font-semibold text-[#121F3B]">
          إتمام الطلب
        </span>
      </nav>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="flex items-center gap-2 text-[22px] font-extrabold text-[#121F3B]">
          <img
            src="/assets/catalog/hero-triangle.svg"
            alt=""
            aria-hidden="true"
            className="h-[18px] w-[15px] shrink-0"
          />
          <span>إتمام الطلب</span>
        </h1>

        <CheckoutStepper current={1} />
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_360px]"
      >
        <div className="min-w-0 space-y-4">
          {/* تنبيه نطاق التوصيل */}
          <div className="flex items-start gap-2.5 rounded-[14px] border-[1.5px] border-[#F47929] bg-[#FFF2EB] p-3.5">
            <Info
              size={18}
              weight="bold"
              className="mt-0.5 shrink-0 text-[#F47929]"
            />

            <div>
              <p className="text-[13px] font-extrabold text-[#121F3B]">
                تنبيه التوصيل: الخدمة متاحة حالياً داخل مدينة حلب فقط.
              </p>

              <p className="mt-1 text-[12px] font-semibold text-[#475569]">
                خارج حلب؟ تواصل مع فريق دورك عبر واتساب لترتيب التوصيل.
              </p>
            </div>
          </div>

          {/* حساب صاحب الطلب */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border-[1.5px] border-[#EAD7C9] bg-[#FFF9F5] px-3.5 py-3">
            <p className="text-[12px] font-bold text-[#121F3B]">
              الطلب مسجّل بحساب:{" "}
              <span className="text-[#F47929]">{customerName || "—"}</span>
              {customerEmail && (
                <span className="mr-2 font-semibold text-[#94A3B8]">
                  {customerEmail}
                </span>
              )}
            </p>

            <button
              type="button"
              onClick={logout}
              className="text-[12px] font-bold text-[#F47929] transition-colors hover:text-[#F47929]"
            >
              تبديل الحساب
            </button>
          </div>

          {/* 1. عنوان وبيانات التوصيل */}
          <section className="rounded-[14px] border-[1.5px] border-[#121F3B] bg-white p-4 shadow-[3px_3px_0_#121F3B] sm:p-5">
            <h2 className="text-[15px] font-extrabold text-[#121F3B]">
              1. عنوان وبيانات التوصيل
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block">
                <Label>الاسم الكامل *</Label>

                <input
                  type="text"
                  value={customerName}
                  readOnly
                  className={`${FIELD} cursor-not-allowed`}
                />
              </label>

              <label className="block">
                <Label hint="— للتواصل السريع عند التسليم">
                  رقم الهاتف / واتساب *
                </Label>

                <input
                  type="tel"
                  value={customerPhone}
                  readOnly
                  dir="ltr"
                  className={`${FIELD} cursor-not-allowed text-right`}
                />
              </label>

              <label className="block">
                <Label>المدينة</Label>

                <span className="relative block">
                  <input
                    type="text"
                    value={cityLabel}
                    readOnly
                    className={`${FIELD} cursor-not-allowed pl-9`}
                  />

                  <Lock
                    size={15}
                    weight="bold"
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]"
                  />
                </span>
              </label>

              <label className="block">
                <Label>الحي / المنطقة *</Label>

                <input
                  type="text"
                  value={district}
                  onChange={(event) => setDistrict(event.target.value)}
                  placeholder="مثال: الفرقان"
                  className={FIELD}
                />
              </label>

              <label className="block sm:col-span-2">
                <Label>العنوان التفصيلي *</Label>

                <input
                  type="text"
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  placeholder="الشارع، اسم البناء، الطابق، علامة واضحة..."
                  className={FIELD}
                />
              </label>

              <label className="block sm:col-span-2">
                <Label>ملاحظات للمندوب (اختياري)</Label>

                <textarea
                  rows={3}
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="مثال: يفضّل التوصيل بعد الساعة 5 مساءً."
                  className={`${FIELD} resize-none`}
                />
              </label>
            </div>
          </section>

          {/* 2. طريقة الدفع */}
          <section className="rounded-[14px] border-[1.5px] border-[#121F3B] bg-white p-4 shadow-[3px_3px_0_#121F3B] sm:p-5">
            <h2 className="text-[15px] font-extrabold text-[#121F3B]">
              2. طريقة الدفع
            </h2>

            <div className="mt-3 space-y-3">
              {/* الدفع عند الاستلام */}
              <label
                className={`flex cursor-pointer items-start gap-3 rounded-xl border-[1.5px] p-3.5 transition-colors ${
                  paymentMethod === "COD"
                    ? "border-[#F47929] bg-[#FFF2EB]"
                    : "border-[#EAD7C9] bg-[#FFF9F5] hover:border-[#F47929]/60"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="COD"
                  checked={paymentMethod === "COD"}
                  onChange={() => setPaymentMethod("COD")}
                  className="mt-1 size-4 accent-[#F47929]"
                />

                <Money
                  size={22}
                  weight="bold"
                  className="mt-0.5 shrink-0 text-[#F47929]"
                />

                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-extrabold text-[#121F3B]">
                    الدفع نقداً عند الاستلام
                  </span>

                  <span className="mt-1 block text-[12px] font-semibold text-[#475569]">
                    ادفع للمندوب عند استلام الطلب والتأكد منه.
                  </span>
                </span>

                {paymentMethod === "COD" && (
                  <Check
                    size={20}
                    weight="bold"
                    className="shrink-0 text-[#F47929]"
                  />
                )}
              </label>

              {/* الدفع الإلكتروني */}
              <label
                className={`flex cursor-pointer items-start gap-3 rounded-xl border-[1.5px] p-3.5 transition-colors ${
                  paymentMethod === "NEXI"
                    ? "border-[#F47929] bg-[#FFF2EB]"
                    : "border-[#EAD7C9] bg-[#FFF9F5] hover:border-[#F47929]/60"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="NEXI"
                  checked={paymentMethod === "NEXI"}
                  onChange={() => setPaymentMethod("NEXI")}
                  className="mt-1 size-4 accent-[#F47929]"
                />

                <CreditCard
                  size={22}
                  weight="bold"
                  className="mt-0.5 shrink-0 text-[#F47929]"
                />

                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-extrabold text-[#121F3B]">
                    الدفع الإلكتروني
                  </span>

                  <span className="mt-1 block text-[12px] font-semibold text-[#475569]">
                    انتقل إلى بوابة الدفع الإلكتروني لإتمام عملية الدفع.
                  </span>
                </span>

                {paymentMethod === "NEXI" && (
                  <Check
                    size={20}
                    weight="bold"
                    className="shrink-0 text-[#F47929]"
                  />
                )}
              </label>
            </div>
          </section>
        </div>

        {/* ملخص الطلب */}
        <div className="lg:sticky lg:top-24">
          <OrderSummaryCard
            title="ملخص طلبك"
            items={summaryItems}
            subtotal={subtotal}
            deliveryFee={deliveryFee}
            deliveryLabel={`رسوم التوصيل داخل ${cityLabel}`}
            total={total}
            totalLabel="الإجمالي التقديري"
            editHref="/cart"
          >
            {(formError || apiError || tooManyItems || checkoutError) && (
              <p className="mt-3 flex items-start gap-2 rounded-xl border-[1.5px] border-red-200 bg-red-50 p-2.5 text-[12px] font-bold text-red-700">
                <Warning size={15} weight="bold" className="mt-0.5 shrink-0" />

                <span>
                  {formError ||
                    checkoutError ||
                    apiError ||
                    `الحد الأقصى ${MAX_ORDER_ITEMS} منتجات في الطلب الواحد.`}
                </span>
              </p>
            )}

            {paymentOrder && checkoutMutation.isError && (
              <button
                type="button"
                onClick={handleRetryCheckout}
                disabled={checkoutMutation.isPending}
                className="mt-3 w-full rounded-xl border-[1.5px] border-[#121F3B] bg-white py-3 text-sm font-bold text-[#121F3B] transition hover:bg-[#FFF2EB] disabled:opacity-60"
              >
                إعادة محاولة الدفع
              </button>
            )}

            {paymentOrder && checkoutMutation.isSuccess && (
              <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-bold text-emerald-700">
                تم تجهيز جلسة الدفع بنجاح، سيتم تحويلك إلى صفحة الدفع.
              </div>
            )}

            <button
              type="submit"
              disabled={
                createOrder.isPending ||
                checkoutMutation.isPending ||
                tooManyItems ||
                Boolean(paymentOrder)
              }
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border-[2px] border-[#121F3B] bg-[#F47929] py-3 text-sm font-bold text-white transition-all active:translate-y-0.5 disabled:cursor-not-allowed disabled:bg-[#F1F5F9] disabled:text-[#94A3B8]"
            >
              <CheckCircle size={17} weight="bold" />

              <span>
                {createOrder.isPending
                  ? "جارٍ إنشاء الطلب..."
                  : checkoutMutation.isPending
                    ? "جارٍ تجهيز الدفع..."
                    : paymentOrder
                      ? "تم إنشاء الطلب"
                      : paymentMethod === "NEXI"
                        ? "إنشاء الطلب والانتقال للدفع"
                        : "تأكيد الطلب الآن"}
              </span>
            </button>

            <p className="mt-3 text-center text-[11px] font-semibold leading-relaxed text-[#94A3B8]">
              {paymentMethod === "NEXI"
                ? "سيتم إنشاء الطلب ثم بدء جلسة الدفع الإلكتروني."
                : "سيتواصل معك فريق دورك عبر واتساب لتأكيد موعد التسليم."}
            </p>
          </OrderSummaryCard>
        </div>
      </form>
    </main>
  );
}

export default CheckoutPage;
