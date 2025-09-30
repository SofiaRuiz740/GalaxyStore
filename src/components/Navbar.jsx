import { NavLink, Link, useLocation } from "react-router-dom"
import { ShoppingCartIcon, HeartIcon, UserIcon, MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline"
import { useShop } from "../store/ShopContext"
import { useState } from "react"
import clsx from "clsx"

const linkBase =
  "relative px-3 py-2 text-lg font-medium tracking-wide transition-colors duration-300"
const linkInactive =
  "text-gray-300 hover:text-pink-300"

export default function Navbar() {
  const { cartCount, wishlist } = useShop()
  const wishCount = Object.keys(wishlist).length
  const [search, setSearch] = useState("")
  const location = useLocation()

  // Función para detectar si estamos en ofertas sin marcar catálogo
  const isOfertas = location.search.includes("ofertas=1") && location.pathname === "/productos"
  const isCatalogo = location.pathname === "/productos" && !isOfertas

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#0A0B1E]/95 backdrop-blur-md border-b border-fuchsia-500/20 shadow-lg">
      <nav className="container mx-auto px-6 h-20 flex items-center justify-between gap-8">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src="/src/assets/sofia.svg"
            alt="GalaxyStore Logo"
            className="h-12 w-auto group-hover:rotate-3 transition-transform"
          />
          <span className="text-3xl font-luckiest bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent animate-pulse-slow">
            GalaxyStore
          </span>
        </Link>

        {/* Buscador */}
        <div className="hidden md:flex flex-1 justify-center">
          <div className="relative w-full max-w-lg">
            <MagnifyingGlassIcon className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar juegos, categorías o plataformas..."
              className="w-full pl-10 pr-10 py-2 rounded-lg bg-gradient-to-r from-gray-900/70 to-gray-800/70 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-200"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Links principales */}
        <div className="hidden md:flex items-center gap-6">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              clsx(
                linkBase,
                isActive
                  ? "text-pink-400 after:w-full after:scale-x-100"
                  : linkInactive,
                "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-pink-400 after:rounded-full after:transition-all after:duration-300 hover:after:w-full"
              )
            }
          >
            Inicio
          </NavLink>

          <NavLink
            to="/productos"
            className={() =>
              clsx(
                linkBase,
                isCatalogo
                  ? "text-purple-400 after:w-full after:scale-x-100"
                  : linkInactive,
                "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-purple-400 after:rounded-full after:transition-all after:duration-300 hover:after:w-full"
              )
            }
          >
            Catálogo
          </NavLink>

          <NavLink
            to="/productos?ofertas=1"
            className={() =>
              clsx(
                linkBase,
                isOfertas
                  ? "text-amber-400 after:w-full after:scale-x-100"
                  : linkInactive,
                "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-amber-400 after:rounded-full after:transition-all after:duration-300 hover:after:w-full"
              )
            }
          >
            Ofertas
          </NavLink>

          <NavLink
            to="/biblioteca"
            className={({ isActive }) =>
              clsx(
                linkBase,
                isActive
                  ? "text-blue-400 after:w-full after:scale-x-100"
                  : linkInactive,
                "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-blue-400 after:rounded-full after:transition-all after:duration-300 hover:after:w-full"
              )
            }
          >
            Mi Biblioteca
          </NavLink>

          <NavLink
            to="/soporte"
            className={({ isActive }) =>
              clsx(
                linkBase,
                isActive
                  ? "text-green-400 after:w-full after:scale-x-100"
                  : linkInactive,
                "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-green-400 after:rounded-full after:transition-all after:duration-300 hover:after:w-full"
              )
            }
          >
            Soporte
          </NavLink>
        </div>

        {/* Acciones rápidas */}
        <div className="flex items-center gap-4">
          <NavLink to="/wishlist" className="relative group" aria-label="Lista de deseos">
            <div className="p-2 rounded-full bg-gray-800/40 backdrop-blur-md border border-pink-400/20 group-hover:bg-pink-500/20 transition-colors">
              <HeartIcon className="w-6 h-6 text-gray-200 group-hover:text-pink-400" />
            </div>
            {wishCount > 0 && (
              <span className="absolute -top-1 -right-1 text-[10px] px-1.5 py-0.5 rounded-full bg-pink-500 text-gray-900 font-bold">
                {wishCount}
              </span>
            )}
          </NavLink>

          <NavLink to="/login" className="group" aria-label="Perfil o iniciar sesión">
            <div className="p-2 rounded-full bg-gray-800/40 backdrop-blur-md border border-gray-500/20 group-hover:bg-gray-700/40 transition-colors">
              <UserIcon className="w-6 h-6 text-gray-200 group-hover:text-white" />
            </div>
          </NavLink>

          <NavLink to="/carrito" className="relative group" aria-label="Carrito de compras">
            <div className="p-2 rounded-full bg-gray-800/40 backdrop-blur-md border border-blue-400/20 group-hover:bg-blue-500/20 transition-colors">
              <ShoppingCartIcon className="w-6 h-6 text-gray-200 group-hover:text-blue-400" />
            </div>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 text-[10px] px-1.5 py-0.5 rounded-full bg-blue-500 text-gray-900 font-bold">
                {cartCount}
              </span>
            )}
          </NavLink>
        </div>
      </nav>
    </header>
  )
}
