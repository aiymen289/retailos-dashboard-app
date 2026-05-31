'use client'

import { AlertTriangle, Package, TrendingUp, Trash2, DollarSign } from 'lucide-react'

export interface MetricCardProps {
  metric_name: string
  value: string
  count: number
  badge_type: string
  amount?: string
  onClick?: () => void
}

const iconMap: Record<string, React.ReactNode> = {
  critical: <AlertTriangle className="text-red-500" size={20} />,
  medium: <Package className="text-amber-500" size={20} />,
  warning: <Trash2 className="text-yellow-500" size={20} />,
  success: <TrendingUp className="text-green-500" size={20} />,
  info: <DollarSign className="text-blue-500" size={20} />,
}

const badgeColorMap: Record<string, string> = {
  critical: 'bg-red-100 text-red-700',
  medium: 'bg-amber-100 text-amber-700',
  warning: 'bg-yellow-100 text-yellow-700',
  success: 'bg-green-100 text-green-700',
  info: 'bg-blue-100 text-blue-700',
}

export default function MetricCard({
  metric_name,
  value,
  count,
  badge_type,
  amount,
  onClick,
}: MetricCardProps) {
  return (
    <div
      onClick={onClick}
      className={`flex-1 rounded-lg border border-gray-200 bg-white p-4 ${
        onClick ? 'cursor-pointer hover:border-blue-300 hover:shadow-md transition-all' : ''
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          <div className="mt-1">{iconMap[badge_type] || iconMap.info}</div>
          <div>
            <h3 className="font-semibold text-gray-900">{metric_name}</h3>
            <p className="mt-2 text-2xl font-bold text-gray-900">{value}</p>
            {amount ? (
              <p className="text-xs text-gray-500">{amount}</p>
            ) : (
              <p className="text-xs text-gray-500">{count} items</p>
            )}
            {amount && count > 0 && (
              <p className="mt-1 text-sm font-semibold text-red-500">{count} items</p>
            )}
          </div>
        </div>
        <span className={`rounded-full px-2 py-1 text-xs font-semibold ${badgeColorMap[badge_type]}`}>
          {badge_type}
        </span>
      </div>
    </div>
  )
}
