from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
import yfinance as yf

analyzer = SentimentIntensityAnalyzer()

def get_news_sentiment(ticker: str) -> dict:
    try:
        stock = yf.Ticker(ticker)
        news = stock.news
        if not news:
            return {"score": 0.0, "label": "Neutral", "articles": 0}
            
        compound_scores = []
        for article in news[:5]:  # Analyze up to top 5 recent news
            title = article.get("title", "")
            if title:
                score = analyzer.polarity_scores(title)
                compound_scores.append(score["compound"])
                
        if not compound_scores:
            return {"score": 0.0, "label": "Neutral", "articles": 0}
            
        avg_score = sum(compound_scores) / len(compound_scores)
        
        if avg_score >= 0.05:
            label = "Positive"
        elif avg_score <= -0.05:
            label = "Negative"
        else:
            label = "Neutral"
            
        return {
            "score": round(avg_score, 2),
            "label": label,
            "articles": len(compound_scores)
        }
    except Exception as e:
        print(f"Error fetching sentiment for {ticker}: {e}")
        return {"score": 0.0, "label": "Neutral", "articles": 0}
