
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const useCartStore = create(
  persist(
    (set) => ({
      items: [],

      // إضافة منتج للسلة
      addToCart: (product) =>
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.id === product.id,
          );

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.id === product.id
                  ? { ...item, weeks: item.weeks + 1 }
                  : item,
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                ...product,
                weeks: 1,
              },
            ],
          };
        }),

      // حذف منتج من السلة
      removeFromCart: (productId) =>
        set((state) => ({
          items: state.items.filter(
            (item) => item.id !== productId,
          ),
        })),

      // تعديل عدد أسابيع الإيجار
      updateWeeks: (productId, weeks) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === productId
              ? { ...item, weeks: Math.max(1, weeks) }
              : item,
          ),
        })),

      // إفراغ السلة
      clearCart: () => set({ items: [] }),
    }),
    {
      name: "dorak-cart",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export default useCartStore;
