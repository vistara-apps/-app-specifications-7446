import React from 'react'
import { clsx } from 'clsx'

interface DataDisplayProps {
  value: string | number
  variant: 'value' | 'percentage' | 'currency'
  className?: string
}

export function DataDisplay({ value, variant, className }: DataDisplayProps) {
  const formatValue = () => {
    switch (variant) {
      case 'percentage':
        return typeof value === 'string' ? value : `${value}%`
      case 'currency':
        return typeof value === 'string' ? value : `$${value.toLocaleString()}`
      case 'value':
      default:
        return typeof value === 'string' ? value : value.toLocaleString()
    }
  }

  return (
    <span className={clsx('font-mono', className)}>
      {formatValue()}
    </span>
  )
}