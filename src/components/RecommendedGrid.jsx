import ProductCard from './ProductCard'

export default function RecommendedGrid({ products = [] }) {
  if (!products.length) return null
  return (
    <section className="mt-8">
      <h3 className="text-xl font-bold mb-3">Te puede interesar</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map(p => <ProductCard key={p.id} p={p} />)}
      </div>
    </section>
  )
}
