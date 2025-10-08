import React from 'react'
import { TrendingUp, TrendingDown, Activity, DollarSign, Users, Zap } from 'lucide-react'
import { clsx } from 'clsx'

const NetworkCard = ({ network, variant = "default" }) => {
  const isPositiveChange = network.change24h > 0

  const cardClasses = clsx(
    "bg-surface rounded-lg border p-6 transition-all duration-200 hover:shadow-card-hover",
    {
      "border-border hover:border-primary/50": variant === "default",
      "border-primary bg-gradient-to-br from-surface to-surface/50 shadow-glow": variant === "featured",
      "p-4": variant === "compact"
    }
  )

  return (
    <div className={cardClasses}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={clsx(
            "w-10 h-10 rounded-lg flex items-center justify-center",
            `bg-${network.color}-500/20`
          )}>
            <img
              src={network.logo}
              alt={network.name}
              className="w-6 h-6"
              onError={(e) => {
                e.target.style.display = 'none'
                e.target.nextSibling.style.display = 'flex'
              }}
            />
            <div className="w-6 h-6 hidden items-center justify-center bg-primary rounded text-xs font-bold text-white">
              {network.name.charAt(0)}
            </div>
          </div>
          <div>
            <h3 className="font-semibold">{network.name}</h3>
            <p className="text-xs text-text-muted">{network.type}</p>
          </div>
        </div>
        <div className={clsx(
          "w-2 h-2 rounded-full animate-pulse-slow",
          network.isActive ? "bg-success" : "bg-error"
        )} />
      </div>

      {variant !== "compact" && (
        <>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <div className="flex items-center text-text-muted text-xs mb-1">
                <Zap className="w-3 h-3 mr-1" />
                Gas Price
              </div>
              <div className="font-mono text-sm">{network.gasPrice.toFixed(4)} ETH</div>
            </div>
            <div>
              <div className="flex items-center text-text-muted text-xs mb-1">
                <Activity className="w-3 h-3 mr-1" />
                TPS
              </div>
              <div className="font-mono text-sm">{network.tps.toLocaleString()}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <div className="flex items-center text-text-muted text-xs mb-1">
                <DollarSign className="w-3 h-3 mr-1" />
                TVL
              </div>
              <div className="font-mono text-sm">${(network.tvl / 1e9).toFixed(2)}B</div>
            </div>
            <div>
              <div className="flex items-center text-text-muted text-xs mb-1">
                <Users className="w-3 h-3 mr-1" />
                Users
              </div>
              <div className="font-mono text-sm">{(network.activeAddresses / 1e3).toFixed(1)}k</div>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-text-muted">24h Change</span>
            <div className={clsx(
              "flex items-center space-x-1",
              isPositiveChange ? "text-success" : "text-accent-negative"
            )}>
              {isPositiveChange ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span>{Math.abs(network.change24h).toFixed(1)}%</span>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default NetworkCard