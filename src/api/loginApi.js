
import {axiosInstance} from "./axiosInstance";

export const loginAccount = async (payload) => {
  const { data } = await axiosInstance.post(
    "/auth/login",
    payload
  );

  return data;
};
