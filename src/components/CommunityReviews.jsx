import { Link } from "react-router-dom"

export default function CommunityReviews({ reviews = [] }) {
  if (!reviews.length) return null

  return (
    <section className="my-20 px-4 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
          Opiniones de la Comunidad
        </h3>
        <Link
          to="/reviews"
          className="px-5 py-2 rounded-lg font-medium
                     bg-gradient-to-r from-yellow-400 to-orange-500
                     hover:from-yellow-300 hover:to-orange-400
                     text-black text-sm shadow-md hover:shadow-lg transition"
        >
          Ver todas
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.slice(0, 3).map((r) => (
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
