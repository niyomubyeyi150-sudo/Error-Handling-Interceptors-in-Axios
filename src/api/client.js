
import axios from "axios";
import { getErrorMessage } from "./errors.js";

// Create a reusable Axios instance
const apiClient = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 8000,
  headers: {
    "Content-Type": "application/json",
  },
});

// ======================================
// REQUEST INTERCEPTOR
// ======================================

apiClient.interceptors.request.use(
  (config) => {
    // Log method and URL in development mode
    if (import.meta.env.DEV) {
      const method = config.method?.toUpperCase() || "GET";
      const url = `${config.baseURL || ""}${config.url || ""}`;

      console.log(`[API REQUEST] ${method} ${url}`);
    }

    // Retrieve token safely from localStorage
    const token =
      typeof localStorage !== "undefined"
        ? localStorage.getItem("token")
        : null;

    // Attach Authorization header if token exists
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ======================================
// RESPONSE INTERCEPTOR
// ======================================

apiClient.interceptors.response.use(
  // Successful responses
  (response) => response,

  // Failed responses
  async (error) => {
    const config = error.config;

    // Attach a readable error message
    error.userMessage = getErrorMessage(error);

    // Redirect on 401 Unauthorized
    if (
      error.response?.status === 401 &&
      typeof window !== "undefined"
    ) {
      window.location.href = "/login.html";
      return Promise.reject(error);
    }

    // Retry only GET requests
    if (!config || config.method?.toLowerCase() !== "get") {
      return Promise.reject(error);
    }

    // Retry network errors and temporary server errors
    const status = error.response?.status;

    const shouldRetry =
      !error.response ||
      status === 408 ||
      status === 429 ||
      status >= 500;

    if (!shouldRetry) {
      return Promise.reject(error);
    }

    // Track the number of retries
    config.__retryCount = config.__retryCount || 0;

    // Stop after three retries
    if (config.__retryCount >= 3) {
      return Promise.reject(error);
    }

    config.__retryCount += 1;

    // Exponential backoff: 1s, 2s, 4s
    const delay = 1000 * 2 ** (config.__retryCount - 1);

    console.log(
      `[API RETRY] Attempt ${config.__retryCount}/3 in ${delay / 1000}s`
    );

    // Wait before retrying
    await new Promise((resolve) => setTimeout(resolve, delay));

    // Send the request again
    return apiClient(config);
  }
);

export default apiClient;
