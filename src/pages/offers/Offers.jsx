import { useShop } from "../../store/ShopContext.jsx";
import ProductCard from "../../components/products/ProductCard.jsx";
import DiscountBadge from "../../components/products/DiscountBadge.jsx";

export default function Offers() {
  // ✅ Usamos la función global de ShopContext
  const { getFeaturedOffers } = useShop();

  // 🧮 Traer todos los productos con descuento
  const withDiscounts = getFeaturedOffers();

  return (
    <section className="container mx-auto px-6 py-16 text-white space-y-10">
      {/* 🏷️ Encabezado */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-fuchsia-400 font-exo">
          Ofertas de la Galaxia
        </h1>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto mt-3 leading-relaxed">
          Encuentra descuentos estelares en tus juegos favoritos.
          ¡Aprovecha antes de que desaparezcan!
        </p>
      </div>

      {/* 🛍️ Listado de productos */}
      {withDiscounts.length === 0 ? (
        <p className="text-center text-gray-400 bg-gray-800/40 rounded-xl border border-white/10 py-10">
          No hay ofertas disponibles por ahora.
          Vuelve pronto para descubrir nuevas promociones 💫
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {withDiscounts.map((p) => (
            <div key={p.id} className="relative group">
              {/* 🔖 Distintivo de descuento */}
              <DiscountBadge discount={p.discount} />

              {/* 🎮 Tarjeta del producto */}
              <ProductCard p={p} />

              {/* 💸 Precios debajo */}
              <div className="px-2 pt-2 text-sm text-gray-300 text-center">
                <span className="line-through mr-1 opacity-70">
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
