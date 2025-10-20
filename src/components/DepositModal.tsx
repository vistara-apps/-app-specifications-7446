import React, { useState } from 'react'
import { X, ArrowDown, Settings } from 'lucide-react'
import { Button } from './ui/Button'
import { Input } from './ui/Input'
import { TransactionStatus } from './TransactionStatus'

interface DepositModalProps {
  isOpen: boolean
  onClose: () => void
}

export function DepositModal({ isOpen, onClose }: DepositModalProps) {
  const [ethAmount, setEthAmount] = useState('')
  const [penguAmount, setPenguAmount] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [txStatus, setTxStatus] = useState<'pending' | 'confirmed' | 'failed' | null>(null)

  const handleDeposit = async () => {
    setIsLoading(true)
    setTxStatus('pending')
    
    // Simulate transaction
    setTimeout(() => {
      setTxStatus('confirmed')
      setIsLoading(false)
      
      // Auto-close after success
      setTimeout(() => {
        onClose()
        setTxStatus(null)
        setEthAmount('')
        setPenguAmount('')
      }, 2000)
    }, 3000)
  }

  const isValidDeposit = ethAmount && penguAmount && parseFloat(ethAmount) > 0 && parseFloat(penguAmount) > 0

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="glass-card max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-text-secondary/10">
          <h2 className="text-xl font-bold text-text-primary">Deposit to Vault</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-text-secondary/10 rounded-md transition-colors"
          >
            <X className="w-5 h-5 text-text-secondary" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Transaction Status */}
          {txStatus && (
            <TransactionStatus variant={txStatus} />
          )}

          {!txStatus && (
            <>
              {/* ETH Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-text-primary">ETH Amount</label>
                  <button className="text-xs text-primary hover:text-accent">MAX</button>
                </div>
                <div className="relative">
                  <Input
                    type="number"
                    placeholder="0.0"
                    value={ethAmount}
                    onChange={(e) => setEthAmount(e.target.value)}
                    className="pr-16"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center space-x-2">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-blue-400 to-purple-500"></div>
                    <span className="text-sm font-medium text-text-primary">ETH</span>
                  </div>
                </div>
                <p className="text-xs text-text-secondary">Balance: 2.45 ETH</p>
              </div>

              {/* Arrow */}
              <div className="flex justify-center">
                <div className="w-8 h-8 rounded-full bg-surface border border-text-secondary/20 flex items-center justify-center">
                  <ArrowDown className="w-4 h-4 text-text-secondary" />
                </div>
              </div>

              {/* PENGU Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-text-primary">PENGU Amount</label>
                  <button className="text-xs text-primary hover:text-accent">MAX</button>
                </div>
                <div className="relative">
                  <Input
                    type="number"
                    placeholder="0.0"
                    value={penguAmount}
                    onChange={(e) => setPenguAmount(e.target.value)}
                    className="pr-20"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center space-x-2">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-orange-400 to-red-500"></div>
                    <span className="text-sm font-medium text-text-primary">PENGU</span>
                  </div>
                </div>
                <p className="text-xs text-text-secondary">Balance: 45,234 PENGU</p>
              </div>

              {/* Summary */}
              <div className="bg-surface/50 rounded-md p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Estimated LP tokens</span>
                  <span className="text-text-primary">~1.247 LP</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Your vault share</span>
                  <span className="text-text-primary">~0.15%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Current APY</span>
                  <span className="text-success font-medium">24.7%</span>
                </div>
              </div>

              {/* Strategy Info */}
              <div className="bg-primary/5 border border-primary/20 rounded-md p-4">
                <h4 className="text-sm font-medium text-primary mb-2">Strategy Overview</h4>
                <ul className="text-xs text-text-secondary space-y-1">
                  <li>• Add liquidity to ETH/PENGU pool</li>
                  <li>• Stake LP tokens for ABX rewards</li>
                  <li>• Lock 50% ABX as veABX for boost</li>
                  <li>• Reinvest remaining ABX automatically</li>
                </ul>
              </div>
            </>
          )}

          {/* Actions */}
          <div className="flex space-x-3">
            <Button
              variant="secondary"
              onClick={onClose}
              className="flex-1"
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              onClick={handleDeposit}
              disabled={!isValidDeposit || isLoading}
              className="flex-1"
            >
              {isLoading ? 'Processing...' : 'Deposit & Optimize'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}