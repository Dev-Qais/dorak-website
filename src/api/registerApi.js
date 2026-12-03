
import {axiosInstance} from "./axiosInstance";

export const registerAccount = async (payload) => {
  const { data } = await axiosInstance.post(
    "/auth/register",
    payload
  );

  return data;
};
