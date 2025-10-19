import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { USERS } from "../data/users" // usuarios simulados

// 🔹 Configuración localStorage
const USER_KEY = "gs_user"
const TOKEN_KEY = "gs_token"
const USERS_KEY = "gs_users"
const PW_RESET_KEY = "gs_pw_reset_tokens" // tokens de reset simulados
const EMAIL_LOG_KEY = "gs_email_log" // para ver “envíos” en dev

const AuthContext = createContext(null)

// ======================================================
// 🔹 Helpers para simulación de recuperación de contraseña
// ======================================================
function generateToken() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

async function sendResetEmailSimulator(toEmail, link) {
  console.info("[SIMULATOR] Enviando reset a:", toEmail, "→", link)
  const history = JSON.parse(localStorage.getItem(EMAIL_LOG_KEY) || "[]")
  history.push({ to: toEmail, link, at: new Date().toISOString() })
  localStorage.setItem(EMAIL_LOG_KEY, JSON.stringify(history))
}

function validateResetToken(providedToken) {
  const map = JSON.parse(localStorage.getItem(PW_RESET_KEY) || "{}")
  const r = map[providedToken]
  if (!r) return { ok: false, reason: "invalid" }
  if (r.used) return { ok: false, reason: "used" }
  if (Date.now() > r.expiresAt) return { ok: false, reason: "expired" }
  return { ok: true, email: r.email }
}

function consumeResetToken(providedToken) {
  const map = JSON.parse(localStorage.getItem(PW_RESET_KEY) || "{}")
  if (map[providedToken]) {
    map[providedToken].used = true
    localStorage.setItem(PW_RESET_KEY, JSON.stringify(map))
  }
}

// ======================================================
// 🔹 Provider principal
// ======================================================
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)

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

  // ======================================================
  // 🔹 Iniciar sesión (simulada)
  // ======================================================
  const login = async ({ email, password }) => {
    const existingUser = USERS.find(
      (u) => u.email === email && u.password === password
    )
    if (!existingUser) throw new Error("Correo o contraseña incorrectos")

    const fakeToken = "demo-token-" + existingUser.id
    localStorage.setItem(USER_KEY, JSON.stringify(existingUser))
    localStorage.setItem(TOKEN_KEY, fakeToken)
    setUser(existingUser)
    setToken(fakeToken)

    return true
  }

  // ======================================================
  // 🔹 Registro (simulado)
  // ======================================================
  const register = async ({ name, email, password }) => {
    const exists = USERS.find((u) => u.email === email)
    if (exists) throw new Error("El correo ya está registrado")

    const newUser = {
      id: "u" + (USERS.length + 1),
      name: name || email.split("@")[0],
      email,
      password,
      library: [],
    }

    USERS.push(newUser)
    const fakeToken = "demo-token-" + newUser.id

    localStorage.setItem(USER_KEY, JSON.stringify(newUser))
    localStorage.setItem(TOKEN_KEY, fakeToken)

    // opcional: guardar lista completa en localStorage
    localStorage.setItem(USERS_KEY, JSON.stringify(USERS))

    setUser(newUser)
    setToken(fakeToken)
    return true
  }

  // ======================================================
  // 🔹 Recuperar contraseña (mejorada con token)
  // ======================================================
  const recoverPassword = async (email) => {
    try {
      // siempre generamos token para no revelar existencia
      const token = generateToken()
      const expiresAt = Date.now() + 15 * 60 * 1000 // 15 minutos
      const map = JSON.parse(localStorage.getItem(PW_RESET_KEY) || "{}")
      map[token] = { email: (email || "").toLowerCase(), expiresAt, used: false }
      localStorage.setItem(PW_RESET_KEY, JSON.stringify(map))

      const link = `${window.location.origin}/auth/reset?token=${token}`
      await sendResetEmailSimulator(email, link)

      console.info("[AUTH] Password reset solicitado para:", email)
      return "Si el correo existe, te enviaremos un enlace para restablecer tu contraseña."
    } catch (err) {
      console.error("recoverPassword error", err)
      throw new Error("Ocurrió un error. Inténtalo más tarde.")
    }
  }

  // ======================================================
  // 🔹 Reset contraseña con token (simulada)
  // ======================================================
  const resetPasswordWithToken = async (token, newPassword) => {
    const v = validateResetToken(token)
    if (!v.ok) throw new Error(v.reason) // invalid / used / expired

    const email = v.email || ""
    const localUsers = JSON.parse(localStorage.getItem(USERS_KEY) || "[]")
    const idx = localUsers.findIndex(
      (u) => (u.email || "").toLowerCase() === email.toLowerCase()
    )

    if (idx >= 0) {
      localUsers[idx].password = newPassword // solo demo
      localStorage.setItem(USERS_KEY, JSON.stringify(localUsers))
      console.info("[AUTH] Password reseteada para:", email)
    }

    consumeResetToken(token)
    return true
  }

  // ======================================================
  // 🔹 Cerrar sesión
  // ======================================================
  const logout = () => {
    localStorage.removeItem(USER_KEY)
    localStorage.removeItem(TOKEN_KEY)
    setUser(null)
    setToken(null)
  }

  // ======================================================
  // 🔹 Valor del contexto
  // ======================================================
  const value = useMemo(
    () => ({
      user,
      token,
      isLoggedIn,
      login,
      register,
      recoverPassword,
      resetPasswordWithToken,
      logout,
    }),
    [user, token, isLoggedIn]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// ======================================================
// 🔹 Hook para usar el contexto
// ======================================================
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth debe usarse dentro de <AuthProvider>")
  return ctx
}
