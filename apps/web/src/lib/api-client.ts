import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from "axios";

/**
 * Singleton axios client cho toàn bộ FE.
 *
 * - withCredentials: gửi cookie HttpOnly (access/refresh token)
 * - Tự refresh token khi 401 (queue để tránh race condition)
 * - Timeout 20s
 */
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 20_000,
  headers: { "Content-Type": "application/json" },
});

// ────────────────────────────────────────────────────────────
//  Response interceptor — unwrap envelope + auto refresh on 401
// ────────────────────────────────────────────────────────────

let refreshing: Promise<void> | null = null;

apiClient.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // Nếu lỗi không phải 401, hoặc đã retry rồi → throw
    if (
      error.response?.status !== 401 ||
      original._retry ||
      original.url?.includes("/auth/refresh") ||
      original.url?.includes("/auth/login") ||
      original.url?.includes("/auth/register")
    ) {
      return Promise.reject(error);
    }

    // Refresh token 1 lần (queue)
    try {
      refreshing ??= axios
        .post(`${API_BASE_URL}/auth/refresh`, {}, { withCredentials: true })
        .then(() => {
          /* ok */
        })
        .finally(() => {
          refreshing = null;
        });
      await refreshing;

      original._retry = true;
      return apiClient(original);
    } catch (refreshError) {
      return Promise.reject(refreshError);
    }
  }
);

// ────────────────────────────────────────────────────────────
//  Helpers — unwrap ApiResponse envelope
// ────────────────────────────────────────────────────────────

export type Envelope<T> = {
  success: true;
  data: T;
  meta?: Record<string, unknown>;
};

/** Trả về `data` nếu success, throw Error nếu fail. */
export async function request<T>(config: {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  url: string;
  params?: Record<string, unknown>;
  data?: unknown;
}): Promise<T> {
  const res = await apiClient.request<Envelope<T>>(config);
  return res.data.data;
}

/** Trả về cả envelope (data + meta) — dùng cho list có pagination. */
export async function requestFull<T>(config: {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  url: string;
  params?: Record<string, unknown>;
  data?: unknown;
}): Promise<Envelope<T>> {
  const res = await apiClient.request<Envelope<T>>(config);
  return res.data;
}
