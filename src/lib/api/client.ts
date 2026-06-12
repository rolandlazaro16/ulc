import axios from "axios";

/**
 * Browser: use Next.js rewrite `/api/*` → Spring Boot (only when backend is
 * configured via NEXT_PUBLIC_API_URL on Vercel).
 * Server Components / Route Handlers: call Spring Boot directly when the env
 * var is present; fall back to an empty string otherwise so requests fail
 * gracefully instead of crashing the serverless function on localhost:8080.
 */
export const apiClient = axios.create({
  baseURL:
    typeof window === "undefined"
      ? (process.env.NEXT_PUBLIC_API_URL ?? "")
      : "/api",
  headers: { "Content-Type": "application/json" },
  withCredentials: false,
});

apiClient.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("ulc_access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});
