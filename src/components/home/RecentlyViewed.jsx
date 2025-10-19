import { Link } from "react-router-dom";
import { useShop } from "../../store/ShopContext.jsx"; // ✅ usamos el contexto global

export default function RecentlyViewed() {
  const { recentlyViewed, products } = useShop(); // ✅ datos desde el contexto

  // ✅ Validamos que los productos existan en el catálogo
  const validItems = recentlyViewed
    .map((p) => products.find((prod) => prod.id === p.id))
    .filter(Boolean);

  if (!validItems.length) {
    return (
      <section className="my-20 text-center">
        <h3 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-indigo-600 bg-clip-text text-transparent font-exo">
          👀 Vistos recientemente
        </h3>
        <p className="text-gray-400">Aún no has visto ningún producto.</p>
      </section>
    );
  }

  return (
    <section className="my-20">
      <h3 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-indigo-600 bg-clip-text text-transparent font-exo">
        👀 Vistos recientemente
      </h3>

      {/* Carrusel horizontal */}
      <div className="flex gap-6 overflow-x-auto no-scrollbar px-2">
        {validItems.map((p) => (
          <Link
            key={p.id}
            to={`/catalogo/producto/${p.id}`} // ✅ ruta del producto
            className="min-w-[220px] bg-[#18192e]/80 border border-white/10 hover:border-fuchsia-400/40
                       rounded-xl p-3 flex-shrink-0 hover:bg-[#1f2040]/80 transition-all duration-300
                       shadow-md hover:shadow-fuchsia-600/20 group"
          >
            {/* Imagen del producto */}
            <div className="relative">
              <img
                src={p.cover}
                alt={p.name}
                className="w-full h-44 object-cover rounded-lg mb-3 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 rounded-lg bg-black/30 opacity-0 group-hover:opacity-40 transition"></div>
            </div>

            {/* Información */}
            <h4 className="font-semibold text-white line-clamp-1">{p.name}</h4>
            <p className="text-sm text-fuchsia-400 font-bold mt-1">
              ${p.price.toFixed(2)}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
