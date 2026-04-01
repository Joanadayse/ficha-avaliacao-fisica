import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { AvaliacaoProvider } from './context/AvaliacaoContext.tsx'
import { App } from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AvaliacaoProvider>
<App />
    </AvaliacaoProvider>
    
  </StrictMode>,
)
