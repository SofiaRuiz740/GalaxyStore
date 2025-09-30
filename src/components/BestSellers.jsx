"use client";

import { Award, Star } from "lucide-react";
import { Link } from "react-router-dom";

function ProductCard({ product, rank }) {
  const proIcons = [
    <Award key="1" className="w-5 h-5 text-blue-400" />,
    <Award key="2" className="w-5 h-5 text-cyan-300" />,
    <Award key="3" className="w-5 h-5 text-indigo-400" />,
  ];

  return (
    <Link
      to={`/producto/${product.id}`}
      className="block rounded-xl p-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 animate-borderMove"
    >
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

        {/* Texto */}
        <div className="p-4 text-center">
          <h3 className="text-[15px] font-semibold text-white min-h-[40px]">
            {product.name}
          </h3>
          <p className="text-sm text-gray-300 mt-2">${product.price.toFixed(2)}</p>
        </div>
      </div>
    </Link>
  );
}

export default function BestSellers({ products = [] }) {
  const items = Array.isArray(products) ? products : [];

  return (
    <section className="my-16 px-4 max-w-7xl mx-auto">
      {/* Título */}
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold text-white">Más vendidos</h2>
        <p className="text-gray-400">Los favoritos de la comunidad</p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
        {items.map((p, i) => (
          <ProductCard key={p.id} product={p} rank={i + 1} />
        ))}
      </div>
    </section>
  );
}
