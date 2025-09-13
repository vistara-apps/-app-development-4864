import { useState, useEffect, useCallback } from 'react';
import { ApiService } from '../services/api';

export function usePriceData() {
  const [priceData, setPriceData] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [coinInfo, setCoinInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchPriceData = useCallback(async () => {
    try {
      const data = await ApiService.getBonkPrice();
      setPriceData(data);
      setLastUpdated(new Date());
      setError(null);
    } catch (err) {
      setError('Failed to fetch price data');
    }
  }, []);

  const fetchChartData = useCallback(async (days = 7) => {
    try {
      const data = await ApiService.getBonkChart(days);
      setChartData(data);
    } catch (err) {
      setError('Failed to fetch chart data');
    }
  }, []);

  const fetchCoinInfo = useCallback(async () => {
    try {
      const data = await ApiService.getBonkInfo();
      setCoinInfo(data);
    } catch (err) {
      setError('Failed to fetch coin info');
    }
  }, []);

  useEffect(() => {
    const initializeData = async () => {
      setLoading(true);
      await Promise.all([
        fetchPriceData(),
        fetchChartData(),
        fetchCoinInfo()
      ]);
      setLoading(false);
    };

    initializeData();

    // Set up real-time price updates every 30 seconds
    const priceInterval = setInterval(fetchPriceData, 30000);

    return () => {
      clearInterval(priceInterval);
    };
  }, [fetchPriceData, fetchChartData, fetchCoinInfo]);

  return {
    priceData,
    chartData,
    coinInfo,
    loading,
    error,
    lastUpdated,
    refetchPrice: fetchPriceData,
    refetchChart: fetchChartData
  };
}