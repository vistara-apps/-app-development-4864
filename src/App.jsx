import React, { useState, useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { Ticker } from './components/Ticker';
import { PriceChart } from './components/PriceChart';
import { PriceAlertForm } from './components/PriceAlertForm';
import { AlertsList } from './components/AlertsList';
import { QuickStats } from './components/QuickStats';
import { usePriceData } from './hooks/usePriceData';
import { useAlerts } from './hooks/useAlerts';
import { Plus } from 'lucide-react';

function App() {
  const {
    priceData,
    chartData,
    coinInfo,
    loading,
    error,
    lastUpdated,
    refetchPrice,
    refetchChart
  } = usePriceData();

  const {
    alerts,
    addAlert,
    removeAlert,
    checkAlerts,
    requestNotificationPermission
  } = useAlerts();

  const [showAlertForm, setShowAlertForm] = useState(false);
  const [showAlertsList, setShowAlertsList] = useState(false);

  // Check alerts when price updates
  useEffect(() => {
    if (priceData?.price) {
      checkAlerts(priceData.price);
    }
  }, [priceData?.price, checkAlerts]);

  // Request notification permission on first load
  useEffect(() => {
    requestNotificationPermission();
  }, [requestNotificationPermission]);

  const handleTimeframeChange = (days) => {
    refetchChart(days);
  };

  const activeAlerts = alerts.filter(alert => !alert.triggered);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="glass-effect neon-border rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-error mb-4">Oops! Something went wrong</h2>
          <p className="text-gray-400 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg hover:shadow-neon transition-all"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <AppShell 
      onOpenAlerts={() => setShowAlertsList(true)} 
      alertCount={activeAlerts.length}
    >
      <div className="space-y-6">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl sm:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyber-blue via-cyber-pink to-primary bg-clip-text text-transparent animate-glow">
              BONK to the Moon! 🚀
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Track BONK in real-time, set alerts, and never miss the next pump!
          </p>
        </div>

        {/* Price Ticker */}
        <Ticker
          priceData={priceData}
          loading={loading}
          onRefresh={refetchPrice}
          lastUpdated={lastUpdated}
        />

        {/* Quick Stats */}
        <QuickStats coinInfo={coinInfo} loading={loading} />

        {/* Chart and Alerts Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <PriceChart
              chartData={chartData}
              onTimeframeChange={handleTimeframeChange}
              loading={loading}
            />
          </div>

          {/* Quick Actions */}
          <div className="space-y-4">
            <div className="glass-effect neon-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Quick Actions</h3>
              
              <button
                onClick={() => setShowAlertForm(true)}
                className="w-full mb-3 px-4 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg hover:shadow-neon transition-all font-medium"
              >
                <Plus className="w-4 h-4 inline mr-2" />
                Set Price Alert
              </button>

              <button
                onClick={() => setShowAlertsList(true)}
                className="w-full px-4 py-3 glass-effect text-gray-300 rounded-lg hover:text-cyber-blue transition-colors"
              >
                View All Alerts ({alerts.length})
              </button>
            </div>

            {/* Recent Alerts */}
            {activeAlerts.length > 0 && (
              <div className="glass-effect neon-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Active Alerts</h3>
                <div className="space-y-2">
                  {activeAlerts.slice(0, 3).map((alert) => (
                    <div key={alert.id} className="glass-effect rounded-lg p-3">
                      <p className="text-sm text-gray-300">
                        Alert when {alert.direction} ${alert.priceThreshold.toFixed(8)}
                      </p>
                    </div>
                  ))}
                  {activeAlerts.length > 3 && (
                    <p className="text-xs text-gray-400">
                      +{activeAlerts.length - 3} more alerts
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Community Section */}
        <div className="glass-effect neon-border rounded-lg p-6 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Join the BONK Community! 🐕
          </h3>
          <p className="text-gray-300 mb-6">
            Stay connected with fellow BONKers and never miss important updates
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-6 py-3 glass-effect text-cyber-blue rounded-lg hover:shadow-neon-blue transition-all">
              Discord
            </button>
            <button className="px-6 py-3 glass-effect text-cyber-blue rounded-lg hover:shadow-neon-blue transition-all">
              Twitter
            </button>
            <button className="px-6 py-3 glass-effect text-cyber-blue rounded-lg hover:shadow-neon-blue transition-all">
              Telegram
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <PriceAlertForm
        isOpen={showAlertForm}
        onClose={() => setShowAlertForm(false)}
        onAddAlert={addAlert}
        currentPrice={priceData?.price || 0}
      />

      <AlertsList
        isOpen={showAlertsList}
        onClose={() => setShowAlertsList(false)}
        alerts={alerts}
        onRemoveAlert={removeAlert}
      />
    </AppShell>
  );
}

export default App;