
import axios from "axios";
import useAuthStore from "../store/authStore";
import { refreshSession } from "./refreshApi";

const BASE_URL = "https://dorakapi-production.up.railway.app/api/v1";

// أصل الخادم نفسه، لأن الصور تأتي كمسارات نسبية مثل /uploads/x.webp
export const MEDIA_BASE_URL = BASE_URL.replace("/api/v1", "");

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

export const refreshClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

let refreshPromise = null;

// Attach Access Token to every request.
axiosInstance.interceptors.request.use((config) => {
  const accessToken = useAuthStore.getState().accessToken;

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

// Handle expired Access Tokens.
axiosInstance.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      originalRequest.url?.includes("/auth/refresh") ||
      originalRequest.url?.includes("/auth/login") ||
      originalRequest.url?.includes("/auth/register")
    ) {
      return Promise.reject(error);
    }

    const { refreshToken, updateTokens, logout } =
      useAuthStore.getState();

    if (!refreshToken) {
      logout();
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      if (!refreshPromise) {
        refreshPromise = refreshSession(refreshToken)
          .then((data) => {
            // التوكن الجديد وحده كافٍ: لا نُسجّل الخروج لمجرد
            // أن الرد لم يُعد refreshToken أو expiresIn جديدين.
            if (!data?.accessToken) {
              throw new Error("Invalid refresh response");
            }

            const currentState = useAuthStore.getState();

            updateTokens({
              accessToken: data.accessToken,
              refreshToken: data.refreshToken || currentState.refreshToken,
              expiresIn: data.expiresIn ?? currentState.expiresIn,
            });

            if (data.user) {
              currentState.setUser(data.user);
            }

            return data.accessToken;
          })
          .catch((refreshError) => {
            logout();
            throw refreshError;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newAccessToken = await refreshPromise;

      originalRequest.headers.Authorization =
        `Bearer ${newAccessToken}`;

      return axiosInstance(originalRequest);
    } catch (refreshError) {
      return Promise.reject(refreshError);
    }
  },
);

export default axiosInstance;
