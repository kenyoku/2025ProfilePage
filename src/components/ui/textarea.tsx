
import React from 'react'
export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className='', ...props }, ref) => <textarea ref={ref} className={`w-full px-3 py-2 rounded-lg bg-slate-900/60 border border-slate-700 text-slate-100 ${className}`} {...props} />
)
Textarea.displayName = 'Textarea'
