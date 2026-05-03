import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import TasteCaseApp from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TasteCaseApp />
  </StrictMode>,
)
