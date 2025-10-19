"use client";

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Star } from "lucide-react";
import { useShop } from "../../store/ShopContext.jsx";

function ProductCard({ product, rank }) {
  const proIcons = [
    <Award key="1" className="w-6 h-6 text-yellow-400" />,
    <Award key="2" className="w-6 h-6 text-gray-300" />,
    <Award key="3" className="w-6 h-6 text-amber-600" />,
  ];

  return (
    <div className="relative flex items-center justify-center w-[300px] h-[340px]">
      {/* 🔢 Número grande semi oculto */}
      <div
        className="absolute top-1/2 -translate-y-1/2 text-[13rem] font-extrabold text-white/10 select-none pointer-events-none leading-none z-0"
        style={{
          left: "-18%",
          transform: "translateY(-5%)",
        }}
      >
        {rank}
      </div>

      {/* 💿 Tarjeta */}
      <Link
        to={`/catalogo/producto/${product.id}`}
        className="relative z-10 rounded-2xl overflow-hidden shadow-lg hover:shadow-fuchsia-600/40 transition-transform duration-300 hover:scale-[1.05] bg-[#0F172A]/90 w-[270px]"
      >
        {/* Imagen */}
        <div className="relative w-full h-[170px] overflow-hidden">
          <img
            src={product.cover}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {/* 🏅 Icono del top */}
          <div className="absolute top-2 left-2 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-md flex items-center gap-1 border border-white/10">
            {rank <= 3 ? proIcons[rank - 1] : <Star className="w-5 h-5 text-blue-300" />}
          </div>
        </div>

        {/* Info */}
        <div className="p-3 text-center">
          <h3 className="text-white font-bold text-[15px] line-clamp-1 font-exo">
            {product.name}
          </h3>
          <p className="text-gray-400 text-sm mt-1">${product.price.toFixed(2)}</p>
        </div>
      </Link>
    </div>
  );
}

export default function BestSellers() {
  const { getBestSellers } = useShop(); // ✅ viene del contexto
  const bestSellers = getBestSellers(9); // trae los top con rating ≥ 4.2
  const [startIndex, setStartIndex] = useState(0);

  const visibleCount = 3;
  const visibleItems = bestSellers.slice(startIndex, startIndex + visibleCount);

  const next = () => {
    if (startIndex + visibleCount < bestSellers.length)
      setStartIndex((prev) => prev + visibleCount);
  };

  const prev = () => {
    if (startIndex - visibleCount >= 0)
      setStartIndex((prev) => prev - visibleCount);
  };

  return (
    <section className="my-24 px-10 max-w-[1500px] mx-auto text-center">
      {/* 🏆 Título */}
      <div className="mb-14">
        <h2 className="text-3xl font-bold text-white font-exo">
          Top Más Vendidos
        </h2>
        <p className="text-gray-400 mt-1">
          Los juegos más valorados por la comunidad
        </p>
      </div>

      {/* 🎮 Carrusel */}
      <div className="relative flex items-center justify-center w-full">
        {/* Flecha izquierda */}
        <button
          onClick={prev}
          disabled={startIndex === 0}
          className={`absolute left-4 bg-black/40 hover:bg-black/70 p-4 rounded-full transition ${
            startIndex === 0 ? "opacity-40 cursor-not-allowed" : "opacity-100"
          }`}
        >
          <span className="text-white text-2xl">‹</span>
        </button>

        {/* Contenedor de tarjetas */}
        <div className="flex justify-center items-center gap-14 overflow-visible pl-10 pr-2">
          <AnimatePresence mode="wait">
            {visibleItems.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard product={p} rank={startIndex + i + 1} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Flecha derecha */}
        <button
          onClick={next}
          disabled={startIndex + visibleCount >= bestSellers.length}
          className={`absolute right-4 bg-black/40 hover:bg-black/70 p-4 rounded-full transition ${
            startIndex + visibleCount >= bestSellers.length
              ? "opacity-40 cursor-not-allowed"
              : "opacity-100"
          }`}
        >
          <span className="text-white text-2xl">›</span>
        </button>
      </div>

      {/* 🔘 Indicadores */}
      <div className="flex justify-center mt-10 gap-2">
        {Array.from({
          length: Math.ceil(bestSellers.length / visibleCount),
        }).map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full transition ${
              i === Math.floor(startIndex / visibleCount)
                ? "bg-fuchsia-500"
                : "bg-gray-600/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
