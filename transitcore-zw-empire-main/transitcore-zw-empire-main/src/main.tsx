import React from 'react'
import ReactDOM from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BlinkUIProvider, Toaster } from '@blinkdotnew/ui'
import { BlinkProvider, BlinkAuthProvider } from '@blinkdotnew/react'
import { getProjectId } from './lib/blink'
import App from './App'
import './index.css'

const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BlinkProvider projectId={getProjectId()}>
        <BlinkUIProvider theme="midnight" darkMode="system">
          <BlinkAuthProvider>
            <Toaster position="top-right" />
            <App />
          </BlinkAuthProvider>
        </BlinkUIProvider>
      </BlinkProvider>
    </QueryClientProvider>
  </React.StrictMode>,
)
