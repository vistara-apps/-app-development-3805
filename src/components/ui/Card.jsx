import React from 'react'

const Card = ({ children, className = '', onClick, ...props }) => {
  const baseClasses = 'bg-surface rounded-lg p-6 shadow-card'
  const clickableClasses = onClick ? 'cursor-pointer' : ''
  
  return (
    <div 
      className={`${baseClasses} ${clickableClasses} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card