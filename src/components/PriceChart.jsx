import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function PriceChart({ chartData, onTimeframeChange, loading }) {
  const [activeTimeframe, setActiveTimeframe] = useState('7');

  const timeframes = [
    { label: '24H', value: '1' },
    { label: '7D', value: '7' },
    { label: '30D', value: '30' },
    { label: '90D', value: '90' },
    { label: '1Y', value: '365' }
  ];

  const handleTimeframeChange = (days) => {
    setActiveTimeframe(days);
    onTimeframeChange(parseInt(days));
  };

  const formatPrice = (price) => {
    if (price < 0.000001) {
      return price.toExponential(3);
    }
    return price.toFixed(8);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-effect neon-border rounded-lg p-3">
          <p className="text-sm text-gray-300">{new Date(label).toLocaleDateString()}</p>
          <p className="text-lg font-semibold text-cyber-blue">
            ${formatPrice(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <div className="glass-effect neon-border rounded-lg p-6">
        <div className="h-8 bg-gray-700 rounded w-48 mb-4"></div>
        <div className="h-80 bg-gray-800 rounded animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className="glass-effect neon-border rounded-lg p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h3 className="text-xl font-semibold text-white mb-4 sm:mb-0">Price Chart</h3>
        
        <div className="flex flex-wrap gap-2">
          {timeframes.map((tf) => (
            <button
              key={tf.value}
              onClick={() => handleTimeframeChange(tf.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTimeframe === tf.value
                  ? 'bg-gradient-to-r from-primary to-accent text-white shadow-neon'
                  : 'glass-effect text-gray-300 hover:text-cyber-blue'
              }`}
            >
              {tf.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="rgba(255, 255, 255, 0.1)" 
              horizontal={true}
              vertical={false}
            />
            <XAxis 
              dataKey="timestamp"
              tickFormatter={(value) => new Date(value).toLocaleDateString()}
              stroke="rgba(255, 255, 255, 0.5)"
              fontSize={12}
            />
            <YAxis 
              tickFormatter={formatPrice}
              stroke="rgba(255, 255, 255, 0.5)"
              fontSize={12}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              type="monotone" 
              dataKey="price" 
              stroke="url(#priceGradient)"
              strokeWidth={3}
              dot={false}
              activeDot={{ 
                r: 6, 
                fill: '#00d4ff',
                stroke: '#ff0080',
                strokeWidth: 2
              }}
            />
            <defs>
              <linearGradient id="priceGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#00d4ff" />
                <stop offset="100%" stopColor="#ff0080" />
              </linearGradient>
            </defs>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}