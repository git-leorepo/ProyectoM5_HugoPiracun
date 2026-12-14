import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.tsx'
import { CartProvider } from './context/cart/CartProvider.tsx'
import { BrowserRouter } from 'react-router-dom'
import { AppProviders } from './context/AppProviders.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <App />
    </AppProviders>                
  </StrictMode>,
)
