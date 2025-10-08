
import React from 'react'
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className='', ...props }, ref) => <input ref={ref} className={`w-full px-3 py-2 rounded-lg bg-slate-900/60 border border-slate-700 text-slate-100 ${className}`} {...props} />
)
Input.displayName = 'Input'
