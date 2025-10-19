import { useShop } from "../../store/ShopContext.jsx";
import ProductCard from "../../components/products/ProductCard.jsx";

export default function MegaDiscounts() {
  // ✅ Obtenemos los productos y descuentos desde el contexto global
  const { getFeaturedOffers } = useShop();

  // 🔥 Filtrar las ofertas con descuento >= 50%
  const megaOffers = getFeaturedOffers()
    .filter((p) => p.discount >= 0.5)
    .map((p) => ({
      ...p,
      oldPrice: p.oldPrice ?? p.price / (1 - p.discount),
    }));

  return (
    <section className="container mx-auto px-6 py-16 text-white">
      <h1 className="text-3xl font-bold text-fuchsia-400 mb-4">
        ⚡ Mega Descuentos
      </h1>
      <p className="text-gray-300 mb-8">
        Aprovecha los descuentos más grandes del catálogo. Títulos imperdibles
        con rebajas superiores al 50%.
      </p>

      {/* 🛍️ Listado de juegos */}
      {megaOffers.length === 0 ? (
        <div className="p-6 bg-gray-800/40 rounded-xl border border-white/10 text-center">
          <p className="text-gray-300">
            No hay ofertas de mega descuentos disponibles en este momento.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {megaOffers.map((p) => (
            <div key={p.id} className="relative group">
              <ProductCard p={p} />

              {/* 💸 Info de precios */}
              <div className="px-2 pt-2 text-sm text-center text-gray-300">
                <span className="line-through opacity-60 mr-2">
                  ${p.oldPrice.toFixed(2)}
                </span>
                <span className="text-emerald-400 font-semibold">
                  ${p.price.toFixed(2)}
                </span>
                <span className="text-yellow-400 font-bold ml-1">
                  (-{Math.round(p.discount * 100)}%)
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
