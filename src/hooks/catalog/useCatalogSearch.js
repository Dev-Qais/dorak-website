import { useQuery } from "@tanstack/react-query";
import { getCatalogProducts } from "../../api/catalog/getCatalogProducts";

export function useCatalogSearch(query) {
  const searchQuery = query?.trim() || "";

  return useQuery({
    queryKey: ["catalog-search", searchQuery],

    queryFn: () =>
      getCatalogProducts({
        q: searchQuery,
        page: 1,
        limit: 8,
      }),

    enabled: searchQuery.length > 0,
    staleTime: 60 * 1000,
  });
}