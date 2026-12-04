import { resolveMediaUrl } from "../catalog/catalogMapper";

const GOVERNORATE_NAMES = {
  Aleppo: "حلب",
  Damascus: "دمشق",
  Latakia: "اللاذقية",
  Homs: "حمص",
};

export const governorateName = (key) => GOVERNORATE_NAMES[key] || key || "";

export const ORDER_STATUS_LABELS = {
  Pending_Contact: "بانتظار التواصل",
  Confirmed: "مؤكّد",
  Out_for_Delivery: "خرج للتوصيل",
  Rental_Active: "الإيجار جارٍ",
  Returned_Completed: "تم الإرجاع",
  Purchased_Completed: "تم الشراء",
  Cancelled: "ملغى",
};

/**
 * يحوّل عناصر السلة إلى الشكل الذي يقبله الباك:
 * CartItemDto = { productId: uuid, type: "rent" | "buy" }
 */
export const toOrderItems = (cartItems = []) =>
  cartItems
    .filter((item) => item.id)
    .map((item) => ({
      productId: item.id,
      type: item.mode === "buy" ? "buy" : "rent",
    }));

/**
 * استجابة POST /orders و GET /orders/me/{id} غير موثّقة في Swagger،
 * لذلك نقرأ الحقول المحتملة بمرونة بدل الاعتماد على اسم واحد.
 */
export const mapOrder = (data = {}) => {
  const rawItems = Array.isArray(data.items)
    ? data.items
    : Array.isArray(data.orderItems)
      ? data.orderItems
      : [];

  return {
    id: data.id || data.orderId || "",
    reference:
      data.orderNumber || data.reference || data.code || data.id || "",
    status: data.status || "Pending_Contact",
    statusLabel: ORDER_STATUS_LABELS[data.status] || "بانتظار التواصل",
    createdAt: data.createdAt || data.created_at || null,
    addressDetails: data.addressDetails || data.address || "",
    governorate: data.governorate || data.user?.governorate || "",
    governorateLabel: governorateName(data.governorate || data.user?.governorate),
    customerName:
      data.customerName ||
      [data.user?.firstName, data.user?.lastName].filter(Boolean).join(" "),
    customerPhone: data.customerPhone || data.user?.phone || "",
    deliveryFee: Number(data.deliveryFee ?? data.shippingFee ?? 0),
    subtotal: Number(data.subtotal ?? data.itemsTotal ?? 0),
    total: Number(data.total ?? data.grandTotal ?? data.totalAmount ?? 0),
    items: rawItems.map((item) => ({
      id: item.id || item.productId || "",
      productId: item.productId || item.product?.id || "",
      name: item.name || item.product?.name || "",
      slug: item.slug || item.product?.slug || "",
      type: item.type === "buy" ? "buy" : "rent",
      price: Number(item.price ?? item.unitPrice ?? 0),
      image: resolveMediaUrl(
        item.image || item.imageUrl || item.product?.images?.[0],
      ),
      productType: item.productType || item.product?.productType || "",
    })),
  };
};

/** استجابة POST /cart/quote غير موثّقة أيضاً، فنقرأها بحذر. */
export const mapQuote = (data = {}) => ({
  subtotal: Number(data.subtotal ?? data.itemsTotal ?? 0),
  deliveryFee: Number(data.deliveryFee ?? data.shippingFee ?? 0),
  total: Number(data.total ?? data.grandTotal ?? data.totalAmount ?? 0),
});
