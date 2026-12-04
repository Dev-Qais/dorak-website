import { useQuery } from "@tanstack/react-query";
import { getCatalogProduct } from "../../api/catalog/getCatalogProduct";

export function useCatalogProduct(slug) {
  return useQuery({
    queryKey: ["catalog-product", slug],
    queryFn: () => getCatalogProduct(slug),
    enabled: Boolean(slug),
    staleTime: 5 * 60 * 1000,
    retry: (failureCount, error) =>
      error?.response?.status === 404 ? false : failureCount < 2,
  });
}
