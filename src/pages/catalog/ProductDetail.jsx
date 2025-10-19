import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useShop } from "../../store/ShopContext.jsx";
import { useAuth } from "../../store/AuthContext.jsx";
import RecommendedGrid from "../../components/home/RecommendedGrid.jsx";
import ReviewList from "../../components/products/ReviewList.jsx"; // ✅ nuevo import

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    products,
    addToCart,
    toggleWishlist,
    wishlist,
    addRecentlyViewed,
    reviews, // ✅ obtenemos las reseñas globales
  } = useShop();

  const { isLoggedIn } = useAuth();
  const [addedToCart, setAddedToCart] = useState(false);

  const product = products.find((p) => String(p.id) === String(id));

  // 👀 Guardar producto visto
  useEffect(() => {
    if (product) addRecentlyViewed(product);
  }, [product]);

  if (!product) {
    return (
      <section className="text-center py-20 text-white">
        <h2 className="text-3xl font-bold mb-4">Producto no encontrado</h2>
        <p className="text-gray-400 mb-6">
          El juego que buscas no existe o fue retirado.
        </p>
        <Link
          to="/catalogo"
          className="px-5 py-2 bg-fuchsia-600 hover:bg-fuchsia-500 rounded-lg font-semibold transition"
        >
          Volver al catálogo
        </Link>
      </section>
    );
  }

  // 🎯 Filtrar recomendados
  const related = products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.genre?.some((g) => product.genre?.includes(g)) ||
          p.platform?.some((pl) => product.platform?.includes(pl)))
    )
    .slice(0, 4);

  // 💬 Filtrar reseñas del producto
  const productReviews = reviews.filter((r) => String(r.productId) === String(product.id));

  // ❤️ Wishlist
  const isInWishlist = wishlist[product.id];

  const handleAddToCart = () => {
    if (!isLoggedIn) return navigate("/iniciar-sesion");
    addToCart(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
    navigate("/carrito");
  };

  const handleWishlist = () => {
    if (!isLoggedIn) return navigate("/iniciar-sesion");
    toggleWishlist(product.id);
    navigate("/lista-deseos");
  };

  return (
    <section className="max-w-6xl mx-auto py-10 text-white grid grid-cols-1 md:grid-cols-2 gap-10">
      {/* 🖼️ Imagen principal */}
      <div className="flex flex-col gap-4">
        <img
          src={product.cover}
          alt={product.name}
          className="rounded-xl shadow-lg w-full object-cover"
        />

        {/* Miniaturas */}
        <div className="flex gap-3 overflow-x-auto">
          {product.screenshots?.map((shot, index) => (
            <img
              key={index}
              src={shot}
              alt={`Screenshot ${index + 1}`}
              className="w-32 h-20 object-cover rounded-md border border-fuchsia-500/20 hover:border-fuchsia-400 transition"
            />
          ))}
        </div>
      </div>

      {/* ℹ️ Info del producto */}
      <div className="flex flex-col gap-4">
        <h1 className="text-4xl font-extrabold">{product.name}</h1>

        <div className="flex flex-wrap gap-3 text-sm text-gray-400">
          <span className="px-3 py-1 bg-fuchsia-700/20 rounded-lg border border-fuchsia-500/30">
            {product.category}
          </span>
          {product.genre?.map((g, i) => (
            <span
              key={i}
              className="px-3 py-1 bg-blue-700/20 rounded-lg border border-blue-500/30"
            >
              {g}
            </span>
          ))}
          {product.platform?.map((p, i) => (
            <span
              key={i}
              className="px-3 py-1 bg-purple-700/20 rounded-lg border border-purple-500/30"
            >
              {p}
            </span>
          ))}
        </div>

        <p className="text-gray-300 leading-relaxed">{product.description}</p>

        <div className="text-3xl font-bold text-emerald-400">
          ${product.price.toFixed(2)}
        </div>

        <div className="text-yellow-400 text-lg font-semibold">
          ⭐ {product.rating} / 5
        </div>

        {/* 🛒 Botones */}
        <div className="flex gap-4 mt-6">
          <button
            onClick={handleAddToCart}
            className={`px-5 py-2 rounded-lg font-semibold transition 
              ${
                addedToCart
                  ? "bg-emerald-600"
                  : "bg-fuchsia-600 hover:bg-fuchsia-500"
              }
            `}
          >
            {addedToCart ? "Añadido al carrito ✅" : "Añadir al carrito"}
          </button>

          <button
            onClick={handleWishlist}
            className={`px-5 py-2 rounded-lg font-semibold transition 
              ${
                isInWishlist
                  ? "bg-pink-600 text-white"
                  : "bg-gray-800 hover:bg-gray-700 text-white"
              }`}
          >
            {isInWishlist ? "💖 En wishlist" : "Añadir a wishlist"}
          </button>
        </div>

        <Link
          to="/catalogo"
          className="mt-6 inline-block text-fuchsia-400 hover:text-fuchsia-300 font-semibold transition"
        >
          ← Volver al catálogo
        </Link>
      </div>

      {/* 🎮 Recomendados */}
      {related.length > 0 && (
        <div className="col-span-2 mt-16">
          <RecommendedGrid products={related} />
        </div>
      )}

      {/* 🗨️ Reseñas del producto */}
      <div className="col-span-2 mt-16">
        <h2 className="text-2xl font-bold text-fuchsia-400 mb-4">
          Opiniones de la comunidad
        </h2>
        <ReviewList items={productReviews} />
      </div>
    </section>
  );
}
