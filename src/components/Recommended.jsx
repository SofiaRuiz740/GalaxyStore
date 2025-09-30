import { Link } from "react-router-dom"

export default function Recommended({ recommended = [] }) {
  if (!recommended.length) return null

  return (
    <section className="my-20 px-4 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-3xl font-bold bg-gradient-to-r from-fuchsia-400 to-purple-600 bg-clip-text text-transparent">
          Recomendados para ti
        </h3>
        <Link
          to="/promos"
          className="px-5 py-2 rounded-lg font-medium
                     bg-gradient-to-r from-fuchsia-500 to-purple-600
                     hover:from-fuchsia-400 hover:to-purple-500
                     text-white text-sm shadow-md hover:shadow-lg transition"
        >
          Ver todas
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recommended.map((item) => {
          // ✅ Decidimos a dónde debe ir
          const linkTarget = item.productId
            ? `/producto/${item.productId}`
            : item.categoria
            ? `/productos?categoria=${encodeURIComponent(item.categoria)}`
            : "/promos"

          return (
            <Link
              key={item.id}
              to={linkTarget}
              className="block rounded-xl overflow-hidden border border-white/10 bg-gray-900/40 hover:bg-gray-900/60 transition"
            >
              <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h4 className="font-semibold">{item.title}</h4>
                <p className="text-sm text-gray-400 mt-1">{item.description}</p>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
