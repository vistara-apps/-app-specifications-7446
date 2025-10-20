import React from 'react'
import { Wallet, LogOut } from 'lucide-react'
import { useWallet } from '../providers/WalletProvider'
import { Button } from './ui/Button'

interface AbstractWalletProps {
  variant?: 'agw' | 'walletconnect'
}

export function AbstractWallet({ variant = 'agw' }: AbstractWalletProps) {
  const { isConnected, address, connect, disconnect, isConnecting } = useWallet()

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  if (isConnected && address) {
    return (
      <div className="flex items-center space-x-2 sm:space-x-3">
        <div className="glass-card px-3 py-2 sm:px-4 sm:py-2">
          <p className="text-xs sm:text-sm font-medium text-text-primary">
            {formatAddress(address)}
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={disconnect}
          className="p-2"
        >
          <LogOut className="w-4 h-4" />
        </Button>
      </div>
    )
  }

  return (
    <Button
      onClick={connect}
      disabled={isConnecting}
      className="flex items-center space-x-2"
    >
      <Wallet className="w-4 h-4" />
      <span className="hidden sm:inline">
        {isConnecting ? 'Connecting...' : 'Connect AGW'}
      </span>
      <span className="sm:hidden">
        {isConnecting ? '...' : 'Connect'}
      </span>
    </Button>
  )
}