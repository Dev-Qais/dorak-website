import axiosInstance from "../axiosInstance";
import { mapCatalogProduct } from "./catalogMapper";

export const getCatalogProducts = async (params = {}) => {
  const queryParams = {
    page: params.page || 1,
    limit: params.limit || 50,
  };

  if (params.productType && params.productType !== "all") {
    queryParams.type =
      params.productType === "bundle" ? "package" : "strategy_game";
  }

  if (params.categoryId) {
    queryParams.categoryId = params.categoryId;
  }

  if (params.q?.trim()) {
    queryParams.q = params.q.trim();
  }

  const { data } = await axiosInstance.get("/products", {
    params: queryParams,
  });

  const rawItems = Array.isArray(data) ? data : data?.items || [];

  return {
    items: rawItems.map(mapCatalogProduct),
    total: data?.total ?? rawItems.length,
    page: data?.page ?? queryParams.page,
    totalPages: data?.totalPages ?? 1,
  };
};