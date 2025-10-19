import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaDiscord } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative text-gray-300 pt-12 mt-20 overflow-hidden border-t border-fuchsia-500/20 font-exo">
      {/* 🌌 Fondo animado galáctico */}
      <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 via-purple-600 to-blue-600 animate-gradient"></div>

      {/* Overlay oscuro para contraste */}
      <div className="absolute inset-0 bg-[#050516]/90 backdrop-blur-[2px]"></div>

      {/* 🧩 Contenido principal */}
      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 z-10">
        {/* 🪐 Marca */}
        <div className="pr-6">
          <div className="flex items-center gap-3 mb-4">
            <img
              src="/src/assets/logo.svg"
              alt="GalaxyStore Logo"
              className="h-15 w-auto drop-shadow-[0_0_12px_rgba(236,72,153,0.8)]"
            />
            <span
              className="text-3xl tracking-wider bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(139,92,246,0.8)]"
              style={{
                fontFamily: "'Metal Mania', cursive",
                letterSpacing: "2px",
              }}
            >
              GalaxyStore
            </span>
          </div>
          <p className="text-sm text-gray-300 leading-relaxed max-w-sm">
            Vive la experiencia gamer definitiva: catálogos épicos, ofertas exclusivas
            y tu biblioteca digital en un solo lugar.
          </p>
        </div>

        {/* 🎮 Explorar */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3 tracking-wide">Explorar</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-fuchsia-400 transition-colors">Inicio</Link></li>
            <li><Link to="/catalogo" className="hover:text-fuchsia-400 transition-colors">Catálogo</Link></li>
            <li><Link to="/ofertas" className="hover:text-fuchsia-400 transition-colors">Ofertas</Link></li>
            <li><Link to="/comunidad" className="hover:text-fuchsia-400 transition-colors">Comunidad</Link></li>
          </ul>
        </div>

        {/* 👤 Mi cuenta */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3 tracking-wide">Mi cuenta</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/iniciar-sesion" className="hover:text-fuchsia-400 transition-colors">Iniciar sesión</Link></li>
            <li><Link to="/registro" className="hover:text-fuchsia-400 transition-colors">Crear cuenta</Link></li>
            <li><Link to="/lista-deseos" className="hover:text-fuchsia-400 transition-colors">Lista de deseos</Link></li>
            <li><Link to="/carrito" className="hover:text-fuchsia-400 transition-colors">Carrito</Link></li>
          </ul>
        </div>

        {/* 🆘 Soporte + Redes */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3 tracking-wide">Soporte</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/soporte/centro" className="hover:text-fuchsia-400 transition-colors">Centro de ayuda</Link></li>
            <li><Link to="/soporte/preguntas-frecuentes" className="hover:text-fuchsia-400 transition-colors">Preguntas frecuentes</Link></li>
            <li><Link to="/soporte/reembolsos" className="hover:text-fuchsia-400 transition-colors">Reembolsos</Link></li>
            <li><Link to="/soporte/contacto" className="hover:text-fuchsia-400 transition-colors">Contacto</Link></li>
          </ul>

          {/* 🌐 Redes sociales */}
          <div className="flex gap-5 mt-5 text-xl">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-fuchsia-400 transition-transform transform hover:scale-110"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-fuchsia-400 transition-transform transform hover:scale-110"
            >
              <FaInstagram />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-fuchsia-400 transition-transform transform hover:scale-110"
            >
              <FaTwitter />
            </a>
            <a
              href="https://discord.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-fuchsia-400 transition-transform transform hover:scale-110"
            >
              <FaDiscord />
            </a>
          </div>
        </div>
      </div>

      {/* ⚡ Línea inferior */}
      <div className="relative z-10 mt-12 border-t border-white/10 py-5 text-center text-xs text-gray-400">
        © {new Date().getFullYear()}{" "}
        <span
          className="text-fuchsia-400 font-semibold"
          style={{ fontFamily: "'Metal Mania', cursive" }}
        >
          GalaxyStore
        </span>{" "}
        · Todos los derechos reservados
      </div>
    </footer>
  );
}
