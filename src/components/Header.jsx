import React from 'react'
import { BarChart3, Settings, Bell, Search } from 'lucide-react'

const Header = () => {
  return (
    <header className="mb-6 sm:mb-8">
      <div className="glass-card rounded-xl p-4 sm:p-6 shadow-neon-purple">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-r from-neon-pink to-neon-purple">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white neon-text">
                Analytics Dashboard
              </h1>
              <p className="text-purple-300 text-sm sm:text-base">
                Real-time insights and metrics
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 glass-card rounded-lg px-3 py-2">
              <Search className="w-4 h-4 text-purple-300" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-transparent text-white placeholder-purple-300 outline-none text-sm w-32 lg:w-48"
              />
            </div>
            
            <button className="p-2 glass-card rounded-lg hover:shadow-neon-cyan transition-all duration-300">
              <Bell className="w-5 h-5 text-purple-300 hover:text-neon-cyan" />
            </button>
            
            <button className="p-2 glass-card rounded-lg hover:shadow-neon-pink transition-all duration-300">
              <Settings className="w-5 h-5 text-purple-300 hover:text-neon-pink" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header