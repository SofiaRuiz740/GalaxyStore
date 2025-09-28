// src/components/CommunityReviews.jsx
import { motion } from "framer-motion"

export default function CommunityReviews({ reviews = [] }) {
  if (!reviews.length) return null

  return (
    <section className="my-20">
      <h3 className="text-3xl font-extrabold mb-12 text-center bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent">
        💬 Lo que dice la comunidad
      </h3>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.02 }}
            className="p-6 rounded-xl bg-gray-900/70 border border-white/10 shadow-md hover:shadow-emerald-500/10 transition-all duration-300"
          >
            {/* Header con avatar y usuario */}
            <div className="flex items-center mb-4">
              <img
                src={r.avatar || `https://i.pravatar.cc/150?img=${i + 1}`}
                alt={r.user}
                className="w-10 h-10 rounded-full border border-white/20 object-cover"
              />
              <div className="ml-3">
                <p className="text-gray-200 font-semibold">{r.user}</p>
                <p className="text-xs text-gray-500">@{r.handle || "usuario"}</p>
              </div>
            </div>

            {/* Texto de la reseña */}
            <p className="text-gray-300 leading-relaxed">“{r.text}”</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
