import { useQuery } from "@tanstack/react-query";
import { getCatalogProduct } from "../../api/catalog/getCatalogProduct";

export function useCatalogProduct(slug) {
  return useQuery({
    queryKey: ["catalog-product", slug],
    queryFn: () => getCatalogProduct(slug),
    enabled: Boolean(slug),
    // مخزون المنتج يتغير من لوحة الأدمن، فنُبقي الكاش قصيراً جداً
    staleTime: 30 * 1000,
    refetchOnWindowFocus: true,
    refetchOnMount: true,
    retry: (failureCount, error) =>
      error?.response?.status === 404 ? false : failureCount < 2,
  });
}
