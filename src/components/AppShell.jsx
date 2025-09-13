import React from 'react';
import { Bell, Settings, TrendingUp, Star } from 'lucide-react';

export function AppShell({ children, onOpenAlerts, alertCount }) {
  return (
    <div className="min-h-screen cyber-grid">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-effect neon-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center animate-float">
                <Star className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-cyber-blue to-cyber-pink bg-clip-text text-transparent animate-glow">
                  BonkWatch
                </h1>
                <p className="text-xs text-gray-400">Real-time BONK tracking</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <button className="flex items-center space-x-2 text-gray-300 hover:text-cyber-blue transition-colors">
                <TrendingUp className="w-4 h-4" />
                <span>Markets</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-300 hover:text-cyber-blue transition-colors">
                <Settings className="w-4 h-4" />
                <span>Settings</span>
              </button>
            </nav>

            {/* Alerts Button */}
            <button
              onClick={onOpenAlerts}
              className="relative p-2 rounded-lg glass-effect hover:shadow-neon-blue transition-all"
            >
              <Bell className="w-5 h-5 text-cyber-blue" />
              {alertCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-error rounded-full text-xs flex items-center justify-center animate-pulse">
                  {alertCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-400 text-sm">
            Made with 💎 for the BONK community • Data provided by CoinGecko
          </p>
        </div>
      </footer>
    </div>
  );
}