import React from 'react';
import StockChart from './StockChart';
import { TrendingUp, TrendingDown, Info, Newspaper, BrainCircuit, Activity } from 'lucide-react';

const Dashboard = ({ data }) => {
  const { info, latest, sentiment, prediction, historical } = data;
  
  const currentPrice = latest.Close || 0;
  const previousPrice = historical.length > 1 ? historical[historical.length - 2].Close : currentPrice;
  const change = currentPrice - previousPrice;
  const changePercent = previousPrice > 0 ? (change / previousPrice) * 100 : 0;
  const isUp = change >= 0;

  return (
    <div className="dashboard-grid">
      <div className="main-column">
        {/* Main Price Card */}
        <div className="glass-panel">
          <div className="stat-header">
            <div>
              <h2 style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', margin: 0 }}>{info.shortName || data.ticker}</h2>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                <span className="badge badge-neutral">{info.sector}</span>
                <span className="badge badge-neutral">{info.currency}</span>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="stat-value">₹{currentPrice.toFixed(2)}</div>
              <div className={`stat-change ${isUp ? 'text-up' : 'text-down'}`}>
                {isUp ? <TrendingUp size={20} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> : <TrendingDown size={20} style={{ verticalAlign: 'middle', marginRight: '4px' }} />}
                {change > 0 ? '+' : ''}{change.toFixed(2)} ({changePercent.toFixed(2)}%)
              </div>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="glass-panel" style={{ height: '500px' }}>
          <h3 className="widget-title"><Activity size={18} /> Price History & Indicators</h3>
          <StockChart data={historical} />
        </div>
      </div>

      <div className="side-column">
        {/* AI Prediction Widget */}
        <div className="glass-panel">
          <h3 className="widget-title"><BrainCircuit size={18} /> Tomorrow's AI Prediction</h3>
          <div style={{ textAlign: 'center', margin: '1rem 0' }}>
            <div className="stat-value" style={{ color: 'var(--text-primary)' }}>₹{prediction?.predicted_price || 'N/A'}</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>Predicted Next Trading Day Close</div>
            
            {prediction?.status === 'success' && (
              <div className={`badge ${prediction.trend === 'Up' ? 'badge-positive' : prediction.trend === 'Down' ? 'badge-negative' : 'badge-neutral'}`} style={{ padding: '0.5rem 1rem', fontSize: '1rem' }}>
                {prediction.trend} Trend ({prediction.expected_change_percent}%)
              </div>
            )}
          </div>
          <div className="data-row" style={{ fontSize: '0.85rem' }}>
            <span>Model</span>
            <span style={{ color: 'var(--text-primary)' }}>{prediction?.model || 'N/A'}</span>
          </div>
        </div>

        {/* Sentiment Widget */}
        <div className="glass-panel">
          <h3 className="widget-title"><Newspaper size={18} /> News Sentiment</h3>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div className="stat-value" style={{ fontSize: '1.8rem' }}>{sentiment?.score || 0}</div>
            <div className={`badge ${sentiment?.label === 'Positive' ? 'badge-positive' : sentiment?.label === 'Negative' ? 'badge-negative' : 'badge-neutral'}`}>
              {sentiment?.label || 'Neutral'}
            </div>
          </div>
          <div className="data-row" style={{ fontSize: '0.85rem' }}>
            <span>Analyzed Articles</span>
            <span style={{ color: 'var(--text-primary)' }}>{sentiment?.articles || 0}</span>
          </div>
        </div>

        {/* Tech Specs */}
        <div className="glass-panel">
          <h3 className="widget-title"><Info size={18} /> Details</h3>
          <div className="data-row">
            <span>RSI (14)</span>
            <span className={latest.RSI_14 > 70 ? 'text-down' : latest.RSI_14 < 30 ? 'text-up' : ''}>
              {latest.RSI_14 ? latest.RSI_14.toFixed(2) : 'N/A'}
            </span>
          </div>
          <div className="data-row">
            <span>Volume</span>
            <span>{latest.Volume ? latest.Volume.toLocaleString() : '0'}</span>
          </div>
          <div className="data-row">
            <span>Market Cap</span>
            <span>{info.marketCap ? `₹${(info.marketCap / 1e12).toFixed(2)}T` : 'N/A'}</span>
          </div>
          <div className="data-row">
            <span>52W High</span>
            <span>{info.fiftyTwoWeekHigh ? `₹${info.fiftyTwoWeekHigh}` : 'N/A'}</span>
          </div>
          <div className="data-row">
            <span>52W Low</span>
            <span>{info.fiftyTwoWeekLow ? `₹${info.fiftyTwoWeekLow}` : 'N/A'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
