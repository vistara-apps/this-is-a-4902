import React, { useState } from 'react'
import { TrendingUp, Eye, Bell, ExternalLink, Filter, Search } from 'lucide-react'

const SmartMoney = ({ whaleData, l2Data }) => {
  const [trackedWallets, setTrackedWallets] = useState(new Set())
  const [filterNetwork, setFilterNetwork] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const toggleTracking = (walletId) => {
    const newTracked = new Set(trackedWallets)
    if (newTracked.has(walletId)) {
      newTracked.delete(walletId)
    } else {
      newTracked.add(walletId)
    }
    setTrackedWallets(newTracked)
  }

  const filteredWhales = whaleData.filter(whale => {
    const matchesSearch = whale.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         whale.address.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesNetwork = filterNetwork === 'all' || whale.primaryNetwork === filterNetwork
    return matchesSearch && matchesNetwork
  })

  const getNetworkName = (networkId) => {
    const network = l2Data.find(n => n.id === networkId)
    return network ? network.name : 'Unknown'
  }

  const formatValue = (value) => {
    if (value >= 1e9) return `$${(value / 1e9).toFixed(1)}B`
    if (value >= 1e6) return `$${(value / 1e6).toFixed(1)}M`
    if (value >= 1e3) return `$${(value / 1e3).toFixed(0)}K`
    return `$${value.toFixed(0)}`
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Smart Money Tracker</h1>
        <p className="text-text-muted">Follow whale wallets and institutional money flows across L2s</p>
      </div>

      {/* Filters and Search */}
      <div className="bg-surface rounded-lg border border-border p-6">
        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted w-4 h-4" />
              <input
                type="text"
                placeholder="Search wallets by name or address..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-bg border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-text-muted" />
            <select
              value={filterNetwork}
              onChange={(e) => setFilterNetwork(e.target.value)}
              className="bg-bg border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Networks</option>
              {l2Data.map(network => (
                <option key={network.id} value={network.id}>{network.name}</option>
              ))}
            </select>
          </div>

          <div className="text-sm text-text-muted flex items-center">
            Tracking: {trackedWallets.size}/10 wallets
          </div>
        </div>
      </div>

      {/* Whale Wallets List */}
      <div className="space-y-4">
        {filteredWhales.map((whale) => (
          <div key={whale.id} className="bg-surface rounded-lg border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center text-white font-bold">
                  {whale.label.charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{whale.label}</h3>
                  <p className="text-text-muted font-mono text-sm">{whale.address}</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => toggleTracking(whale.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                    trackedWallets.has(whale.id)
                      ? 'bg-accent text-white'
                      : 'bg-bg border border-border hover:border-primary'
                  }`}
                >
                  <Eye className="w-4 h-4" />
                  <span className="text-sm">
                    {trackedWallets.has(whale.id) ? 'Tracking' : 'Track'}
                  </span>
                </button>

                <button className="p-2 text-text-muted hover:text-text transition-colors">
                  <Bell className="w-4 h-4" />
                </button>

                <button className="p-2 text-text-muted hover:text-text transition-colors">
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div>
                <div className="text-text-muted text-xs mb-1">Total Value</div>
                <div className="text-lg font-semibold">{formatValue(whale.totalValue)}</div>
              </div>
              <div>
                <div className="text-text-muted text-xs mb-1">Primary Network</div>
                <div className="text-sm">{getNetworkName(whale.primaryNetwork)}</div>
              </div>
              <div>
                <div className="text-text-muted text-xs mb-1">Last Activity</div>
                <div className="text-sm">{whale.lastActivityTimestamp}</div>
              </div>
              <div>
                <div className="text-text-muted text-xs mb-1">24h Change</div>
                <div className={`text-sm flex items-center space-x-1 ${
                  whale.change24h > 0 ? 'text-success' : 'text-accent-negative'
                }`}>
                  <TrendingUp className="w-3 h-3" />
                  <span>{Math.abs(whale.change24h).toFixed(1)}%</span>
                </div>
              </div>
            </div>

            {/* Recent Activities */}
            <div>
              <h4 className="text-sm font-medium text-text-muted mb-2">Recent Activities</h4>
              <div className="space-y-2">
                {whale.recentActivities.slice(0, 3).map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-bg rounded border border-border">
                    <div className="flex items-center space-x-3">
                      <div className={`w-2 h-2 rounded-full ${
                        activity.type === 'bridge' ? 'bg-primary' :
                        activity.type === 'swap' ? 'bg-accent' :
                        activity.type === 'stake' ? 'bg-warning' : 'bg-success'
                      }`} />
                      <span className="text-sm capitalize">{activity.type}</span>
                      <span className="text-text-muted text-sm">on {getNetworkName(activity.networkId)}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{formatValue(activity.valueUSD)}</div>
                      <div className="text-xs text-text-muted">{activity.timestamp}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SmartMoney