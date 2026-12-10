import axiosInstance from "../axiosInstance";
import { mapOrder } from "./orderMapper";

export const createOrder = async ({
  items,
  addressDetails,
  acceptTerms,
  paymentMethod,
}) => {
  const { data } = await axiosInstance.post("/orders", {
    items,
    addressDetails,
    acceptTerms,
    paymentMethod,
  });

  const rawOrder = data.orders?.[0] || data.order || data;

  return mapOrder(rawOrder);
};