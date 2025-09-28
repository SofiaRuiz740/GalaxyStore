import { NavLink, Link } from 'react-router-dom'
import { ShoppingCartIcon, HeartIcon } from '@heroicons/react/24/outline'
import { useShop } from '../store/ShopContext'
import clsx from 'clsx'

const baseLink =
  'px-3 py-2 rounded-lg text-lg font-exo tracking-wide transition'
const activeLink = 'text-pink-400'
const inactiveLink = 'text-gray-300 hover:text-pink-400'

export default function Navbar() {
  const { cartCount, wishlist } = useShop()
  const wishCount = Object.keys(wishlist).length

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#0A0B1E]/90 backdrop-blur border-b border-fuchsia-500/20">
      <nav className="container mx-auto px-4 h-20 flex items-center justify-between">

        {/* Logo + texto */}
        <Link to="/" className="flex items-center gap-4">
          <img
            src="/src/assets/sofia.svg"
            alt="Galaxystore Logo"
            className="h-16 w-auto drop-shadow-[0_0_16px_rgba(236,72,153,0.8)]"
          />
          <span className="text-4xl font-luckiest bg-gradient-to-r from-pink-500 via-purple-600 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(139,92,246,0.8)]">
            GALAXYSTORE
          </span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex gap-4">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              clsx(baseLink, isActive ? activeLink : inactiveLink)
            }
          >
            Inicio
          </NavLink>
          <NavLink
            to="/productos"
            className={({ isActive }) =>
              clsx(baseLink, isActive ? activeLink : inactiveLink)
            }
          >
            Catálogo
          </NavLink>
          <NavLink
            to="/ofertas"
            className={({ isActive }) =>
              clsx(baseLink, isActive ? activeLink : inactiveLink)
            }
          >
            Ofertas
          </NavLink>
        </div>

        {/* Acciones */}
        <div className="flex items-center gap-4">
          <NavLink to="/wishlist" className="relative group" aria-label="Lista de deseos">
            <HeartIcon className="w-6 h-6 text-gray-200 group-hover:text-pink-400" />
            {wishCount > 0 && (
              <span className="absolute -top-2 -right-2 text-[10px] px-1.5 py-0.5 rounded-full bg-pink-500 text-gray-900 font-bold">
                {wishCount}
              </span>
            )}
          </NavLink>

          <NavLink
            to="/login"
            className="text-lg font-exo text-gray-300 hover:text-white"
          >
            Iniciar sesión
          </NavLink>

          <NavLink to="/carrito" className="relative group" aria-label="Carrito de compras">
            <ShoppingCartIcon className="w-6 h-6 text-gray-200 group-hover:text-blue-400" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 text-[10px] px-1.5 py-0.5 rounded-full bg-blue-500 text-gray-900 font-bold">
                {cartCount}
              </span>
            )}
          </NavLink>
        </div>
      </nav>
    </header>
  )
}
