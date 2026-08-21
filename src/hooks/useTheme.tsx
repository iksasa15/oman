/**
 * التحكم بالوضع الداكن / الفاتح (Charcoal 950 للاجتماعات المسائية)
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

type ThemeCtx = {
  dark: boolean
  setDark: (v: boolean) => void
  toggleDark: () => void
}

const ThemeContext = createContext<ThemeCtx | null>(null)

function readDark() {
  try {
    return localStorage.getItem('majan-dark') === '1'
  } catch {
    return false
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [dark, setDarkState] = useState(readDark)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('majan-dark', dark ? '1' : '0')
  }, [dark])

  const setDark = useCallback((v: boolean) => setDarkState(v), [])
  const toggleDark = useCallback(() => setDarkState((d) => !d), [])

  return (
    <ThemeContext.Provider value={{ dark, setDark, toggleDark }}>{children}</ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider')
  return ctx
}
