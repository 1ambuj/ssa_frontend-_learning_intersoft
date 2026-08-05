import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getMeRequest, loginRequest, logoutRequest } from '../services/authService'

const AuthContext = createContext(null)
const TOKEN_KEY = 'ssa_lms_token'

function getInitials(email = '') {
  const name = email.split('@')[0] || 'U'
  return name.slice(0, 2).toUpperCase()
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY))
  const [user, setUser] = useState(null)
  const [bootstrapping, setBootstrapping] = useState(Boolean(localStorage.getItem(TOKEN_KEY)))
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let active = true

    async function bootstrap() {
      if (!token) {
        setUser(null)
        setBootstrapping(false)
        return
      }

      try {
        const response = await getMeRequest(token)
        if (!active) return

        setUser({
          ...response.data,
          initials: getInitials(response.data.email),
          name: response.data.email?.split('@')[0] || 'User',
          notificationCount: 0,
        })
      } catch {
        if (!active) return
        localStorage.removeItem(TOKEN_KEY)
        setToken(null)
        setUser(null)
      } finally {
        if (active) setBootstrapping(false)
      }
    }

    bootstrap()

    return () => {
      active = false
    }
  }, [token])

  const login = async (email, password) => {
    setLoading(true)
    try {
      const response = await loginRequest(email, password)
      const nextToken = response.data.token

      localStorage.setItem(TOKEN_KEY, nextToken)
      setToken(nextToken)

      setUser({
        employeeId: response.data.employeeId,
        email: response.data.email,
        role: response.data.role,
        lastLogin: new Date().toISOString(),
        initials: getInitials(response.data.email),
        name: response.data.email?.split('@')[0] || 'User',
        notificationCount: 0,
      })

      return response.data
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    try {
      if (token) {
        await logoutRequest(token)
      }
    } catch {
      // Ignore logout API errors; clear local session anyway.
    } finally {
      localStorage.removeItem(TOKEN_KEY)
      setToken(null)
      setUser(null)
    }
  }

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token && user),
      bootstrapping,
      loading,
      login,
      logout,
    }),
    [token, user, bootstrapping, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }

  return context
}
