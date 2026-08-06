import React, { useState, useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ScriptableContext,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { generateChartSeries } from '../services/apiService';
import { PredictionData } from '../types/stock';
import { LineChart, Calendar } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface StockChartProps {
  predictionData: PredictionData;
}

export const StockChart: React.FC<StockChartProps> = ({ predictionData }) => {
  const [timeframe, setTimeframe] = useState<'1W' | '1M' | '3M' | '1Y'>('1M');

  const seriesPoints = useMemo(() => {
    let count = 30;
    if (timeframe === '1W') count = 7;
    if (timeframe === '3M') count = 60;
    if (timeframe === '1Y') count = 120;

    return generateChartSeries(
      predictionData.current_price,
      predictionData.predicted_price,
      count
    );
  }, [predictionData.current_price, predictionData.predicted_price, timeframe]);

  const labels = seriesPoints.map((p) => p.date);
  const isUp = predictionData.price_change >= 0;

  // Split into historical series and prediction series for dual-line visualization
  const historicalValues = seriesPoints.map((p) => (p.isPrediction ? null : p.price));
  const predictionValues = seriesPoints.map((p) => {
    if (!p.isPrediction) {
      // Connect the last historical point to prediction
      const isToday = p.date === 'Today';
      return isToday ? p.price : null;
    }
    return p.price;
  });

  const mainColor = isUp ? '#10b981' : '#ef4444';
  const predictColor = '#38bdf8';

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Historical Price ($)',
        data: historicalValues,
        borderColor: mainColor,
        backgroundColor: (context: ScriptableContext<'line'>) => {
          const chart = context.chart;
          const { ctx, chartArea } = chart;
          if (!chartArea) return 'rgba(16, 185, 129, 0.1)';
          const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
          gradient.addColorStop(0, isUp ? 'rgba(16, 185, 129, 0.35)' : 'rgba(239, 68, 68, 0.35)');
          gradient.addColorStop(1, 'rgba(15, 23, 42, 0)');
          return gradient;
        },
        fill: true,
        tension: 0.35,
        pointRadius: 2,
        pointHoverRadius: 6,
        borderWidth: 2.5,
      },
      {
        label: 'LSTM AI Target Forecast',
        data: predictionValues,
        borderColor: predictColor,
        borderDash: [6, 6],
        backgroundColor: 'transparent',
        fill: false,
        tension: 0.2,
        pointRadius: (ctx: any) => (ctx.raw ? 5 : 0),
        pointBackgroundColor: predictColor,
        pointHoverRadius: 8,
        borderWidth: 2.5,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        align: 'end' as const,
        labels: {
          color: '#94a3b8',
          font: { family: 'Inter', size: 12 },
          usePointStyle: true,
          boxWidth: 8,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        titleColor: '#f8fafc',
        bodyColor: '#38bdf8',
        borderColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1,
        padding: 12,
        displayColors: false,
        callbacks: {
          label: (context: any) => {
            const val = context.parsed.y;
            return val !== null ? `Price: $${val.toFixed(2)}` : '';
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.04)',
        },
        ticks: {
          color: '#64748b',
          font: { size: 11 },
          maxRotation: 0,
        },
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.06)',
        },
        ticks: {
          color: '#64748b',
          font: { size: 11 },
          callback: (value: any) => `$${value}`,
        },
      },
    },
  };

  return (
    <div className="chart-card glass-panel" id="stock-chart-card">
      <div className="chart-header">
        <div className="chart-title-group">
          <LineChart size={20} className="text-cyan-400" style={{ color: '#38bdf8' }} />
          <h3 className="chart-title">Price Trend & Neural Forecast</h3>
        </div>

        <div className="timeframe-selector">
          {(['1W', '1M', '3M', '1Y'] as const).map((tf) => (
            <button
              key={tf}
              type="button"
              className={`tf-btn ${timeframe === tf ? 'active' : ''}`}
              onClick={() => setTimeframe(tf)}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      <div className="chart-container-wrapper">
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
};
