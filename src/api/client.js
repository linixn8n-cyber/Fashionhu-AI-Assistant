import axios from "axios";
import { API_BASE_URL } from "../config.js";

// Single axios instance used by every file in src/api/.
// Backend dev: this is the only place that needs base-URL / auth wiring.
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach admin auth token (once auth exists) to every outgoing request.
apiClient.interceptors.request.use((requestConfig) => {
  const token = localStorage.getItem("fashionhub_admin_token");
  if (token) {
    requestConfig.headers.Authorization = `Bearer ${token}`;
  }
  return requestConfig;
});

// Normalize errors so pages can show one consistent message shape.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message || error.message || "Request failed";
    return Promise.reject(new Error(message));
  }
);

export default apiClient;
