import { Link } from "react-router-dom"
import { Sparkles } from "lucide-react"

function GameCard({ p }) {
  return (
    <article className="rounded-2xl overflow-hidden bg-gradient-to-br from-[#121222]/90 to-[#1c1c2c]/90
                       backdrop-blur-md border border-white/10 shadow-lg hover:shadow-fuchsia-500/30
                       transition transform hover:-translate-y-2 flex flex-col h-[360px]" title={p.name}>
      {/* Imagen clickeable */}
      <Link to={`/producto/${p.id}`} className="relative h-40 overflow-hidden block group">
        <img
          src={p.cover}
          alt={p.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700"
        />
        {p.isNew && (
          <span className="absolute top-3 left-3 px-2.5 py-1 text-[12px] rounded-md font-semibold
                           bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white shadow-md">
            Nuevo
          </span>
        )}
      </Link>

      {/* Contenido */}
      <div className="p-4 flex-1 flex flex-col">
        <Link to={`/producto/${p.id}`} className="text-lg font-semibold text-white line-clamp-2 hover:underline">
          {p.name}
        </Link>
        <p className="text-sm text-gray-400 mt-1 flex-1 line-clamp-3">{p.description}</p>
        <p className="text-base font-bold text-fuchsia-400 mt-3">${p.price.toFixed(2)}</p>
      </div>
    </article>
  )
}

export default function NewReleases({ products = [] }) {
  return (
    <section className="my-16 px-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center justify-center rounded-xl
                          bg-gradient-to-br from-fuchsia-500/20 to-purple-600/20 p-3 shadow-lg">
            <Sparkles className="w-7 h-7 text-fuchsia-400" />
          </div>
          <div>
            <h3 className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text
                           bg-gradient-to-r from-fuchsia-400 via-purple-400 to-pink-400">
              Novedades
            </h3>
            <p className="text-slate-400 text-sm">Últimos lanzamientos</p>
          </div>
        </div>

        {/* Botón Ver todos */}
        <Link
          to="/productos?nuevo=1"
          className="px-5 py-2 rounded-lg font-medium
                     bg-gradient-to-r from-fuchsia-600 to-purple-600
                     hover:from-fuchsia-500 hover:to-purple-500
                     text-white text-sm shadow-md hover:shadow-fuchsia-500/40
                     transition transform hover:scale-105"
        >
          Ver todos
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <GameCard key={p.id} p={p} />
        ))}
      </div>
    </section>
  )
}
