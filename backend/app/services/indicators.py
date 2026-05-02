import pandas as pd
import numpy as np

def calculate_indicators(df: pd.DataFrame) -> pd.DataFrame:
    """
    Calculates technical indicators: SMA, EMA, RSI, MACD, Bollinger Bands.
    """
    # 1. Simple Moving Average (SMA)
    df["SMA_20"] = df["Close"].rolling(window=20).mean()
    df["SMA_50"] = df["Close"].rolling(window=50).mean()
    
    # 2. Exponential Moving Average (EMA)
    df["EMA_20"] = df["Close"].ewm(span=20, adjust=False).mean()
    
    # 3. Relative Strength Index (RSI)
    delta = df["Close"].diff(1)
    gain = delta.where(delta > 0, 0)
    loss = -delta.where(delta < 0, 0)
    avg_gain = gain.rolling(window=14).mean()
    avg_loss = loss.rolling(window=14).mean()
    rs = avg_gain / avg_loss
    df["RSI_14"] = 100 - (100 / (1 + rs))
    # Replace infinite values with NaN then 0
    df["RSI_14"] = df["RSI_14"].replace([np.inf, -np.inf], np.nan).fillna(50)
    
    # 4. MACD
    ema_12 = df["Close"].ewm(span=12, adjust=False).mean()
    ema_26 = df["Close"].ewm(span=26, adjust=False).mean()
    df["MACD"] = ema_12 - ema_26
    df["MACD_Signal"] = df["MACD"].ewm(span=9, adjust=False).mean()
    df["MACD_Hist"] = df["MACD"] - df["MACD_Signal"]
    
    # 5. Bollinger Bands
    df["BB_Middle"] = df["Close"].rolling(window=20).mean()
    std_dev = df["Close"].rolling(window=20).std()
    df["BB_Upper"] = df["BB_Middle"] + (std_dev * 2)
    df["BB_Lower"] = df["BB_Middle"] - (std_dev * 2)
    
    return df
