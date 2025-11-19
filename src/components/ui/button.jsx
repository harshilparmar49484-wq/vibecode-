import React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from './utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-2xl text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none border',
  {
    variants: {
      variant: {
        default: 'bg-foreground text-white border-foreground/10 hover:opacity-90',
        secondary: 'bg-transparent text-foreground border-foreground/20 hover:bg-accent',
        ghost: 'bg-transparent border-transparent hover:bg-accent'
      },
      size: {
        default: 'h-10 px-4 py-2',
        icon: 'h-9 w-9 p-0'
      }
    },
    defaultVariants: {
      variant: 'default',
      size: 'default'
    }
  }
)

export const Button = React.forwardRef(({ className, variant, size, asChild, ...props }, ref) => {
  const Comp = asChild ? 'a' : 'button'
  return <Comp ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />
})
Button.displayName = 'Button'