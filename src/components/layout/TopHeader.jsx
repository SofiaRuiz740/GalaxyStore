import { Link, useNavigate } from "react-router-dom";
import {
  HeartIcon,
  ShoppingCartIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import { useShop } from "../../store/ShopContext.jsx";
import { useAuth } from "../../store/AuthContext.jsx";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Fuse from "fuse.js";
import SearchBar from "./SearchBar.jsx";

export default function TopHeader() {
  const { cartCount, wishlist, products, search, setSearch } = useShop();
  const { user, isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  const wishCount = Object.keys(wishlist || {}).length;
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [suggestions, setSuggestions] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef(null);
  const suggRef = useRef(null);
  const fuseRef = useRef(null);
  const hoverCloseTimer = useRef(null);

  // 🔹 Detectar scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 🔹 Inicializar Fuse
  useEffect(() => {
    if (!products) return;
    const options = {
      keys: [
        { name: "name", weight: 0.7 },
        { name: "description", weight: 0.3 },
        { name: "tags", weight: 0.4 },
        { name: "platforms", weight: 0.3 },
        { name: "genres", weight: 0.3 },
      ],
      threshold: 0.35,
      ignoreLocation: true,
      minMatchCharLength: 2,
    };
    fuseRef.current = new Fuse(products, options);
  }, [products]);

  // 🔹 Actualizar sugerencias
  useEffect(() => {
    const q = (search || "").trim();
    if (!q) {
      setSuggestions([]);
      setActiveIndex(-1);
      return;
    }

    if (fuseRef.current) {
      const results = fuseRef.current.search(q, { limit: 8 }).map((x) => x.item);
      setSuggestions(results);
    } else {
      const qn = q.toLowerCase();
      const results = (products || [])
        .filter(
          (p) =>
            (p.name || "").toLowerCase().includes(qn) ||
            (p.description || "").toLowerCase().includes(qn)
        )
        .slice(0, 8);
      setSuggestions(results);
    }
  }, [search, products]);

  // 🔹 Navegación con teclado
  const onKeyDown = (e) => {
    if (!suggestions.length) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0 && suggestions[activeIndex]) {
        navigate(`/catalogo/producto/${suggestions[activeIndex].id}`);
      } else if ((search || "").trim()) {
        navigate(`/catalogo?buscar=${encodeURIComponent(search.trim())}`);
      }
      setSearch("");
      setSuggestions([]);
      setActiveIndex(-1);
    } else if (e.key === "Escape") {
      setSuggestions([]);
      setActiveIndex(-1);
    }
  };

  // 🔹 Cerrar menús al click fuera
  useEffect(() => {
    const onDocClick = (ev) => {
      if (
        suggRef.current &&
        !suggRef.current.contains(ev.target) &&
        inputRef.current &&
        !inputRef.current.contains(ev.target)
      ) {
        setSuggestions([]);
        setActiveIndex(-1);
      }
      const userBtn = document.getElementById("topheader-user-btn");
      const userMenu = document.getElementById("topheader-user-menu");
      if (
        userBtn &&
        userMenu &&
        !userBtn.contains(ev.target) &&
        !userMenu.contains(ev.target)
      ) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  // 🔹 Menú usuario hover control
  const openUserMenu = () => {
    if (hoverCloseTimer.current) clearTimeout(hoverCloseTimer.current);
    setUserMenuOpen(true);
  };
  const scheduleCloseUserMenu = (delay = 150) => {
    if (hoverCloseTimer.current) clearTimeout(hoverCloseTimer.current);
    hoverCloseTimer.current = setTimeout(() => setUserMenuOpen(false), delay);
  };
  const cancelScheduledClose = () => {
    if (hoverCloseTimer.current) clearTimeout(hoverCloseTimer.current);
  };

  // 🔹 Submit del buscador
  const handleSubmit = (e) => {
    e.preventDefault();
    if ((search || "").trim()) {
      navigate(`/catalogo?buscar=${encodeURIComponent(search.trim())}`);
      setSearch("");
      setSuggestions([]);
      setActiveIndex(-1);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full h-24 z-[10000] flex items-center transition-all duration-500 ${
        scrolled
          ? "bg-[#0b0c22]/95 border-b border-fuchsia-500/30 backdrop-blur-md"
          : "bg-[#0b0c22]/80 border-b border-fuchsia-500/20 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6 md:px-10 gap-10">
        {/* === LOGO === */}
        <Link
          to="/"
          className="flex items-center gap-2 group select-none"
          aria-label="Ir al inicio"
        >
          <img
            src="/src/assets/logo.svg"
            alt="GalaxyStore Logo"
            className="h-20 w-auto transition-transform duration-500 group-hover:scale-105"
          />
          <span className="font-metal text-4xl md:text-5xl tracking-wide text-transparent bg-gradient-to-r from-fuchsia-400 via-purple-400 to-blue-500 bg-clip-text animate-metal-glow transition-all duration-500">
            GalaxyStore
          </span>
        </Link>

        {/* === BUSCADOR === */}
        <form
          onSubmit={handleSubmit}
          role="search"
          aria-label="Buscar"
          className="relative hidden md:block flex-1 max-w-2xl"
        >
          <SearchBar
            inputRef={inputRef}
            placeholder="Buscar juegos, categorías, plataformas..."
            className="w-full"
            onKeyDown={onKeyDown}
          />

          <AnimatePresence>
            {suggestions.length > 0 && (
              <motion.div
                ref={suggRef}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="absolute w-full top-12 left-0 bg-[#18192e]/95 border border-fuchsia-500/15 rounded-xl shadow-xl z-50 backdrop-blur-md max-h-64 overflow-auto"
              >
                {suggestions.map((p, idx) => (
                  <Link
                    key={p.id}
                    to={`/catalogo/producto/${p.id}`}
                    className={`block px-4 py-2 text-gray-200 text-sm transition-colors ${
                      idx === activeIndex
                        ? "bg-fuchsia-500/10"
                        : "hover:bg-fuchsia-500/10"
                    }`}
                    onClick={() => {
                      setSearch("");
                      setSuggestions([]);
                      setActiveIndex(-1);
                    }}
                  >
                    <div className="font-medium">{p.name || p.title || ""}</div>
                    {p.platforms && (
                      <div className="text-xs text-gray-400 mt-0.5">
                        {Array.isArray(p.platforms)
                          ? p.platforms.join(", ")
                          : p.platforms}
                      </div>
                    )}
                  </Link>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </form>

        {/* === ICONOS === */}
        <div className="flex items-center gap-4 relative">
          {/* ❤️ Lista de deseos */}
          <Link
            to={isLoggedIn ? "/lista-deseos" : "/iniciar-sesion"}
            aria-label="Lista de deseos"
            className="relative group"
          >
            <div className="p-2 rounded-full border border-fuchsia-500/30 bg-gray-900/40 text-gray-200 transition-all group-hover:bg-fuchsia-500/10 group-hover:text-fuchsia-400">
              <HeartIcon className="w-6 h-6" />
            </div>
            {isLoggedIn && wishCount > 0 && (
              <span className="absolute -top-1 -right-1 text-[10px] px-1.5 py-0.5 rounded-full bg-fuchsia-500 text-gray-900 font-bold shadow">
                {wishCount}
              </span>
            )}
          </Link>

          {/* 👤 Usuario */}
          <div
            className="relative"
            onMouseEnter={openUserMenu}
            onMouseLeave={() => scheduleCloseUserMenu(160)}
          >
            <button
              id="topheader-user-btn"
              onClick={() => {
                cancelScheduledClose();
                setUserMenuOpen((p) => !p);
              }}
              aria-label={
                isLoggedIn
                  ? `Cuenta de ${user.name || user.email}`
                  : "Iniciar sesión"
              }
              aria-expanded={userMenuOpen}
              className="p-2 rounded-full border border-purple-500/30 bg-gray-900/40 text-gray-200 transition-all hover:bg-purple-500/10 hover:text-purple-300"
            >
              {isLoggedIn ? (
                <div className="relative">
                  <img
                    src={`https://api.dicebear.com/9.x/identicon/svg?seed=${user.email}`}
                    alt="Avatar"
                    className="w-6 h-6 rounded-full"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-400 border border-gray-900 rounded-full"></span>
                </div>
              ) : (
                <UserIcon className="w-6 h-6" />
              )}
            </button>

            <AnimatePresence>
              {userMenuOpen && (
                <motion.div
                  id="topheader-user-menu"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 top-full mt-2 w-48 bg-[#18192e]/95 border border-fuchsia-500/15 rounded-xl shadow-lg z-[10001] backdrop-blur-md"
                >
                  <div className="p-2 text-gray-300 text-sm">
                    {isLoggedIn ? (
                      <>
                        <div className="px-3 py-1.5 text-xs text-gray-400 border-b border-white/10">
                          {user.name || user.email}
                        </div>
                        <Link
                          to="/biblioteca"
                          className="block px-3 py-1.5 rounded-md hover:bg-fuchsia-500/10"
                        >
                          📚 Mi biblioteca
                        </Link>
                        <Link
                          to="/lista-deseos"
                          className="block px-3 py-1.5 rounded-md hover:bg-fuchsia-500/10"
                        >
                          💖 Lista de deseos
                        </Link>
                        <button
                          onClick={logout}
                          className="w-full text-left px-3 py-1.5 rounded-md hover:bg-red-500/10 hover:text-red-400"
                        >
                          🚪 Cerrar sesión
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          to="/iniciar-sesion"
                          className="block px-3 py-1.5 rounded-md hover:bg-fuchsia-500/10"
                        >
                          Iniciar sesión
                        </Link>
                        <Link
                          to="/registro"
                          className="block px-3 py-1.5 rounded-md hover:bg-fuchsia-500/10"
                        >
                          Crear cuenta
                        </Link>
                      </>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 🛒 Carrito */}
          <Link
            to={isLoggedIn ? "/carrito" : "/iniciar-sesion"}
            aria-label="Carrito"
            className="relative group"
          >
            <div className="p-2 rounded-full border border-blue-500/30 bg-gray-900/40 text-gray-200 transition-all group-hover:bg-blue-500/10 group-hover:text-blue-300">
              <ShoppingCartIcon className="w-6 h-6" />
            </div>
            {isLoggedIn && cartCount > 0 && (
              <span className="absolute -top-1 -right-1 text-[10px] px-1.5 py-0.5 rounded-full bg-fuchsia-500 text-gray-900 font-bold shadow">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
