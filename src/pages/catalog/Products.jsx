import SearchBar from "../../components/layout/SearchBar.jsx";
import Filters from "../../components/products/Filters.jsx";
import ProductCard from "../../components/products/ProductCard.jsx";
import { useShop } from "../../store/ShopContext.jsx";

export default function Products() {
  // 🔹 Obtenemos los datos y filtros desde el contexto global
  const { filtered, filters, search } = useShop();

  // 🧠 Generar título dinámico según filtros activos
  const activeFilters = [];

  if (filters.genre !== "Todos") activeFilters.push(`Género: ${filters.genre}`);
  if (filters.platform !== "Todos") activeFilters.push(`Plataforma: ${filters.platform}`);
  if (filters.mode !== "Todos") activeFilters.push(`Modo: ${filters.mode}`);
  if (filters.price[0] > 0 || filters.price[1] < 200)
    activeFilters.push(`Precio: ${filters.price[0]} - ${filters.price[1]}`);
  if (search && search.trim() !== "")
    activeFilters.push(`Búsqueda: “${search.trim()}”`);

  const title =
    activeFilters.length > 0
      ? activeFilters.join(" • ")
      : "Catálogo de juegos";

  // 🔹 Los productos ya vienen filtrados desde el contexto
  const items = filtered;

  return (
    <section className="container mx-auto px-6 py-16 space-y-6 text-white">
      <h2 className="text-3xl font-bold text-fuchsia-400">{title}</h2>

      {/* 🔍 Barra de búsqueda */}
      <SearchBar />

      {/* 🧱 Filtros + Resultados */}
      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-6">
        {/* 🧩 Panel de filtros */}
        <Filters />

        {/* 🎮 Grilla de productos */}
        <div>
          {items.length === 0 ? (
            <div className="p-6 bg-gray-800/40 rounded-xl border border-white/10">
              <p className="text-gray-300">
                No hay resultados con los filtros actuales.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {items.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
