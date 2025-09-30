import ProductCard from "./ProductCard"

export default function OffersScroller({ offers = [] }) {
  if (!offers.length) return null

  // ✅ Eliminar duplicados por id
  const uniqueOffers = Array.from(new Map(offers.map(p => [p.id, p])).values())

  return (
    <section className="my-20 px-4 max-w-7xl mx-auto">
      <h3 className="text-3xl font-bold mb-6 text-fuchsia-400">Ofertas destacadas</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {uniqueOffers.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
    </section>
  )
}
