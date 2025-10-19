import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../../store/ShopContext.jsx";
import { useAuth } from "../../store/AuthContext.jsx";

export default function RecommendedGrid({ products = [] }) {
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [addedId, setAddedId] = useState(null);

  if (!products.length) return null;

  const handleAddToCart = (p, e) => {
    e.stopPropagation(); // 👈 evita que el clic redirija
    if (!isLoggedIn) {
      navigate("/iniciar-sesion");
      return;
    }
    addToCart(p);
    setAddedId(p.id);
    setTimeout(() => setAddedId(null), 2000);
    navigate("/carrito");
  };

  const handleWishlist = (p, e) => {
    e.stopPropagation(); // 👈 evita que el clic redirija
    if (!isLoggedIn) {
      navigate("/iniciar-sesion");
      return;
    }
    toggleWishlist(p.id);
    navigate("/lista-deseos");
  };

  return (
    <section className="mt-12">
      <h3 className="text-2xl font-extrabold mb-6 text-white font-exo text-center">
        Te puede interesar
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((p) => {
          const inWishlist = wishlist[p.id];
          const added = addedId === p.id;

          return (
            <Link
              key={p.id}
              to={`/catalogo/producto/${p.id}`} // ✅ toda la tarjeta redirige
              className="relative group bg-[#18192e]/80 border border-fuchsia-500/10 hover:border-fuchsia-400/40
                         rounded-xl overflow-hidden transition-all duration-300 shadow-lg
                         hover:shadow-fuchsia-600/20 cursor-pointer"
            >
              {/* Imagen */}
              <img
                src={p.cover}
                alt={p.name}
                className="w-full h-48 object-cover group-hover:opacity-90 transition"
              />

              {/* Contenido */}
              <div className="p-4 flex flex-col">
                <h4 className="text-white font-semibold mb-1 line-clamp-1 font-exo">
                  {p.name}
                </h4>
                <p className="text-fuchsia-400 font-bold">${p.price.toFixed(2)}</p>

                {/* Botones */}
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={(e) => handleAddToCart(p, e)}
                    className={`flex-1 text-sm font-semibold rounded-md py-2 transition font-exo
                      ${
                        added
                          ? "bg-emerald-600 text-white"
                          : "bg-fuchsia-600 hover:bg-fuchsia-500 text-white"
                      }`}
                  >
                    {added ? "Añadido ✅" : "Añadir"}
                  </button>

                  <button
                    onClick={(e) => handleWishlist(p, e)}
                    className={`w-10 h-10 rounded-md flex items-center justify-center text-lg transition
                      ${
                        inWishlist
                          ? "bg-pink-600 text-white"
                          : "bg-gray-800 hover:bg-gray-700 text-white"
                      }`}
                  >
                    {inWishlist ? "💖" : "🤍"}
                  </button>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
