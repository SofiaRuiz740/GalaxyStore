// src/pages/Products.jsx
import SearchBar from '../components/SearchBar'
import Filters from '../components/Filters'
import ProductCard from '../components/ProductCard'
import { useShop } from '../store/ShopContext'

export default function Products() {
  const { filtered } = useShop()

  return (
    <section className="space-y-4">
      <h2 className="text-3xl font-bold">Catálogo</h2>

      <SearchBar />

      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-4">
        <Filters />
        <div>
          {filtered.length === 0 ? (
            <div className="p-6 bg-gray-800/40 rounded-xl border border-white/10">
              <p className="text-gray-300">No hay resultados con los filtros actuales.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {filtered.map(p => <ProductCard key={p.id} p={p} />)}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

