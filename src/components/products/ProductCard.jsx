import {
  HeartIcon,
  StarIcon,
  ShoppingCartIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/solid";
import { useShop } from "../../store/ShopContext.jsx";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useState } from "react";
import DiscountBadge from "../products/DiscountBadge.jsx"; // ✅ nuevo import

export default function ProductCard({ p }) {
  const { addToCart, wishlist, toggleWishlist } = useShop();
  const wished = !!wishlist[p.id];
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(p);
    setAdded(true);
    setTimeout(() => setAdded(false), 900);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="group bg-gray-800/40 border border-white/10 rounded-2xl overflow-hidden relative"
    >
      {/* 🔖 Badge de descuento */}
      {p.discount > 0 && <DiscountBadge discount={p.discount} />}

      {/* 🖼️ Imagen del producto */}
      <Link to={`/catalogo/producto/${p.id}`}>
        <img
          src={p.cover}
          alt={p.name}
          className="w-full aspect-[3/4] object-cover"
        />
      </Link>

      <div className="p-3 space-y-2">
        {/* Título + Wishlist */}
        <div className="flex justify-between items-start">
          <h4 className="font-semibold leading-tight">
            <Link
              to={`/catalogo/producto/${p.id}`}
              className="hover:underline text-white"
            >
              {p.name}
            </Link>
          </h4>
          <button
            onClick={() => toggleWishlist(p.id)}
            className="p-1 rounded hover:bg-white/10"
            title={wished ? "Quitar de wishlist" : "Agregar a wishlist"}
          >
            <HeartIcon
              className={`w-5 h-5 ${
                wished ? "text-pink-500" : "text-gray-400"
              }`}
            />
          </button>
        </div>

        {/* ⭐ Valoración */}
        <div className="flex items-center gap-1 text-amber-400">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon
              key={i}
              className={`w-4 h-4 ${
                i < Math.round(p.rating) ? "" : "opacity-30"
              }`}
            />
          ))}
          <span className="text-xs text-gray-300 ml-1">
            {p.rating?.toFixed(1)}
          </span>
        </div>

        {/* 💰 Precio + Botón */}
        <div className="flex items-center justify-between">
          <div>
            {p.oldPrice ? (
              <>
                <span className="text-sm line-through text-gray-400 mr-1">
                  ${p.oldPrice.toFixed(2)}
                </span>
                <span className="font-bold text-emerald-400">
                  ${p.price.toFixed(2)}
                </span>
              </>
            ) : (
              <span className="font-bold">${p.price.toFixed(2)}</span>
            )}
          </div>

          <motion.button
            whileTap={{ scale: 0.93 }}
            onClick={handleAdd}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold
              ${added ? "bg-emerald-500" : "bg-blue-500 hover:bg-blue-400"}`}
          >
            {added ? (
              <CheckCircleIcon className="w-4 h-4" />
            ) : (
              <ShoppingCartIcon className="w-4 h-4" />
            )}
            {added ? "¡Añadido!" : "Añadir"}
          </motion.button>
        </div>

        {/* 📋 Info extra */}
        <p className="text-xs text-gray-400">
          {(Array.isArray(p.genre) ? p.genre.join(", ") : p.genre) || "Sin género"} ·{" "}
          {(Array.isArray(p.platform) ? p.platform.join(", ") : p.platform) || "Sin plataforma"} ·{" "}
          {p.category || "Sin categoría"}
        </p>
      </div>
    </motion.div>
  );
}
