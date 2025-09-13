import React from 'react';
import { X, TrendingUp, TrendingDown, Clock, CheckCircle } from 'lucide-react';

export function AlertsList({ alerts, onRemoveAlert, isOpen, onClose }) {
  if (!isOpen) return null;

  const formatPrice = (price) => {
    if (price < 0.000001) {
      return price.toExponential(3);
    }
    return price.toFixed(8);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="glass-effect neon-border rounded-lg p-6 w-full max-w-2xl max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-white">Price Alerts</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-700 rounded transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto space-y-3">
          {alerts.length === 0 ? (
            <div className="text-center py-8">
              <Clock className="w-12 h-12 text-gray-500 mx-auto mb-4" />
              <p className="text-gray-400">No alerts set yet</p>
              <p className="text-sm text-gray-500">Create your first price alert to get notified!</p>
            </div>
          ) : (
            alerts.map((alert) => (
              <div
                key={alert.id}
                className={`glass-effect rounded-lg p-4 border ${
                  alert.triggered ? 'border-success' : 'border-gray-600'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${
                      alert.direction === 'above' ? 'bg-success bg-opacity-20' : 'bg-error bg-opacity-20'
                    }`}>
                      {alert.direction === 'above' ? (
                        <TrendingUp className={`w-4 h-4 ${alert.direction === 'above' ? 'text-success' : 'text-error'}`} />
                      ) : (
                        <TrendingDown className={`w-4 h-4 ${alert.direction === 'above' ? 'text-success' : 'text-error'}`} />
                      )}
                    </div>
                    <div>
                      <p className="text-white font-medium">
                        Alert when price goes {alert.direction} ${formatPrice(alert.priceThreshold)}
                      </p>
                      <p className="text-sm text-gray-400">
                        Created {new Date(alert.createdAt).toLocaleDateString()}
                        {alert.triggered && (
                          <span className="ml-2 text-success">• Triggered</span>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    {alert.triggered && (
                      <CheckCircle className="w-5 h-5 text-success" />
                    )}
                    <button
                      onClick={() => onRemoveAlert(alert.id)}
                      className="p-1 hover:bg-gray-700 rounded transition-colors"
                    >
                      <X className="w-4 h-4 text-gray-400 hover:text-error" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}