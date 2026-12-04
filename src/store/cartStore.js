
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

// يقبل أرقاماً أو نصوصاً مثل "28,000 ل.س" ويعيد رقماً آمناً.
function toNumber(value) {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : 0;
  }

  const parsed = Number(String(value ?? "").replace(/[^\d.]/g, ""));

  return Number.isFinite(parsed) ? parsed : 0;
}

/**
 * يوحّد شكل عنصر السلة بين مصدرين مختلفين:
 * - منتجات الكتالوج (cover / rentalPrice / purchasePrice / categoryName / games)
 * - ألعاب الصفحة الرئيسية (image / price / category)
 *
 * mode: "rent" إيجار أسبوعي | "buy" شراء مباشر
 */
export function toCartItem(product = {}, { mode = "rent", weeks = 1 } = {}) {
  const isBuy = mode === "buy";

  const bundleItems = Array.isArray(product.games)
    ? product.games.map((game) => game?.name).filter(Boolean)
    : Array.isArray(product.items)
      ? product.items.filter(Boolean)
      : [];

  const price = isBuy
    ? toNumber(product.purchasePrice ?? product.price)
    : toNumber(product.price ?? product.rentalPrice);

  return {
    cartKey: `${product.id}__${mode}`,
    id: product.id,
    slug: product.slug || "",
    mode: isBuy ? "buy" : "rent",
    name: product.name || "",
    englishName: product.englishName || "",
    image:
      product.image || product.cover || product.bundleImages?.[0] || null,
    price,
    quantity: Math.max(1, Number(product.quantity) || 1),
    category: product.category || product.categoryName || "",
    description: product.description || "",
    items: bundleItems,
    weeks: isBuy ? 1 : Math.max(1, Number(weeks) || 1),
  };
}

const useCartStore = create(
  persist(
    (set) => ({
      items: [],

      // إضافة منتج للسلة (إيجار أو شراء)
      addToCart: (product, options = {}) =>
        set((state) => {
          const cartItem = toCartItem(product, options);

          if (!product?.id) return state;

          const existingItem = state.items.find(
            (item) => item.cartKey === cartItem.cartKey,
          );

          if (existingItem) {
            if (cartItem.mode === "buy") {
              return {
                items: state.items.map((item) =>
                  item.cartKey === cartItem.cartKey
                    ? {
                        ...item,
                        quantity: (item.quantity || 1) + cartItem.quantity,
                      }
                    : item,
                ),
              };
            }

            return {
              items: state.items.map((item) =>
                item.cartKey === cartItem.cartKey
                  ? { ...item, weeks: item.weeks + cartItem.weeks }
                  : item,
              ),
            };
          }

          return {
            items: [...state.items, cartItem],
          };
        }),

      // حذف عنصر من السلة
      removeFromCart: (cartKey) =>
        set((state) => ({
          items: state.items.filter((item) => item.cartKey !== cartKey),
        })),

      // تعديل عدد أسابيع الإيجار
      updateWeeks: (cartKey, weeks) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.cartKey === cartKey
              ? { ...item, weeks: Math.max(1, weeks) }
              : item,
          ),
        })),

      updateQuantity: (cartKey, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.cartKey === cartKey && item.mode === "buy"
              ? { ...item, quantity: Math.max(1, Number(quantity) || 1) }
              : item,
          ),
        })),

      // إفراغ السلة
      clearCart: () => set({ items: [] }),
    }),
    {
      name: "dorak-cart",
      storage: createJSONStorage(() => localStorage),

      // النسخة 2: إضافة mode/cartKey، لذلك تُهمل السلات المحفوظة بالشكل القديم.
      version: 2,
      migrate: () => ({ items: [] }),
    },
  ),
);

export default useCartStore;
