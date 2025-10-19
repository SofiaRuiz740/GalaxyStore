import { useShop } from "../../store/ShopContext.jsx";
import ProductCard from "../../components/products/ProductCard.jsx";

export default function ExploreAll() {
  const { products } = useShop(); // ✅ Obtiene todos los productos desde el contexto

  return (
    <section className="container mx-auto px-6 py-16 text-white">
      {/* 🏷️ Encabezado */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-400 to-blue-500">
          Todos los juegos
        </h1>
        <p className="text-gray-400 text-sm mt-2">
          Explora el catálogo completo disponible en GalaxyStore
        </p>
      </div>

      {/* 🎮 Grilla de productos */}
      {products && products.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-300 py-20">
          <p>No hay productos disponibles por ahora.</p>
        </div>
      )}
    </section>
  );
}
