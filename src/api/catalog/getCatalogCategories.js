import axiosInstance from "../axiosInstance";

export const getCatalogCategories = async () => {
  const { data } = await axiosInstance.get("/categories");
  return Array.isArray(data) ? data : data?.items || [];
};