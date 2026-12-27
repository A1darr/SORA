import { createContext, useContext, useEffect, useState } from 'react'
const AuthContext = createContext()
export const useAuth = () => useContext(AuthContext)
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    setUser(JSON.parse(sessionStorage.soraUser || localStorage.soraUser || 'null'))
    setReady(true)
  }, [])
  function logout() {
    sessionStorage.removeItem('soraUser')
    localStorage.removeItem('soraUser')
    setUser(null)
  }
  function login(profile, remember = false) {
    logout()
    const storage = remember ? localStorage : sessionStorage
    storage.soraUser = JSON.stringify(profile)
    setUser(profile)
  }
  return (
    <AuthContext.Provider value={{ user, ready, login, logout }}>{children}</AuthContext.Provider>
  )
}
