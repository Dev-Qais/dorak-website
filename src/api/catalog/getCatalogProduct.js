import axiosInstance from "../axiosInstance";
import { mapCatalogProduct } from "./catalogMapper";

// GET /products/{slug}
export const getCatalogProduct = async (slug) => {
  const { data } = await axiosInstance.get(
    `/products/${encodeURIComponent(slug)}`,
  );

  return mapCatalogProduct(data);
};
