import axiosInstance from "../axiosInstance";
import { mapOrder } from "./orderMapper";

/**
 * POST /orders — يحتاج توكن.
 * CreateOrderDto = { items: CartItemDto[1..6], addressDetails: 5..500, acceptTerms: true }
 */
export const createOrder = async ({ items, addressDetails, acceptTerms }) => {
  const { data } = await axiosInstance.post("/orders", {
    items,
    addressDetails,
    acceptTerms,
  });

  return mapOrder(data);
};
