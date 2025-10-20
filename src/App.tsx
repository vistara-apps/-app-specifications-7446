import React from 'react'
import { WalletProvider } from './providers/WalletProvider'
import { AppShell } from './components/AppShell'
import { Dashboard } from './components/Dashboard'

function App() {
  return (
    <WalletProvider>
      <AppShell>
        <Dashboard />
      </AppShell>
    </WalletProvider>
  )
}

export default App