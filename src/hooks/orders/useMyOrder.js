import { useQuery } from "@tanstack/react-query";
import { getMyOrder } from "../../api/orders/getMyOrder";

export function useMyOrder(orderId) {
  return useQuery({
    queryKey: ["my-order", orderId],
    queryFn: () => getMyOrder(orderId),
    enabled: Boolean(orderId),
    retry: (count, error) =>
      error?.response?.status === 404 ? false : count < 2,
  });
}
