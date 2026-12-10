
import axiosInstance from "../axiosInstance";

export const getUnreadCount = async () => {
  const { data } = await axiosInstance.get(
    "/notifications/unread-count",
  );

  return data;
};
