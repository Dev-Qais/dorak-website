import axios from "axios";

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "/api/v1";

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
export const refreshClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  timeout: 15000,
});
export { axiosInstance };
export default axiosInstance;

