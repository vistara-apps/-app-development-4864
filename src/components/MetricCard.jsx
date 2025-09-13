import React, { useState, useEffect } from 'react'

const MetricCard = ({ title, value, prefix, suffix, change, changeType, icon: Icon, color }) => {
  const [animatedValue, setAnimatedValue] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValue(value)
    }, 100)

    return () => clearTimeout(timer)
  }, [value])

  useEffect(() => {
    let start = 0
    const end = value
    const duration = 2000
    const startTime = Date.now()

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      
      const easeOutCubic = 1 - Math.pow(1 - progress, 3)
      const current = start + (end - start) * easeOutCubic
      
      setAnimatedValue(Math.floor(current * 100) / 100)
      
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [value])

  const colorClasses = {
    'neon-pink': 'shadow-neon-pink border-pink-500/30',
    'neon-cyan': 'shadow-neon-cyan border-cyan-500/30',
    'neon-purple': 'shadow-neon-purple border-purple-500/30',
    'neon-orange': 'shadow-orange-400/20 border-orange-500/30'
  }

  const iconColorClasses = {
    'neon-pink': 'text-neon-pink',
    'neon-cyan': 'text-neon-cyan',
    'neon-purple': 'text-neon-purple',
    'neon-orange': 'text-orange-400'
  }

  return (
    <div className={`glass-card rounded-xl p-4 sm:p-6 hover:scale-105 transition-all duration-300 ${colorClasses[color]}`}>
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <div className={`p-2 sm:p-3 rounded-lg bg-gradient-to-r from-purple-900/50 to-blue-900/50 ${iconColorClasses[color]}`}>
          <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>
        <div className={`text-xs sm:text-sm px-2 py-1 rounded-full ${
          changeType === 'positive' 
            ? 'bg-green-500/20 text-green-400' 
            : 'bg-red-500/20 text-red-400'
        }`}>
          {change}
        </div>
      </div>
      
      <div className="space-y-1 sm:space-y-2">
        <h3 className="text-purple-300 text-xs sm:text-sm font-medium">
          {title}
        </h3>
        <p className={`text-2xl sm:text-3xl lg:text-4xl font-bold text-white neon-text ${iconColorClasses[color]}`}>
          {prefix}{animatedValue.toLocaleString()}{suffix}
        </p>
      </div>
    </div>
  )
}

export default MetricCard