import SearchBar from '../components/SearchBar'
import Filters from '../components/Filters'
import ProductCard from '../components/ProductCard'
import { useShop } from '../store/ShopContext'
import { useSearchParams } from 'react-router-dom'
import { DISCOUNTS } from '../data/discounts'

export default function Products() {
  const { filtered } = useShop()
  const [params] = useSearchParams()

  // Query params soportados
  const onlyNew        = params.get('nuevo') === '1'
  const genreParam     = params.get('genero')
  const platformParam  = params.get('plataforma')
  const categoryParam  = params.get('categoria')
  const onlyDiscounts  = params.get('ofertas') === '1'

  const includesCase = (val, needle) => {
    if (!needle) return true
    if (Array.isArray(val)) return val.map(s => (s||'').toLowerCase()).includes(needle.toLowerCase())
    return (val || '').toLowerCase() === needle.toLowerCase()
  }

  let items = filtered
  if (onlyNew)       items = items.filter(p => p.isNew)
  if (genreParam)    items = items.filter(p => includesCase(p.genre, genreParam))
  if (platformParam) items = items.filter(p => includesCase(p.platform, platformParam))
  if (categoryParam) items = items.filter(p => includesCase(p.category, categoryParam))
  if (onlyDiscounts) items = items.filter(p => DISCOUNTS[p.id])

  return (
    <section className="space-y-4">
      <h2 className="text-3xl font-bold">
        {onlyNew ? "Novedades" : onlyDiscounts ? "Ofertas" : "Catálogo"}
      </h2>

      <SearchBar />

      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-4">
        <Filters />
        <div>
          {items.length === 0 ? (
            <div className="p-6 bg-gray-800/40 rounded-xl border border-white/10">
              <p className="text-gray-300">No hay resultados con los filtros actuales.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {items.map(p => <ProductCard key={p.id} p={p} />)}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
