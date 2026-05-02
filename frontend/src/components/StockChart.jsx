import React from 'react';
import {
  ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ 
        background: 'rgba(15, 17, 21, 0.9)', 
        border: '1px solid var(--panel-border)',
        padding: '10px', 
        borderRadius: '8px',
        backdropFilter: 'blur(4px)'
      }}>
        <p style={{ color: '#94a3b8', marginBottom: '5px' }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color, margin: '2px 0', fontSize: '0.9rem' }}>
            {p.name}: {p.value ? Number(p.value).toFixed(2) : '0.00'}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const StockChart = ({ data }) => {
  if (!data || data.length === 0) return <div>No data available</div>;

  const prices = data.map(d => d.Close).filter(p => !isNaN(p));
  const min = Math.min(...prices) * 0.95;
  const max = Math.max(...prices) * 1.05;

  return (
    <ResponsiveContainer width="100%" height="90%">
      <ComposedChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="colorClose" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
        <XAxis 
          dataKey="Date" 
          stroke="#94a3b8" 
          tick={{ fill: '#94a3b8', fontSize: 12 }} 
          minTickGap={30}
        />
        <YAxis 
          domain={[min, max]} 
          stroke="#94a3b8" 
          tick={{ fill: '#94a3b8', fontSize: 12 }}
          tickFormatter={(val) => `₹${val}`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ paddingTop: '10px' }} />
        
        {/* Bollinger Bands */}
        <Line type="monotone" dataKey="BB_Upper" name="BB Upper" stroke="rgba(148, 163, 184, 0.3)" strokeWidth={1} dot={false} />
        <Line type="monotone" dataKey="BB_Lower" name="BB Lower" stroke="rgba(148, 163, 184, 0.3)" strokeWidth={1} dot={false} />
        
        {/* Moving Averages */}
        <Line type="monotone" dataKey="SMA_20" name="SMA (20)" stroke="#f59e0b" strokeWidth={1.5} dot={false} />
        
        {/* Main Price Line & Area */}
        <Area type="monotone" dataKey="Close" name="Close Price" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorClose)" />
      </ComposedChart>
    </ResponsiveContainer>
  );
};

export default StockChart;
