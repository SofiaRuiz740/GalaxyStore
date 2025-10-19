import { Link } from "react-router-dom";
import { useShop } from "../../store/ShopContext.jsx"; // ✅ usamos el contexto global

export default function Recommended() {
  const { getRecommended } = useShop(); // ✅ obtenemos la función desde el contexto
  const recommended = getRecommended(); // ✅ obtenemos los productos recomendados

  if (!recommended.length) {
    return (
      <section className="py-12 px-4 max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-extrabold text-white tracking-tight font-exo mb-6">
          Recomendados para ti
        </h2>
        <p className="text-gray-400">No hay productos recomendados por ahora.</p>
      </section>
    );
  }

  return (
    <section className="py-12 px-4 max-w-7xl mx-auto">
      {/* 🏷️ Encabezado */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-extrabold text-white tracking-tight font-exo">
          Recomendados para ti
        </h2>

        {/* 🔗 Botón de Promos */}
        <Link
          to="/ofertas/promociones"
          className="px-5 py-2 rounded-lg bg-gradient-to-r from-fuchsia-600 to-purple-600
                     text-white font-semibold text-sm shadow-md hover:shadow-fuchsia-500/40
                     transition-all duration-300 hover:scale-105"
        >
          Promos
        </Link>
      </div>

      {/* 🎮 Grid de juegos recomendados */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
        {recommended.map((game) => (
          <Link
            key={game.id}
            to={`/catalogo/producto/${game.id}`} // ✅ lleva al detalle del producto
            className="group relative bg-[#18192e]/90 border border-fuchsia-500/10
                       hover:border-fuchsia-400/40 rounded-xl overflow-hidden shadow-lg
                       hover:shadow-fuchsia-600/20 transition-all duration-300"
          >
            {/* Imagen */}
            <img
              src={game.cover}
              alt={game.name}
              className="w-full h-56 object-cover group-hover:scale-110
                         transition-transform duration-500"
            />

            {/* Degradado de fondo */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40
                          to-transparent opacity-70 group-hover:opacity-80 transition-all"
            ></div>

            {/* Información */}
            <div className="absolute bottom-4 left-4">
              <h3 className="text-lg font-bold text-white drop-shadow-md">
                {game.name}
              </h3>
              <p className="text-sm text-fuchsia-300 mt-1 font-semibold">
                ${game.price.toFixed(2)}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
