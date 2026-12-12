import axios from "axios";

// In dev, Vite proxies "/api" to the backend (see vite.config.js).
// In prod, the backend serves the frontend build itself, so a relative
// base URL works in both cases.
export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
});

/**
 * Attach the given Clerk session token getter so every request carries a
 * fresh bearer token. Call this once auth is ready (see AuthProvider).
 */
export function attachAuthInterceptor(getToken) {
  axiosInstance.interceptors.request.use(async (config) => {
    try {
      const token = await getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch {
      // No session yet (signed out) - let the request go through
      // unauthenticated and let the backend return 401 if required.
    }
    return config;
  });
}
