import { useMemo } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle,
  Clock,
  MapPin,
  Money,
  User,
  WhatsappLogo,
} from "@phosphor-icons/react";

import CheckoutStepper from "../components/CheckoutStepper";
import OrderSummaryCard from "../components/OrderSummaryCard";
import WhatHappensNext from "../components/WhatHappensNext";

import useAuthStore from "../../../store/authStore";
import { useMyOrder } from "../../../hooks/orders/useMyOrder";
import { governorateName } from "../../../api/orders/orderMapper";

const WHATSAPP_URL = "https://wa.me/";

function formatPrice(value) {
  return Number(value || 0).toLocaleString("en-US");
}

function DetailRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-[#EAD7C9] py-2.5 last:border-b-0">
      <span className="flex items-center gap-2 text-[12px] font-bold text-[#475569]">
        <Icon size={15} weight="bold" className="shrink-0 text-[#F47929]" />
        {label}
      </span>

      <span className="min-w-0 text-left text-[12px] font-extrabold text-[#121F3B]">
        {value || "—"}
      </span>
    </div>
  );
}

/** C-05_Confirmation — صفحة تأكيد الطلب. */
function OrderConfirmationPage() {
  const { orderId } = useParams();
  const location = useLocation();
  const user = useAuthStore((state) => state.user);

  // الطلب القادم من صفحة إتمام الطلب يُعرض فوراً، ثم يُحدَّث من الخادم.
  const createdOrder = location.state?.order || null;
  const { data: fetchedOrder } = useMyOrder(orderId);
  const order = fetchedOrder || createdOrder;

  const firstName = user?.firstName || user?.name || "";

  const summaryItems = useMemo(
    () =>
      (order?.items || []).map((item, index) => ({
        key: item.id || `${item.productId}-${index}`,
        name: item.name,
        meta: item.type === "buy" ? "شراء مباشر" : "إيجار أسبوعي",
        price: item.price,
        image: item.image,
      })),
    [order],
  );

  const whatsappHref = useMemo(() => {
    const message = [
      "مرحباً، أرغب بتأكيد موعد توصيل طلبي من دورك.",
      order?.reference ? `رقم الطلب: ${order.reference}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
  }, [order]);

  if (!order) {
    return (
      <main
        dir="rtl"
        className="mx-auto flex min-h-[55vh] w-full max-w-[1180px] flex-col items-center justify-center px-4 py-12 text-center"
      >
        <h1 className="text-xl font-extrabold text-[#121F3B]">
          لا يوجد طلب لعرضه
        </h1>

        <p className="mt-2 text-sm text-[#64748B]">
          تقدر تشوف كل طلباتك من صفحة الطلبات.
        </p>

        <Link
          to="/account/orders"
          className="mt-5 inline-flex items-center gap-2 rounded-xl border-[1.5px] border-[#121F3B] bg-[#F47929] px-5 py-3 text-sm font-bold text-white shadow-[-2px_2px_0_#121F3B] transition-colors hover:bg-[#e06819]"
        >
          طلباتي
          <ArrowLeft size={16} weight="bold" />
        </Link>
      </main>
    );
  }

  const cityLabel =
    order.governorateLabel || governorateName(user?.governorate) || "حلب";

  return (
    <main
      dir="rtl"
      className="mx-auto w-full max-w-[1180px] px-4 pt-6 pb-16 sm:px-6 sm:pt-8 lg:px-8"
    >
      <nav
        aria-label="مسار التنقل"
        className="mb-4 flex flex-wrap items-center justify-between gap-3 text-xs font-medium text-[#47546A]"
      >
        <span className="flex items-center gap-2">
          <Link to="/" className="transition-colors hover:text-[#F47929]">
            الرئيسية
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="font-semibold text-[#121F3B]">
            تأكيد الطلب
          </span>
        </span>

        <CheckoutStepper current={2} />
      </nav>

      {/* بطاقة النجاح */}
      <section className="rounded-[20px] border-2 border-[#121F3B] bg-white p-5 text-center shadow-[4px_4px_0_#121F3B] sm:p-7">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#F47929] text-white">
          <CheckCircle size={32} weight="fill" />
        </span>

        <h1 className="mt-3 text-[22px] font-extrabold text-[#121F3B]">
          تم استلام طلبك بنجاح!
        </h1>

        <p className="mx-auto mt-2 max-w-[560px] text-[13px] font-semibold leading-relaxed text-[#475569]">
          شكراً{firstName ? ` يا ${firstName}` : ""}. طلبك الآن قيد التجهيز
          وسيتواصل معك فريق دورك عبر واتساب لتأكيد موعد التوصيل داخل {cityLabel}.
        </p>

        {order.reference && (
          <span className="mt-3 inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#EAD7C9] bg-[#FFF9F5] px-3 py-1.5 text-[12px] font-bold text-[#121F3B]">
            رقم الطلب: <span className="font-english">{order.reference}</span>
          </span>
        )}

        <div className="mt-4 flex flex-col items-stretch justify-center gap-3 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border-[1.5px] border-[#121F3B] bg-[#F47929] px-5 py-2.5 text-sm font-bold text-white shadow-[-2px_2px_0_#121F3B] transition-colors hover:bg-[#e06819]"
          >
            <WhatsappLogo size={17} weight="fill" />
            <span>تأكيد الموعد عبر واتساب</span>
          </a>

          <Link
            to="/catalog"
            className="inline-flex items-center justify-center gap-2 rounded-xl border-[1.5px] border-[#121F3B] bg-white px-5 py-2.5 text-sm font-bold text-[#121F3B] shadow-[-2px_2px_0_#121F3B] transition-colors hover:bg-[#FFF2EB]"
          >
            <span>العودة إلى الكتالوج</span>
            <ArrowLeft size={16} weight="bold" />
          </Link>
        </div>
      </section>

      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_360px]">
        {/* تفاصيل التوصيل والدفع */}
        <section className="rounded-[20px] border-[1.5px] border-[#EAD7C9] bg-[#FFF9F5] p-4 sm:p-5">
          <h2 className="text-[15px] font-extrabold text-[#121F3B]">
            تفاصيل التوصيل والدفع
          </h2>

          <div className="mt-2">
            <DetailRow
              icon={User}
              label="المستلم"
              value={order.customerName || order.customerPhone}
            />
            <DetailRow
              icon={MapPin}
              label="العنوان"
              value={order.addressDetails}
            />
            <DetailRow
              icon={Clock}
              label="موعد التوصيل"
              value="خلال 24 ساعة بعد تأكيد واتساب"
            />
            <DetailRow
              icon={Money}
              label="طريقة الدفع"
              value={`الدفع نقداً عند الاستلام — ${formatPrice(order.total)} ل.س`}
            />
          </div>
        </section>

        {/* ملخص المنتجات */}
        <OrderSummaryCard
          title="ملخص المنتجات"
          items={summaryItems}
          subtotal={order.subtotal}
          deliveryFee={order.deliveryFee}
          deliveryLabel={`رسوم التوصيل داخل ${cityLabel}`}
          total={order.total}
          totalLabel="الإجمالي عند الاستلام"
        />
      </div>

      <WhatHappensNext />
    </main>
  );
}

export default OrderConfirmationPage;
