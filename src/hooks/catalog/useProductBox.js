import { useQuery } from "@tanstack/react-query";
import { getProductBox } from "../../api/catalog/getProductBox";

export function useProductBox(slug) {
  return useQuery({
    queryKey: ["product-box", slug],
    queryFn: () => getProductBox(slug),
    enabled: Boolean(slug),
    staleTime: 5 * 60 * 1000,
    retry: (count, error) =>
      error?.response?.status === 404 ? false : count < 1,
  });
}
