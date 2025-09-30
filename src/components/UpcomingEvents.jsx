import { Link } from "react-router-dom"
import events from "../data/home/events"

export default function UpcomingEvents() {
  if (!events.length) return null

  return (
    <section className="my-20 px-4 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent">
          Próximos lanzamientos
        </h3>
        <Link
          to="/proximamente"
          className="px-5 py-2 rounded-lg font-medium
                     bg-gradient-to-r from-blue-500 to-cyan-500
                     hover:from-blue-400 hover:to-cyan-400
                     text-white text-sm shadow-md hover:shadow-lg transition"
        >
          Ver todos
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {events.slice(0, 3).map((event) => (
          <Link
            key={event.id}
            to={`/proximamente/${event.id}`}
            className="block rounded-xl overflow-hidden border border-white/10 bg-gray-900/40 hover:bg-gray-900/60 transition"
          >
            <img src={event.cover} alt={event.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h4 className="font-semibold">{event.name}</h4>
              <p className="text-sm text-gray-400">{event.date}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
