import React, { useState } from 'react';
import { Search, Sparkles, Zap } from 'lucide-react';

interface SearchSectionProps {
  onPredict: (ticker: string) => void;
  isLoading: boolean;
}

const QUICK_TAGS = ['AAPL', 'NVDA', 'TSLA', 'MSFT', 'AMZN', 'GOOGL', 'META', 'BTC-USD'];

export const SearchSection: React.FC<SearchSectionProps> = ({ onPredict, isLoading }) => {
  const [ticker, setTicker] = useState('AAPL');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ticker.trim()) {
      onPredict(ticker.trim().toUpperCase());
    }
  };

  const handleQuickSelect = (tag: string) => {
    setTicker(tag);
    onPredict(tag);
  };

  return (
    <div className="search-card glass-panel" id="predict">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="input-wrapper">
          <Search className="search-icon" size={20} />
          <input
            id="ticker-search-input"
            type="text"
            className="search-input"
            placeholder="ENTER TICKER (e.g. AAPL, NVDA, TSLA)..."
            value={ticker}
            onChange={(e) => setTicker(e.target.value.toUpperCase())}
            maxLength={10}
            required
          />
        </div>

        <button
          id="predict-submit-btn"
          type="submit"
          className="btn-predict"
          disabled={isLoading || !ticker.trim()}
        >
          {isLoading ? (
            <>
              <Zap size={18} className="animate-spin" />
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <Sparkles size={18} />
              <span>Predict Price</span>
            </>
          )}
        </button>
      </form>

      <div className="quick-tickers">
        <span>Popular Markets:</span>
        {QUICK_TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            className="ticker-tag"
            onClick={() => handleQuickSelect(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};
