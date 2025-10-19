import RatingStars from './RatingStars.jsx'

export default function ReviewList({ items = [] }) {
  if (!items.length) {
    return (
      <div className="p-4 rounded-xl bg-gray-800/40 border border-white/10">
        <p className="text-gray-300 text-sm">Aún no hay reseñas para este juego.</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {items.map((r, i) => (
        <div key={i} className="p-4 rounded-xl bg-gray-800/40 border border-white/10">
          <div className="flex items-center justify-between">
            <div className="font-semibold">{r.user}</div>
            <RatingStars value={r.rating} size={4} />
          </div>
          <p className="text-gray-300 mt-2 text-sm">{r.text}</p>
        </div>
      ))}
    </div>
  )
}