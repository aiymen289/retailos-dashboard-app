'use client';

import { X } from 'lucide-react';
import { useState, useEffect } from 'react';

interface MetricDetailModalProps {
  metricType: string;
  onClose: () => void;
}

export default function MetricDetailModal({ metricType, onClose }: MetricDetailModalProps) {
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const apiUrl = process.env.NEXT_PUBLIC_PYTHON_API_URL || 'http://localhost:7071';
        
        let response;
        switch (metricType) {
          case 'expiring':
            response = await fetch(`${apiUrl}/api/inventory/expiring-soon`);
            const expiringData = await response.json();
            setData(expiringData.expiring_batches || []);
            break;
          case 'stockout':
            response = await fetch(`${apiUrl}/api/inventory/stockout-risk`);
            const stockoutData = await response.json();
            setData(stockoutData.stockout_items || []);
            break;
          case 'sales':
            response = await fetch(`${apiUrl}/api/activity-feed`);
            const feedData = await response.json();
            const sales = feedData.filter((item: any) => item.type === 'sale');
            setData(sales);
            break;
          case 'profit':
            response = await fetch(`${apiUrl}/api/inventory/all`);
            const inventoryData = await response.json();
            const totalProfit = inventoryData.reduce((sum: number, item: any) => sum + item.gross_profit_total, 0);
            setData({ totalProfit, items: inventoryData });
            break;
          case 'waste':
            response = await fetch(`${apiUrl}/api/activity-feed`);
            const wasteFeed = await response.json();
            const waste = wasteFeed.filter((item: any) => item.type === 'waste');
            setData(waste);
            break;
          case 'highstock':
            response = await fetch(`${apiUrl}/api/inventory/all`);
            const allInventory = await response.json();
            const highStock = allInventory.filter((item: any) => item.days_of_coverage > 30);
            setData(highStock);
            break;
          default:
            setData([]);
        }
      } catch (error) {
        console.error('Failed to load data:', error);
        setData([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [metricType]);

  const getTitle = () => {
    const titles: Record<string, string> = {
      sales: 'Sales Details',
      profit: 'Gross Profit Details', 
      waste: 'Waste Details',
      expiring: 'Items Expiring Soon',
      stockout: 'Items at Stockout Risk',
      highstock: 'High Stock (Overstocked) Items'
    };
    return titles[metricType] || 'Metric Details';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-4xl rounded-lg bg-white shadow-lg">
        <div className="flex items-center justify-between border-b border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900">{getTitle()}</h2>
          <button onClick={onClose} className="rounded-lg p-1 hover:bg-gray-100">
            <X size={24} className="text-gray-600" />
          </button>
        </div>
        <div className="max-h-96 overflow-y-auto p-6">
          {isLoading ? (
            <div className="py-8 text-center">Loading...</div>
          ) : !data || (Array.isArray(data) && data.length === 0) ? (
            <div className="py-8 text-center text-gray-500">No data found</div>
          ) : (
            <pre className="bg-gray-100 p-4 rounded-lg overflow-auto text-sm">
              {JSON.stringify(data, null, 2)}
            </pre>
          )}
        </div>
        <div className="border-t border-gray-200 bg-gray-50 p-4 text-right">
          <button onClick={onClose} className="rounded-lg bg-gray-200 px-4 py-2 font-medium hover:bg-gray-300">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}