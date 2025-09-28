import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", pass: "" })
  const [bgIndex, setBgIndex] = useState(0)

  const videos = [
    "/videos/video1.mp4",
    "/videos/video2.mp4",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex(Math.floor(Math.random() * videos.length))
    }, 20000)
    return () => clearInterval(interval)
  }, [])

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden -mx-4 -my-20">
      {/* Fondo de video */}
      <video
        key={bgIndex}
        src={videos[bgIndex]}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/10"></div>

      {/* Tarjeta registro */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md bg-[#0B0B14]/70 border border-fuchsia-500/40 rounded-2xl p-8 shadow-xl backdrop-blur-xl"
      >
        <h2 className="text-3xl font-luckiest text-center mb-6 bg-gradient-to-r from-pink-500 via-purple-600 to-blue-500 bg-clip-text text-transparent drop-shadow-lg">
          Crear cuenta
        </h2>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-300">Nombre</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={onChange}
              placeholder="Tu nombre"
              className="w-full bg-gray-900/60 rounded-lg px-4 py-2 border border-white/20 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
            />
          </div>

          <div>
            <label className="text-sm text-gray-300">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              placeholder="tuemail@ejemplo.com"
              className="w-full bg-gray-900/60 rounded-lg px-4 py-2 border border-white/20 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
            />
          </div>

          <div>
            <label className="text-sm text-gray-300">Contraseña</label>
            <input
              type="password"
              name="pass"
              value={form.pass}
              onChange={onChange}
              placeholder="********"
              className="w-full bg-gray-900/60 rounded-lg px-4 py-2 border border-white/20 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full px-5 py-2 rounded-xl bg-gradient-to-r from-pink-500 via-purple-600 to-blue-500 font-bold text-white shadow-md hover:shadow-lg transition"
          >
            Registrarme
          </motion.button>

          <p className="text-sm text-gray-300 text-center">
            ¿Ya tienes cuenta?{" "}
            <Link
              to="/login"
              className="text-fuchsia-400 hover:underline hover:brightness-125"
            >
              Inicia sesión
            </Link>
          </p>
        </div>
      </motion.div>
    </section>
  )
}
