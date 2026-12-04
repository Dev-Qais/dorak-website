import { useQuery } from "@tanstack/react-query";
import { postCartQuote } from "../../api/orders/postCartQuote";

/** تسعيرة الخادم للسلة. تُستخدم كمصدر أساسي، مع حساب محلي كبديل عند الفشل. */
export function useCartQuote({ items, governorate, enabled = true }) {
  return useQuery({
    queryKey: ["cart-quote", items, governorate],
    queryFn: () => postCartQuote({ items, governorate }),
    enabled: enabled && items.length > 0,
    retry: false,
    staleTime: 60 * 1000,
  });
}
