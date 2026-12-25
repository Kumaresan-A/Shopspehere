import axios, { AxiosError } from "axios";

export interface ApiError {
  status?: number;
  message: string;
  data?: unknown;
}

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "https://dummyjson.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string }>) => {
    const normalizedError: ApiError = {
      status: error.response?.status,
      message:
        error.response?.data?.message ||
        error.message ||
        "Something went wrong. Please try again.",
      data: error.response?.data,
    };

    return Promise.reject(normalizedError);
  }
);
