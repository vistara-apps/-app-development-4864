import React, { useState } from 'react';
import { Plus, X, Bell } from 'lucide-react';

export function PriceAlertForm({ onAddAlert, currentPrice, isOpen, onClose }) {
  const [priceThreshold, setPriceThreshold] = useState('');
  const [direction, setDirection] = useState('above');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!priceThreshold) return;

    onAddAlert({
      priceThreshold: parseFloat(priceThreshold),
      direction
    });

    setPriceThreshold('');
    onClose();
  };

  if (!isOpen) return null;

  const formatPrice = (price) => {
    if (price < 0.000001) {
      return price.toExponential(3);
    }
    return price.toFixed(8);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="glass-effect neon-border rounded-lg p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Bell className="w-5 h-5 text-cyber-blue" />
            <h3 className="text-xl font-semibold text-white">Set Price Alert</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-700 rounded transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Current Price: ${formatPrice(currentPrice)}
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Alert Direction
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDirection('above')}
                className={`p-3 rounded-lg text-sm font-medium transition-all ${
                  direction === 'above'
                    ? 'bg-success text-white shadow-neon'
                    : 'glass-effect text-gray-300 hover:text-success'
                }`}
              >
                Above
              </button>
              <button
                type="button"
                onClick={() => setDirection('below')}
                className={`p-3 rounded-lg text-sm font-medium transition-all ${
                  direction === 'below'
                    ? 'bg-error text-white shadow-neon'
                    : 'glass-effect text-gray-300 hover:text-error'
                }`}
              >
                Below
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Price Threshold ($)
            </label>
            <input
              type="number"
              step="any"
              value={priceThreshold}
              onChange={(e) => setPriceThreshold(e.target.value)}
              placeholder="0.00001"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-cyber-blue focus:outline-none transition-colors"
              required
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 glass-effect text-gray-300 rounded-lg hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg hover:shadow-neon transition-all font-medium"
            >
              <Plus className="w-4 h-4 inline mr-2" />
              Add Alert
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}