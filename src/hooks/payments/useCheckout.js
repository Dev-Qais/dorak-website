import { useMutation } from "@tanstack/react-query";
import { createCheckout } from "../../api/payments/createCheckout";

export function useCheckout() {
  return useMutation({
    mutationFn: createCheckout,
  });
}