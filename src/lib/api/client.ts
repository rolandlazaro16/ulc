import axios from "axios";

/**
 * Browser: use Next.js rewrite `/api/*` → Spring Boot.
 * Server Components / Route Handlers: call Spring Boot directly.
 */
export const apiClient = axios.create({
  baseURL:
    typeof window === "undefined"
      ? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080"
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
