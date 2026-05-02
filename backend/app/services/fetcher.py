import yfinance as yf
import pandas as pd
from typing import Tuple, Dict, Any, Optional
from cachetools import cached, TTLCache

# Cache stock data for 15 minutes to avoid rate limits
cache = TTLCache(maxsize=100, ttl=900)

@cached(cache)
def get_stock_data(ticker: str, period: str = "1y", interval: str = "1d") -> Tuple[Optional[pd.DataFrame], Dict[str, Any]]:
    """
    Fetches historical stock data and metadata using yfinance.
    """
    try:
        stock = yf.Ticker(ticker)
        df = stock.history(period=period, interval=interval)
        
        if df.empty:
            return None, {}
            
        info = stock.info
        # Extract relevant info safely
        safe_info = {
            "shortName": info.get("shortName", ticker),
            "sector": info.get("sector", "N/A"),
            "industry": info.get("industry", "N/A"),
            "marketCap": info.get("marketCap", 0),
            "fiftyTwoWeekHigh": info.get("fiftyTwoWeekHigh", 0),
            "fiftyTwoWeekLow": info.get("fiftyTwoWeekLow", 0),
            "currency": info.get("currency", "INR")
        }
        
        return df, safe_info
    except Exception as e:
        print(f"Error fetching data for {ticker}: {e}")
        return None, {}
