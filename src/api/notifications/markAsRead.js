
import axiosInstance from "../axiosInstance";

export const markAsRead = async (id) => {
  const { data } = await axiosInstance.patch(
    `/notifications/${encodeURIComponent(id)}/read`,
  );

  return data;
};
