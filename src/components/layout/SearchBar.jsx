import React, { useState, useRef, useEffect } from "react";
import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import { useShop } from "../../store/ShopContext.jsx";
import Fuse from "fuse.js";
import { motion, AnimatePresence } from "framer-motion";

// 🔮 Utilidad para resaltar coincidencias
function highlightMatch(text, query) {
  if (!query) return text;
  const regex = new RegExp(`(${query})`, "gi");
  return text.replace(regex, "<mark>$1</mark>");
}

export default function SearchBar({ className = "" }) {
  const { products, setSearch } = useShop();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  // 🔍 Configurar Fuse.js para búsqueda difusa
  const fuse = new Fuse(products, {
    keys: [
      { name: "name", weight: 0.6 },
      { name: "description", weight: 0.2 },
      { name: "genre", weight: 0.2 },
      { name: "platform", weight: 0.2 },
    ],
    threshold: 0.35,
    ignoreLocation: true,
    minMatchCharLength: 2,
  });

  // 🧠 Ejecutar búsqueda
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const found = fuse.search(query).slice(0, 6).map((r) => r.item);
    setResults(found);
  }, [query]);

  // 📦 Cerrar al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setResults([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearch(query);
    setResults([]);
    navigate(`/catalogo?buscar=${encodeURIComponent(query)}`);
  };

  const handleSelect = (product) => {
    setQuery("");
    setResults([]);
    navigate(`/catalogo/producto/${product.id}`);
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* 🔍 Input principal */}
      <form onSubmit={handleSubmit} className="relative">
        <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-fuchsia-400" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar juegos, géneros o plataformas..."
          className="w-full bg-gray-900/70 text-white placeholder-gray-400 rounded-xl pl-10 pr-10 py-2 outline-none border border-fuchsia-600/40 focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-500/40 transition"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setResults([]);
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded"
          >
            <XMarkIcon className="w-5 h-5 text-gray-300" />
          </button>
        )}
      </form>

      {/* 💡 Resultados y sugerencias */}
      <AnimatePresence>
        {results.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 right-0 mt-2 bg-gray-900/95 border border-fuchsia-600/40 rounded-xl shadow-xl z-50 backdrop-blur-md overflow-hidden divide-y divide-fuchsia-800/20"
          >
            {results.map((product, i) => (
              <motion.li
                key={product.id}
                className={`px-4 py-3 text-sm cursor-pointer flex justify-between items-center transition ${
                  i === activeIndex
                    ? "bg-fuchsia-700/30"
                    : "hover:bg-fuchsia-700/20"
                }`}
                onClick={() => handleSelect(product)}
              >
                <div
                  className="text-gray-200"
                  dangerouslySetInnerHTML={{
                    __html: highlightMatch(product.name, query),
                  }}
                />
                <span className="text-fuchsia-400 text-xs font-semibold">
                  {product.platform}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        )}

        {/* 🪄 Sin resultados */}
        {query && results.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute left-0 right-0 mt-2 bg-gray-900/95 border border-fuchsia-600/40 rounded-xl text-center py-3 text-gray-400 text-sm shadow-xl z-50"
          >
            No se encontraron resultados para{" "}
            <span className="text-fuchsia-400 font-semibold">
              “{query}”
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
