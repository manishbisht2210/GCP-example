import pandas as pd
import numpy as np
from sklearn.linear_model import Ridge
from sklearn.preprocessing import StandardScaler
import warnings

# Suppress sklearn warnings for MVP
warnings.filterwarnings("ignore", category=UserWarning)

def predict_next_day(df: pd.DataFrame) -> dict:
    """
    Predicts the next day's closing price using a simple Ridge Regression model.
    Uses basic features like historical prices and moving averages.
    """
    try:
        # Prepare features
        data = df[['Close', 'Volume']].copy()
        
        # We need SMA_20 and RSI_14, compute if not present (though they should be from indicators module)
        if 'SMA_20' in df.columns:
            data['SMA_20'] = df['SMA_20']
        else:
            data['SMA_20'] = data['Close'].rolling(window=20).mean()
            
        if 'RSI_14' in df.columns:
            data['RSI_14'] = df['RSI_14']
        else:
            data['RSI_14'] = 50.0  # fallback
        
        # Target: Next day's close
        data['Target'] = data['Close'].shift(-1)
        
        # Drop NaNs for training
        data = data.dropna()
        
        if len(data) < 50:
            return {"status": "error", "message": "Not enough data for prediction (minimum 50 days required)"}
            
        X = data[['Close', 'Volume', 'SMA_20', 'RSI_14']]
        y = data['Target']
        
        # Scale features
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)
        
        # Train Ridge Regression
        model = Ridge(alpha=1.0)
        model.fit(X_scaled, y)
        
        # Predict next day using the very last row of available data
        last_row = {
            'Close': df['Close'].iloc[-1],
            'Volume': df['Volume'].iloc[-1],
            'SMA_20': df['SMA_20'].iloc[-1] if 'SMA_20' in df.columns else df['Close'].iloc[-1],
            'RSI_14': df['RSI_14'].iloc[-1] if 'RSI_14' in df.columns else 50.0
        }
        
        X_latest = pd.DataFrame([last_row])
        X_latest_scaled = scaler.transform(X_latest)
        
        predicted_price = model.predict(X_latest_scaled)[0]
        current_price = df['Close'].iloc[-1]
        
        change = predicted_price - current_price
        change_percent = (change / current_price) * 100
        
        # Set trend
        trend = "Up" if change > 0 else "Down"
        if abs(change_percent) < 0.1:
            trend = "Sideways"
        
        return {
            "status": "success",
            "current_price": round(current_price, 2),
            "predicted_price": round(predicted_price, 2),
            "expected_change": round(change, 2),
            "expected_change_percent": round(change_percent, 2),
            "trend": trend,
            "model": "Ridge Regression (MVP)"
        }
    except Exception as e:
        print(f"Prediction error: {e}")
        return {"status": "error", "message": str(e)}
