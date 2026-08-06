# 🚀 AlphaLSTM - AI Stock Price Prediction

> A full-stack AI-powered stock price prediction web application built using **FastAPI**, **TensorFlow LSTM**, **React**, and **Vite**.

![Python](https://img.shields.io/badge/Python-3.11-blue?logo=python)
![FastAPI](https://img.shields.io/badge/FastAPI-0.141-green?logo=fastapi)
![TensorFlow](https://img.shields.io/badge/TensorFlow-2.21-orange?logo=tensorflow)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite)

---

## 📌 Overview

AlphaLSTM is an AI-powered stock prediction platform that forecasts future stock prices using Long Short-Term Memory (LSTM) neural networks.

Users can search for stock symbols such as:

- Apple (AAPL)
- NVIDIA (NVDA)
- Tesla (TSLA)
- Microsoft (MSFT)
- Amazon (AMZN)
- Alphabet (GOOGL)
- Meta (META)

The application downloads the latest market data using **Yahoo Finance**, processes it with trained LSTM models, and displays predicted prices with interactive charts.

---

# ✨ Features

- 🤖 LSTM Neural Network based prediction
- 📈 Real stock market data using Yahoo Finance
- ⚡ FastAPI backend
- 🎨 Modern React UI
- 📊 Interactive stock charts
- 🔍 Search by stock ticker
- 💹 Buy / Hold / Sell recommendation
- 📱 Responsive design
- 🌐 REST API architecture

---

# 🏗 Project Architecture

```
             React + Vite
                    │
                    ▼
          FastAPI REST API
                    │
                    ▼
        TensorFlow LSTM Models
                    │
                    ▼
          Yahoo Finance (yfinance)
```

---

# 📂 Project Structure

```
stock_prediction-AI/

├── backend/
│   ├── main.py
│   ├── predictor.py
│   └── ...
│
├── frontend/
│   ├── src/
│   ├── assets/
│   ├── package.json
│   └── ...
│
├── training/
│   ├── train.py
│   ├── preprocess.py
│   └── ...
│
├── models/
│   ├── AAPL.keras
│   ├── NVDA.keras
│   ├── TSLA.keras
│   └── ...
│
├── dataset/
├── requirements.txt
└── README.md
```

---

# 🛠 Tech Stack

### Frontend

- React
- Vite
- TypeScript
- Axios
- Chart.js
- CSS

### Backend

- FastAPI
- TensorFlow
- Keras
- NumPy
- Pandas
- Scikit-learn
- yfinance

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/stock_prediction-AI.git

cd stock_prediction-AI
```

---

## Backend

```bash
python -m venv venv
```

Windows

```bash
venv\Scripts\activate
```

Install packages

```bash
pip install -r requirements.txt
```

Run FastAPI

```bash
uvicorn backend.main:app --reload
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

# API Endpoints

### Home

```
GET /
```

### Health Check

```
GET /health
```

### Predict Stock

```
GET /predict/{ticker}
```

Example

```
GET /predict/AAPL
```

---

# Sample Response

```json
{
  "ticker": "AAPL",
  "current_price": 210.34,
  "predicted_price": 214.87,
  "price_change": 4.53,
  "change_percent": 2.15,
  "recommendation": "BUY"
}
```

---
# live demo 
**Frontend:** https://stock-prediction-frontend-lyart.vercel.app

**Frontend Repository:** https://github.com/SiddharthaSangani18/stock-prediction-frontend

**Backend API:** https://YOUR-RAILWAY-URL
# overview 
<img width="1910" height="1085" alt="Screenshot 2026-08-06 114402" src="https://github.com/user-attachments/assets/f32ca2db-0b90-43d1-ac5a-e1eb0dfe0633" />
<img width="1901" height="976" alt="Screenshot 2026-08-06 114438" src="https://github.com/user-attachments/assets/9f063dd9-4ec1-4bfb-bb84-6c6e968f3e5c" />


# Future Improvements

- Live WebSocket stock updates
- Multiple prediction models
- User authentication
- Portfolio management
- Watchlist
- News sentiment analysis
- Candlestick charts
- Technical indicators

---

# Author

**Siddharth Sangani**

B.Tech CSE (AI & ML)

Hyderabad, India

---

# License

This project is licensed under the MIT License.

