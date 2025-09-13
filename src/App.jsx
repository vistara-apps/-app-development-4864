import React from 'react'
import Dashboard from './components/Dashboard'
import BackgroundElements from './components/BackgroundElements'

function App() {
  return (
    <div className="min-h-screen bg-space relative overflow-hidden">
      <BackgroundElements />
      <Dashboard />
    </div>
  )
}

export default App