import { createContext, useContext, useEffect, useMemo, useState } from "react"

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)

  const USER_KEY = "gs_user"
  const TOKEN_KEY = "gs_token"

  useEffect(() => {
    try {
      const u = localStorage.getItem(USER_KEY)
      const t = localStorage.getItem(TOKEN_KEY)
      if (u && t) {
        setUser(JSON.parse(u))
        setToken(t)
      }
    } catch (_) {}
  }, [])

  const isLoggedIn = !!user && !!token

  const login = async ({ email, password }) => {
    const fakeUser = { id: "u1", email, name: email.split("@")[0] }
    const fakeToken = "demo-token"
    localStorage.setItem(USER_KEY, JSON.stringify(fakeUser))
    localStorage.setItem(TOKEN_KEY, fakeToken)
    setUser(fakeUser)
    setToken(fakeToken)
    return true
  }

  const register = async ({ name, email, password }) => {
    const fakeUser = { id: "u1", email, name: name || email.split("@")[0] }
    const fakeToken = "demo-token"
    localStorage.setItem(USER_KEY, JSON.stringify(fakeUser))
    localStorage.setItem(TOKEN_KEY, fakeToken)
    setUser(fakeUser)
    setToken(fakeToken)
    return true
  }

  const logout = () => {
    localStorage.removeItem(USER_KEY)
    localStorage.removeItem(TOKEN_KEY)
    setUser(null)
    setToken(null)
  }

  const value = useMemo(
    () => ({ user, token, isLoggedIn, login, register, logout }),
    [user, token, isLoggedIn]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>")
  return ctx
}
