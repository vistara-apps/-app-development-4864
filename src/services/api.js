const COINGECKO_BASE_URL = 'https://api.coingecko.com/api/v3';

export class ApiService {
  static async getBonkPrice() {
    try {
      const response = await fetch(
        `${COINGECKO_BASE_URL}/simple/price?ids=bonk&vs_currencies=usd&include_24hr_change=true&include_market_cap=true&include_24hr_vol=true`
      );
      if (!response.ok) throw new Error('Failed to fetch price');
      const data = await response.json();
      return {
        price: data.bonk.usd,
        change24h: data.bonk.usd_24h_change,
        marketCap: data.bonk.usd_market_cap,
        volume24h: data.bonk.usd_24h_vol
      };
    } catch (error) {
      console.error('Error fetching BONK price:', error);
      throw error;
    }
  }

  static async getBonkChart(days = 7) {
    try {
      const response = await fetch(
        `${COINGECKO_BASE_URL}/coins/bonk/market_chart?vs_currency=usd&days=${days}&interval=${days <= 1 ? 'hourly' : 'daily'}`
      );
      if (!response.ok) throw new Error('Failed to fetch chart data');
      const data = await response.json();
      
      return data.prices.map(([timestamp, price]) => ({
        timestamp,
        price,
        date: new Date(timestamp).toLocaleDateString()
      }));
    } catch (error) {
      console.error('Error fetching BONK chart:', error);
      throw error;
    }
  }

  static async getBonkInfo() {
    try {
      const response = await fetch(`${COINGECKO_BASE_URL}/coins/bonk`);
      if (!response.ok) throw new Error('Failed to fetch coin info');
      const data = await response.json();
      return {
        name: data.name,
        symbol: data.symbol.toUpperCase(),
        image: data.image.large,
        description: data.description.en,
        marketCapRank: data.market_cap_rank,
        circulatingSupply: data.market_data.circulating_supply
      };
    } catch (error) {
      console.error('Error fetching BONK info:', error);
      throw error;
    }
  }
}