import { Link } from "react-router-dom";
import { useShop } from "../../store/ShopContext.jsx";

export default function Upcoming() {
  const { events } = useShop(); // ✅ ahora viene del contexto global

  return (
    <section className="container mx-auto px-6 py-16 text-white">
      <h1 className="text-3xl font-bold text-fuchsia-400 mb-6">
        Próximos Eventos y Lanzamientos
      </h1>
      <p className="text-gray-300 mb-8">
        Mantente al tanto de los próximos eventos y lanzamientos de juegos destacados.
      </p>

      {events.length === 0 ? (
        <div className="p-6 bg-gray-800/40 rounded-xl border border-white/10">
          <p className="text-gray-300">No hay eventos próximos en este momento.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <Link
              key={event.id}
              to={`/comunidad/evento/${event.id}`}
              className="block bg-[#18192e]/80 border border-fuchsia-500/10 rounded-xl p-5
                         hover:bg-fuchsia-500/10 hover:border-fuchsia-400/40 transition-all duration-300
                         shadow-md hover:shadow-fuchsia-500/20"
            >
              <h3 className="text-lg font-semibold text-fuchsia-300 mb-1">
                {event.title}
              </h3>
              <p className="text-gray-400 text-sm mb-3">
                📅 {event.date}
              </p>
              <p className="text-gray-300 text-sm line-clamp-3">
                {event.description}
              </p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
