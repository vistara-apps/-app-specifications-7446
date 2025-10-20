import React from 'react'
import ReactDOM from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider } from 'wagmi'
import { createConfig, http } from '@wagmi/core'
import { abstractTestnet } from 'wagmi/chains'
import App from './App'
import './index.css'

// Configure Abstract Testnet
const config = createConfig({
  chains: [abstractTestnet],
  transports: {
    [abstractTestnet.id]: http('https://api.abs.xyz/v1'),
  },
})

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  },
})

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <WagmiProvider config={config}>
        <App />
      </WagmiProvider>
    </QueryClientProvider>
  </React.StrictMode>,
)