import React from 'react'
import Header from './Header'
import MetricCard from './MetricCard'
import ChartCard from './ChartCard'
import { BarChart3, TrendingUp, Users, DollarSign, Activity, Zap } from 'lucide-react'

const Dashboard = () => {
  const metrics = [
    {
      title: 'Total Revenue',
      value: 53350,
      prefix: '$',
      suffix: '',
      change: '+12.5%',
      changeType: 'positive',
      icon: DollarSign,
      color: 'neon-pink'
    },
    {
      title: 'Active Users',
      value: 2847,
      prefix: '',
      suffix: '',
      change: '+8.2%',
      changeType: 'positive',
      icon: Users,
      color: 'neon-cyan'
    },
    {
      title: 'Conversion Rate',
      value: 12.4,
      prefix: '',
      suffix: '%',
      change: '+2.1%',
      changeType: 'positive',
      icon: TrendingUp,
      color: 'neon-purple'
    },
    {
      title: 'Server Load',
      value: 67.8,
      prefix: '',
      suffix: '%',
      change: '-5.3%',
      changeType: 'negative',
      icon: Activity,
      color: 'neon-orange'
    }
  ]

  return (
    <div className="relative z-10 min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />
        
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {metrics.map((metric, index) => (
            <MetricCard key={index} {...metric} />
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
          <div className="lg:col-span-2">
            <ChartCard 
              title="Revenue Analytics" 
              type="bar"
              color="neon-purple"
            />
          </div>
          
          <div>
            <ChartCard 
              title="User Growth" 
              type="line"
              color="neon-cyan"
            />
          </div>
          
          <div>
            <ChartCard 
              title="Performance" 
              type="area"
              color="neon-pink"
            />
          </div>
          
          <div className="lg:col-span-2">
            <ChartCard 
              title="System Metrics" 
              type="mixed"
              color="neon-orange"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard