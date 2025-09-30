import { Link } from "react-router-dom"
import events from "../data/home/events"

export default function Upcoming() {
  return (
    <section className="space-y-6">
      <h2 className="text-3xl font-bold">Próximamente</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map(e => (
          <Link
            key={e.id}
            to={`/proximamente/${e.id}`}
            className="block rounded-xl overflow-hidden border border-white/10 bg-gray-900/40 hover:bg-gray-900/60 transition"
          >
            <img src={e.cover} alt={e.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold">{e.name}</h3>
              <p className="text-sm text-gray-400 mt-1">{e.date}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
