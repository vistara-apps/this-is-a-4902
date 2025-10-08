import React, { useState } from 'react'
import { Search, Bell, User, Wallet } from 'lucide-react'

const Header = () => {
  const [notifications, setNotifications] = useState(3)
  
  return (
    <header className="bg-surface border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted w-4 h-4" />
            <input
              type="text"
              placeholder="Search L2s, protocols, wallets..."
              className="bg-bg border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary w-96"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="text-sm">
            <span className="text-text-muted">Last update:</span>
            <span className="text-text ml-1">
              {new Date().toLocaleTimeString()}
            </span>
          </div>

          <button className="relative p-2 text-text-muted hover:text-text transition-colors">
            <Bell className="w-5 h-5" />
            {notifications > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent-negative text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {notifications}
              </span>
            )}
          </button>

          <button className="flex items-center space-x-2 bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-lg transition-colors">
            <Wallet className="w-4 h-4" />
            <span className="text-sm">Connect Wallet</span>
          </button>

          <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header