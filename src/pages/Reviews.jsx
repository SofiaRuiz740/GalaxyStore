import { Link } from "react-router-dom"
import reviews from "../data/home/reviews"

export default function Reviews() {
  return (
    <section className="space-y-6">
      <h2 className="text-3xl font-bold">Todas las Reseñas</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviews.map((r) => (
          <Link
            key={r.id}
            to={`/reviews/${r.id}`}
            className="block p-6 rounded-xl bg-gray-800/40 border border-white/10 hover:bg-gray-800/60 transition"
          >
            <h4 className="font-semibold text-white mb-2">{r.user}</h4>
            <p className="text-sm text-gray-300 line-clamp-4">{r.comment}</p>
            <p className="text-xs text-gray-400 mt-2">Rating: {r.rating}/5</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
