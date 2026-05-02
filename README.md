# NSE Stock Analyzer

A full-stack MVP application to analyze NSE (National Stock Exchange) stocks. It provides real-time data, technical indicators, news sentiment analysis, and AI-based price predictions for the next trading day.

## Features
- **Frontend**: React (Vite) with a modern dark-mode UI.
- **Backend**: FastAPI (Python).
- **Data**: Real-time and historical stock data from Yahoo Finance (`.NS` tickers).
- **AI Prediction**: Ridge Regression model predicting tomorrow's closing price.
- **Sentiment Analysis**: VADER NLP on the latest news headlines.

## Prerequisites
To run this application locally without Docker, you need:
- **Node.js** (for the frontend)
- **Python 3.10+** (for the backend)

## How to Run Locally

### 1. Start the Backend (API)
Open a terminal in the root directory and navigate to the `backend` folder:
```bash
cd backend

# Create a virtual environment
python -m venv venv

# Activate the virtual environment
# On Windows:
.\venv\Scripts\activate
# On Mac/Linux:
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the FastAPI server
uvicorn app.main:app --reload
```
The backend will run on `http://localhost:8000`. You can test it by visiting `http://localhost:8000/docs`.

### 2. Start the Frontend (UI)
Open a **new** terminal in the root directory and navigate to the `frontend` folder:
```bash
cd frontend

# Install dependencies (only needed the first time)
npm install

# Start the development server
npm run dev
```
The frontend will run on `http://localhost:5173`. Open this URL in your browser to view the dashboard!

## Deployment
This app is fully containerized and can be deployed to Google Cloud Run using the `gcloud run deploy` command. See the `Dockerfile` inside each directory for container details.

## Live Demo (GCP)
The application is currently deployed on Google Cloud Run:
- **Frontend (Web App)**: [https://nse-analyzer-frontend-648734838410.us-central1.run.app](https://nse-analyzer-frontend-648734838410.us-central1.run.app)
- **Backend (API)**: [https://nse-analyzer-backend-648734838410.us-central1.run.app](https://nse-analyzer-backend-648734838410.us-central1.run.app)
- **API Documentation (Swagger UI)**: [https://nse-analyzer-backend-648734838410.us-central1.run.app/docs](https://nse-analyzer-backend-648734838410.us-central1.run.app/docs)
