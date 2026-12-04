import { useQuery } from "@tanstack/react-query";
import { getAllCatalogProducts } from "../../api/catalog/getCatalogProducts";

/**
 * مصدر واحد لكل منتجات الكتالوج، والفلترة والترتيب يتمّان في الواجهة
 * حتى تبقى النتائج والأعداد الجانبية متّسقة.
 */
export function useCatalogProducts() {
  return useQuery({
    queryKey: ["catalog-products", "all"],
    queryFn: getAllCatalogProducts,
    staleTime: 5 * 60 * 1000,
  });
}
