import React, { useState } from "react";
import {
  X,
  Server,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";
import axios from "axios";
import {
  getApiBaseUrl,
  setApiBaseUrl,
  resetApiBaseUrl,
  API_CONFIG,
} from "../config/api";

interface ApiConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUrlSaved: () => void;
}

export const ApiConfigModal: React.FC<ApiConfigModalProps> = ({
  isOpen,
  onClose,
  onUrlSaved,
}) => {
  const [urlInput, setUrlInput] = useState(getApiBaseUrl());

  const [testResult, setTestResult] = useState<{
    status: "idle" | "testing" | "success" | "error";
    message?: string;
  }>({
    status: "idle",
  });

  if (!isOpen) return null;

  const handleTestConnection = async () => {
    setTestResult({
      status: "testing",
      message: "Testing connection...",
    });

    const clean = urlInput.trim().replace(/\/+$/, "");

    try {
      const response = await axios.get(`${clean}/health`, {
        timeout: 5000,
      });

      if (response.status === 200) {
        setTestResult({
          status: "success",
          message:
            "✅ Successfully connected to FastAPI backend!",
        });
      } else {
        setTestResult({
          status: "error",
          message: `Unexpected HTTP Status: ${response.status}`,
        });
      }
    } catch (error: any) {
      console.error(error);

      if (error.code === "ECONNABORTED") {
        setTestResult({
          status: "error",
          message: "Connection timed out.",
        });
      } else if (error.response) {
        setTestResult({
          status: "error",
          message: `Backend responded with HTTP ${error.response.status}`,
        });
      } else if (error.request) {
        setTestResult({
          status: "error",
          message:
            "Cannot reach backend. Make sure FastAPI is running.",
        });
      } else {
        setTestResult({
          status: "error",
          message: error.message,
        });
      }
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    setApiBaseUrl(urlInput);

    onUrlSaved();

    onClose();
  };

  const handleReset = () => {
    resetApiBaseUrl();

    setUrlInput(API_CONFIG.DEFAULT_BASE_URL);

    setTestResult({
      status: "idle",
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content glass-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <Server size={22} color="#38bdf8" />
            <h3>FastAPI Backend Settings</h3>
          </div>

          <button
            className="btn-close"
            type="button"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSave}>
          <div className="form-group">
            <label>API Base URL</label>

            <input
              type="url"
              value={urlInput}
              onChange={(e) =>
                setUrlInput(e.target.value)
              }
              placeholder="http://127.0.0.1:8000"
              className="form-input"
              required
            />

            <small
              style={{
                color: "#94a3b8",
              }}
            >
              Example:
              <code> http://127.0.0.1:8000</code>
            </small>
          </div>

          {testResult.status !== "idle" && (
            <div
              style={{
                marginTop: "15px",
                marginBottom: "15px",
                padding: "12px",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                background:
                  testResult.status === "success"
                    ? "rgba(16,185,129,.15)"
                    : testResult.status === "error"
                    ? "rgba(239,68,68,.15)"
                    : "rgba(56,189,248,.15)",
              }}
            >
              {testResult.status === "testing" && (
                <RefreshCw
                  size={18}
                  className="animate-spin"
                />
              )}

              {testResult.status === "success" && (
                <CheckCircle2 size={18} />
              )}

              {testResult.status === "error" && (
                <AlertTriangle size={18} />
              )}

              <span>{testResult.message}</span>
            </div>
          )}

          <div
            style={{
              display: "flex",
              gap: "10px",
              marginBottom: "20px",
            }}
          >
            <button
              type="button"
              className="btn-secondary"
              onClick={handleTestConnection}
              disabled={
                testResult.status === "testing"
              }
              style={{ flex: 1 }}
            >
              Test Connection
            </button>

            <button
              type="button"
              className="btn-secondary"
              onClick={handleReset}
            >
              Reset Default
            </button>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn-primary"
            >
              Save Configuration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};