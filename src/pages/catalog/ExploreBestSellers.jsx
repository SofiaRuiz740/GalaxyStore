"use client";

import { useShop } from "../../store/ShopContext.jsx";
import ProductCard from "../../components/products/ProductCard.jsx";

export default function ExploreBestSellers() {
  const { getBestSellers } = useShop();

  // 🔹 Obtener todos los juegos ordenados por rating
  const allBestSellers = getBestSellers();

  // 🔸 Filtrar solo los que tengan rating > 4.2
  const bestSellers = allBestSellers.filter((p) => (p.rating ?? 0) > 4.2);

  return (
    <section className="container mx-auto px-6 py-16 text-white">
      {/* 🏷️ Encabezado */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-400 to-fuchsia-500">
          Los Mejores Valorados
        </h1>
        <p className="text-gray-400 text-sm mt-2">
          Juegos con una valoración superior a 4.2 estrellas
        </p>
      </div>

      {/* 🎮 Grilla de productos */}
      {bestSellers && bestSellers.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {bestSellers.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-300 py-20">
          <p>No hay juegos con valoración superior a 4.2 en este momento.</p>
        </div>
      )}
    </section>
  );
}
