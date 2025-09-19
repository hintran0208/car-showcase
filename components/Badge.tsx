import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'secondary' | 'outline'
  className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const baseStyles = 'inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition-colors border'
  
  const variants = {
    default: 'bg-gray-900 text-white border-gray-900',
    secondary: 'bg-gray-100 text-gray-900 border-gray-200',
    outline: 'bg-transparent border-gray-300 text-gray-700'
  }

  return (
    <span className={cn(baseStyles, variants[variant], className)}>
      {children}
    </span>
  )
}