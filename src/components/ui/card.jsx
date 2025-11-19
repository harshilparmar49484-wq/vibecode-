import React from 'react'
import { cn } from './utils'

export const Card = ({ className, ...props }) => (
  <div className={cn('rounded-3xl border border-foreground/10 bg-white/50 dark:bg-white/5 shadow-sm', className)} {...props} />
)

export const CardHeader = ({ className, ...props }) => (
  <div className={cn('p-6 pb-2', className)} {...props} />
)

export const CardTitle = ({ className, ...props }) => (
  <h3 className={cn('text-lg font-semibold tracking-tight', className)} {...props} />
)

export const CardDescription = ({ className, ...props }) => (
  <p className={cn('text-sm text-foreground/70', className)} {...props} />
)

export const CardContent = ({ className, ...props }) => (
  <div className={cn('p-6 pt-0', className)} {...props} />
)