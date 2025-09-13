import { useState, useEffect } from 'react';

export function useAlerts() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const savedAlerts = localStorage.getItem('bonkwatch-alerts');
    if (savedAlerts) {
      setAlerts(JSON.parse(savedAlerts));
    }
  }, []);

  const saveAlerts = (newAlerts) => {
    setAlerts(newAlerts);
    localStorage.setItem('bonkwatch-alerts', JSON.stringify(newAlerts));
  };

  const addAlert = (alert) => {
    const newAlert = {
      id: Date.now().toString(),
      ...alert,
      createdAt: new Date().toISOString(),
      triggered: false
    };
    saveAlerts([...alerts, newAlert]);
  };

  const removeAlert = (alertId) => {
    saveAlerts(alerts.filter(alert => alert.id !== alertId));
  };

  const checkAlerts = (currentPrice) => {
    const triggeredAlerts = alerts.filter(alert => {
      if (alert.triggered) return false;
      
      const shouldTrigger = alert.direction === 'above' 
        ? currentPrice >= alert.priceThreshold
        : currentPrice <= alert.priceThreshold;
        
      return shouldTrigger;
    });

    if (triggeredAlerts.length > 0) {
      // Mark alerts as triggered
      const updatedAlerts = alerts.map(alert => {
        if (triggeredAlerts.some(t => t.id === alert.id)) {
          return { ...alert, triggered: true, triggeredAt: new Date().toISOString() };
        }
        return alert;
      });
      saveAlerts(updatedAlerts);

      // Show notifications
      triggeredAlerts.forEach(alert => {
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification(`BONK Price Alert`, {
            body: `BONK price is ${alert.direction} $${alert.priceThreshold}. Current price: $${currentPrice}`,
            icon: '/bonk-icon.png'
          });
        }
      });
    }
  };

  const requestNotificationPermission = () => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  };

  return {
    alerts,
    addAlert,
    removeAlert,
    checkAlerts,
    requestNotificationPermission
  };
}