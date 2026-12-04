
import { refreshClient } from "./axiosInstance";

export const refreshSession = async (refreshToken) => {
  const { data } = await refreshClient.post("/auth/refresh", {
    refreshToken,
  });

  return data;
};
