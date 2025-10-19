import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { useShop } from "../../store/ShopContext";

function GameCard({ p }) {
  return (
    <article
      className="rounded-2xl overflow-hidden bg-[#0B1120]/80 border border-white/10
                 shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_30px_rgba(129,59,208,0.25)]
                 transition-all duration-400 transform hover:-translate-y-2 hover:scale-[1.02]
                 flex flex-col h-[360px]"
      title={p.name}
    >
      {/* Imagen clickeable */}
      <Link
        to={`/catalogo/producto/${p.id}`}
        className="relative h-44 overflow-hidden block group"
      >
        <img
          src={p.cover}
          alt={p.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Etiqueta de "Nuevo" */}
        {p.isNew && (
          <span
            className="absolute top-3 left-3 px-2.5 py-1 text-[12px] rounded-md font-semibold
                       bg-fuchsia-600/90 text-white shadow-md tracking-wide"
          >
            NUEVO
          </span>
        )}
      </Link>

      {/* Contenido */}
      <div className="p-4 flex-1 flex flex-col">
        <Link
          to={`/catalogo/producto/${p.id}`}
          className="text-[16px] font-semibold text-white hover:text-fuchsia-400
                     transition-colors line-clamp-1"
        >
          {p.name}
        </Link>

        <p className="text-sm text-gray-400 mt-1 line-clamp-2 leading-relaxed">
          {p.description}
        </p>

        <p className="text-base font-bold text-fuchsia-400 mt-3">
          ${p.price.toFixed(2)}
        </p>
      </div>
    </article>
  );
}

export default function NewReleases() {
  const { products } = useShop(); // ✅ obtenemos los productos del contexto

  // 🔹 Filtramos y limitamos a los primeros 8
  const newReleases = products.filter((p) => p.isNew).slice(0, 8);

  return (
    <section className="my-20 px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        {/* Izquierda */}
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center rounded-xl
                        bg-fuchsia-600/10 border border-fuchsia-500/20 p-3"
          >
            <Sparkles className="w-6 h-6 text-fuchsia-400" />
          </div>

          <div>
            <h3 className="text-3xl font-bold text-white font-exo">
              Novedades
            </h3>
            <p className="text-gray-400 text-sm">
              Últimos lanzamientos destacados
            </p>
          </div>
        </div>

        {/* Botón Ver todos */}
        <Link
          to="/catalogo/explorar/novedades"
          className="px-5 py-2 rounded-lg font-medium
                     bg-fuchsia-600 hover:bg-fuchsia-500 text-white
                     text-sm shadow-md hover:shadow-fuchsia-500/30
                     transition-transform transform hover:scale-105"
        >
          Ver todos
        </Link>
      </div>

      {/* Grid de productos */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
        {newReleases.length > 0 ? (
          newReleases.map((p) => <GameCard key={p.id} p={p} />)
        ) : (
          <p className="text-gray-400 col-span-full text-center py-10">
            No hay lanzamientos recientes disponibles.
          </p>
        )}
      </div>
    </section>
  );
}
