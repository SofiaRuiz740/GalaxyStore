import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaTwitter, FaDiscord } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="relative text-gray-300 pt-12 mt-16 overflow-hidden border-t border-fuchsia-500/20">
      {/* Fondo animado */}
      <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 via-purple-600 to-blue-600 animate-gradient"></div>

      {/* Overlay oscuro encima para contraste */}
      <div className="absolute inset-0 bg-gray-950/90"></div>

      <div className="relative container mx-auto px-6 grid md:grid-cols-4 gap-12 md:gap-20 items-start z-10">

        {/* Branding */}
        <div className="pr-6 md:pr-12">
          <div className="flex items-center gap-3 mb-4">
            <img
              src="/src/assets/sofia.svg"
              alt="Galaxystore Logo"
              className="h-12 w-auto drop-shadow-[0_0_12px_rgba(236,72,153,0.8)]"
            />
            <span
              className="font-luckiest text-3xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(139,92,246,0.8)]"
            >
              GALAXYSTORE
            </span>
          </div>
          <p className="text-sm text-gray-300 leading-relaxed font-exo">
            Vive la experiencia gamer definitiva: catálogos épicos, ofertas exclusivas y tu biblioteca digital en un solo lugar.
          </p>
        </div>

        {/* Explorar */}
        <div>
          <h3 className="text-lg font-bold text-white mb-3 font-exo">Explorar</h3>
          <ul className="space-y-2 text-sm font-exo">
            <li><Link to="/" className="hover:text-pink-400 transition">Inicio</Link></li>
            <li><Link to="/productos" className="hover:text-pink-400 transition">Catálogo</Link></li>
            <li><Link to="/ofertas" className="hover:text-pink-400 transition">Ofertas</Link></li>
          </ul>
        </div>

        {/* Cuenta */}
        <div>
          <h3 className="text-lg font-bold text-white mb-3 font-exo">Mi cuenta</h3>
          <ul className="space-y-2 text-sm font-exo">
            <li><Link to="/login" className="hover:text-pink-400 transition">Iniciar sesión</Link></li>
            <li><Link to="/wishlist" className="hover:text-pink-400 transition">Wishlist</Link></li>
            <li><Link to="/carrito" className="hover:text-pink-400 transition">Carrito</Link></li>
          </ul>
        </div>

        {/* Soporte + redes */}
        <div>
          <h3 className="text-lg font-bold text-white mb-3 font-exo">Soporte</h3>
          <ul className="space-y-2 text-sm font-exo">
            <li><a href="#" className="hover:text-pink-400 transition">Preguntas frecuentes</a></li>
            <li><a href="#" className="hover:text-pink-400 transition">Política de privacidad</a></li>
            <li><a href="#" className="hover:text-pink-400 transition">Contacto</a></li>
          </ul>

          {/* Redes sociales */}
          <div className="flex gap-4 mt-4 text-xl">
            <a href="#" className="hover:text-pink-400 transition hover:scale-110"><FaFacebookF /></a>
            <a href="#" className="hover:text-pink-400 transition hover:scale-110"><FaInstagram /></a>
            <a href="#" className="hover:text-pink-400 transition hover:scale-110"><FaTwitter /></a>
            <a href="#" className="hover:text-pink-400 transition hover:scale-110"><FaDiscord /></a>
          </div>
        </div>
      </div>

      {/* Copy */}
      <div className="relative z-10 mt-10 text-center text-xs text-gray-300 border-t border-white/10 py-4 font-exo">
        © 2025 GalaxyStore · Todos los derechos reservados
      </div>
    </footer>
  )
}
