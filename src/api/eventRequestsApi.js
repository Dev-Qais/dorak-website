import {axiosInstance} from "./axiosInstance";

export const createEventRequest = async (payload) => {
  const { data } = await axiosInstance.post(
    "/event-requests",
    payload,
  );

  return data;
};