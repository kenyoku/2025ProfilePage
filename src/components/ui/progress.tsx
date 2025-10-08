
import React from 'react'
export const Progress: React.FC<{ value: number, className?: string }> = ({ value, className='' }) => (
  <div className={`w-full h-2 bg-slate-800 rounded ${className}`}>
    <div className='h-2 bg-emerald-500 rounded' style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
  </div>
)
