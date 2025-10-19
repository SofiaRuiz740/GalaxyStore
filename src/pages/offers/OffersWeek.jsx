import { useShop } from "../../store/ShopContext.jsx";
import ProductCard from "../../components/products/ProductCard.jsx";

export default function OffersWeek() {
  const { products, getFeaturedOffers } = useShop(); // ✅ obtenemos productos + función global

  // 🏷️ Filtrar los productos con isWeeklyOffer = true
  // y combinar datos con sus descuentos reales (si existen)
  const discountedProducts = getFeaturedOffers();
  const weekOffers = products
    .filter((p) => p.isWeeklyOffer)
    .map((p) => {
      const found = discountedProducts.find((d) => d.id === p.id);
      return found
        ? found // producto con descuento
        : { ...p, oldPrice: p.price, price: p.price, discount: 0 }; // sin descuento
    });

  return (
    <section className="container mx-auto px-6 py-16 text-white">
      <h1 className="text-3xl font-bold text-fuchsia-400 mb-4">
        🌟 Ofertas de la Semana
      </h1>
      <p className="text-gray-300 mb-8">
        Disfruta títulos destacados de esta semana, con o sin descuento. ¡Descubre
        lo mejor de nuestra galaxia de juegos!
      </p>

      {/* 🔹 Listado de ofertas semanales */}
      {weekOffers.length === 0 ? (
        <div className="p-6 bg-gray-800/40 rounded-xl border border-white/10 text-center">
          <p className="text-gray-300">No hay ofertas disponibles esta semana.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {weekOffers.map((offer) => (
            <div key={offer.id} className="relative group">
              <ProductCard p={offer} />

              {/* 💸 Info de precios */}
              <div className="px-2 pt-2 text-sm text-center text-gray-300">
                {offer.discount > 0 ? (
                  <>
                    <span className="line-through opacity-60 mr-2">
                      ${offer.oldPrice.toFixed(2)}
                    </span>
                    <span className="text-emerald-400 font-semibold">
                      ${offer.price.toFixed(2)}
                    </span>
                    <span className="text-yellow-400 font-bold ml-1">
                      (-{Math.round(offer.discount * 100)}%)
                    </span>
                  </>
                ) : (
                  <span className="text-fuchsia-400 font-semibold">
                    ${offer.price.toFixed(2)}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
