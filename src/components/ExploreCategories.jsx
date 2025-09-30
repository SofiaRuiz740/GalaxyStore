import { Link } from "react-router-dom"

const categories = [
  { id: "accion", label: "Acción", type: "genero" },
  { id: "aventura", label: "Aventura", type: "genero" },
  { id: "rpg", label: "RPG", type: "genero" },
  { id: "pc", label: "PC", type: "plataforma" },
  { id: "xbox", label: "Xbox", type: "plataforma" },
  { id: "playstation", label: "PlayStation", type: "plataforma" },
  { id: "indie", label: "Indie", type: "categoria" },
  { id: "deportes", label: "Deportes", type: "categoria" },
]

export default function ExploreCategories() {
  return (
    <section className="my-20 px-4 max-w-7xl mx-auto">
      <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent">
        Explorar
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {categories.map((c) => (
          <Link
            key={c.id}
            to={`/productos?${c.type}=${encodeURIComponent(c.label)}`}
            className="p-4 rounded-xl bg-gray-800/40 border border-white/10 hover:bg-gray-800/60 transition text-center"
          >
            {c.label}
          </Link>
        ))}
      </div>
    </section>
  )
}
