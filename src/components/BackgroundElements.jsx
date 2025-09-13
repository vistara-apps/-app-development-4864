import React from 'react'

const BackgroundElements = () => {
  return (
    <>
      <div className="stars"></div>
      <div className="planet-1"></div>
      <div className="planet-2"></div>
      <div className="planet-3"></div>
      
      {/* Additional floating elements */}
      <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-neon-cyan rounded-full animate-pulse-slow opacity-60"></div>
      <div className="absolute bottom-1/3 right-1/3 w-1 h-1 bg-neon-pink rounded-full animate-pulse-slow opacity-80"></div>
      <div className="absolute top-2/3 left-1/4 w-1.5 h-1.5 bg-neon-orange rounded-full animate-pulse-slow opacity-50"></div>
      
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-transparent to-blue-900/10 pointer-events-none"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/5 via-transparent to-cyan-500/5 pointer-events-none"></div>
    </>
  )
}

export default BackgroundElements