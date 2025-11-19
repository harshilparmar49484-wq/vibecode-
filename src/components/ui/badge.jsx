import React from 'react'
import { cn } from './utils'

export const Badge = ({ variant = 'default', className, ...props }) => {
  const base = 'inline-flex items-center rounded-full border px-3 py-1 text-xs'
  const styles = {
    default: 'bg-foreground text-white border-foreground/10',
    secondary: 'bg-accent text-foreground border-foreground/10',
    outline: 'bg-transparent text-foreground border-foreground/30'
  }
  return <span className={cn(base, styles[variant], className)} {...props} />
}