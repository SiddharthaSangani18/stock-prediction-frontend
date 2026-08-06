import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SearchSection } from './components/SearchSection';
import { LoadingAnimation } from './components/LoadingAnimation';
import { PredictionCard } from './components/PredictionCard';
import { StockChart } from './components/StockChart';
import { FeaturesSection } from './components/FeaturesSection';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { ApiConfigModal } from './components/ApiConfigModal';
import { fetchStockPrediction, checkBackendHealth } from './services/apiService';
import { PredictionData, ApiStatus } from './types/stock';
import { AlertCircle, RefreshCw, Settings, Info } from 'lucide-react';
import { getApiBaseUrl } from './config/api';

export default function App() {
  const [activeTicker, setActiveTicker] = useState<string>('AAPL');
  const [prediction, setPrediction] = useState<PredictionData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [apiStatus, setApiStatus] = useState<ApiStatus>({ isConnected: false });
  const [isConfigOpen, setIsConfigOpen] = useState<boolean>(false);

  // Execute Axios prediction request
  const handlePredict = useCallback(async (tickerToPredict: string) => {
    setIsLoading(true);
    setError(null);
    setActiveTicker(tickerToPredict);

    try {
      const result = await fetchStockPrediction(tickerToPredict);
      setPrediction(result);
      setApiStatus({ isConnected: true, lastChecked: new Date().toLocaleTimeString() });
    } catch (err: any) {
      console.error('Prediction API Error:', err);
      setError(err.message || 'An unexpected error occurred while contacting the FastAPI prediction service.');
      setApiStatus({ isConnected: false, error: err.message });
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial fetch on mount
  useEffect(() => {
    handlePredict('AAPL');
  }, [handlePredict]);

  const handleOpenConfig = () => setIsConfigOpen(true);
  const handleCloseConfig = () => setIsConfigOpen(false);
  const handleUrlSaved = () => {
    // Re-check prediction with newly saved URL
    handlePredict(activeTicker);
  };

  return (
    <div>
      {/* Top Header Navbar */}
      <Navbar apiStatus={apiStatus} onOpenConfig={handleOpenConfig} />

      <main className="app-container">
        {/* Hero Banner & Market Chips */}
        <HeroSection onSelectTicker={handlePredict} />

        {/* Ticker Search Box & Submit */}
        <SearchSection onPredict={handlePredict} isLoading={isLoading} />

        {/* Loading Spinner / Tensor Progress */}
        {isLoading && <LoadingAnimation ticker={activeTicker} />}

        {/* Network or Data Error Banner */}
        {error && !isLoading && (
          <div className="error-card glass-panel" id="api-error-alert">
            <AlertCircle size={24} style={{ flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <h4 className="error-title">Backend Connection Alert</h4>
              <p className="error-desc">{error}</p>
              
              <div style={{ fontSize: '0.82rem', color: '#cbd5e1', marginBottom: '1rem', background: 'rgba(0,0,0,0.2)', padding: '0.75rem', borderRadius: '6px' }}>
                <strong>Troubleshooting Steps:</strong>
                <ul style={{ margin: '0.3rem 0 0 1.2rem' }}>
                  <li>Ensure your FastAPI server is running: <code>uvicorn main:app --reload --port 8000</code></li>
                  <li>Verify CORS middleware is active in main.py: <code>CORSMiddleware(allow_origins=["*"])</code></li>
                  <li>Target API URL: <code>{getApiBaseUrl()}/predict/{activeTicker}</code></li>
                </ul>
              </div>

              <div className="error-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => handlePredict(activeTicker)}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                >
                  <RefreshCw size={14} /> Retry Prediction
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleOpenConfig}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                >
                  <Settings size={14} /> Change API Host
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Main Prediction & Chart Results Dashboard */}
        {prediction && !isLoading && (
          <div className="prediction-dashboard">
            <PredictionCard data={prediction} />
            <StockChart predictionData={prediction} />
          </div>
        )}

        {/* Features Section */}
        <FeaturesSection />

        {/* Deep Learning Architecture Details */}
        <AboutSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* API Configuration Modal */}
      <ApiConfigModal
        isOpen={isConfigOpen}
        onClose={handleCloseConfig}
        onUrlSaved={handleUrlSaved}
      />
    </div>
  );
}
