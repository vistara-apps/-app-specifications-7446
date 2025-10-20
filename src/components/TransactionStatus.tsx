import React from 'react'
import { CheckCircle, Clock, XCircle, ExternalLink } from 'lucide-react'
import { Button } from './ui/Button'

interface TransactionStatusProps {
  variant: 'pending' | 'confirmed' | 'failed'
  txHash?: string
}

export function TransactionStatus({ variant, txHash }: TransactionStatusProps) {
  const config = {
    pending: {
      icon: Clock,
      title: 'Transaction Pending',
      description: 'Your transaction is being processed on Abstract...',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/20'
    },
    confirmed: {
      icon: CheckCircle,
      title: 'Transaction Confirmed',
      description: 'Your vault operation was successful!',
      color: 'text-success',
      bgColor: 'bg-success/10',
      borderColor: 'border-success/20'
    },
    failed: {
      icon: XCircle,
      title: 'Transaction Failed',
      description: 'Something went wrong. Please try again.',
      color: 'text-error',
      bgColor: 'bg-error/10',
      borderColor: 'border-error/20'
    }
  }

  const { icon: Icon, title, description, color, bgColor, borderColor } = config[variant]

  return (
    <div className={`${bgColor} ${borderColor} border rounded-md p-4 animate-fade-in`}>
      <div className="flex items-start space-x-3">
        <div className={`${color} ${variant === 'pending' ? 'animate-spin' : ''}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 space-y-2">
          <h4 className={`text-sm font-medium ${color}`}>{title}</h4>
          <p className="text-xs text-text-secondary">{description}</p>
          
          {variant === 'pending' && (
            <div className="flex items-center space-x-2 text-xs text-text-secondary">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span>Gasless transaction via Abstract Global Wallet</span>
            </div>
          )}
          
          {txHash && (
            <Button
              variant="ghost"
              size="sm"
              className="p-0 h-auto text-xs"
            >
              View on Explorer
              <ExternalLink className="w-3 h-3 ml-1" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}