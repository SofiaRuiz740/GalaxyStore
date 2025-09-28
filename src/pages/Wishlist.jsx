import { useShop } from '../store/ShopContext'
import ProductCard from '../components/ProductCard'

export default function Wishlist() {
  const { products, wishlist } = useShop()
  const items = products.filter(p => wishlist[p.id])

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">Mi lista de deseos</h2>
      {items.length === 0 ? (
        <p className="text-gray-300">Aún no tienes juegos en tu wishlist.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      )}
    </section>
  )
}
