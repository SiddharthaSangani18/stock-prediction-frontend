export type RecommendationType = 'BUY' | 'SELL' | 'HOLD' | string;

export interface PredictionData {
  ticker: string;
  current_price: number;
  predicted_price: number;
  price_change: number;
  change_percent: number;
  recommendation: RecommendationType;
  // Optional extra metadata if supplied by backend or derived
  company_name?: string;
  confidence?: number;
  market_cap?: string;
  pe_ratio?: number;
  volume_24h?: string;
  model_type?: string;
  timestamp?: string;
}

export interface HistoricalPoint {
  date: string;
  price: number;
  isPrediction?: boolean;
}

export interface ApiStatus {
  isConnected: boolean;
  lastChecked?: string;
  error?: string | null;
}
