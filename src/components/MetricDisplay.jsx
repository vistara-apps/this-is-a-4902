import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { clsx } from 'clsx'

const MetricDisplay = ({ title, value, change, icon: Icon, variant = "large" }) => {
  const isPositive = change.startsWith('+')

  if (variant === "inline") {
    return (
      <div className="flex items-center space-x-2">
        <Icon className="w-4 h-4 text-text-muted" />
        <span className="font-mono text-sm">{value}</span>
        <span className={clsx(
          "text-xs",
          isPositive ? "text-success" : "text-accent-negative"
        )}>
          {change}
        </span>
      </div>
    )
  }

  if (variant === "gauge") {
    // Simplified gauge - could be enhanced with actual circular progress
    return (
      <div className="bg-surface rounded-lg p-4 border border-border">
        <div className="flex items-center justify-between mb-2">
          <Icon className="w-5 h-5 text-text-muted" />
          <span className="text-xs text-text-muted">{title}</span>
        </div>
        <div className="text-2xl font-bold mb-1">{value}</div>
        <div className="w-full bg-border rounded-full h-2">
          <div className="bg-primary h-2 rounded-full" style={{ width: '75%' }}></div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-surface rounded-lg p-6 border border-border hover:shadow-card transition-shadow">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <Icon className="w-5 h-5 text-text-muted" />
          <span className="text-sm text-text-muted">{title}</span>
        </div>
        <div className={clsx(
          "flex items-center space-x-1 text-sm",
          isPositive ? "text-success" : "text-accent-negative"
        )}>
          {isPositive ? (
            <TrendingUp className="w-4 h-4" />
          ) : (
            <TrendingDown className="w-4 h-4" />
          )}
          <span>{change}</span>
        </div>
      </div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  )
}

export default MetricDisplay