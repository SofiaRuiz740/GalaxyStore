import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../../store/ShopContext";
import { useAuth } from "../../store/AuthContext";
import { FaShoppingCart, FaCheckCircle } from "react-icons/fa";

export default function OffersScroller() {
  const { getFeaturedOffers, addToCart } = useShop();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [addedGame, setAddedGame] = useState(null);

  // ✅ ahora las ofertas vienen directo del contexto
  const featuredOffers = getFeaturedOffers(8);
  const banners = featuredOffers.slice(0, 4);

  // 🎞️ Carrusel automático
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((i) => (i + 1) % banners.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [banners.length]);

  return (
    <section className="w-full select-none">
      {/* 💜 Encabezado */}
      <div className="container mx-auto py-12 px-6 text-center text-gray-200">
        <div className="mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-fuchsia-600/20 rounded-full p-3">
              <span className="text-fuchsia-400 text-2xl font-bold">%</span>
            </div>
          </div>
          <h2 className="text-3xl font-extrabold text-fuchsia-400 font-exo">
            Ofertas destacadas
          </h2>
          <p className="text-gray-400 mt-2 font-exo">
            Descuentos épicos en juegos seleccionados —{" "}
            <span className="text-fuchsia-400 font-semibold">
              ¡aprovecha por tiempo limitado!
            </span>
          </p>
        </div>
      </div>

      {/* 🎮 Carrusel (idéntico diseño) */}
      <div className="flex w-full h-[350px] overflow-hidden">
        {banners.map((banner, i) => {
          const isActive = i === currentIndex;
          const flexValue = isActive ? "flex-[3]" : "flex-[1]";

          return (
            <div
              key={banner.id}
              onClick={() => setCurrentIndex(i)}
              className={`relative h-full overflow-hidden cursor-pointer 
                transition-[flex] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]
                ${flexValue}`}
            >
              <img
                src={banner.cover}
                alt={banner.name}
                className="w-full h-full object-cover"
                style={{ objectPosition: isActive ? "center" : "70% center" }}
              />

              {/* Overlay */}
              <div
                className={`absolute inset-0 z-10 ${
                  isActive
                    ? "bg-gradient-to-r from-black/80 via-black/40 to-transparent"
                    : "bg-black/40"
                }`}
              ></div>

              {/* Texto activo */}
              {isActive && (
                <div className="absolute left-12 top-1/2 -translate-y-1/2 text-white z-30 max-w-md">
                  <h2 className="text-5xl font-extrabold mb-4 uppercase drop-shadow-lg font-exo">
                    {banner.name}
                  </h2>
                  <Link
                    to={`/catalogo/producto/${banner.id}`}
                    className="px-8 py-3 bg-fuchsia-600 hover:bg-fuchsia-500 rounded-md font-bold text-white uppercase tracking-wide shadow-md transition"
                  >
                    Consíguelo ahora
                  </Link>
                </div>
              )}

              {i !== banners.length - 1 && (
                <div className="absolute top-0 right-0 w-px h-full bg-white/10 z-20" />
              )}
            </div>
          );
        })}
      </div>

      {/* 🛒 Cuadrícula inferior */}
      <div className="container mx-auto py-12 px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {featuredOffers.map((game) => {
            const discountPercent = Math.round(game.discount * 100);
            const isAdded = addedGame === game.id;

            return (
              <div
                key={game.id}
                className="relative bg-gray-900/40 rounded-xl overflow-hidden shadow-md hover:shadow-fuchsia-600/30 transition group"
              >
                {isAdded && (
                  <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center text-green-400 animate-fadeIn z-40">
                    <FaCheckCircle className="text-4xl mb-2 animate-bounce" />
                    <p className="font-bold text-lg font-exo">¡Añadido al carrito!</p>
                  </div>
                )}

                <Link to={`/catalogo/producto/${game.id}`}>
                  <div className="relative">
                    <img
                      src={game.cover}
                      alt={game.name}
                      className="w-full h-48 object-cover group-hover:opacity-90 transition"
                    />
                    <span className="absolute top-2 left-2 bg-fuchsia-600 text-white text-xs font-bold px-2 py-1 rounded">
                      -{discountPercent}%
                    </span>
                  </div>
                </Link>

                <div className="p-4 text-left">
                  <h3 className="text-white font-bold mb-2 line-clamp-1 font-exo">
                    {game.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-fuchsia-400 font-bold text-lg">
                      ${game.price.toFixed(2)}
                    </span>
                    <span className="text-gray-400 line-through text-sm">
                      ${game.oldPrice.toFixed(2)}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      if (!isLoggedIn) return navigate("/iniciar-sesion");
                      addToCart(game);
                      setAddedGame(game.id);
                      setTimeout(() => setAddedGame(null), 2000);
                    }}
                    className="w-full flex items-center justify-center gap-2 bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold py-2 rounded-md transition font-exo"
                  >
                    <FaShoppingCart className="text-sm" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
