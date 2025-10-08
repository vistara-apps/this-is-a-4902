import React from 'react'
import { 
  Activity, 
  Compass, 
  TrendingUp, 
  Layers, 
  Code, 
  Settings,
  Zap
} from 'lucide-react'

const Sidebar = ({ activeTab, onTabChange }) => {
  const menuItems = [
    { id: 'dashboard', icon: Activity, label: 'Dashboard' },
    { id: 'recommender', icon: Compass, label: 'L2 Recommender' },
    { id: 'smart-money', icon: TrendingUp, label: 'Smart Money' },
    { id: 'protocols', icon: Layers, label: 'Protocols' },
    { id: 'api', icon: Code, label: 'API Dashboard' },
  ]

  return (
    <div className="w-64 bg-surface border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold">L2Pulse</h1>
        </div>
        <p className="text-sm text-text-muted mt-1">Track Ethereum L2s in real-time</p>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                  activeTab === item.id
                    ? 'bg-primary text-white'
                    : 'text-text-muted hover:text-text hover:bg-surface-hover'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-border">
        <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left text-text-muted hover:text-text hover:bg-surface-hover transition-colors">
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </button>
      </div>
    </div>
  )
}

export default Sidebar