import React, { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import L2Recommender from './components/L2Recommender'
import SmartMoney from './components/SmartMoney'
import Protocols from './components/Protocols'
import ApiDashboard from './components/ApiDashboard'
import { mockL2Data, mockWhaleData, mockProtocolData } from './data/mockData'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [l2Data, setL2Data] = useState([])
  const [whaleData, setWhaleData] = useState([])
  const [protocolData, setProtocolData] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  // Simulate real-time data updates
  useEffect(() => {
    const loadInitialData = () => {
      setL2Data(mockL2Data)
      setWhaleData(mockWhaleData)
      setProtocolData(mockProtocolData)
      setIsLoading(false)
    }

    // Simulate API loading time
    setTimeout(loadInitialData, 1000)

    // Update data every 30 seconds to simulate real-time updates
    const interval = setInterval(() => {
      setL2Data(prev => prev.map(network => ({
        ...network,
        gasPrice: network.gasPrice + (Math.random() - 0.5) * 0.001,
        tps: Math.max(0, network.tps + (Math.random() - 0.5) * 50),
        tvl: network.tvl * (1 + (Math.random() - 0.5) * 0.02),
      })))
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      )
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard l2Data={l2Data} />
      case 'recommender':
        return <L2Recommender l2Data={l2Data} />
      case 'smart-money':
        return <SmartMoney whaleData={whaleData} l2Data={l2Data} />
      case 'protocols':
        return <Protocols protocolData={protocolData} l2Data={l2Data} />
      case 'api':
        return <ApiDashboard />
      default:
        return <Dashboard l2Data={l2Data} />
    }
  }

  return (
    <div className="min-h-screen bg-bg text-text flex">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App