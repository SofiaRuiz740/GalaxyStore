import { Link } from "react-router-dom"
import recommended from "../data/home/recommended"

export default function Promos() {
  return (
    <section className="space-y-6">
      <h2 className="text-3xl font-bold">Promociones</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommended.map((s) => (
          <Link
            key={s.id}
            to={s.link || `/producto/${s.productId}`}
            className="block rounded-xl overflow-hidden border border-white/10 bg-gray-900/40 hover:bg-gray-900/60 transition"
          >
            <img src={s.image} alt={s.title} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold">{s.title}</h3>
              <p className="text-sm text-gray-400">{s.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
