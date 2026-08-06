import React from 'react';
import { Terminal, Database, Code, CheckCircle2 } from 'lucide-react';
import { getApiBaseUrl } from '../config/api';

export const AboutSection: React.FC = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-card glass-panel">
        <div style={{ marginBottom: '2rem' }}>
          <h2 className="section-title">
            Architecture & <span className="gradient-text">Model Topology</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 0 2rem 0', textAlign: 'left' }}>
            Comprehensive overview of how the frontend consumes the FastAPI & TensorFlow LSTM inference service.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-text">
            <p>
              Long Short-Term Memory (LSTM) networks are a specialized class of Recurrent Neural Networks (RNN) capable of learning long-term dependencies in time-series data. Unlike standard feed-forward networks, LSTMs utilize memory cells and gating mechanisms (Input, Forget, and Output gates) to regulate information flow across multi-day lookback windows.
            </p>
            <p>
              The frontend communicates directly via <strong>Axios</strong> with your custom <strong>FastAPI</strong> microservice hosted at <code>{getApiBaseUrl()}</code>, making asynchronous calls to the single predictions route:
            </p>
            <div
              style={{
                background: 'rgba(9, 13, 22, 0.9)',
                padding: '1rem',
                borderRadius: '8px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                fontFamily: 'monospace',
                fontSize: '0.9rem',
                color: '#38bdf8',
                marginBottom: '1rem',
              }}
            >
              GET /predict/&#123;ticker&#125;
            </div>
          </div>

          <div className="specs-list">
            <div className="spec-item">
              <span className="spec-label">Model Type</span>
              <span className="spec-val">Stacked LSTM (TensorFlow / Keras)</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Input Sequence Lookback</span>
              <span className="spec-val">60 Candlestick Bars</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Hidden Neurons</span>
              <span className="spec-val">128 Units + Dropout (0.2)</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Optimizer & Loss</span>
              <span className="spec-val">Adam (lr=0.001) / MSE</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Backend Service</span>
              <span className="spec-val">FastAPI + Uvicorn ASGI</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">HTTP Client</span>
              <span className="spec-val">Axios (Configurable Base URL)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
