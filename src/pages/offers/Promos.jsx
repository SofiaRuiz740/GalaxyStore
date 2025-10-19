import { useState, useMemo } from "react";
import { useShop } from "../../store/ShopContext.jsx";
import ProductCard from "../../components/products/ProductCard.jsx";

const PLATFORMS = ["PC", "PlayStation", "Xbox", "Nintendo Switch"];

export default function Promos() {
  const { products, getFeaturedOffers } = useShop();
  const [selectedPlatform, setSelectedPlatform] = useState("PC");

  // 🧮 Crear packs de productos con descuento agrupados por plataforma
  const allBundles = useMemo(() => {
    const bundles = {};
    const discounted = getFeaturedOffers(); // ✅ descuentos desde el contexto

    PLATFORMS.forEach((platform) => {
      // Filtrar juegos de la plataforma actual
      const games = discounted.filter((p) =>
        p.platform?.includes(platform)
      );

      // Crear packs de 2 o 3 juegos
      const platformBundles = [];
      for (let i = 0; i < Math.min(games.length, 15); i += 2) {
        const size = Math.random() > 0.4 ? 3 : 2;
        const pack = games.slice(i, i + size);
        if (pack.length >= 2) {
          const avgDiscount =
            pack.reduce((acc, g) => acc + (g.discount ?? 0), 0) / pack.length;
          const totalPrice = pack.reduce((acc, g) => acc + g.price, 0);
          platformBundles.push({
            id: `${platform}-${i}`,
            platform,
            pack,
            discount: avgDiscount,
            totalPrice,
          });
        }
      }

      bundles[platform] = platformBundles.slice(0, 5); // máx. 5 por plataforma
    });

    return bundles;
  }, [products]); // recalcula solo si cambian los productos

  const currentBundles = allBundles[selectedPlatform] || [];

  return (
    <section className="container mx-auto px-6 py-16 text-white font-exo">
      {/* 🧭 Selector de plataforma */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-fuchsia-400 mb-1">
            🎮 Promos y Paquetes Especiales
          </h1>
          <p className="text-gray-300 text-sm">
            Elige una plataforma y descubre combinaciones exclusivas de juegos con descuento.
          </p>
        </div>

        <div className="relative">
          <select
            value={selectedPlatform}
            onChange={(e) => setSelectedPlatform(e.target.value)}
            className="bg-gray-900 border border-fuchsia-500/40 text-white text-sm px-4 py-2 rounded-lg outline-none hover:border-fuchsia-400 transition"
          >
            {PLATFORMS.map((platform) => (
              <option key={platform} value={platform}>
                {platform}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 📦 Paquetes mostrados */}
      {currentBundles.length === 0 ? (
        <div className="text-center p-8 bg-gray-800/40 border border-white/10 rounded-xl">
          <p className="text-gray-400">
            No hay paquetes disponibles para {selectedPlatform}.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentBundles.map((bundle) => (
            <div
              key={bundle.id}
              className="bg-[#15162c]/80 border border-fuchsia-500/10 hover:border-fuchsia-400/40
                         rounded-xl shadow-md transition-all duration-300 flex flex-col overflow-hidden"
            >
              {/* Cabecera */}
              <div className="px-5 py-3 bg-gradient-to-r from-fuchsia-700/30 to-fuchsia-500/20 border-b border-fuchsia-400/20">
                <h3 className="font-semibold text-fuchsia-300 text-lg">
                  {bundle.platform} – Pack {bundle.id.split("-")[1] * 1 + 1}
                </h3>
                <p className="text-gray-400 text-sm">
                  {bundle.pack.length} juegos · Descuento medio:{" "}
                  <span className="text-yellow-400 font-semibold">
                    {Math.round(bundle.discount * 100)}%
                  </span>
                </p>
              </div>

              {/* Juegos dentro del pack */}
              <div className="p-4 grid grid-cols-2 gap-3 flex-grow">
                {bundle.pack.map((p) => (
                  <div key={p.id} className="relative group">
                    <ProductCard p={p} />
                    <p className="text-xs text-center text-gray-400 mt-1">
                      <span className="line-through opacity-60 mr-1">
                        ${p.oldPrice.toFixed(2)}
                      </span>
                      <span className="text-emerald-400 font-semibold">
                        ${p.price.toFixed(2)}
                      </span>
                    </p>
                  </div>
                ))}
              </div>

              {/* Precio total */}
              <div className="p-4 text-center border-t border-fuchsia-500/10 bg-gray-900/60">
                <p className="text-sm text-gray-300">
                  <span className="text-emerald-400 font-semibold">
                    Total del pack:
                  </span>{" "}
                  ${bundle.totalPrice.toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
