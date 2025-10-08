
import React from 'react'
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean, variant?: 'default'|'secondary' }
export const Button: React.FC<Props> = ({ className='', variant='default', children, ...props }) => {
  const base = 'inline-flex items-center gap-2 px-4 py-2 rounded-lg shadow-sm transition border'
  const styles = variant === 'secondary'
    ? 'bg-slate-800/60 text-slate-100 border-slate-700 hover:bg-slate-800'
    : 'bg-emerald-600 text-white border-emerald-700 hover:bg-emerald-700'
  return <button className={`${base} ${styles} ${className}`} {...props}>{children}</button>
}
