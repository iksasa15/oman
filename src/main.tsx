import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { SkillsDataProvider } from './lib/useSkillsData.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <SkillsDataProvider>
        <App />
      </SkillsDataProvider>
    </BrowserRouter>
  </StrictMode>,
)
