import { useParams, Link } from "react-router-dom"
import reviews from "../data/home/reviews"

export default function ReviewDetail() {
  const { id } = useParams()
  const review = reviews.find(r => String(r.id) === id)

  if (!review) {
    return (
      <section>
        <h2 className="text-2xl font-bold">Reseña no encontrada</h2>
        <Link to="/reviews" className="text-yellow-400 underline">Volver</Link>
      </section>
    )
  }

  return (
    <section className="space-y-6">
      <Link to="/reviews" className="text-yellow-400 underline">← Volver</Link>
      <div className="p-6 rounded-xl bg-gray-800/40 border border-white/10">
        <h3 className="text-2xl font-bold mb-2">{review.user}</h3>
        <p className="text-sm text-gray-300 mb-4">{review.comment}</p>
        <p className="text-xs text-gray-400">Rating: {review.rating}/5</p>
      </div>
    </section>
  )
}
