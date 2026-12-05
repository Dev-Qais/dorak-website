
import { useQuery } from "@tanstack/react-query";
import { getCatalogProducts } from "../../api/catalog/getCatalogProducts";

export function useCatalogProducts(params = {}) {
  const queryParams = {
    page: params.page || 1,
    limit: params.limit || 20,
    productType: params.productType || "all",
    categorySlug: params.categorySlug || "",
    players: params.players ?? "",
    age: params.age ?? "",
    availableOnly: Boolean(params.availableOnly),
    q: params.q || "",
    sortBy: params.sortBy || "newest",
  };

  return useQuery({
    queryKey: ["catalog-products", queryParams],
    queryFn: () => getCatalogProducts(queryParams),
    // مخزون المنتجات يتغير من لوحة الأدمن، فنُبقي الكاش قصيراً جداً
    staleTime: 30 * 1000,
    refetchOnWindowFocus: true,
    refetchOnMount: true,
    placeholderData: (previousData) => previousData,
  });
}
