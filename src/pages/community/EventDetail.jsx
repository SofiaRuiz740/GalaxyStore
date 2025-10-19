import { useParams, Link } from "react-router-dom";
import { CalendarDays, ArrowLeft } from "lucide-react";
import { useShop } from "../../store/ShopContext.jsx";

export default function EventDetail() {
  const { id } = useParams();
  const { events } = useShop(); // ✅ ahora viene del contexto
  const event = events.find((e) => String(e.id) === String(id));

  // 🧩 Si no se encuentra el evento
  if (!event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center text-gray-200">
        <CalendarDays className="w-12 h-12 text-fuchsia-400 mb-4" />
        <h1 className="text-3xl font-bold mb-2">Evento no encontrado</h1>
        <p className="text-gray-400 mb-6">
          El evento que intentas ver no existe o fue eliminado.
        </p>
        <Link
          to="/comunidad/eventos"
          className="px-6 py-3 rounded-lg font-medium bg-gradient-to-r from-fuchsia-600 to-purple-600
                     hover:from-fuchsia-500 hover:to-purple-500 text-white shadow-lg hover:shadow-fuchsia-500/40
                     transition transform hover:scale-105"
        >
          Volver a eventos
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0c22] text-white">
      {/* 🔹 Header del evento */}
      <section className="relative h-[400px] w-full overflow-hidden">
        <img
          src={event.cover}
          alt={event.title}
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c22] via-[#0b0c22]/80 to-transparent"></div>

        <div className="absolute bottom-10 left-10 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-fuchsia-300 drop-shadow-[0_0_10px_rgba(236,72,153,0.8)]">
            {event.title}
          </h1>
          <p className="text-gray-200 text-lg max-w-2xl">{event.description}</p>
        </div>
      </section>

      {/* 🔹 Contenido principal */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div className="flex items-center gap-3 text-fuchsia-400 font-semibold">
            <CalendarDays className="w-5 h-5" />
            <span>
              Fecha de lanzamiento:{" "}
              {new Date(event.releaseDate).toLocaleDateString("es-ES", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>

          {event.platform && (
            <p className="text-gray-400 text-sm">
              Plataformas:{" "}
              <span className="text-fuchsia-300 font-medium">
                {event.platform.join(", ")}
              </span>
            </p>
          )}
        </div>

        <p className="text-gray-300 leading-relaxed text-lg mb-6">
          {event.longDescription ??
            "Más detalles sobre este lanzamiento estarán disponibles pronto. Mantente atento a las noticias y actualizaciones de la comunidad."}
        </p>

        {/* 🔸 Botón volver */}
        <div className="mt-12">
          <Link
            to="/comunidad/eventos"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-lg font-medium
                       bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-fuchsia-500 hover:to-purple-500
                       text-white text-sm shadow-md hover:shadow-fuchsia-500/40 transition transform hover:scale-105"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver a eventos
          </Link>
        </div>
      </section>
    </div>
  );
}
