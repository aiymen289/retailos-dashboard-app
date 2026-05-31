'use client'

import { useState } from 'react'
import AlertCards from './alert-cards'
import ActivityFeed from './activity-feed'
import InventoryView from './inventory-view'

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('inventory')

  return (
    <div className="flex flex-1 overflow-hidden bg-gray-50">
      {/* Sidebar - Activity Feed */}
      <div className="w-80 border-r border-gray-200 bg-white">
        <ActivityFeed />
      </div>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Alert Cards */}
        <div className="border-b border-gray-200 bg-white px-6 py-4">
          <AlertCards />
        </div>

        {/* Tabs and Content */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Tab Navigation */}
          <div className="border-b border-gray-200 bg-white px-6 py-0">
            <div className="flex gap-1">
              {[
                { id: 'inventory', label: 'Inventory', icon: '📦' },
                { id: 'pricing', label: 'Pricing', icon: '$' },
                { id: 'profit', label: 'Profit', icon: '📈' },
                { id: 'pos', label: 'POS', icon: '🛒' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <span>{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content Area */}
          {activeTab === 'inventory' && <InventoryView />}
          {activeTab !== 'inventory' && (
            <div className="flex flex-1 items-center justify-center text-gray-400">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} view coming soon
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
