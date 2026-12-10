import axiosInstance from "../axiosInstance";

export const createCheckout = async (orderId) => {
  const { data } = await axiosInstance.post(
    `/payments/orders/${orderId}/checkout`
  );

  if (!data?.checkoutUrl) {
    throw new Error("لم يتم استلام رابط الدفع من الخادم");
  }

  return data;
};