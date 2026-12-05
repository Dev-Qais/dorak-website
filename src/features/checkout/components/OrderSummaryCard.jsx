import { Link } from "react-router-dom";
import { Package } from "@phosphor-icons/react";

function formatPrice(value) {
  return Number(value || 0).toLocaleString("en-US");
}

/**
 * ملخّص الطلب — مشترك بين صفحة إتمام الطلب وصفحة التأكيد.
 * items: [{ key, name, meta, price, image }]
 */
function OrderSummaryCard({
  title,
  items = [],
  subtotal = 0,
  deliveryFee = 0,
  deliveryLabel = "رسوم التوصيل",
  total = 0,
  totalLabel = "الإجمالي التقديري",
  editHref,
  children,
}) {
  return (
    <section
      dir="rtl"
      className="rounded-[20px] border-2 border-[#121F3B] bg-white p-4 shadow-[4px_4px_0_#121F3B] sm:p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-[15px] font-extrabold text-[#121F3B]">
          {title} ({items.length} {items.length === 1 ? "منتج" : "منتجات"})
        </h2>

        {editHref && (
          <Link
            to={editHref}
            className="text-[12px] font-bold !text-[#F47929] transition-colors hover:!text-[#94A3B8]"
          >
            تعديل السلة
          </Link>
        )}
      </div>

      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li
            key={item.key}
            className="flex items-center gap-3 rounded-xl border-[1.5px] border-[#EAD7C9] bg-[#FFF9F5] p-2.5"
          >
            <span className="flex size-[46px] shrink-0 items-center justify-center overflow-hidden rounded-lg border-[1.5px] border-[#121F3B] bg-white">
              {item.image ? (
                <img src={item.image} alt="" className="size-full object-cover" />
              ) : (
                <Package size={18} weight="bold" className="text-[#94A3B8]" />
              )}
            </span>

            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-extrabold text-[#121F3B]">
                {item.name}
              </span>
              <span className="mt-0.5 block truncate text-[11px] font-semibold text-[#475569]">
                {item.meta}
              </span>
            </span>

            <strong className="shrink-0 text-[12px] font-extrabold text-[#121F3B]">
              {formatPrice(item.price)} ل.س
            </strong>
          </li>
        ))}
      </ul>

      <div className="mt-4 space-y-2 border-t border-[#EAD7C9] pt-3 text-[12px] font-semibold text-[#475569]">
        <div className="flex items-center justify-between gap-3">
          <span>المجموع الفرعي</span>
          <span className="font-bold text-[#121F3B]">
            {formatPrice(subtotal)} ل.س
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span>{deliveryLabel}</span>
          <span className="font-bold text-[#121F3B]">
            {formatPrice(deliveryFee)} ل.س
          </span>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#EAD7C9] pt-3">
        <span className="text-[13px] font-extrabold text-[#121F3B]">
          {totalLabel}
        </span>
        <strong className="text-[22px] font-extrabold leading-none text-[#F47929]">
          {formatPrice(total)} ل.س
        </strong>
      </div>

      {children}
    </section>
  );
}

export default OrderSummaryCard;
