import { useQuery } from "@tanstack/react-query";
import { getCatalogCategories } from "../../api/catalog/getCatalogCategories";

export function useCatalogCategories() {
  return useQuery({
    queryKey: ["catalog-categories"],
    queryFn: getCatalogCategories,
  });
}