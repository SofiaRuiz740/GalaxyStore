import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

export default function RecentlyViewedSection() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("recentlyViewed") || "[]")
    setProducts(stored)
  }, [])

  if (!products.length) return null

  return (
    <section className="my-20">
      <h3 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-indigo-600 bg-clip-text text-transparent">
        👀 Vistos recientemente
      </h3>
      <div className="flex gap-4 overflow-x-auto no-scrollbar">
        {products.map((p) => (
          <Link
            key={p.id}
            to={`/productos/${p.id}`}
            className="min-w-[200px] bg-gray-800/40 border border-white/10 rounded-xl p-4 flex-shrink-0 hover:bg-gray-800 transition"
          >
            <img
              src={p.cover}
              alt={p.name}
              className="w-full h-40 object-cover rounded-lg mb-3"
            />
            <h4 className="font-semibold">{p.name}</h4>
            <p className="text-sm text-gray-400">${p.price.toFixed(2)}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
