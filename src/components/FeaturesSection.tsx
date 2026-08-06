import React from 'react';
import { Cpu, Zap, BarChart2, ShieldAlert, Sparkles, Globe } from 'lucide-react';

const FEATURES = [
  {
    icon: Cpu,
    title: 'TensorFlow LSTM Core',
    desc: 'Powered by multi-layer Long Short-Term Memory neural networks trained on historical sequence windows for nonlinear pattern extraction.',
  },
  {
    icon: Zap,
    title: 'FastAPI High-Speed Ingress',
    desc: 'Non-blocking async Python FastAPI endpoints delivering sub-100ms prediction inference and real-time response payload delivery.',
  },
  {
    icon: BarChart2,
    title: 'Technical Signal Badging',
    desc: 'Instant BUY, SELL, or HOLD classification based on expected price change delta, confidence bounds, and trend direction.',
  },
  {
    icon: ShieldAlert,
    title: 'Risk & Volatility Guards',
    desc: 'Dynamic confidence calculations and standard deviation scaling to guard against extreme market outlier events.',
  },
  {
    icon: Sparkles,
    title: 'Interactive Chart.js Forecasts',
    desc: 'Rich dark-mode visualization overlaying historical price action with dashed projection trajectories and interactive hover tooltips.',
  },
  {
    icon: Globe,
    title: 'Multi-Asset Market Coverage',
    desc: 'Compatible with US Equities (AAPL, NVDA, TSLA), Index ETFs (SPY, QQQ), and major digital assets (BTC-USD, ETH-USD).',
  },
];

export const FeaturesSection: React.FC = () => {
  return (
    <section className="features-section" id="features">
      <div style={{ textAlign: 'center' }}>
        <h2 className="section-title">
          Engineered for <span className="gradient-text">Algorithmic Precision</span>
        </h2>
        <p className="section-subtitle">
          Built to interface seamlessly with your local or cloud-hosted FastAPI deep learning inference server.
        </p>
      </div>

      <div className="features-grid">
        {FEATURES.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <div key={idx} className="glass-card">
              <div className="feature-icon-box">
                <Icon size={24} />
              </div>
              <h3 className="feature-title">{feat.title}</h3>
              <p className="feature-desc">{feat.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
