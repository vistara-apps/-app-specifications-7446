import React, { useState } from 'react'
import { TrendingUp, Shield, Zap, ArrowRight } from 'lucide-react'
import { useWallet } from '../providers/WalletProvider'
import { Button } from './ui/Button'
import { DepositModal } from './DepositModal'

export function HeroSection() {
  const { isConnected } = useWallet()
  const [showDepositModal, setShowDepositModal] = useState(false)

  const features = [
    {
      icon: TrendingUp,
      title: 'Automated Compounding',
      description: 'Self-compounding yields with veABX boosting'
    },
    {
      icon: Shield,
      title: 'Gasless Transactions',
      description: 'Zero gas fees via Abstract Global Wallet'
    },
    {
      icon: Zap,
      title: 'One-Click Optimization',
      description: 'Deploy complex DeFi strategies instantly'
    }
  ]

  return (
    <section className="text-center space-y-8 sm:space-y-12 py-8 sm:py-16">
      <div className="space-y-4 sm:space-y-6">
        <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-text-primary leading-tight">
          One-Click Vault Deposit
        </h1>
        <p className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed px-4">
          Effortless yield optimization for ETH/PENGU liquidity provision on AboreanFi. 
          Automated ABX farming, veABX boosting, and LP re-investing in a single transaction.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button
            size="lg"
            onClick={() => setShowDepositModal(true)}
            disabled={!isConnected}
            className="w-full sm:w-auto group"
          >
            <span>Start Earning</span>
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          
          <Button
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto"
          >
            Learn More
          </Button>
        </div>
        
        {!isConnected && (
          <p className="text-sm text-text-secondary mt-4">
            Connect your Abstract Global Wallet to get started
          </p>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-12 sm:mt-16">
        {features.map((feature, index) => (
          <div key={index} className="glass-card p-6 text-center animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-button">
              <feature.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">{feature.title}</h3>
            <p className="text-text-secondary text-sm">{feature.description}</p>
          </div>
        ))}
      </div>
      
      <DepositModal isOpen={showDepositModal} onClose={() => setShowDepositModal(false)} />
    </section>
  )
}