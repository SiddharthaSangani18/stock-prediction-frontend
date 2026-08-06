import React, { useEffect, useState } from 'react';
import { Cpu, Activity, Brain } from 'lucide-react';

interface LoadingAnimationProps {
  ticker: string;
}

const STEPS = [
  'Fetching high-frequency candlestick data...',
  'Normalizing tensor input sequences...',
  'Running forward pass through LSTM hidden layers...',
  'Evaluating volatility & loss metrics...',
  'Generating BUY / SELL / HOLD recommendation...',
];

export const LoadingAnimation: React.FC<LoadingAnimationProps> = ({ ticker }) => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading-box glass-panel">
      <div className="neural-nodes">
        <div className="node" />
        <div className="node" />
        <div className="node" />
      </div>

      <div className="loading-progress-bar">
        <div className="loading-progress-fill" />
      </div>

      <div className="loading-step-text">
        <span className="gradient-text" style={{ fontWeight: 700 }}>
          {ticker.toUpperCase()}:
        </span>{' '}
        {STEPS[currentStep]}
      </div>
    </div>
  );
};
