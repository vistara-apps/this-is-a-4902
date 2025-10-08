import React, { useState } from 'react'
import { Code, Key, Activity, DollarSign, Copy, Eye, EyeOff } from 'lucide-react'

const ApiDashboard = () => {
  const [apiKey, setApiKey] = useState('l2p_1234567890abcdef...')
  const [showApiKey, setShowApiKey] = useState(false)
  const [selectedEndpoint, setSelectedEndpoint] = useState('gas-optimization')

  const usage = {
    requestsToday: 1247,
    requestsLimit: 10000,
    costSavings: 15670
  }

  const endpoints = [
    {
      id: 'gas-optimization',
      name: 'Gas Optimization',
      method: 'GET',
      path: '/api/v1/gas-optimization',
      description: 'Get the cheapest L2 for a specific transaction type and value'
    },
    {
      id: 'l2-metrics',
      name: 'L2 Metrics',
      method: 'GET', 
      path: '/api/v1/networks/{networkId}/metrics',
      description: 'Get real-time metrics for a specific L2 network'
    },
    {
      id: 'whale-activity',
      name: 'Whale Activity',
      method: 'GET',
      path: '/api/v1/whales/{address}/activity',
      description: 'Get activity history for a whale wallet address'
    },
    {
      id: 'protocol-tvl',
      name: 'Protocol TVL',
      method: 'GET',
      path: '/api/v1/protocols/{protocolId}/tvl',
      description: 'Get TVL data across all L2 deployments for a protocol'
    }
  ]

  const codeExamples = {
    'gas-optimization': {
      javascript: `// Get cheapest L2 for a swap
const response = await fetch('https://api.l2pulse.com/api/v1/gas-optimization?txType=swap&value=1000', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
});

const data = await response.json();
console.log(data.recommendations[0].networkName); // "Arbitrum"`,
      python: `import requests

# Get cheapest L2 for a swap
response = requests.get(
    'https://api.l2pulse.com/api/v1/gas-optimization',
    params={'txType': 'swap', 'value': 1000},
    headers={'Authorization': 'Bearer YOUR_API_KEY'}
)

data = response.json()
print(data['recommendations'][0]['networkName'])  # "Arbitrum"`,
      curl: `curl -X GET "https://api.l2pulse.com/api/v1/gas-optimization?txType=swap&value=1000" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`
    }
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">API Dashboard</h1>
        <p className="text-text-muted">Integrate L2Pulse data into your applications</p>
      </div>

      {/* API Usage Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface rounded-lg border border-border p-6">
          <div className="flex items-center space-x-3 mb-2">
            <Activity className="w-5 h-5 text-primary" />
            <span className="text-sm text-text-muted">Requests Today</span>
          </div>
          <div className="text-2xl font-bold">{usage.requestsToday.toLocaleString()}</div>
          <div className="text-xs text-text-muted">
            of {usage.requestsLimit.toLocaleString()} daily limit
          </div>
          <div className="w-full bg-border rounded-full h-2 mt-2">
            <div 
              className="bg-primary h-2 rounded-full" 
              style={{ width: `${(usage.requestsToday / usage.requestsLimit) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-surface rounded-lg border border-border p-6">
          <div className="flex items-center space-x-3 mb-2">
            <DollarSign className="w-5 h-5 text-accent" />
            <span className="text-sm text-text-muted">Cost Savings Generated</span>
          </div>
          <div className="text-2xl font-bold">${usage.costSavings.toLocaleString()}</div>
          <div className="text-xs text-text-muted">
            This month for your users
          </div>
        </div>

        <div className="bg-surface rounded-lg border border-border p-6">
          <div className="flex items-center space-x-3 mb-2">
            <Key className="w-5 h-5 text-warning" />
            <span className="text-sm text-text-muted">API Key</span>
          </div>
          <div className="flex items-center space-x-2">
            <code className="bg-bg px-2 py-1 rounded text-sm font-mono flex-1">
              {showApiKey ? apiKey : apiKey.substring(0, 16) + '...'}
            </code>
            <button
              onClick={() => setShowApiKey(!showApiKey)}
              className="p-1 text-text-muted hover:text-text transition-colors"
            >
              {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
            <button
              onClick={() => copyToClipboard(apiKey)}
              className="p-1 text-text-muted hover:text-text transition-colors"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* API Documentation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Endpoints */}
        <div className="bg-surface rounded-lg border border-border">
          <div className="p-6 border-b border-border">
            <h2 className="text-xl font-semibold flex items-center">
              <Code className="w-5 h-5 mr-2" />
              API Endpoints
            </h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {endpoints.map((endpoint) => (
                <button
                  key={endpoint.id}
                  onClick={() => setSelectedEndpoint(endpoint.id)}
                  className={`w-full text-left p-4 rounded-lg border transition-colors ${
                    selectedEndpoint === endpoint.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      endpoint.method === 'GET' ? 'bg-accent text-white' : 'bg-warning text-black'
                    }`}>
                      {endpoint.method}
                    </span>
                    <code className="text-sm font-mono">{endpoint.path}</code>
                  </div>
                  <div className="text-sm text-text-muted">{endpoint.description}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Code Examples */}
        <div className="bg-surface rounded-lg border border-border">
          <div className="p-6 border-b border-border">
            <h2 className="text-xl font-semibold">Code Examples</h2>
            <p className="text-text-muted text-sm mt-1">
              {endpoints.find(e => e.id === selectedEndpoint)?.name}
            </p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {['javascript', 'python', 'curl'].map((lang) => (
                <div key={lang}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium capitalize">{lang}</span>
                    <button
                      onClick={() => copyToClipboard(codeExamples[selectedEndpoint]?.[lang] || '')}
                      className="flex items-center space-x-1 text-text-muted hover:text-text transition-colors"
                    >
                      <Copy className="w-3 h-3" />
                      <span className="text-xs">Copy</span>
                    </button>
                  </div>
                  <pre className="bg-bg border border-border rounded-lg p-3 text-xs overflow-x-auto">
                    <code>{codeExamples[selectedEndpoint]?.[lang] || 'Example not available'}</code>
                  </pre>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Start Guide */}
      <div className="bg-surface rounded-lg border border-border p-6">
        <h2 className="text-xl font-semibold mb-4">Quick Start Guide</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-3">
              1
            </div>
            <h3 className="font-medium mb-2">Get API Key</h3>
            <p className="text-text-muted text-sm">Sign up for an API tier account and generate your API key</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-3">
              2
            </div>
            <h3 className="font-medium mb-2">Make Request</h3>
            <p className="text-text-muted text-sm">Use the endpoints above to fetch L2 data for your application</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-3">
              3
            </div>
            <h3 className="font-medium mb-2">Optimize & Save</h3>
            <p className="text-text-muted text-sm">Route transactions to the cheapest L2 and save on gas costs</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ApiDashboard