import { useEffect, useState } from "react"
import { useLocation, Link } from "react-router-dom"
import { useAuth } from "../../store/AuthContext"

export default function ResetPassword() {
  const { resetPasswordWithToken } = useAuth()
  const loc = useLocation()
  const params = new URLSearchParams(loc.search)
  const token = params.get("token")

  const [status, setStatus] = useState("idle") // idle | ok | invalid | used | expired | error
  const [pwd, setPwd] = useState("")
  const [msg, setMsg] = useState("")

  useEffect(() => {
    if (!token) setStatus("invalid")
  }, [token])

  const submit = async (e) => {
    e.preventDefault()
    setMsg("")
    try {
      await resetPasswordWithToken(token, pwd)
      setStatus("ok")
      setMsg("Contraseña actualizada correctamente. Ya puedes iniciar sesión.")
    } catch (err) {
      const reason = String(err.message || err)
      if (["invalid", "used", "expired"].includes(reason)) setStatus(reason)
      else setStatus("error")
    }
  }

  if (!token) {
    return (
      <div className="p-8 text-gray-300 text-center">
        <h1 className="text-2xl font-bold text-fuchsia-400 mb-2">Enlace inválido</h1>
        <p>Solicita nuevamente la recuperación de contraseña.</p>
      </div>
    )
  }

  if (status === "ok") {
    return (
      <div className="p-8 text-gray-300 text-center">
        <h1 className="text-2xl font-bold text-fuchsia-400 mb-2">¡Listo!</h1>
        <p className="mb-4">{msg}</p>
        <Link className="px-4 py-2 rounded bg-fuchsia-500 text-white" to="/auth/login">
          Iniciar sesión
        </Link>
      </div>
    )
  }

  if (["invalid", "used", "expired"].includes(status)) {
    const map = {
      invalid: "El enlace no es válido.",
      used: "Este enlace ya fue usado.",
      expired: "El enlace expiró.",
    }
    return (
      <div className="p-8 text-gray-300 text-center">
        <h1 className="text-2xl font-bold text-fuchsia-400 mb-2">No se puede continuar</h1>
        <p className="mb-4">{map[status]}</p>
        <Link className="px-4 py-2 rounded bg-fuchsia-500 text-white" to="/auth/forgot">
          Solicitar de nuevo
        </Link>
      </div>
    )
  }

  return (
    <div className="p-8 text-gray-300 max-w-md mx-auto">
      <h1 className="text-2xl font-bold text-fuchsia-400 mb-4 text-center">
        Restablecer contraseña
      </h1>
      <form onSubmit={submit} className="space-y-4">
        <input
          type="password"
          required
          minLength={6}
          className="w-full px-3 py-2 rounded bg-[#0B0B14] border border-fuchsia-500/30"
          placeholder="Nueva contraseña"
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
        />
        <button className="w-full px-4 py-2 rounded bg-fuchsia-500 text-white">
          Guardar nueva contraseña
        </button>
      </form>
    </div>
  )
}
