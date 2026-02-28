import axios from "axios";
import { BASE_URL } from "./config";

export const http = axios.create({
  baseURL: BASE_URL,
  withCredentials: false,
  headers: {
    "Content-Type": "application/json",
  },
});

http.interceptors.response.use(
  (response) => response,
  (error) => {
    try {
      const storedToken = localStorage.getItem("admin_sessionToken");

      if (
        error?.response?.status === 404 &&
        typeof error?.response?.data?.message === "string" &&
        storedToken &&
        error.response.data.message.includes(storedToken)
      ) {
        localStorage.removeItem("admin_token");
        localStorage.removeItem("admin");
        localStorage.removeItem("admin_sessionToken");

        window.location.href = "/admin/login";
      }
    } catch (e) {
      console.error("Ошибка в интерцепторе токена:", e);
    }

    return Promise.reject(error);
  },
);
