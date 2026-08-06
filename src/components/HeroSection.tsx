import React from 'react';
import { Cpu, TrendingUp, TrendingDown, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onSelectTicker: (ticker: string) => void;
}

const POPULAR_TICKERS = [
  { symbol: 'AAPL', name: 'Apple', change: '+2.81%', isUp: true },
  { symbol: 'NVDA', name: 'NVIDIA', change: '+4.15%', isUp: true },
  { symbol: 'TSLA', name: 'Tesla', change: '-1.42%', isUp: false },
  { symbol: 'MSFT', name: 'Microsoft', change: '+1.90%', isUp: true },
  { symbol: 'AMZN', name: 'Amazon', change: '+0.88%', isUp: true },
  { symbol: 'GOOGL', name: 'Alphabet', change: '-0.35%', isUp: false },
  { symbol: 'BTC-USD', name: 'Bitcoin', change: '+3.45%', isUp: true },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectTicker }) => {
  return (
    <section className="hero-section" id="home">
      <div className="hero-pill">
        <Cpu size={16} />
        <span>FastAPI + TensorFlow LSTM Predictive Engine</span>
      </div>

      <h1 className="hero-title">
        Next-Generation <br />
        <span className="gradient-text">AI Stock Predictions</span>
      </h1>

      <p className="hero-desc">
        Evaluate stock price momentum and trend trajectories powered by multi-layer
        Long Short-Term Memory (LSTM) neural networks and real-time market data.
      </p>

      {/* Ticker Ribbon */}
      <div className="ticker-ribbon">
        {POPULAR_TICKERS.map((item) => (
          <div
            key={item.symbol}
            className="ticker-chip"
            onClick={() => onSelectTicker(item.symbol)}
            title={`Analyze ${item.symbol}`}
          >
            <span className="name">{item.symbol}</span>
            <span className={item.isUp ? 'up' : 'down'}>
              {item.isUp ? <TrendingUp size={14} inline /> : <TrendingDown size={14} inline />}
              {' '}{item.change}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
