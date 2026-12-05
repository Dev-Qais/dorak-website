import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  Package,
  CalendarDays,
  ArrowLeft,
  MessageCircle,
  FileText,
  RefreshCw,
  ShoppingBag,
} from "lucide-react";
import { useMyOrders } from "../../../hooks/orders/useMyOrders";

const FILTERS = [
  { id: "all", label: "الكل" },
  { id: "active", label: "النشطة" },
  { id: "completed", label: "المكتملة" },
];

const ACTIVE_STATUSES = [
  "Pending_Contact",
  "Confirmed",
  "Out_for_Delivery",
  "Rental_Active",
];

const COMPLETED_STATUSES = [
  "Returned_Completed",
  "Purchased_Completed",
  "Cancelled",
];

const STATUS_LABELS = {
  Pending_Contact: "بانتظار التواصل",
  Confirmed: "تم تأكيد الطلب",
  Out_for_Delivery: "قيد التوصيل",
  Rental_Active: "إيجار نشط",
  Returned_Completed: "تم إرجاع الطلب",
  Purchased_Completed: "مكتمل - شراء",
  Cancelled: "ملغي",
};

function formatPrice(value) {
  return `${Number(value || 0).toLocaleString("en-US")} ل.س`;
}

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("ar", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function getStatusStyle(status) {
  if (status === "Cancelled") {
    return "bg-red-50 text-red-600";
  }

  if (COMPLETED_STATUSES.includes(status)) {
    return "bg-emerald-50 text-emerald-700";
  }

  if (status === "Rental_Active") {
    return "bg-[#fff2eb] text-[#d96a22]";
  }

  return "bg-[#fff5ce] text-[#927016]";
}

function OrderStatus({ status }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1.5 text-[11px] font-bold ${getStatusStyle(status)}`}
    >
      {STATUS_LABELS[status] || status}
    </span>
  );
}

function OrderProduct({ item }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl bg-[#fffbf8] px-3 py-3 sm:px-4">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#eee8e2] bg-white">
          {item.cover ? (
            <img
              src={item.cover}
              alt={item.title}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : (
            <Package size={22} className="text-[#aab1bc]" />
          )}
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-sm font-bold text-[#121f3b]">
            {item.title}
          </h3>

          <p className="mt-1 text-[11px] text-[#969daa]">
            {item.type === "rent" ? "إيجار" : "شراء"}
          </p>
        </div>
      </div>

      <p className="shrink-0 text-xs font-bold text-[#121f3b] sm:text-sm">
        {formatPrice(item.unitPrice)}
      </p>
    </div>
  );
}

function OrderCard({ order, featured = false }) {
  const whatsappMessage = encodeURIComponent(
    `مرحباً، أود الاستفسار عن طلبي رقم ${order.orderNumber}`,
  );

  return (
    <article
      className={`overflow-hidden rounded-[22px] bg-white transition-shadow duration-300 ${
        featured
          ? "border-2 border-[#121f3b] shadow-[0_12px_30px_rgba(18,31,59,0.08)]"
          : "border border-[#eee8e2] shadow-[0_5px_20px_rgba(18,31,59,0.035)] hover:shadow-[0_12px_28px_rgba(18,31,59,0.07)]"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f0ebe6] px-4 py-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-extrabold text-[#121f3b]">
            {order.orderNumber}
          </span>

          <OrderStatus status={order.status} />
        </div>

        <div className="flex items-center gap-2 text-[11px] text-[#9299a5]">
          <CalendarDays size={14} />
          {formatDate(order.createdAt)}
        </div>
      </div>

      <div className="space-y-3 px-4 py-4 sm:px-6">
        {order.items?.map((item) => (
          <OrderProduct key={item.id} item={item} />
        ))}
      </div>

      <div className="mx-4 border-t border-dashed border-[#e9e3dd] sm:mx-6" />

      <div className="flex flex-col gap-4 px-4 py-5 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-[#9299a5]">إجمالي الطلب</p>
            <p className="mt-1 text-lg font-extrabold text-[#f47929]">
              {formatPrice(order.grandTotal)}
            </p>
          </div>

          <span className="text-[11px] text-[#9299a5]">
            {order.orderType === "rent" ? "طلب إيجار" : "طلب شراء"}
          </span>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <Link
            to={`/account/orders/${order.id}`}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-[#121f3b] px-4 text-xs font-bold text-[#121f3b] transition-colors hover:border-orange hover:text-orange"
          >
            <span className="hover:text-orange">
              تفاصيل الطلب
            </span>
            <FileText size={16} />
          </Link>

          <a
            href={`https://wa.me/?text=${whatsappMessage}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#f47929] px-4 text-xs font-bold text-white transition-colors hover:bg-[#df671d]"
          >
            <MessageCircle size={16} />
            الاستفسار عبر واتساب
          </a>
        </div>
      </div>
    </article>
  );
}

function OrdersPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const { data, isLoading, isError, refetch, isFetching } = useMyOrders({
    page: 1,
    limit: 50,
  });

  const orders = useMemo(() => data?.items || [], [data]);

  const filteredOrders = useMemo(() => {
    if (activeFilter === "active") {
      return orders.filter((order) => ACTIVE_STATUSES.includes(order.status));
    }

    if (activeFilter === "completed") {
      return orders.filter((order) =>
        COMPLETED_STATUSES.includes(order.status),
      );
    }

    return orders;
  }, [orders, activeFilter]);

  const counts = {
    all: orders.length,
    active: orders.filter((order) => ACTIVE_STATUSES.includes(order.status))
      .length,
    completed: orders.filter((order) =>
      COMPLETED_STATUSES.includes(order.status),
    ).length,
  };

  return (
    <main dir="rtl" className="min-h-screen bg-[#fffbf8] pb-20 pt-8 sm:pt-10">
      <div className="mx-auto w-full max-w-[1050px] px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-xs sm:text-sm"
        >
          <Link
            to="/"
            className="text-[#9299a5] transition-colors hover:text-[#f47929]"
          >
            الرئيسية
          </Link>

          <ChevronLeft size={15} className="text-[#c4c8ce]" />

          <Link
            to="/account"
            className="text-[#9299a5] transition-colors hover:text-[#f47929]"
          >
            حسابي
          </Link>

          <ChevronLeft size={15} className="text-[#c4c8ce]" />

          <span className="font-bold text-[#121f3b]">طلباتي</span>
        </nav>

        {/* Page Heading */}
        <header className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-[11px] font-bold tracking-wider text-[#f47929]">
              MY ORDERS
            </p>

            <h1 className="text-2xl font-extrabold text-[#121f3b] sm:text-3xl">
              طلباتي وحجوزاتي
            </h1>

            <p className="mt-2 text-xs leading-6 text-[#9299a5] sm:text-sm">
              تابع طلباتك السابقة والحالية من مكان واحد.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-full border border-[#eee6df] bg-white px-4 py-2 text-xs text-[#7a869a] sm:self-auto">
            <Package size={15} className="text-[#f47929]" />
            {data?.total ?? 0} طلب
          </div>
        </header>

        {/* Filters */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`rounded-full border px-5 py-2.5 text-xs font-bold transition-all duration-200 ${
                  activeFilter === filter.id
                    ? "border-[#121f3b] bg-[#121f3b] text-white shadow-md shadow-[#121f3b]/10"
                    : "border-[#e8e3de] bg-white text-[#7a869a] hover:border-[#f47929] hover:text-[#f47929]"
                }`}
              >
                {filter.label}
                <span className="mr-2 opacity-65">{counts[filter.id]}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#9299a5] transition-colors hover:text-[#f47929] disabled:opacity-50"
          >
            <RefreshCw size={14} className={isFetching ? "animate-spin" : ""} />
            تحديث الطلبات
          </button>
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="space-y-4">
            {[1, 2].map((item) => (
              <div
                key={item}
                className="h-[260px] animate-pulse rounded-[22px] border border-[#eee8e2] bg-white"
              />
            ))}
          </div>
        )}

        {/* Error */}
        {!isLoading && isError && (
          <div className="rounded-[22px] border border-red-100 bg-white px-5 py-12 text-center">
            <p className="font-bold text-[#121f3b]">لم نتمكن من تحميل طلباتك</p>

            <p className="mt-2 text-sm text-[#9299a5]">
              يرجى المحاولة مرة أخرى.
            </p>

            <button
              type="button"
              onClick={() => refetch()}
              className="mt-5 rounded-xl bg-[#121f3b] px-6 py-3 text-xs font-bold text-white"
            >
              إعادة المحاولة
            </button>
          </div>
        )}

        {/* Orders */}
        {!isLoading && !isError && filteredOrders.length > 0 && (
          <div className="space-y-5">
            {filteredOrders.map((order, index) => (
              <OrderCard
                key={order.id}
                order={order}
                featured={
                  activeFilter === "active"
                    ? index === 0
                    : activeFilter === "all" &&
                      ACTIVE_STATUSES.includes(order.status) &&
                      !filteredOrders
                        .slice(0, index)
                        .some((previous) =>
                          ACTIVE_STATUSES.includes(previous.status),
                        )
                }
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && filteredOrders.length === 0 && (
          <div className="rounded-[24px] border border-[#eee8e2] bg-white px-5 py-16 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fff2eb] text-[#f47929]">
              <ShoppingBag size={29} strokeWidth={1.5} />
            </div>

            <h2 className="text-lg font-extrabold text-[#121f3b]">
              {orders.length === 0
                ? "ليس لديك طلبات حتى الآن"
                : "لا توجد طلبات ضمن هذا التصنيف"}
            </h2>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-7 text-[#9299a5]">
              {orders.length === 0
                ? "عندما تقوم بإنشاء طلب جديد، ستتمكن من متابعته من هنا."
                : "جرّب اختيار تصنيف آخر لعرض طلباتك."}
            </p>

            {orders.length === 0 && (
              <Link
                to="/catalog"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#f47929] px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-[#df671d]"
              >
                تصفح المنتجات
                <ArrowLeft size={16} />
              </Link>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

export default OrdersPage;
