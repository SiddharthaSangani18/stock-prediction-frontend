// API Configuration File
// Centralized configuration for the FastAPI backend.

const DEFAULT_BASE_URL =
  "https://stock-prediction-ai-production.up.railway.app";

const STORAGE_KEY = "ai_stock_api_base_url";

export const getApiBaseUrl = (): string => {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return saved;
  }
  return DEFAULT_BASE_URL;
};

export const setApiBaseUrl = (url: string): void => {
  const cleanUrl = url.trim().replace(/\/+$/, "");
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, cleanUrl);
  }
};

export const resetApiBaseUrl = (): void => {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY);
  }
};

export const API_CONFIG = {
  DEFAULT_BASE_URL,
  TIMEOUT: 12000,
  ENDPOINTS: {
    PREDICT: (ticker: string) => `/predict/${ticker.toUpperCase()}`,
    HEALTH: "/health",
  },
};