'use client';

import { useState, useEffect } from 'react';
import { Search, Package, TrendingUp, AlertTriangle, DollarSign, BarChart3, Menu, X, Home, Box, FileText, Settings, LogOut } from 'lucide-react';

export default function Dashboard() {
  const [metrics, setMetrics] = useState<any>({});
  const [inventory, setInventory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    const fetchData = async () => {
      const apiUrl = process.env.NEXT_PUBLIC_PYTHON_API_URL || 'http://localhost:7071';
      
      try {
        const metricsRes = await fetch(`${apiUrl}/api/dashboard-metrics`);
        const metricsData = await metricsRes.json();
        setMetrics(metricsData);

        const inventoryRes = await fetch(`${apiUrl}/api/inventory/all`);
        const inventoryData = await inventoryRes.json();
        setInventory(inventoryData);
      } catch (error) {
        console.error('Error fetching data:', error);
        // Fallback mock data
        setMetrics({
          sales_today: { value: '$71.89', amount: 'today' },
          gross_profit: { value: '$2,261.80', amount: 'today' },
          waste_today: { value: '$44.80', amount: 'wasted' },
          expiring_soon: { count: 0, value: '$0.00', amount: 'at risk' },
          stockout_risk: { count: 9, amount: 'items at risk' },
          high_stock: { count: 0, amount: 'overstocked' }
        });
        setInventory([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="flex items-center justify-between p-4 border-b">
          <h1 className="text-xl font-bold text-gray-800">Retail OS</h1>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
            <X size={24} />
          </button>
        </div>
        
        {/* User Info */}
        <div className="p-4 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
              R
            </div>
            <div>
              <p className="font-semibold text-gray-800">Retail OS</p>
              <p className="text-xs text-gray-500">Bakalas DEV</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4">
          <button 
            onClick={() => setActiveTab('dashboard')} 
            className={`w-full text-left px-4 py-2 rounded-lg mb-2 flex items-center gap-3 ${activeTab === 'dashboard' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'}`}
          >
            <Home size={20} /> Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('inventory')} 
            className={`w-full text-left px-4 py-2 rounded-lg mb-2 flex items-center gap-3 ${activeTab === 'inventory' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'}`}
          >
            <Box size={20} /> Inventory
          </button>
          <button 
            onClick={() => setActiveTab('reports')} 
            className={`w-full text-left px-4 py-2 rounded-lg mb-2 flex items-center gap-3 ${activeTab === 'reports' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'}`}
          >
            <FileText size={20} /> Reports
          </button>
          <button className="w-full text-left px-4 py-2 rounded-lg mb-2 flex items-center gap-3 text-red-600 hover:bg-red-50">
            <LogOut size={20} /> Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'ml-0'}`}>
        {/* Header */}
        <header className="bg-white border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden">
                <Menu size={24} />
              </button>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Retail OS (Bakalas) DEV</h2>
                <p className="text-sm text-gray-500">Downtown Corner Store • {new Date().toLocaleDateString()}</p>
              </div>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                placeholder="Search SKU, Supplier..." 
                className="pl-10 pr-4 py-2 border rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </header>

        {/* Action Buttons */}
        <div className="px-6 py-4 flex gap-3">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700">POS</button>
          <button className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700">Receive</button>
          <button className="bg-red-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-700">Waste</button>
          <button className="bg-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-700">Price</button>
          <button className="bg-gray-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-700">Reports</button>
        </div>

        {/* Content Area */}
        <div className="px-6 py-4">
          {activeTab === 'dashboard' && (
            <>
              {/* Metric Cards Grid - 2 rows: first row 3 gradient, second row 3 white */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {/* Today's Sales - Blue Gradient */}
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                  <p className="text-sm opacity-90">Today's Sales</p>
                  <p className="text-3xl font-bold mt-2">{metrics.sales_today?.value || '$0.00'}</p>
                  <p className="text-xs mt-2 opacity-75">{metrics.sales_today?.amount || 'today'}</p>
                </div>

                {/* Gross Profit - Green Gradient */}
                <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
                  <p className="text-sm opacity-90">Gross Profit</p>
                  <p className="text-3xl font-bold mt-2">{metrics.gross_profit?.value || '$0.00'}</p>
                  <p className="text-xs mt-2 opacity-75">{metrics.gross_profit?.amount || 'today'}</p>
                </div>

                {/* Waste Today - Red Gradient */}
                <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl p-6 text-white">
                  <p className="text-sm opacity-90">Waste Today</p>
                  <p className="text-3xl font-bold mt-2">{metrics.waste_today?.value || '$0.00'}</p>
                  <p className="text-xs mt-2 opacity-75">{metrics.waste_today?.amount || 'wasted'}</p>
                </div>
              </div>

              {/* Second row - White Cards with colored borders */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Expiring Soon */}
                <div className="bg-white rounded-xl p-6 border-l-8 border-red-500 shadow-sm">
                  <p className="text-sm text-gray-500">Expiring Soon</p>
                  <p className="text-3xl font-bold mt-2">{metrics.expiring_soon?.count || 0}</p>
                  <p className="text-xs text-gray-400 mt-2">{metrics.expiring_soon?.amount || 'at risk'}</p>
                </div>

                {/* Stockout Risk */}
                <div className="bg-white rounded-xl p-6 border-l-8 border-yellow-500 shadow-sm">
                  <p className="text-sm text-gray-500">Stockout Risk</p>
                  <p className="text-3xl font-bold mt-2">{metrics.stockout_risk?.count || 0}</p>
                  <p className="text-xs text-gray-400 mt-2">{metrics.stockout_risk?.amount || 'items at risk'}</p>
                </div>

                {/* High Stock */}
                <div className="bg-white rounded-xl p-6 border-l-8 border-green-500 shadow-sm">
                  <p className="text-sm text-gray-500">High Stock</p>
                  <p className="text-3xl font-bold mt-2">{metrics.high_stock?.count || 0}</p>
                  <p className="text-xs text-gray-400 mt-2">{metrics.high_stock?.amount || 'overstocked'}</p>
                </div>
              </div>

              {/* Bottom Section - Activity Feed and Inventory Summary */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Activity Feed */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h3 className="font-bold text-gray-800 mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    <p className="text-gray-400 text-center py-8">No activity yet</p>
                  </div>
                </div>

                {/* Inventory Summary */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h3 className="font-bold text-gray-800 mb-4">Inventory Summary</h3>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">{inventory.length}</p>
                      <p className="text-sm text-gray-600">Total Items</p>
                    </div>
                    <div className="text-center p-4 bg-red-50 rounded-lg">
                      <p className="text-2xl font-bold text-red-600">{metrics.stockout_risk?.count || 0}</p>
                      <p className="text-sm text-gray-600">Items at Risk</p>
                    </div>
                  </div>
                  {inventory.length === 0 && (
                    <p className="text-gray-400 text-center py-4">No inventory items found</p>
                  )}
                </div>
              </div>
            </>
          )}

          {activeTab === 'inventory' && (
            <div className="bg-white rounded-xl shadow-sm">
              <div className="p-6">
                <h3 className="font-bold text-gray-800 mb-4">Inventory Items</h3>
                {inventory.length === 0 ? (
                  <p className="text-gray-400 text-center py-8">No inventory items found</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-2 text-left">Product</th>
                          <th className="px-4 py-2 text-left">Batch</th>
                          <th className="px-4 py-2 text-left">Quantity</th>
                          <th className="px-4 py-2 text-left">Expiry Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {inventory.slice(0, 10).map((item, idx) => (
                          <tr key={idx} className="border-t">
                            <td className="px-4 py-2">{item.product_name}</td>
                            <td className="px-4 py-2">{item.batch_code}</td>
                            <td className="px-4 py-2">{item.quantity}</td>
                            <td className="px-4 py-2">{item.expiry_date}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}