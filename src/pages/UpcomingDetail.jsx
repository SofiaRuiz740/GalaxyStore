import { useParams, Link } from "react-router-dom"
import events from "../data/home/events"

export default function UpcomingDetail() {
  const { id } = useParams()
  const event = events.find(e => e.id === id)

  if (!event) {
    return (
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Evento no encontrado</h2>
        <Link to="/proximamente" className="text-blue-400 underline">Volver a Próximamente</Link>
      </section>
    )
  }

  return (
    <section className="space-y-6">
      <Link to="/proximamente" className="text-blue-400 underline">← Volver</Link>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl overflow-hidden border border-white/10 bg-gray-900/40">
          <img src={event.cover} alt={event.name} className="w-full object-cover" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl font-bold">{event.name}</h1>
          <p className="text-gray-300">{event.description}</p>
          <p className="text-sm text-gray-400">Fecha: {event.date}</p>
          {event.platforms?.length > 0 && (
            <p className="text-sm text-gray-400">Plataformas: {event.platforms.join(", ")}</p>
          )}
          {event.trailerUrl && (
            <div className="aspect-video mt-4">
              <iframe
                title="Trailer"
                className="w-full h-full rounded-lg"
                src={event.trailerUrl}
                allowFullScreen
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
