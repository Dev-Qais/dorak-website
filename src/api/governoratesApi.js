
import {axiosInstance} from "./axiosInstance";

export const getGovernorates = async () => {
  const { data } = await axiosInstance.get("/governorates");
  return data;
};
