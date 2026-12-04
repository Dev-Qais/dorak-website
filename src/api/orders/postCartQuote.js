import axiosInstance from "../axiosInstance";
import { mapQuote } from "./orderMapper";

/**
 * POST /cart/quote — يحسب الإجمالي ورسوم التوصيل من الخادم.
 * QuoteDto = { items: CartItemDto[1..6], governorate?: "Aleppo" | ... }
 */
export const postCartQuote = async ({ items, governorate }) => {
  const { data } = await axiosInstance.post("/cart/quote", {
    items,
    ...(governorate ? { governorate } : {}),
  });

  return mapQuote(data);
};
