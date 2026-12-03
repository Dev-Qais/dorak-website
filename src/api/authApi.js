
import axiosInstance, { publicApi } from "./axiosInstance";

// Login
export const loginRequest = async (credentials) => {
  const { data } = await publicApi.post(
    "/auth/login",
    credentials,
  );

  return data;
};

// Logout current session
export const logoutRequest = async () => {
  const { data } = await axiosInstance.post("/auth/logout");

  return data;
};

// Get current authenticated user
export const getCurrentUserRequest = async () => {
  const { data } = await axiosInstance.get("/auth/me");

  return data;
};
