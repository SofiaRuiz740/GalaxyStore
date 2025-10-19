import { useState } from "react";
import { useAuth } from "../../store/AuthContext";

export default function ForgotPassword() {
  const { recoverPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const msg =
        (await recoverPassword(email)) ||
        "Si el correo existe, te enviaremos un enlace para restablecer tu contraseña.";
      setMessage(msg);
    } catch (err) {
      console.error(err);
      setError("Ocurrió un error al solicitar la recuperación. Inténtalo más tarde.");
    }
  };

  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-gray-200">
      <div className="max-w-md w-full bg-[#11122b]/90 p-10 rounded-2xl border border-fuchsia-600/40 shadow-[0_0_25px_rgba(255,0,255,0.15)] transition-all duration-300">
        <h1 className="text-3xl font-extrabold text-fuchsia-400 mb-6 text-center drop-shadow-[0_0_5px_rgba(255,0,255,0.5)]">
          Recuperar contraseña
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <input
              type="email"
              placeholder="Tu correo electrónico"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full p-3 rounded-lg bg-[#1a1b3a] text-gray-200 border border-fuchsia-700/40 focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-600/30 outline-none transition-all"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-fuchsia-600 via-purple-600 to-pink-600 hover:from-fuchsia-500 hover:via-purple-500 hover:to-pink-500 font-semibold text-white tracking-wide shadow-[0_0_15px_rgba(255,0,255,0.3)] transition-all duration-300"
          >
            Enviar enlace
          </button>
        </form>

        {/* Mensajes de estado */}
        {message && (
          <p className="mt-5 text-center text-emerald-400 text-sm animate-pulse">
            {message}
          </p>
        )}
        {error && (
          <p className="mt-5 text-center text-red-400 text-sm animate-pulse">
            {error}
          </p>
        )}

        <div className="text-center mt-6">
          <p className="text-xs text-gray-400">
            Revisa tu bandeja de entrada o spam si no ves el mensaje en unos minutos.
          </p>
        </div>
      </div>
    </section>
  );
}
