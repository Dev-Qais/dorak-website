import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  Copy,
  MapPin,
  Package,
  WhatsappLogo,
} from "@phosphor-icons/react";

import CheckoutStepper from "../components/CheckoutStepper";
import WhatHappensNext from "../components/WhatHappensNext";

import useAuthStore from "../../../store/authStore";
import { useMyOrder } from "../../../hooks/orders/useMyOrder";
import { governorateName } from "../../../api/orders/orderMapper";
import {
  fromApiOrder,
  itemMetaLabel,
  orderNumberLabel,
  readConfirmedOrder,
  saveConfirmedOrder,
} from "../confirmedOrder";

const WHATSAPP_URL = "https://wa.me/";

function formatPrice(value) {
  return Number(value || 0).toLocaleString("en-US");
}

/** سطر في بطاقة "تفاصيل التوصيل والدفع". */
function DetailRow({ label, value }) {
  return (
    <div className="flex items-center gap-3 text-xs sm:text-sm">
      <span className="shrink-0 text-[#64748B]">{label}</span>
      <span className="min-w-0 font-bold text-[#121F3B]">{value || "—"}</span>
    </div>
  );
}

/** C-05_Confirmation — صفحة تأكيد الطلب. */
function OrderConfirmationPage() {
  const { orderId } = useParams();
  const location = useLocation();
  const user = useAuthStore((state) => state.user);

  const [copied, setCopied] = useState(false);

  // 1) الطلب الممرَّر من صفحة الدفع، 2) آخر طلب محفوظ في sessionStorage (يصمد أمام F5)
  const stateOrder = location.state?.order || null;
  const storedOrder = useMemo(() => readConfirmedOrder(), []);

  const cachedOrder = useMemo(() => {
    const candidate = stateOrder || storedOrder;

    if (!candidate) return null;
    // لو كان الرابط لطلب آخر، نتجاهل المحفوظ ونجلبه من الـ API.
    if (orderId && candidate.id && candidate.id !== orderId) return null;

    return candidate;
  }, [stateOrder, storedOrder, orderId]);

  // 3) احتياط: جلب الطلب من الـ API عند عدم توفر نسخة محليّة.
  const { data: fetchedOrder } = useMyOrder(cachedOrder ? null : orderId);

  const order = cachedOrder || fromApiOrder(fetchedOrder);

  // نحدّث النسخة المحفوظة حتى يبقى الطلب ظاهراً بعد التحديث.
  useEffect(() => {
    if (stateOrder) saveConfirmedOrder(stateOrder);
  }, [stateOrder]);

  const items = order?.items || [];
  const firstProduct = items[0] || null;

  const firstName = user?.firstName || user?.name || "";
  const cityLabel = order?.city || governorateName(user?.governorate) || "حلب";

  // يظهر الصندوق دائماً، فإن غاب الرقم نستخدم صيغة احتياطية بدل إخفائه.
  const formattedOrderNumber =
    orderNumberLabel(
      order?.orderNumber ||
        order?.order_number ||
        order?.reference ||
        order?.id,
    ) || "#DRK-2048";

  const whatsappHref = useMemo(() => {
    const message = [
      "مرحباً، أرغب بتأكيد موعد توصيل طلبي من دورك.",
      `رقم الطلب: ${formattedOrderNumber}`,
    ]
      .filter(Boolean)
      .join("\n");

    return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
  }, [formattedOrderNumber]);

  async function handleCopyOrderNumber() {
    try {
      await navigator.clipboard.writeText(formattedOrderNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // نسخ الحافظة غير متاح — المستخدم يستطيع تحديد الرقم يدوياً.
    }
  }

  if (!order) {
    return (
      <main
        dir="rtl"
        className="mx-auto flex min-h-[55vh] w-full max-w-[820px] flex-col items-center justify-center px-4 py-12 text-center"
      >
        <h1 className="text-xl font-extrabold text-[#121F3B]">
          لا يوجد طلب لعرضه
        </h1>

        <p className="mt-2 text-sm text-[#64748B]">
          تقدر تشوف كل طلباتك من صفحة الطلبات.
        </p>

        <Link
          to="/account/orders"
          className="mt-5 inline-flex items-center gap-2 rounded-xl border-[1.5px] border-[#121F3B] bg-[#F47929] px-5 py-3 text-sm font-bold !text-white shadow-[-2px_2px_0_#121F3B] transition-colors hover:bg-[#e06819]"
        >
          طلباتي
          <ArrowLeft size={16} weight="bold" />
        </Link>
      </main>
    );
  }

  return (
    <main dir="rtl" className="mx-auto w-full max-w-[820px] px-4 pt-6 pb-16">
      {/* مؤشّر الخطوات */}
      <div className="mb-5 flex justify-center">
        <CheckoutStepper current={2} variant="plain" />
      </div>

      {/* صندوق التأكيد الرئيسي */}
      <section className="w-full rounded-[20px] border-[1.5px] border-[#121F3B] bg-[#FFF2EB] px-6 py-8 text-center shadow-[4px_4px_0_#121F3B]">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full border-[1.5px] border-[#121F3B] bg-[#FFC233] text-[#121F3B]">
          <Check size={26} weight="bold" />
        </span>

        <h1 className="mt-4 text-xl font-extrabold text-[#121F3B] sm:text-2xl">
          تم استلام طلبك بنجاح !
        </h1>

        <p className="mx-auto mt-2 max-w-[500px] text-xs leading-relaxed text-[#47546A] sm:text-sm">
          شكراً{firstName ? ` يا ${firstName}` : ""}. طلبك الآن قيد التجهيز
          وسيتواصل معك فريق دورك عبر واتساب لتأكيد موعد التوصيل داخل {cityLabel}.
        </p>

        <div className="mx-auto mt-4 mb-6 inline-flex items-center gap-2.5 rounded-xl border-[1.5px] border-[#121F3B] bg-white px-4 py-2 text-xs sm:text-sm">
          <span className="font-semibold text-[#64748B]">رقم الطلب:</span>

          <span dir="ltr" className="font-extrabold text-[#121F3B]">
            {formattedOrderNumber}
          </span>

          <button
            type="button"
            onClick={handleCopyOrderNumber}
            aria-label="نسخ رقم الطلب"
            className="inline-flex cursor-pointer items-center gap-1 text-[#F47929] transition-opacity hover:opacity-80"
          >
            {copied ? (
              <>
                <Check size={16} weight="bold" className="text-emerald-600" />
                <span className="text-[11px] font-bold text-emerald-600">
                  تم النسخ
                </span>
              </>
            ) : (
              <Copy size={16} weight="bold" />
            )}
          </button>
        </div>

        <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border-[1.5px] border-[#121F3B] bg-[#F47929] px-5 py-2.5 text-sm font-bold !text-white transition-colors hover:bg-[#e06819]"
          >
            <span>تأكيد الموعد عبر واتساب</span>
            <WhatsappLogo size={18} weight="bold" />
          </a>

          <Link
            to="/catalog"
            className="inline-flex items-center justify-center gap-2 rounded-xl border-[1.5px] border-[#121F3B] bg-white px-5 py-2.5 text-sm font-bold !text-[#121F3B] transition-colors hover:bg-[#FFF2EB]"
          >
            <span>العودة إلى الكتالوغ</span>
            <ArrowLeft size={16} weight="bold" />
          </Link>
        </div>
      </section>

      {/* البطاقتان */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* تفاصيل التوصيل والدفع */}
        <section className="rounded-2xl border border-[#EFE6E0] bg-[#FFF8F4] p-5">
          <h2 className="flex items-center gap-2 text-sm font-extrabold text-[#121F3B]">
            <MapPin size={16} weight="bold" className="text-[#F47929]" />
            <span>تفاصيل التوصيل والدفع</span>
          </h2>

          <div className="mt-3 space-y-2.5">
            <DetailRow
              label="المستلم:"
              value={order.customerName || order.customerPhone}
            />
            <DetailRow
              label="العنوان:"
              value={order.address || order.addressDetails}
            />
            <DetailRow
              label="موعد التوصيل:"
              value="خلال 24 ساعة بعد تأكيد واتساب"
            />
            <DetailRow
              label="طريقة الدفع:"
              value={`الدفع نقداً عند الاستلام (${formatPrice(order.total)} ل.س)`}
            />
          </div>
        </section>

        {/* ملخص المنتجات */}
        <section className="rounded-2xl border border-[#EFE6E0] bg-[#FFF8F4] p-5">
          <h2 className="text-sm font-extrabold text-[#121F3B]">
            ملخص المنتجات ({items.length} منتج)
          </h2>

          <ul className="mt-3 space-y-3">
            {items.map((item) => (
              <li key={item.key} className="flex items-center gap-3">
                <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#121F3B]/15 bg-white">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt=""
                      className="size-full object-cover"
                    />
                  ) : (
                    <Package size={18} weight="bold" className="text-[#94A3B8]" />
                  )}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-bold text-[#121F3B] sm:text-sm">
                    {item.name}
                  </span>
                  <span className="mt-0.5 block truncate text-[11px] text-[#64748B]">
                    {itemMetaLabel(item)}
                  </span>
                </span>

                <strong className="shrink-0 text-xs font-extrabold text-[#121F3B] sm:text-sm">
                  {formatPrice(item.totalPrice)} ل.س
                </strong>
              </li>
            ))}
          </ul>

          <hr className="my-3 border-[#EFE6E0]" />

          <div className="flex items-center justify-between gap-3 text-xs text-[#64748B] sm:text-sm">
            <span>رسوم التوصيل (داخل {cityLabel})</span>
            <span className="font-bold text-[#121F3B]">
              {formatPrice(order.deliveryFee)} ل.س
            </span>
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-3">
            <span className="text-xs font-extrabold text-[#121F3B] sm:text-sm">
              الإجمالي عند الاستلام
            </span>
            <strong className="text-base font-extrabold text-[#F47929]">
              {formatPrice(order.total)} ل.س
            </strong>
          </div>
        </section>
      </div>

      <WhatHappensNext city={cityLabel} product={firstProduct} />
    </main>
  );
}

export default OrderConfirmationPage;
