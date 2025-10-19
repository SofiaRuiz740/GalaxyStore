import { useShop } from "../../store/ShopContext";
import ProductCard from "../../components/products/ProductCard.jsx";

export default function ExploreNew() {
  const { products } = useShop();

  // 🔹 Filtrar todos los productos marcados como nuevos
  const newReleases = products.filter((p) => p.isNew);

  return (
    <section className="container mx-auto px-6 py-16 text-white">
      {/* 🏷️ Encabezado */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-400 to-blue-500">
          Novedades Recientes
        </h1>
        <p className="text-gray-400 text-sm mt-2">
          Descubre los últimos lanzamientos disponibles en GalaxyStore
        </p>
      </div>

      {/* 🎮 Cuadrícula de productos */}
      {newReleases && newReleases.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {newReleases.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-300 py-20">
          <p>No hay lanzamientos nuevos por ahora.</p>
        </div>
      )}
    </section>
  );
}
