
import axiosInstance from "./axiosInstance";

// Login
export const loginRequest = async (credentials) => {
  const { data } = await axiosInstance.post("/auth/login", credentials);

  return data;
};

// Refresh access token
export const refreshTokenRequest = async (refreshToken) => {
  const { data } = await axiosInstance.post("/auth/refresh", {
    refreshToken,
  });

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
