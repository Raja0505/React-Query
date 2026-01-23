import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from "react-router-dom"
import {QueryClient, QueryClientProvider} from '@tanstack/react-query'
import {ReactQueryDevtools} from '@tanstack/react-query-devtools'
import './index.css'
import App from './App.jsx'

const queryClient = new QueryClient({
  defaultOptions:{
    queries:{
      // gcTime (garbage collection time) defines how long unused query data stays in memory (here: 10 minutes)
      gcTime: 60 * 10 * 1000,
      // staleTime defines how long query data is considered fresh before being marked as stale (here: 1 minute)
      staleTime: 60 * 1000,
      retry: 3,
      retryOnMount: false,
      refetchOnReconnect: false,
    }
  }
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <QueryClientProvider client={queryClient}>
    <App />
    <ReactQueryDevtools/>
    </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>,
)
