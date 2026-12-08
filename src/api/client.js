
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
  (response) => {
    return response;
  },

  // Failed responses
  (error) => {
    // Attach a readable error message
    error.userMessage = getErrorMessage(error);

    // Check for unauthorized access
    if (
      error.response &&
      error.response.status === 401 &&
      typeof window !== "undefined"
    ) {
      // Redirect to the fake login page
      window.location.href = "/login.html";
    }

    // Pass the error to the component
    return Promise.reject(error);
  }
);

export default apiClient;
