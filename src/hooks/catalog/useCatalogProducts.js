import { useQuery } from "@tanstack/react-query";
import { getCatalogProducts } from "../../api/catalog/getCatalogProducts";

export function useCatalogProducts(filters) {
  return useQuery({
    queryKey: ["catalog-products", filters],
    queryFn: () => getCatalogProducts(filters),
  });
}