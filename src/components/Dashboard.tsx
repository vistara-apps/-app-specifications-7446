import React from 'react'
import { useWallet } from '../providers/WalletProvider'
import { VaultCard } from './VaultCard'
import { HeroSection } from './HeroSection'
import { StatsOverview } from './StatsOverview'

export function Dashboard() {
  const { isConnected } = useWallet()

  return (
    <div className="space-y-8 sm:space-y-12">
      <HeroSection />
      
      {isConnected && <StatsOverview />}
      
      <section className="space-y-6">
        <div className="text-center sm:text-left">
          <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">
            Available Vaults
          </h2>
          <p className="text-text-secondary">
            Choose from our optimized yield strategies
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <VaultCard />
        </div>
      </section>
    </div>
  )
}