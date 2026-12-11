import axios from "axios";
import { tokenStorage } from "../utils/tokenStorage";

const baseURL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    Accept: "application/json",
  },
});

let refreshPromise = null;

function isProtectedRequest(config) {
  const url = String(config?.url || "").replace(/^\/+/, "");

  return url.startsWith("kelola/");
}

// Menambahkan access token
api.interceptors.request.use(
  (config) => {
    const accessToken = tokenStorage.getAccess();

    if (accessToken && isProtectedRequest(config)) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// Menangani access token kedaluwarsa
api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (
      !originalRequest ||
      error.response?.status !== 401 ||
      !isProtectedRequest(originalRequest) ||
      originalRequest._retry
    ) {
      return Promise.reject(error);
    }

    const refreshToken = tokenStorage.getRefresh();

    if (!refreshToken) {
      tokenStorage.clearTokens();

      window.dispatchEvent(new Event("auth:expired"));

      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      if (!refreshPromise) {
        refreshPromise = axios
          .post(
            `${baseURL}auth/token/refresh/`,
            {
              refresh: refreshToken,
            },
            {
              timeout: 15000,
            },
          )
          .then((response) => {
            const access = response.data.access;

            if (tokenStorage.getRefresh() !== refreshToken) {
              throw new Error("Sesi telah berubah.");
            }

            tokenStorage.setTokens(access, response.data.refresh);

            return access;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newAccessToken = await refreshPromise;

      originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

      return api(originalRequest);
    } catch (refreshError) {
      if (
        tokenStorage.getRefresh() === refreshToken &&
        [400, 401, 403].includes(refreshError.response?.status)
      ) {
        tokenStorage.clearTokens();

        window.dispatchEvent(new Event("auth:expired"));
      }

      return Promise.reject(refreshError);
    }
  },
);

export default api;
