import { createContext, useContext, useEffect, useState } from 'react'
import { useStored } from '../hooks/useStored'
const ThemeContext = createContext()
export const useTheme = () => useContext(ThemeContext)
export function ThemeProvider({ children }) {
  const [choice, setChoice] = useStored('theme', 'auto')
  const [system, setSystem] = useState(false)
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    function sync() {
      setSystem(media.matches)
    }
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])
  const dark = choice === 'auto' ? system : choice === 'dark'
  return (
    <ThemeContext.Provider
      value={{
        dark,
        toggleTheme: () => setChoice(dark ? 'light' : 'dark'),
        auto: () => setChoice('auto'),
      }}
    >
      <div className={dark ? 'site dark' : 'site'}>{children}</div>
    </ThemeContext.Provider>
  )
}
