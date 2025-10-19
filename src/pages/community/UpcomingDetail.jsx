import { useParams, Link } from "react-router-dom";
import { useShop } from "../../store/ShopContext.jsx";

export default function UpcomingDetail() {
  const { id } = useParams();
  const { events } = useShop(); // ✅ ahora viene del contexto global
  const event = events.find((e) => String(e.id) === String(id));

  // 🧩 Si no existe el evento
  if (!event) {
    return (
      <div className="container mx-auto px-6 py-20 text-center text-gray-300">
        <h2 className="text-3xl font-bold text-fuchsia-400 mb-4">Evento no encontrado</h2>
        <p className="mb-6">El evento que intentas ver no existe o fue eliminado.</p>
        <Link to="/comunidad/eventos" className="text-fuchsia-400 hover:underline font-medium">
          ← Volver a eventos
        </Link>
      </div>
    );
  }

  return (
    <section className="container mx-auto px-6 py-16 text-white max-w-4xl">
      <h1 className="text-4xl font-bold text-fuchsia-400 mb-4 font-exo">
        {event.title}
      </h1>

      <p className="text-gray-400 mb-6 text-sm flex items-center gap-2">
        📅 <span>{event.date}</span>
      </p>

      <div className="bg-[#18192e]/80 border border-fuchsia-500/10 rounded-xl p-8 text-gray-300 leading-relaxed shadow-md">
        {event.longDescription ?? event.description}
      </div>

      {event.link && (
        <p className="mt-6 text-fuchsia-400">
          🔗{" "}
          <a
            href={event.link}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Más información aquí
          </a>
        </p>
      )}

      <div className="mt-10">
        <Link
          to="/comunidad/eventos"
          className="inline-block text-fuchsia-400 hover:text-fuchsia-300 font-medium transition"
        >
          ← Volver a eventos
        </Link>
      </div>
    </section>
  );
}
