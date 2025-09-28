"use client";

import { Layers, Award, Star } from "lucide-react";

function ProductCard({ product, rank }) {
  const proIcons = [
    <Award key="1" className="w-5 h-5 text-blue-400" />,
    <Award key="2" className="w-5 h-5 text-cyan-300" />,
    <Award key="3" className="w-5 h-5 text-indigo-400" />,
  ];

  return (
    // ⬇️ Aquí está el borde eléctrico animado
    <div className="rounded-xl p-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 animate-borderMove">
      {/* Interior oscuro */}
      <div className="rounded-xl bg-[#0F172A] overflow-hidden shadow-sm hover:shadow-lg transition">
        {/* Imagen */}
        <div className="relative w-full h-40 overflow-hidden">
          <img
            src={product.cover}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
          {/* Ícono del ranking */}
          <div className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-md bg-black/50 backdrop-blur px-2 py-1 border border-white/10">
            {rank <= 3 ? proIcons[rank - 1] : <Star className="w-5 h-5 text-blue-300" />}
          </div>
        </div>

        {/* Texto + botón */}
        <div className="p-4 text-center">
          <h3 className="text-[15px] font-semibold text-white min-h-[40px]">
            {product.name}
          </h3>
          <button className="mt-3 w-full px-3 py-2 rounded-md text-sm font-medium text-white bg-blue-500 hover:bg-blue-400 transition-colors">
            Ver producto
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BestSellers({ products = [] }) {
  const items = Array.isArray(products) ? products : [];

  return (
    <section className="my-16 px-4 max-w-7xl mx-auto">
      {/* Título */}
      <div className="mb-10 text-center">
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="inline-flex items-center justify-center rounded-xl bg-white/10 border border-white/20 p-2">
            <Layers className="w-9 h-9 text-blue-400" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400">
            Más vendidos
          </h2>
        </div>
        <p className="text-slate-300 text-sm sm:text-base">
          Una selección destacada de nuestro catálogo
        </p>
      </div>

      {/* Tarjetas centradas */}
      <div className="flex flex-wrap justify-center gap-6">
        {items.map((product, i) => (
          <div key={product.id ?? i} className="w-[160px] sm:w-[190px] lg:w-[210px]">
            <ProductCard product={product} rank={i + 1} />
          </div>
        ))}
      </div>

      {items.length === 0 && (
        <p className="text-center text-slate-400 mt-10">No hay productos para mostrar.</p>
      )}
    </section>
  );
}
