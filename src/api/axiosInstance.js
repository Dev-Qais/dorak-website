
import axios from "axios";
import useAuthStore from "../store/authStore";

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:3000/api/v1";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

// Separate Axios instance for refresh requests.
// This prevents the refresh request from triggering its own interceptors.
const refreshClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

let refreshPromise = null;

const delay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const getErrorCode = (error) => error.response?.data?.code;

const clearSession = () => {
  useAuthStore.getState().logout();
};

const refreshSession = async () => {
  const store = useAuthStore.getState();
  const currentRefreshToken = store.refreshToken;

  if (!currentRefreshToken) {
    throw new Error("No refresh token available");
  }

  try {
    const { data } = await refreshClient.post("/auth/refresh", {
      refreshToken: currentRefreshToken,
    });

    useAuthStore.getState().updateTokens({
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
      expiresIn: data.expiresIn,
    });

    return data.accessToken;
  } catch (error) {
    // Another request may have already rotated the refresh token.
    if (getErrorCode(error) === "refresh_race") {
      await delay(1000);

      const latestRefreshToken =
        useAuthStore.getState().refreshToken;

      if (!latestRefreshToken) {
        throw error;
      }

      // Retry using the latest stored refresh token.
      const { data } = await refreshClient.post("/auth/refresh", {
        refreshToken: latestRefreshToken,
      });

      useAuthStore.getState().updateTokens({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
        expiresIn: data.expiresIn,
      });

      return data.accessToken;
    }

    throw error;
  }
};

// Request Interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = useAuthStore.getState().accessToken;

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// Response Interceptor
axiosInstance.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;
    const errorCode = getErrorCode(error);

    if (!originalRequest) {
      return Promise.reject(error);
    }

    // Errors that mean the current session is no longer valid.
    const fatalSessionErrors = [
      "session_revoked",
      "session_expired",
      "refresh_token_reused",
      "invalid_refresh_token",
      "invalid_token",
      "missing_token",
    ];

    if (fatalSessionErrors.includes(errorCode)) {
      clearSession();
      return Promise.reject(error);
    }

    // Refresh only when the server explicitly reports token_expired.
    if (
      status !== 401 ||
      errorCode !== "token_expired" ||
      originalRequest._retry
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      const currentAccessToken =
        useAuthStore.getState().accessToken;

      const previousAuthorization =
        originalRequest.headers?.Authorization;

      // If another request already refreshed the token,
      // retry with the latest token without refreshing again.
      if (
        currentAccessToken &&
        previousAuthorization !== `Bearer ${currentAccessToken}`
      ) {
        originalRequest.headers.Authorization =
          `Bearer ${currentAccessToken}`;

        return axiosInstance(originalRequest);
      }

      // Single-Flight: share one refresh request between all failed requests.
      if (!refreshPromise) {
        refreshPromise = refreshSession().finally(() => {
          refreshPromise = null;
        });
      }

      const newAccessToken = await refreshPromise;

      originalRequest.headers.Authorization =
        `Bearer ${newAccessToken}`;

      return axiosInstance(originalRequest);
    } catch (refreshError) {
      clearSession();

      return Promise.reject(refreshError);
    }
  },
);

export const restoreSession = async () => {
  const refreshToken = useAuthStore.getState().refreshToken;

  if (!refreshToken) {
    return null;
  }

  try {
    if (!refreshPromise) {
      refreshPromise = refreshSession().finally(() => {
        refreshPromise = null;
      });
    }

    return await refreshPromise;
  } catch (error) {
    useAuthStore.getState().logout();
    throw error;
  }
};

export default axiosInstance;
