import React, { ReactNode } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'

interface AppShellProps {
  children: ReactNode
  variant?: 'default' | 'minimal'
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-bg via-bg to-surface/20">
      <Header />
      <main className="container mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8">
        {children}
      </main>
      {variant === 'default' && <Footer />}
    </div>
  )
}