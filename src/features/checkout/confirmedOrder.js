/**
 * شكل موحّد لبيانات الطلب المؤكَّد بين صفحة الدفع وصفحة التأكيد.
 *
 * المشكلة: بعد إنشاء الطلب نفرّغ السلة (clearCart)، فتفقد صفحة التأكيد
 * أسماء المنتجات وصورها ومددها وتعرض "0 منتجات" و"—".
 * الحل: نجهّز كائن الطلب الكامل قبل تفريغ السلة، ونمرّره عبر الـ state
 * ونحفظه في sessionStorage ليبقى ظاهراً حتى بعد تحديث الصفحة (F5).
 */

const STORAGE_KEY = "dorak_last_order";

/** رقم الطلب بصيغة العرض: #DRK-2048 */
export function orderNumberLabel(reference) {
  const raw = String(reference ?? "").trim();

  if (!raw) return "";
  if (raw.startsWith("#") || /drk/i.test(raw)) return raw;

  return `#DRK-${raw}`;
}

/** سطر وصف العنصر: "3 ألعاب | 1 أسبوع" أو "استراتيجية | شراء" */
export function itemMetaLabel(item = {}) {
  const gamesCount = Number(item.gamesCount ?? item.games?.length ?? 0);

  const kind =
    item.type === "bundle"
      ? gamesCount > 0
        ? `${gamesCount} ألعاب`
        : "باقة"
      : "استراتيجية";

  if (item.orderType === "purchase") {
    const quantity = Number(item.quantity || 1);
    return `${kind} | ${quantity > 1 ? `شراء × ${quantity}` : "شراء"}`;
  }

  const weeks = Number(item.durationWeeks || 0);

  if (!weeks) return `${kind} | إيجار أسبوعي`;

  return `${kind} | ${weeks} ${weeks === 1 ? "أسبوع" : "أسابيع"}`;
}

/** يبني كائن الطلب المؤكَّد من استجابة السيرفر + السلة قبل تفريغها. */
export function buildConfirmedOrder({
  order = {},
  cartItems = [],
  customerName = "",
  customerPhone = "",
  city = "",
  district = "",
  addressDetails = "",
  subtotal = 0,
  deliveryFee = 0,
  total = 0,
}) {
  const reference = order.reference || order.orderNumber || order.id || "";

  return {
    id: order.id || "",
    reference,
    orderNumber: orderNumberLabel(reference),
    status: order.status || "Pending_Contact",
    statusLabel: order.statusLabel || "بانتظار التواصل",
    createdAt: order.createdAt || new Date().toISOString(),

    customerName,
    customerPhone,
    city,
    // "حلب، الفرقان"
    address: [city, district].filter(Boolean).join("، "),
    addressDetails,

    items: cartItems.map((item, index) => {
      const isBuy = item.mode === "buy";
      const quantity = Number(item.quantity || 1);
      const weeks = Number(item.weeks || 1);
      const games = Array.isArray(item.items) ? item.items.filter(Boolean) : [];

      return {
        key: item.cartKey || `${item.id}-${index}`,
        id: item.id || "",
        name: item.name || "",
        slug: item.slug || "",
        image: item.image || null,
        type: games.length > 0 ? "bundle" : "strategy",
        orderType: isBuy ? "purchase" : "rent",
        games,
        gamesCount: games.length,
        durationWeeks: isBuy ? 0 : weeks,
        quantity: isBuy ? quantity : 1,
        unitPrice: Number(item.price || 0),
        totalPrice: Number(item.price || 0) * (isBuy ? quantity : weeks),
      };
    }),

    subtotal: Number(subtotal || 0),
    deliveryFee: Number(deliveryFee || 0),
    total: Number(total || 0),
  };
}

/** يحوّل طلباً قادماً من الـ API (mapOrder) إلى نفس الشكل كاحتياط. */
export function fromApiOrder(order) {
  if (!order) return null;

  return {
    id: order.id || "",
    reference: order.reference || "",
    orderNumber: orderNumberLabel(order.reference),
    status: order.status || "",
    statusLabel: order.statusLabel || "",
    createdAt: order.createdAt || null,

    customerName: order.customerName || order.customerPhone || "",
    customerPhone: order.customerPhone || "",
    city: order.governorateLabel || "",
    address: order.addressDetails || order.governorateLabel || "",
    addressDetails: order.addressDetails || "",

    items: (order.items || []).map((item, index) => ({
      key: item.id || `${item.productId}-${index}`,
      id: item.productId || item.id || "",
      name: item.name || "",
      slug: item.slug || "",
      image: item.image || null,
      type: item.productType === "package" ? "bundle" : "strategy",
      orderType: item.type === "buy" ? "purchase" : "rent",
      games: [],
      gamesCount: 0,
      durationWeeks: 0,
      quantity: 1,
      unitPrice: Number(item.price || 0),
      totalPrice: Number(item.price || 0),
    })),

    subtotal: Number(order.subtotal || 0),
    deliveryFee: Number(order.deliveryFee || 0),
    total: Number(order.total || 0),
  };
}

/** يحفظ الطلب في sessionStorage ليصمد أمام تحديث الصفحة. */
export function saveConfirmedOrder(order) {
  if (!order) return;

  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(order));
  } catch {
    // التخزين غير متاح (تصفّح خاص) — نكمل بالاعتماد على الـ state والـ API.
  }
}

/** يقرأ آخر طلب مؤكَّد من sessionStorage. */
export function readConfirmedOrder() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;

    return parsed && Array.isArray(parsed.items) ? parsed : null;
  } catch {
    return null;
  }
}
