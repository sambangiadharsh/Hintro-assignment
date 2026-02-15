import { createContext, useContext, useState, useEffect } from 'react'
import { isAuthenticated, saveAuth, clearAuth, getStoredEmail, getStoredRemember } from '../lib/storage'

const DEMO_EMAIL = 'intern@demo.com'
const DEMO_PASSWORD = 'intern123'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (isAuthenticated()) {
      const email = getStoredEmail()
      setUser({ email })
    }
    setReady(true)
  }, [])

  const login = (email, password, remember) => {
    if (email !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      return { success: false, error: 'Invalid email or password.' }
    }
    saveAuth(email, remember)
    setUser({ email })
    return { success: true }
  }

  const logout = () => {
    clearAuth()
    setUser(null)
  }

  const value = { user, ready, login, logout, getStoredRemember, getStoredEmail }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
