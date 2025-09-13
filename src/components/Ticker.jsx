import React, { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';

export function Ticker({ priceData, loading, onRefresh, lastUpdated }) {
  const [isPulsing, setIsPulsing] = useState(false);

  useEffect(() => {
    if (priceData) {
      setIsPulsing(true);
      const timer = setTimeout(() => setIsPulsing(false), 300);
      return () => clearTimeout(timer);
    }
  }, [priceData]);

  if (loading) {
    return (
      <div className="glass-effect neon-border rounded-lg p-6 animate-pulse">
        <div className="flex items-center justify-between">
          <div>
            <div className="h-8 bg-gray-700 rounded w-32 mb-2"></div>
            <div className="h-12 bg-gray-700 rounded w-48"></div>
          </div>
          <div className="h-16 w-16 bg-gray-700 rounded-full"></div>
        </div>
      </div>
    );
  }

  const isPositive = priceData?.change24h >= 0;
  const changeColor = isPositive ? 'text-success' : 'text-error';
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;

  const formatPrice = (price) => {
    if (price < 0.000001) {
      return price.toExponential(3);
    }
    return price.toFixed(8);
  };

  const formatLargeNumber = (num) => {
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
    if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
    return `$${num.toFixed(2)}`;
  };

  return (
    <div className="glass-effect neon-border rounded-lg p-6 hover:shadow-neon-blue transition-all">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-300 mb-1">BONK Price</h2>
          <div className={`text-3xl sm:text-4xl font-bold ${isPulsing ? 'price-pulse' : ''}`}>
            <span className="bg-gradient-to-r from-cyber-blue to-primary bg-clip-text text-transparent">
              ${formatPrice(priceData?.price)}
            </span>
          </div>
        </div>

        <div className="text-right">
          <div className={`flex items-center ${changeColor} text-lg font-semibold mb-2`}>
            <TrendIcon className="w-5 h-5 mr-1" />
            {Math.abs(priceData?.change24h || 0).toFixed(2)}%
          </div>
          <button
            onClick={onRefresh}
            className="p-2 rounded-lg glass-effect hover:shadow-neon transition-all"
            disabled={loading}
          >
            <RefreshCw className={`w-4 h-4 text-cyber-blue ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-700">
        <div>
          <p className="text-sm text-gray-400">Market Cap</p>
          <p className="text-lg font-semibold text-white">
            {formatLargeNumber(priceData?.marketCap || 0)}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-400">24h Volume</p>
          <p className="text-lg font-semibold text-white">
            {formatLargeNumber(priceData?.volume24h || 0)}
          </p>
        </div>
      </div>

      {lastUpdated && (
        <p className="text-xs text-gray-500 mt-4">
          Last updated: {lastUpdated.toLocaleTimeString()}
        </p>
      )}
    </div>
  );
}