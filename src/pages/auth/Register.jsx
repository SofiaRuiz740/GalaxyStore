import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaFacebookF, FaApple, FaDiscord } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useAuth } from "../../store/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", pass: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [bgIndex, setBgIndex] = useState(0);

  const videos = ["/videos/video1.mp4", "/videos/video2.mp4"];

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex(Math.floor(Math.random() * videos.length));
    }, 20000);
    return () => clearInterval(interval);
  }, []);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register({
        name: form.name,
        email: form.email,
        password: form.pass,
      });
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-12">
      {/* 🎬 Fondo de video */}
      <video
        key={bgIndex}
        src={videos[bgIndex]}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

      {/* 🧩 Tarjeta de registro */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md bg-[#0B0B14]/80 border border-fuchsia-500/30 rounded-2xl p-8 shadow-2xl backdrop-blur-xl"
      >
        <h2 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-pink-500 via-purple-600 to-blue-500 bg-clip-text text-transparent">
          Crear cuenta
        </h2>

        {/* 🌐 Redes sociales arriba */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            className="w-12 h-12 rounded-lg bg-[#1877F2] flex items-center justify-center hover:brightness-110 transition"
            aria-label="Facebook"
          >
            <FaFacebookF className="text-white text-xl" />
          </button>
          <button
            className="w-12 h-12 rounded-lg bg-white flex items-center justify-center hover:bg-gray-100 transition"
            aria-label="Google"
          >
            <FcGoogle className="text-2xl" />
          </button>
          <button
            className="w-12 h-12 rounded-lg bg-black flex items-center justify-center hover:brightness-125 transition"
            aria-label="Apple"
          >
            <FaApple className="text-white text-2xl" />
          </button>
          <button
            className="w-12 h-12 rounded-lg bg-[#5865F2] flex items-center justify-center hover:brightness-110 transition"
            aria-label="Discord"
          >
            <FaDiscord className="text-white text-2xl" />
          </button>
        </div>

        {/* Separador */}
        <div className="relative flex items-center justify-center mb-6">
          <span className="h-px w-full bg-white/10" />
          <span className="absolute px-3 bg-[#0B0B14]/80 text-gray-400 text-sm">o</span>
        </div>

        {/* 🧾 Formulario */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-gray-300">Nombre</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={onChange}
              placeholder="Tu nombre"
              required
              className="w-full bg-gray-900/60 rounded-lg px-4 py-3 border border-white/20 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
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
              required
              className="w-full bg-gray-900/60 rounded-lg px-4 py-3 border border-white/20 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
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
              required
              className="w-full bg-gray-900/60 rounded-lg px-4 py-3 border border-white/20 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* ⚠️ Mensaje de error */}
          {error && (
            <p className="text-red-400 text-sm text-center">{error}</p>
          )}

          {/* Botón de registro */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-pink-500 via-purple-600 to-blue-500 font-semibold text-white shadow-md hover:shadow-lg transition disabled:opacity-50"
          >
            {loading ? "Creando cuenta..." : "Registrarme"}
          </motion.button>

          <p className="text-sm text-gray-300 text-center mt-3">
            ¿Ya tienes cuenta?{" "}
            <Link
              to="/iniciar-sesion"
              className="text-fuchsia-400 hover:underline hover:brightness-125"
            >
              Inicia sesión
            </Link>
          </p>
        </form>
      </motion.div>
    </section>
  );
}
