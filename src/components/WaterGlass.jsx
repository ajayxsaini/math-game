import React from 'react'
import './WaterGlass.css'

export default function WaterGlass({ fillPercentage, showLabel = true }) {
  return (
    <div className="glass-container">
      <div className="glass">
        <div 
          className="water" 
          style={{ height: `${fillPercentage}%` }}
        >
          {showLabel && <span className="water-label">{Math.round(fillPercentage)}%</span>}
        </div>
      </div>
    </div>
  )
}
