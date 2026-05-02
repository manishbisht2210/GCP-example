import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Activity, Loader2 } from 'lucide-react';
import Dashboard from './components/Dashboard';

function App() {
  const [ticker, setTicker] = useState('RELIANCE');
  const [searchInput, setSearchInput] = useState('RELIANCE');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStockData = async (symbol) => {
    setLoading(true);
    setError(null);
    try {
      // Allow overriding API URL via environment variables, fallback to localhost
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
      const response = await axios.get(`${apiUrl}/api/stock/${symbol}`);
      setData(response.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || "Failed to fetch stock data. Ensure backend is running.");
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStockData(ticker);
  }, [ticker]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setTicker(searchInput.trim().toUpperCase());
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Activity size={32} color="var(--accent-color)" />
          <h1>NSE Stock Analyzer</h1>
        </div>
        <form className="search-bar" onSubmit={handleSearch}>
          <input
            type="text"
            className="search-input"
            placeholder="Enter NSE Ticker (e.g. INFY)"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <button type="submit" className="search-btn">
            <Search size={18} />
          </button>
        </form>
      </header>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loader">
          <Loader2 size={48} className="spin" style={{ animation: 'spin 2s linear infinite' }} />
          <p>Analyzing {ticker}...</p>
        </div>
      ) : data ? (
        <Dashboard data={data} />
      ) : null}
    </div>
  );
}

export default App;
