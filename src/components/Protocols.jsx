import React, { useState } from 'react'
import { Search, ArrowUpDown, ExternalLink, TrendingUp } from 'lucide-react'
import ChartContainer from './ChartContainer'

const Protocols = ({ protocolData, l2Data }) => {
  const [selectedProtocol, setSelectedProtocol] = useState(protocolData[0])
  const [sortBy, setSortBy] = useState('tvl')
  const [searchTerm, setSearchTerm] = useState('')

  const getNetworkName = (networkId) => {
    const network = l2Data.find(n => n.id === networkId)
    return network ? network.name : 'Unknown'
  }

  const formatValue = (value) => {
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`
    if (value >= 1e6) return `$${(value / 1e6).toFixed(1)}M`
    if (value >= 1e3) return `$${(value / 1e3).toFixed(0)}K`
    return `$${value.toFixed(0)}`
  }

  const filteredProtocols = protocolData.filter(protocol =>
    protocol.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const sortedDeployments = selectedProtocol?.deployments?.sort((a, b) => {
    switch (sortBy) {
      case 'tvl':
        return b.tvl - a.tvl
      case 'volume':
        return b.volume24h - a.volume24h
      case 'users':
        return b.userCount - a.userCount
      case 'apy':
        return b.apy - a.apy
      default:
        return 0
    }
  }) || []

  const chartData = sortedDeployments.map(deployment => ({
    name: getNetworkName(deployment.networkId),
    tvl: deployment.tvl / 1e6,
    volume: deployment.volume24h / 1e6
  }))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Protocol Analytics</h1>
        <p className="text-text-muted">Compare DeFi protocols across multiple Layer-2 networks</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Protocol Selection */}
        <div className="lg:col-span-1">
          <div className="bg-surface rounded-lg border border-border p-6">
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search protocols..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-bg border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div className="space-y-2">
              {filteredProtocols.map((protocol) => (
                <button
                  key={protocol.id}
                  onClick={() => setSelectedProtocol(protocol)}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    selectedProtocol?.id === protocol.id
                      ? 'bg-primary text-white'
                      : 'bg-bg hover:bg-surface-hover'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center text-white text-sm font-bold">
                      {protocol.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium">{protocol.name}</div>
                      <div className="text-xs opacity-75 capitalize">{protocol.category}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Protocol Details */}
        <div className="lg:col-span-2 space-y-6">
          {selectedProtocol && (
            <>
              {/* Protocol Header */}
              <div className="bg-surface rounded-lg border border-border p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center text-white text-lg font-bold">
                      {selectedProtocol.name.charAt(0)}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{selectedProtocol.name}</h2>
                      <p className="text-text-muted capitalize">{selectedProtocol.category}</p>
                    </div>
                  </div>
                  <button className="flex items-center space-x-2 text-primary hover:text-primary-hover transition-colors">
                    <ExternalLink className="w-4 h-4" />
                    <span>Visit Protocol</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <div className="text-text-muted text-xs mb-1">Total TVL</div>
                    <div className="text-lg font-semibold">
                      {formatValue(selectedProtocol.deployments.reduce((sum, d) => sum + d.tvl, 0))}
                    </div>
                  </div>
                  <div>
                    <div className="text-text-muted text-xs mb-1">24h Volume</div>
                    <div className="text-lg font-semibold">
                      {formatValue(selectedProtocol.deployments.reduce((sum, d) => sum + d.volume24h, 0))}
                    </div>
                  </div>
                  <div>
                    <div className="text-text-muted text-xs mb-1">Total Users</div>
                    <div className="text-lg font-semibold">
                      {selectedProtocol.deployments.reduce((sum, d) => sum + d.userCount, 0).toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-text-muted text-xs mb-1">Networks</div>
                    <div className="text-lg font-semibold">
                      {selectedProtocol.deployments.length}
                    </div>
                  </div>
                </div>
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ChartContainer
                  title="TVL by Network"
                  data={chartData}
                  type="bar"
                  height={250}
                />
                <ChartContainer
                  title="24h Volume by Network"
                  data={chartData.map(d => ({ name: d.name, volume: d.volume }))}
                  type="line"
                  height={250}
                />
              </div>

              {/* Deployments Table */}
              <div className="bg-surface rounded-lg border border-border">
                <div className="p-6 border-b border-border">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Network Deployments</h3>
                    <div className="flex items-center space-x-2">
                      <ArrowUpDown className="w-4 h-4 text-text-muted" />
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="bg-bg border border-border rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="tvl">Sort by TVL</option>
                        <option value="volume">Sort by Volume</option>
                        <option value="users">Sort by Users</option>
                        <option value="apy">Sort by APY</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left p-4 text-text-muted text-sm font-medium">Network</th>
                        <th className="text-right p-4 text-text-muted text-sm font-medium">TVL</th>
                        <th className="text-right p-4 text-text-muted text-sm font-medium">24h Volume</th>
                        <th className="text-right p-4 text-text-muted text-sm font-medium">Users</th>
                        <th className="text-right p-4 text-text-muted text-sm font-medium">APY</th>
                        <th className="text-center p-4 text-text-muted text-sm font-medium">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedDeployments.map((deployment, index) => (
                        <tr key={deployment.id} className="border-b border-border hover:bg-surface-hover transition-colors">
                          <td className="p-4">
                            <div className="flex items-center space-x-2">
                              <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
                                {index + 1}
                              </div>
                              <span className="font-medium">{getNetworkName(deployment.networkId)}</span>
                            </div>
                          </td>
                          <td className="p-4 text-right font-mono">{formatValue(deployment.tvl)}</td>
                          <td className="p-4 text-right font-mono">{formatValue(deployment.volume24h)}</td>
                          <td className="p-4 text-right font-mono">{deployment.userCount.toLocaleString()}</td>
                          <td className="p-4 text-right">
                            <div className="flex items-center justify-end space-x-1">
                              <span className="font-mono">{deployment.apy.toFixed(2)}%</span>
                              <TrendingUp className="w-3 h-3 text-success" />
                            </div>
                          </td>
                          <td className="p-4 text-center">
                            <button className="text-primary hover:text-primary-hover transition-colors">
                              <ExternalLink className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Protocols