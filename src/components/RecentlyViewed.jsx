import { Link } from "react-router-dom"
import { useRecentlyViewed } from "../hooks/useRecentlyViewed"
import { useShop } from "../store/ShopContext"

export default function RecentlyViewedSection() {
  const { items } = useRecentlyViewed()
  const { products } = useShop()

  // ✅ Validamos que los productos existan en el catálogo
  const validItems = items
    .map((p) => products.find((prod) => prod.id === p.id))
    .filter(Boolean)

  if (!validItems.length) {
    return (
      <section className="my-20">
        <h3 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-indigo-600 bg-clip-text text-transparent">
          👀 Vistos recientemente
        </h3>
        <p className="text-gray-400">Aún no has visto ningún producto.</p>
      </section>
    )
  }

  return (
    <section className="my-20">
      <h3 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-indigo-600 bg-clip-text text-transparent">
        👀 Vistos recientemente
      </h3>
      <div className="flex gap-4 overflow-x-auto no-scrollbar">
        {validItems.map((p) => (
          <Link
            key={p.id}
            to={`/producto/${p.id}`}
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
