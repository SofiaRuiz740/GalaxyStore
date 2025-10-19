import { useShop } from "../../store/ShopContext.jsx";
import { useAuth } from "../../store/AuthContext.jsx";
import ProductCard from "../../components/products/ProductCard.jsx";
import { Link } from "react-router-dom";

export default function Wishlist() {
  const { products, wishlist } = useShop();
  const { isLoggedIn } = useAuth();

  // 🔐 Mostrar aviso si no hay sesión iniciada
  if (!isLoggedIn) {
    return (
      <section className="min-h-[60vh] flex flex-col items-center justify-center text-center text-gray-300">
        <h2 className="text-2xl font-bold mb-4 text-fuchsia-400 font-exo">
          Acceso requerido
        </h2>
        <p className="mb-6 text-gray-400">
          Debes iniciar sesión para ver tu lista de deseos.
        </p>
        <Link
          to="/iniciar-sesion"
          className="bg-fuchsia-600 hover:bg-fuchsia-700 text-white px-6 py-2 rounded-lg font-exo transition"
        >
          Iniciar sesión
        </Link>
      </section>
    );
  }

  const items = products.filter((p) => wishlist[p.id]);
  const isEmpty = items.length === 0;

  return (
    <section className="container mx-auto px-6 py-16 text-white">
      <h2 className="text-3xl font-bold text-fuchsia-400 mb-6 font-exo">
        Mi lista de deseos 💖
      </h2>

      {isEmpty ? (
        <div className="text-center text-gray-300 py-10">
          <p className="mb-6 text-lg font-exo">
            Aún no tienes juegos en tu wishlist.
          </p>
          <Link
            to="/catalogo"
            className="bg-fuchsia-600 hover:bg-fuchsia-700 text-white px-6 py-2 rounded-lg font-exo transition"
          >
            Ir al catálogo
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      )}
    </section>
  );
}
