
import { useQuery } from "@tanstack/react-query";
import { getMyOrders } from "../../api/orders/getMyOrders";

export function useMyOrders(params = {}) {
  return useQuery({
    queryKey: ["my-orders", params],
    queryFn: () => getMyOrders(params),
  });
}
