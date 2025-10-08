import React from 'react'
import NetworkCard from './NetworkCard'
import MetricDisplay from './MetricDisplay'
import ChartContainer from './ChartContainer'
import { TrendingUp, DollarSign, Users, Zap } from 'lucide-react'

const Dashboard = ({ l2Data }) => {
  // Calculate aggregate metrics
  const totalTVL = l2Data.reduce((sum, network) => sum + network.tvl, 0)
  const avgGasPrice = l2Data.reduce((sum, network) => sum + network.gasPrice, 0) / l2Data.length
  const totalTPS = l2Data.reduce((sum, network) => sum + network.tps, 0)
  const totalUsers = l2Data.reduce((sum, network) => sum + network.activeAddresses, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">L2 Dashboard</h1>
        <p className="text-text-muted">Real-time analytics across all major Ethereum Layer-2 networks</p>
      </div>

      {/* Aggregate Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricDisplay
          title="Total TVL"
          value={`$${(totalTVL / 1e9).toFixed(2)}B`}
          change={"+12.5%"}
          icon={DollarSign}
          variant="large"
        />
        <MetricDisplay
          title="Avg Gas Price"
          value={`${avgGasPrice.toFixed(4)} ETH`}
          change={"-5.2%"}
          icon={Zap}
          variant="large"
        />
        <MetricDisplay
          title="Total TPS"
          value={totalTPS.toLocaleString()}
          change={"+8.1%"}
          icon={TrendingUp}
          variant="large"
        />
        <MetricDisplay
          title="Active Users"
          value={`${(totalUsers / 1e6).toFixed(1)}M`}
          change={"+15.3%"} 
          icon={Users}
          variant="large"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartContainer
          title="L2 TVL Comparison"
          data={l2Data.map(network => ({
            name: network.name,
            tvl: network.tvl / 1e9
          }))}
          type="bar"
        />
        <ChartContainer
          title="Gas Price Trends (24h)"
          data={l2Data.map(network => ({
            name: network.name,
            price: network.gasPrice * 1000
          }))}
          type="line"
        />
      </div>

      {/* Network Cards Grid */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Network Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {l2Data.map((network) => (
            <NetworkCard
              key={network.id}
              network={network}
              variant={network.featured ? "featured" : "default"}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard