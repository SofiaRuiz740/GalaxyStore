import { useMemo } from 'react'
import { useShop } from '../store/ShopContext'
import { DISCOUNTS } from '../data/discounts'
import ProductCard from '../components/ProductCard'
import DiscountBadge from '../components/DiscountBadge'

export default function Offers() {
  const { products } = useShop()

  const withDiscounts = useMemo(() => {
    return products
      .filter(p => DISCOUNTS[p.id])
      .map(p => {
        const discount = DISCOUNTS[p.id]
        const newPrice = +(p.price * (1 - discount)).toFixed(2)
        return { ...p, discount, oldPrice: p.price, price: newPrice }
      })
  }, [products])

  return (
    <section className="space-y-4">
      <h2 className="text-3xl font-bold">Ofertas</h2>
      {withDiscounts.length === 0 ? (
        <p className="text-gray-300">No hay ofertas disponibles por ahora.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {withDiscounts.map(p => (
            <div key={p.id} className="relative">
              <DiscountBadge discount={p.discount} />
              <ProductCard p={p} />
              <div className="px-2 pt-1 text-xs text-gray-300">
                <span className="line-through mr-1">$COP{p.oldPrice.toFixed(2)}</span>
                <span className="text-emerald-400 font-semibold">Ahora $COP{p.price.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}


