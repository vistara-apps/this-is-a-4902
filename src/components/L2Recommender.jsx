import React, { useState } from 'react'
import { Calculator, Target, Zap, Shield, DollarSign } from 'lucide-react'

const L2Recommender = ({ l2Data }) => {
  const [transactionType, setTransactionType] = useState('swap')
  const [transactionValue, setTransactionValue] = useState(1000)
  const [weights, setWeights] = useState({
    cost: 70,
    speed: 20,
    security: 10
  })

  const transactionTypes = [
    { id: 'swap', label: 'DeFi Swap', icon: '🔄' },
    { id: 'nft', label: 'NFT Mint', icon: '🎨' },
    { id: 'bridge', label: 'Bridge Funds', icon: '🌉' },
    { id: 'stake', label: 'Staking', icon: '💎' }
  ]

  // Calculate scores for each L2
  const calculateScores = () => {
    return l2Data.map(network => {
      // Normalize metrics (lower gas = higher score, higher TPS = higher score)
      const gasScore = 100 - (network.gasPrice * 10000) // Convert to score out of 100
      const speedScore = Math.min(100, network.tps / 10) // Cap at 100
      const securityScore = network.type === 'zk' ? 90 : 75 // ZK proofs get higher security score
      
      const totalScore = (
        (gasScore * weights.cost / 100) +
        (speedScore * weights.speed / 100) +
        (securityScore * weights.security / 100)
      )

      const estimatedCost = network.gasPrice * transactionValue * 0.001 // Simplified cost calculation
      const estimatedTime = transactionType === 'bridge' ? '2-7 days' : '1-60 seconds'

      return {
        ...network,
        scores: {
          gas: gasScore,
          speed: speedScore,
          security: securityScore,
          total: totalScore
        },
        estimatedCost,
        estimatedTime
      }
    }).sort((a, b) => b.scores.total - a.scores.total)
  }

  const recommendations = calculateScores()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">L2 Recommender</h1>
        <p className="text-text-muted">Find the optimal Layer-2 for your specific transaction needs</p>
      </div>

      {/* Configuration Panel */}
      <div className="bg-surface rounded-lg border border-border p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <Calculator className="w-5 h-5 mr-2" />
          Transaction Configuration
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Transaction Type */}
          <div>
            <label className="block text-sm font-medium mb-2">Transaction Type</label>
            <div className="grid grid-cols-2 gap-2">
              {transactionTypes.map(type => (
                <button
                  key={type.id}
                  onClick={() => setTransactionType(type.id)}
                  className={`p-3 rounded-lg border text-left transition-colors ${
                    transactionType === type.id
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="text-lg mb-1">{type.icon}</div>
                  <div className="text-xs">{type.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Transaction Value */}
          <div>
            <label className="block text-sm font-medium mb-2">Transaction Value (USD)</label>
            <input
              type="number"
              value={transactionValue}
              onChange={(e) => setTransactionValue(Number(e.target.value))}
              className="w-full bg-bg border border-border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              min="1"
            />
          </div>

          {/* Priority Weights */}
          <div>
            <label className="block text-sm font-medium mb-2">Priority Weights</label>
            <div className="space-y-2">
              {Object.entries(weights).map(([key, value]) => (
                <div key={key} className="flex items-center space-x-2">
                  <span className="text-xs w-16 capitalize">{key}</span>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={value}
                    onChange={(e) => setWeights(prev => ({ ...prev, [key]: Number(e.target.value) }))}
                    className="flex-1"
                  />
                  <span className="text-xs w-8">{value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div>
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <Target className="w-5 h-5 mr-2" />
          Recommendations
        </h2>

        <div className="space-y-4">
          {recommendations.slice(0, 3).map((network, index) => (
            <div
              key={network.id}
              className={`bg-surface rounded-lg border p-6 ${
                index === 0 ? 'border-primary shadow-glow' : 'border-border'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                    index === 0 ? 'bg-primary' : index === 1 ? 'bg-accent' : 'bg-warning'
                  }`}>
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{network.name}</h3>
                    <p className="text-text-muted text-sm">Score: {network.scores.total.toFixed(1)}/100</p>
                  </div>
                </div>
                <button className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-lg transition-colors">
                  Use {network.name}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="flex items-center space-x-2">
                  <DollarSign className="w-4 h-4 text-text-muted" />
                  <div>
                    <div className="text-sm text-text-muted">Est. Cost</div>
                    <div className="font-mono">${network.estimatedCost.toFixed(4)}</div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Zap className="w-4 h-4 text-text-muted" />
                  <div>
                    <div className="text-sm text-text-muted">Est. Time</div>
                    <div className="font-mono">{network.estimatedTime}</div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4 text-text-muted" />
                  <div>
                    <div className="text-sm text-text-muted">Security</div>
                    <div className="font-mono">{network.type.toUpperCase()}</div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Target className="w-4 h-4 text-text-muted" />
                  <div>
                    <div className="text-sm text-text-muted">Gas Price</div>
                    <div className="font-mono">{network.gasPrice.toFixed(4)} ETH</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default L2Recommender