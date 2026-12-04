import axiosInstance from "../axiosInstance";
import { mapOrder } from "./orderMapper";

/** GET /orders/me/{id} — تفاصيل طلب واحد للمستخدم الحالي. */
export const getMyOrder = async (orderId) => {
  const { data } = await axiosInstance.get(`/orders/me/${orderId}`);

  return mapOrder(data);
};
