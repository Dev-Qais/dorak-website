
import axiosInstance from "../axiosInstance";

export const getMyOrders = async (params = {}) => {
  const queryParams = {
    page: params.page || 1,
    limit: params.limit || 20,
  };

  if (params.status && params.status !== "all") {
    queryParams.status = params.status;
  }

  const { data } = await axiosInstance.get("/orders/me", {
    params: queryParams,
  });

  const items = Array.isArray(data?.items) ? data.items : [];

  return {
    items,
    total: data?.total ?? items.length,
    page: data?.page ?? queryParams.page,
    limit: data?.limit ?? queryParams.limit,
    totalPages: data?.totalPages ?? 1,
  };
};
