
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

export const toOrderItems = (cartItems = []) =>
  cartItems
    .filter((item) => item.id)
    .map((item) => ({
      productId: item.id,
      type: item.mode === "buy" ? "buy" : "rent",
    }));

export const mapOrder = (data = {}) => {
  const rawItems = Array.isArray(data.items)
    ? data.items
    : Array.isArray(data.orderItems)
      ? data.orderItems
      : [];

  const governorate = data.governorate || data.user?.governorate || "";

  return {
    id: data.id || data.orderId || "",
    reference:
      data.orderNumber || data.reference || data.code || data.id || "",
    kind: data.kind || "",
    orderType: data.orderType || "",
    orderSource: data.orderSource || "",
    status: data.status || "Pending_Contact",
    statusLabel: ORDER_STATUS_LABELS[data.status] || "بانتظار التواصل",
    createdAt: data.createdAt || data.created_at || null,
    addressDetails: data.addressDetails || data.address || "",
    governorate,
    governorateLabel: governorateName(governorate),
    customerName:
      data.customerName ||
      [data.user?.firstName, data.user?.lastName].filter(Boolean).join(" "),
    customerPhone: data.phone || data.customerPhone || data.user?.phone || "",
    paymentMethod: data.paymentMethod || "",
    deliveryFee: Number(data.deliveryFee ?? data.shippingFee ?? 0),
    subtotal: Number(data.subtotal ?? data.itemsTotal ?? 0),
    total: Number(
      data.grandTotal ?? data.total ?? data.totalAmount ?? 0,
    ),
    canBuyAfterTrial: Boolean(data.canBuyAfterTrial),
    relatedOrderId: data.relatedOrderId || null,

    items: rawItems.map((item) => ({
      id: item.id || item.productId || "",
      productId: item.productId || item.product?.id || "",
      packageGameId: item.packageGameId || null,
      name: item.title || item.name || item.product?.name || "",
      slug: item.slug || item.product?.slug || "",
      type: item.type === "buy" ? "buy" : "rent",
      price: Number(item.unitPrice ?? item.price ?? 0),
      image: resolveMediaUrl(
        item.cover || item.image || item.imageUrl || item.product?.images?.[0],
      ),
      productType: item.productType || item.product?.productType || "",
    })),
  };
};

export const mapQuote = (data = {}) => ({
  subtotal: Number(data.subtotal ?? data.itemsTotal ?? 0),
  deliveryFee: Number(data.deliveryFee ?? data.shippingFee ?? 0),
  total: Number(data.grandTotal ?? data.total ?? data.totalAmount ?? 0),
});
