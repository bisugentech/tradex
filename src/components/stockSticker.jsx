import React, { useEffect, useState } from 'react';
import axios from 'axios';

const StockTicker = () => {
  const [marketData, setMarketData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('https://api.twelvedata.com/time_series', {
          params: {
            symbol: 'NSE:NIFTY',
            interval: '1min',
            apikey: '6beeb60263a4406f9adfd862e972c0c6',
          },
        });

        if (response.data.values) {
          setMarketData(response.data.values);
        } else {
          console.error('No values in API response:', response.data);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 60000); // Refresh every minute

    return () => clearInterval(interval);
  }, []);

  if (!marketData || marketData.length === 0) return <div>Loading market data...</div>;

  return (
    <div className="flex gap-6 overflow-x-auto py-2 px-4 text-sm bg-gray-50 border-b">
      {marketData.map((item, index) => {
        const prevClose = index < marketData.length - 1 ? parseFloat(marketData[index + 1].close) : parseFloat(item.close);
        const close = parseFloat(item.close);
        const change = close - prevClose;
        const percentChange = (change / prevClose) * 100;

        return (
          <div key={item.datetime} className="flex gap-1 whitespace-nowrap">
            <span className="font-semibold">NIFTY</span>
            <span>{close.toLocaleString()}</span>
            <span className={change >= 0 ? 'text-green-600' : 'text-red-600'}>
              {change >= 0 ? '+' : ''}
              {change.toFixed(2)} ({percentChange.toFixed(2)}%)
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default StockTicker;
