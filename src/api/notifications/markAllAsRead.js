
import axiosInstance from "../axiosInstance";

export const markAllAsRead = async () => {
  const { data } = await axiosInstance.patch(
    "/notifications/read-all",
  );

  return data;
};
