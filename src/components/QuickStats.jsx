import React from 'react';
import { Star, Users, Globe, BarChart3 } from 'lucide-react';

export function QuickStats({ coinInfo, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="glass-effect neon-border rounded-lg p-4 animate-pulse">
            <div className="h-6 bg-gray-700 rounded w-24 mb-2"></div>
            <div className="h-8 bg-gray-700 rounded w-32"></div>
          </div>
        ))}
      </div>
    );
  }

  const formatLargeNumber = (num) => {
    if (num >= 1e12) return `${(num / 1e12).toFixed(2)}T`;
    if (num >= 1e9) return `${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(2)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(2)}K`;
    return num?.toFixed(2) || '0';
  };

  const stats = [
    {
      icon: Star,
      label: 'Market Rank',
      value: `#${coinInfo?.marketCapRank || 'N/A'}`,
      color: 'text-primary'
    },
    {
      icon: BarChart3,
      label: 'Circulating Supply',
      value: formatLargeNumber(coinInfo?.circulatingSupply),
      color: 'text-cyber-blue'
    },
    {
      icon: Globe,
      label: 'Symbol',
      value: coinInfo?.symbol || 'BONK',
      color: 'text-accent'
    },
    {
      icon: Users,
      label: 'Community',
      value: 'Strong 💪',
      color: 'text-cyber-pink'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <div key={index} className="glass-effect neon-border rounded-lg p-4 hover:shadow-neon-blue transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400 mb-1">{stat.label}</p>
              <p className={`text-lg font-semibold ${stat.color}`}>{stat.value}</p>
            </div>
            <stat.icon className={`w-6 h-6 ${stat.color}`} />
          </div>
        </div>
      ))}
    </div>
  );
}