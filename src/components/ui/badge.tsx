
import React from 'react'
type Props = React.HTMLAttributes<HTMLSpanElement> & { variant?: 'default'|'secondary' }
export const Badge: React.FC<Props> = ({ className='', variant='default', children, ...props }) => {
  const styles = variant === 'secondary' ? 'bg-slate-700/60 text-slate-200' : 'bg-emerald-600/30 text-emerald-200'
  return <span className={`inline-flex items-center px-2 py-0.5 text-xs rounded-full ${styles} ${className}`} {...props}>{children}</span>
}
