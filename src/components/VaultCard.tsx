import React, { useState } from 'react'
import { TrendingUp, Shield, Zap, Info } from 'lucide-react'
import { Button } from './ui/Button'
import { DataDisplay } from './ui/DataDisplay'
import { DepositModal } from './DepositModal'
import { WithdrawModal } from './WithdrawModal'
import { useWallet } from '../providers/WalletProvider'

interface VaultCardProps {
  variant?: 'default' | 'compact'
}

export function VaultCard({ variant = 'default' }: VaultCardProps) {
  const [showDepositModal, setShowDepositModal] = useState(false)
  const [showWithdrawModal, setShowWithdrawModal] = useState(false)
  const { isConnected } = useWallet()

  // Mock data - in real app would come from blockchain/API
  const vaultData = {
    name: 'ETH/PENGU LP',
    description: 'Automated yield optimization with veABX boosting',
    apy: '24.7%',
    tvl: '$847,392',
    userDeposit: '$1,250.00',
    userShares: '0.15%',
    rewards: '$23.45',
    isStaked: isConnected, // Mock: user has position if connected
  }

  const features = [
    { icon: TrendingUp, text: 'Auto-compounding ABX rewards' },
    { icon: Shield, text: 'veABX boost optimization' },
    { icon: Zap, text: 'Gasless transactions via AGW' },
  ]

  return (
    <div className="glass-card p-6 space-y-6 hover:shadow-lg transition-all duration-300 animate-slide-up">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-xl font-bold text-text-primary mb-1">{vaultData.name}</h3>
          <p className="text-text-secondary text-sm">{vaultData.description}</p>
        </div>
        <div className="flex items-center space-x-1 text-text-secondary">
          <Info className="w-4 h-4" />
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <p className="text-xs text-text-secondary uppercase tracking-wide">APY</p>
          <DataDisplay value={vaultData.apy} variant="percentage" className="text-2xl font-bold text-accent" />
        </div>
        <div className="space-y-1">
          <p className="text-xs text-text-secondary uppercase tracking-wide">TVL</p>
          <DataDisplay value={vaultData.tvl} variant="currency" className="text-2xl font-bold text-text-primary" />
        </div>
      </div>

      {/* User Position (if connected and has deposit) */}
      {isConnected && vaultData.isStaked && (
        <div className="bg-primary/5 border border-primary/20 rounded-md p-4 space-y-3">
          <h4 className="text-sm font-medium text-primary">Your Position</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-text-secondary">Deposited</p>
              <DataDisplay value={vaultData.userDeposit} variant="currency" className="font-semibold text-text-primary" />
            </div>
            <div>
              <p className="text-text-secondary">Pending Rewards</p>
              <DataDisplay value={vaultData.rewards} variant="currency" className="font-semibold text-success" />
            </div>
          </div>
        </div>
      )}

      {/* Features */}
      <div className="space-y-2">
        {features.map((feature, index) => (
          <div key={index} className="flex items-center space-x-2 text-sm text-text-secondary">
            <feature.icon className="w-4 h-4 text-primary" />
            <span>{feature.text}</span>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex space-x-3">
        {isConnected && vaultData.isStaked ? (
          <>
            <Button
              onClick={() => setShowDepositModal(true)}
              className="flex-1"
            >
              Add More
            </Button>
            <Button
              variant="secondary"
              onClick={() => setShowWithdrawModal(true)}
              className="flex-1"
            >
              Withdraw
            </Button>
          </>
        ) : (
          <Button
            onClick={() => setShowDepositModal(true)}
            disabled={!isConnected}
            className="w-full"
          >
            {isConnected ? 'Deposit' : 'Connect Wallet to Deposit'}
          </Button>
        )}
      </div>

      {/* Modals */}
      <DepositModal isOpen={showDepositModal} onClose={() => setShowDepositModal(false)} />
      <WithdrawModal isOpen={showWithdrawModal} onClose={() => setShowWithdrawModal(false)} />
    </div>
  )
}