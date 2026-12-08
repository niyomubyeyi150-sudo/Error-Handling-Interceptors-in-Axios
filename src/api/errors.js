
import axios from "axios";

export function getErrorMessage(error) {
  // 1. Check whether the browser is offline
  // window prevents Node.js tests from triggering this check
  if (
    typeof window !== "undefined" &&
    typeof navigator !== "undefined" &&
    !navigator.onLine
  ) {
    return "You are offline. Please check your internet connection.";
  }

  // 2. Check whether the error is from Axios
  if (!axios.isAxiosError(error)) {
    return error?.message || "Something unexpected happened.";
  }

  // 3. Handle timeout errors
  if (
    error.code === "ECONNABORTED" ||
    error.code === "ETIMEDOUT"
  ) {
    return "The request took too long. Please try again.";
  }

  // 4. Handle HTTP response errors
  if (error.response) {
    const status = error.response.status;

    switch (status) {
      case 400:
        return "Invalid request. Please check your information.";

      case 401:
        return "Please log in to continue.";

      case 403:
        return "You do not have permission to access this resource.";

      case 404:
        return "The requested resource was not found.";

      case 408:
        return "The request timed out. Please try again.";

      case 429:
        return "Too many requests. Please try again later.";

      case 500:
      case 502:
      case 503:
      case 504:
        return "Server error. Please try again later.";

      default:
        return `Request failed with status ${status}.`;
    }
  }

  // 5. Handle requests that received no response
  if (error.request) {
    return "Unable to reach the server. Please check your connection.";
  }

  // 6. Handle other unexpected errors
  return error.message || "Something went wrong. Please try again.";
}
