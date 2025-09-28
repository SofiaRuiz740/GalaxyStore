"use client";

import { Link } from "react-router-dom";
import { Sparkles, Star, ShoppingCart, Heart } from "lucide-react";

function GameCard({ p }) {
  return (
    <article
      className="rounded-2xl overflow-hidden bg-gradient-to-br from-[#121222]/90 to-[#1c1c2c]/90
                 backdrop-blur-md border border-white/10 shadow-lg hover:shadow-fuchsia-500/30
                 transition transform hover:-translate-y-2 flex flex-col h-[360px]" // <-- altura reducida
      title={p.name}
    >
      {/* Imagen */}
      <div className="relative h-40 overflow-hidden"> {/* <-- más bajita */}
        <img
          src={p.cover}
          alt={p.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
        {p.isNew && (
          <span className="absolute top-3 left-3 px-2.5 py-1 text-[12px] rounded-md font-semibold
                           bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white shadow-md">
            Nuevo
          </span>
        )}
      </div>

      {/* Contenido */}
      <div className="flex flex-col justify-between flex-1 p-4 text-white">
        {/* Texto */}
        <div>
          <h4 className="text-lg font-bold mb-2 text-transparent bg-clip-text
                         bg-gradient-to-r from-fuchsia-400 via-purple-400 to-pink-400">
            {p.name}
          </h4>
          <p className="text-sm text-slate-300 line-clamp-5">
            {p.description || "Descripción no disponible."}
          </p>
        </div>

        {/* Bloque inferior */}
        <div className="flex items-center justify-between mt-3">
          {/* Rating */}
          <div className="flex items-center gap-1 text-yellow-400">
            <Star className="w-4 h-4 fill-yellow-400" />
            <span className="text-sm">{p.rating}</span>
          </div>

          {/* Botones */}
          <div className="flex items-center gap-2">
            {/* Wishlist */}
            <button
              className="p-2 rounded-lg bg-white/10 hover:bg-fuchsia-600/30
                         transition text-fuchsia-400 hover:text-fuchsia-200 shadow-md"
              aria-label="Añadir a favoritos"
            >
              <Heart className="w-5 h-5" />
            </button>

            {/* Añadir al carrito */}
            <button
              className="px-3 py-1.5 rounded-lg font-medium flex items-center gap-1
                         bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500
                         hover:from-yellow-300 hover:via-amber-400 hover:to-orange-400
                         text-black text-xs shadow-md hover:shadow-yellow-400/50
                         transition transform hover:scale-105"
            >
              <ShoppingCart className="w-4 h-4" />
              Añadir
            </button>

            {/* Ver más */}
            <Link
              to={`/producto/${p.id}`}
              className="px-3 py-1.5 rounded-lg font-medium
                         bg-gradient-to-r from-fuchsia-500 via-purple-600 to-pink-500
                         hover:from-fuchsia-400 hover:via-purple-500 hover:to-pink-400
                         text-white text-xs shadow-md hover:shadow-fuchsia-500/50
                         transition transform hover:scale-105"
            >
              Ver más
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function NewReleasesStandard({ products = [] }) {
  const newProducts = products.filter((p) => p.isNew);
  if (newProducts.length === 0) return null;

  return (
    <section className="my-20 px-4 max-w-6xl mx-auto">
      {/* Cabecera */}
      <div className="mb-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center justify-center rounded-xl
                          bg-gradient-to-br from-fuchsia-500/20 to-purple-600/20 p-3 shadow-lg">
            <Sparkles className="w-7 h-7 text-fuchsia-400" />
          </div>
          <div>
            <h3 className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text
                           bg-gradient-to-r from-fuchsia-400 via-purple-400 to-pink-400">
              Novedades
            </h3>
            <p className="text-slate-400 text-sm">Últimos lanzamientos</p>
          </div>
        </div>

        <Link
          to="/novedades"
          className="px-5 py-2 rounded-lg font-medium
                     bg-gradient-to-r from-fuchsia-600 to-purple-600
                     hover:from-fuchsia-500 hover:to-purple-500
                     text-white text-sm shadow-md hover:shadow-fuchsia-500/40
                     transition transform hover:scale-105"
        >
          Ver todos
        </Link>
      </div>

      {/* Grid de tarjetas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {newProducts.map((p) => (
          <GameCard key={p.id} p={p} />
        ))}
      </div>
    </section>
  );
}
