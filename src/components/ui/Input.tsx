import React, { InputHTMLAttributes } from 'react'
import { clsx } from 'clsx'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  variant?: 'text' | 'number' | 'currency'
}

export function Input({ variant = 'text', className, ...props }: InputProps) {
  const baseClasses = 'w-full bg-surface border border-text-secondary/20 focus:border-primary text-text-primary placeholder:text-text-secondary rounded-md px-4 py-3 transition-colors duration-200 focus:outline-none focus:ring-1 focus:ring-primary/30'
  
  return (
    <input
      className={clsx(baseClasses, className)}
      {...props}
    />
  )
}