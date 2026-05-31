// lib/api.ts
const API_BASE_URL = 'http://localhost:8000';

export interface DashboardMetrics {
  total_sales: {
    value: number;
    change: number;
    trend: 'up' | 'down';
  };
  shrink_waste: {
    value: number;
    change: number;
    trend: 'up' | 'down';
  };
  gross_profit: {
    value: number;
    change: number;
    trend: 'up' | 'down';
  };
  expiring_soon: {
    value: number;
    change: number;
    at_risk_value?: number;
    items: any[];
  };
  stockout_risk: {
    value: number;
    change: number;
    items: any[];
  };
  high_stock: {
    value: number;
    change: number;
    items: any[];
  };
}

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  on_hand_qty: number;
  cost_price: number;
  retail_price: number;
  expiry_date: string;
  days_until_expiry: number;
  gross_profit: number;
  days_of_coverage: number;
  quantity_at_risk: number;
  status: string;
}

export const api = {
  async getDashboardMetrics(): Promise<DashboardMetrics> {
    const response = await fetch(`${API_BASE_URL}/api/dashboard-metrics`);
    if (!response.ok) throw new Error('Failed to fetch metrics');
    return response.json();
  },

  async getAllInventory(): Promise<InventoryItem[]> {
    const response = await fetch(`${API_BASE_URL}/api/inventory/all`);
    if (!response.ok) throw new Error('Failed to fetch inventory');
    return response.json();
  },

  async getExpiringSoon(): Promise<InventoryItem[]> {
    const response = await fetch(`${API_BASE_URL}/api/inventory/expiring-soon`);
    if (!response.ok) throw new Error('Failed to fetch expiring items');
    return response.json();
  },

  async getStockoutRisk(): Promise<InventoryItem[]> {
    const response = await fetch(`${API_BASE_URL}/api/inventory/stockout-risk`);
    if (!response.ok) throw new Error('Failed to fetch stockout risk');
    return response.json();
  }
};