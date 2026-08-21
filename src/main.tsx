import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { SkillsDataProvider } from './lib/useSkillsData.tsx'
import { UiProvider } from './lib/ui.tsx'
import { ThemeProvider } from './hooks/useTheme.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <UiProvider>
          <SkillsDataProvider>
            <App />
          </SkillsDataProvider>
        </UiProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
