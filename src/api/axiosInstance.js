import axios from "axios";

 export const axiosInstance = axios.create({
  baseURL: "https://dorakapi-production.up.railway.app/api/v1",
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  timeout: 15000,
});
