import React from 'react';
import { ArrowUpRight, ArrowDownRight, ShieldCheck, Gauge, Clock, Target } from 'lucide-react';
import { PredictionData } from '../types/stock';

interface PredictionCardProps {
  data: PredictionData;
}

export const PredictionCard: React.FC<PredictionCardProps> = ({ data }) => {
  const isPositive = data.price_change >= 0;
  const recUpper = (data.recommendation || 'HOLD').toUpperCase();

  const getBadgeClass = (rec: string) => {
    if (rec.includes('BUY')) return 'BUY';
    if (rec.includes('SELL')) return 'SELL';
    return 'HOLD';
  };

  return (
    <div className="prediction-card glass-panel" id="prediction-results-card">
      <div>
        {/* Header with Ticker & Recommendation */}
        <div className="card-header">
          <div>
            <h2 className="ticker-symbol">{data.ticker}</h2>
            <p className="company-name">{data.company_name || 'Equity Asset'}</p>
          </div>

          <div className={`rec-badge ${getBadgeClass(recUpper)}`}>
            {recUpper}
          </div>
        </div>

        {/* Price Rows */}
        <div className="price-rows">
          <div className="price-item">
            <span className="price-label">Current Price</span>
            <span className="price-value-large">${data.current_price.toFixed(2)}</span>
          </div>

          <div className="price-item">
            <span className="price-label">AI Target Price</span>
            <span className="price-value-large predicted-glow">
              ${data.predicted_price.toFixed(2)}
            </span>
          </div>

          <div className="price-item">
            <span className="price-label">Projected Return</span>
            <div className={`change-metric ${isPositive ? 'up' : 'down'}`}>
              {isPositive ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
              <span>
                {isPositive ? '+' : ''}
                {data.price_change.toFixed(2)} ({isPositive ? '+' : ''}
                {data.change_percent.toFixed(2)}%)
              </span>
            </div>
          </div>
        </div>

        {/* Detailed Model Stats */}
        <div className="stats-grid">
          <div className="stat-box">
            <div className="stat-title">Model Confidence</div>
            <div className="stat-val">{data.confidence || 92}%</div>
          </div>

          <div className="stat-box">
            <div className="stat-title">Forecast Window</div>
            <div className="stat-val">7 Trading Days</div>
          </div>

          <div className="stat-box">
            <div className="stat-title">LSTM Layer Architecture</div>
            <div className="stat-val">2x Stacked + Dense</div>
          </div>

          <div className="stat-box">
            <div className="stat-title">Last Evaluated</div>
            <div className="stat-val">{data.timestamp || 'Just now'}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
