import React, { useEffect, useRef } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import { Bar, Line } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const ChartCard = ({ title, type, color }) => {
  const chartRef = useRef(null)

  const colorMap = {
    'neon-pink': '#ff00ff',
    'neon-cyan': '#00ffff',
    'neon-purple': '#8b5cf6',
    'neon-orange': '#f97316'
  }

  const gradientMap = {
    'neon-pink': ['#ff00ff40', '#ff00ff10'],
    'neon-cyan': ['#00ffff40', '#00ffff10'],
    'neon-purple': ['#8b5cf640', '#8b5cf610'],
    'neon-orange': ['#f9731640', '#f9731610']
  }

  const shadowMap = {
    'neon-pink': 'shadow-neon-pink',
    'neon-cyan': 'shadow-neon-cyan',
    'neon-purple': 'shadow-neon-purple',
    'neon-orange': 'shadow-orange-400/20'
  }

  const generateData = () => {
    const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']
    const baseColor = colorMap[color]
    
    switch (type) {
      case 'bar':
        return {
          labels,
          datasets: [{
            label: 'Revenue',
            data: [12000, 19000, 15000, 25000, 22000, 30000, 28000],
            backgroundColor: gradientMap[color][0],
            borderColor: baseColor,
            borderWidth: 2,
            borderRadius: 4,
            borderSkipped: false,
          }]
        }
      
      case 'line':
        return {
          labels,
          datasets: [{
            label: 'Users',
            data: [1200, 1900, 1500, 2500, 2200, 3000, 2800],
            borderColor: baseColor,
            backgroundColor: gradientMap[color][0],
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: baseColor,
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2,
            pointRadius: 5,
            pointHoverRadius: 7,
          }]
        }
      
      case 'area':
        return {
          labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
          datasets: [{
            label: 'Performance',
            data: [65, 59, 80, 81, 56, 89, 72],
            borderColor: baseColor,
            backgroundColor: gradientMap[color][0],
            borderWidth: 2,
            fill: true,
            tension: 0.4,
          }]
        }
      
      case 'mixed':
        return {
          labels,
          datasets: [
            {
              type: 'line',
              label: 'CPU Usage',
              data: [45, 52, 48, 61, 58, 65, 60],
              borderColor: colorMap['neon-cyan'],
              backgroundColor: 'transparent',
              borderWidth: 3,
              tension: 0.4,
              yAxisID: 'y',
            },
            {
              type: 'bar',
              label: 'Memory',
              data: [30, 35, 32, 40, 38, 42, 39],
              backgroundColor: gradientMap['neon-orange'][0],
              borderColor: colorMap['neon-orange'],
              borderWidth: 2,
              yAxisID: 'y1',
            }
          ]
        }
      
      default:
        return { labels: [], datasets: [] }
    }
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          color: '#c4b5fd',
          font: {
            size: 12
          },
          usePointStyle: true,
          padding: 20
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 15, 35, 0.9)',
        titleColor: '#ffffff',
        bodyColor: '#c4b5fd',
        borderColor: colorMap[color],
        borderWidth: 1,
        cornerRadius: 8,
      }
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(139, 92, 246, 0.1)',
          borderColor: 'rgba(139, 92, 246, 0.3)',
        },
        ticks: {
          color: '#c4b5fd',
          font: {
            size: 11
          }
        }
      },
      y: {
        grid: {
          color: 'rgba(139, 92, 246, 0.1)',
          borderColor: 'rgba(139, 92, 246, 0.3)',
        },
        ticks: {
          color: '#c4b5fd',
          font: {
            size: 11
          }
        }
      },
      ...(type === 'mixed' && {
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          grid: {
            drawOnChartArea: false,
          },
          ticks: {
            color: '#c4b5fd',
            font: {
              size: 11
            }
          }
        }
      })
    },
    elements: {
      point: {
        hoverBackgroundColor: colorMap[color],
      }
    },
    interaction: {
      intersect: false,
      mode: 'index',
    },
  }

  const data = generateData()

  return (
    <div className={`glass-card rounded-xl p-4 sm:p-6 hover:scale-[1.02] transition-all duration-300 ${shadowMap[color]}`}>
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h3 className="text-lg sm:text-xl font-semibold text-white neon-text">
          {title}
        </h3>
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full bg-gradient-to-r from-${color.split('-')[1]}-500 to-${color.split('-')[1]}-400 animate-pulse-slow`}></div>
          <span className="text-purple-300 text-xs sm:text-sm">Live</span>
        </div>
      </div>
      
      <div className="h-48 sm:h-64 lg:h-72">
        {type === 'line' || type === 'area' ? (
          <Line ref={chartRef} data={data} options={options} />
        ) : (
          <Bar ref={chartRef} data={data} options={options} />
        )}
      </div>
    </div>
  )
}

export default ChartCard