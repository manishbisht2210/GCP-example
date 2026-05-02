from fastapi import APIRouter, HTTPException
from typing import Dict, Any
import logging

from app.services.fetcher import get_stock_data
from app.services.indicators import calculate_indicators
from app.services.sentiment import get_news_sentiment
from app.services.predictor import predict_next_day

router = APIRouter()
logger = logging.getLogger(__name__)

@router.get("/stock/{ticker}")
async def get_stock_analysis(ticker: str) -> Dict[str, Any]:
    # Ensure NSE suffix if not provided
    if not ticker.endswith(".NS"):
        ticker = f"{ticker}.NS"

    try:
        # 1. Fetch historical and latest data
        df, info = get_stock_data(ticker)
        
        if df is None or df.empty:
            raise HTTPException(status_code=404, detail="Stock data not found.")

        # 2. Calculate technical indicators
        df = calculate_indicators(df)
        
        # 3. Get sentiment
        sentiment = get_news_sentiment(ticker)
        
        # 4. Predict
        prediction = predict_next_day(df)
        
        # Format response
        latest_data = df.iloc[-1].fillna(0).to_dict()
        
        # Prepare historical data for frontend charts (last 100 days)
        df_hist = df.tail(100).fillna(0).copy()
        df_hist.reset_index(inplace=True)
        
        # Convert date to string for JSON serialization
        historical_data = []
        for _, row in df_hist.iterrows():
            row_dict = row.to_dict()
            if "Date" in row_dict:
                row_dict["Date"] = row_dict["Date"].strftime("%Y-%m-%d")
            elif "Datetime" in row_dict:
                row_dict["Date"] = row_dict["Datetime"].strftime("%Y-%m-%d")
            historical_data.append(row_dict)
        
        return {
            "ticker": ticker,
            "info": info,
            "latest": latest_data,
            "historical": historical_data,
            "sentiment": sentiment,
            "prediction": prediction
        }
    except HTTPException:
        raise
    except Exception as e:
        logger.exception(f"Error processing {ticker}")
        raise HTTPException(status_code=500, detail=str(e))
