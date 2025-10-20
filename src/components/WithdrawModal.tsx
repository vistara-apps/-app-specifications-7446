import React, { useState } from 'react'
import { X, ArrowRight } from 'lucide-react'
import { Button } from './ui/Button'
import { Input } from './ui/Input'
import { TransactionStatus } from './TransactionStatus'

interface WithdrawModalProps {
  isOpen: boolean
  onClose: () => void
}

export function WithdrawModal({ isOpen, onClose }: WithdrawModalProps) {
  const [withdrawAmount, setWithdrawAmount] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [txStatus, setTxStatus] = useState<'pending' | 'confirmed' | 'failed' | null>(null)

  const userPosition = {
    lpTokens: '1.247',
    value: '$1,250.00',
    rewards: '$23.45'
  }

  const handleWithdraw = async () => {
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
        setWithdrawAmount('')
      }, 2000)
    }, 3000)
  }

  const isValidWithdraw = withdrawAmount && parseFloat(withdrawAmount) > 0

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="glass-card max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-text-secondary/10">
          <h2 className="text-xl font-bold text-text-primary">Withdraw from Vault</h2>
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
              {/* Current Position */}
              <div className="bg-surface/50 rounded-md p-4 space-y-3">
                <h4 className="text-sm font-medium text-text-primary">Your Position</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-text-secondary">LP Tokens</p>
                    <p className="font-semibold text-text-primary">{userPosition.lpTokens}</p>
                  </div>
                  <div>
                    <p className="text-text-secondary">Total Value</p>
                    <p className="font-semibold text-text-primary">{userPosition.value}</p>
                  </div>
                </div>
                <div>
                  <p className="text-text-secondary text-sm">Pending Rewards</p>
                  <p className="font-semibold text-success">{userPosition.rewards}</p>
                </div>
              </div>

              {/* Withdrawal Amount */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-text-primary">Withdrawal Amount (%)</label>
                  <div className="flex space-x-2">
                    {['25%', '50%', '75%', '100%'].map((percentage) => (
                      <button
                        key={percentage}
                        onClick={() => setWithdrawAmount(percentage.replace('%', ''))}
                        className="text-xs px-2 py-1 rounded bg-surface hover:bg-primary/20 text-text-secondary hover:text-primary transition-colors"
                      >
                        {percentage}
                      </button>
                    ))}
                  </div>
                </div>
                <Input
                  type="number"
                  placeholder="0"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  min="0"
                  max="100"
                />
                <p className="text-xs text-text-secondary">Enter percentage of position to withdraw</p>
              </div>

              {/* Withdrawal Preview */}
              {withdrawAmount && (
                <div className="bg-surface/50 rounded-md p-4 space-y-2">
                  <h4 className="text-sm font-medium text-text-primary">Withdrawal Preview</h4>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">LP tokens to withdraw</span>
                    <span className="text-text-primary">
                      {(parseFloat(userPosition.lpTokens) * parseFloat(withdrawAmount) / 100).toFixed(3)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Estimated ETH</span>
                    <span className="text-text-primary">~0.65 ETH</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Estimated PENGU</span>
                    <span className="text-text-primary">~23,456 PENGU</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Rewards to claim</span>
                    <span className="text-success">
                      ${(parseFloat(userPosition.rewards.replace('$', '')) * parseFloat(withdrawAmount) / 100).toFixed(2)}
                    </span>
                  </div>
                </div>
              )}

              {/* Warning */}
              <div className="bg-error/5 border border-error/20 rounded-md p-4">
                <h4 className="text-sm font-medium text-error mb-2">Important</h4>
                <ul className="text-xs text-text-secondary space-y-1">
                  <li>• Withdrawing will unstake your LP tokens</li>
                  <li>• veABX boosts are forfeited on withdrawal</li>
                  <li>• Consider partial withdrawal to maintain boost</li>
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
              onClick={handleWithdraw}
              disabled={!isValidWithdraw || isLoading}
              className="flex-1"
            >
              {isLoading ? 'Processing...' : 'Withdraw'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}