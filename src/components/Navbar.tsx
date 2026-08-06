import React from 'react';
import { TrendingUp, Server, Settings, Activity } from 'lucide-react';
import { ApiStatus } from '../types/stock';
import { getApiBaseUrl } from '../config/api';

interface NavbarProps {
  apiStatus: ApiStatus;
  onOpenConfig: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ apiStatus, onOpenConfig }) => {
  return (
    <nav className="navbar" id="navbar">
      <div className="navbar-content">
        <a href="#home" className="nav-brand">
          <div className="brand-icon">
            <TrendingUp size={22} />
          </div>
          <span>
            Alpha<span className="gradient-text">LSTM</span>
          </span>
        </a>

        <ul className="nav-links">
          <li><a href="#home" className="nav-link">Home</a></li>
          <li><a href="#predict" className="nav-link">Predictor</a></li>
          <li><a href="#features" className="nav-link">Features</a></li>
          <li><a href="#about" className="nav-link">Architecture</a></li>
        </ul>

        <div className="nav-actions">
          <div
            className="status-badge"
            title={`Backend URL: ${getApiBaseUrl()}`}
          >
            <span className={`status-dot ${apiStatus.isConnected ? 'online' : 'offline'}`} />
            <span>{apiStatus.isConnected ? 'FastAPI Connected' : 'Offline Mode'}</span>
          </div>

          <button
            id="open-api-config-btn"
            className="btn-icon-ghost"
            onClick={onOpenConfig}
            title="Configure FastAPI Base URL"
          >
            <Settings size={16} />
            <span>API Host</span>
          </button>
        </div>
      </div>
    </nav>
  );
};
