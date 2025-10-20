import React from 'react'
import { Wallet, TrendingUp } from 'lucide-react'
import { AbstractWallet } from './AbstractWallet'

export function Header() {
  return (
    <header className="border-b border-text-secondary/10 bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-button">
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-text-primary">AboreanFi</h1>
              <p className="text-xs sm:text-sm text-text-secondary hidden sm:block">Yield Vaults</p>
            </div>
          </div>
          
          <AbstractWallet />
        </div>
      </div>
    </header>
  )
}