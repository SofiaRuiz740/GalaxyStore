import { useParams, Link } from "react-router-dom";
import ProductCard from "../../components/products/ProductCard.jsx";
import { useShop } from "../../store/ShopContext.jsx"; // ✅ usamos el contexto global

const PLATFORM_TITLES = {
  pc: "PC",
  playstation: "PlayStation",
  xbox: "Xbox",
  "nintendo-switch": "Nintendo Switch",
};

const PLATFORM_DESCRIPTIONS = {
  pc: "Explora los mejores títulos optimizados para PC. Disfruta gráficos de última generación y mods sin límites.",
  playstation:
    "Vive experiencias exclusivas, acción cinematográfica y franquicias legendarias en tu consola PlayStation.",
  xbox: "Descubre el poder de Xbox con títulos exclusivos, Game Pass y multijugador de alto nivel.",
  "nintendo-switch":
    "Juega donde quieras con la versatilidad de Nintendo Switch: diversión familiar, aventuras y clásicos reinventados.",
};

export default function PlatformView() {
  const { platform } = useParams();
  const { products } = useShop(); // ✅ obtenemos productos desde el contexto

  const readableName = PLATFORM_TITLES[platform] || "Plataforma desconocida";
  const description =
    PLATFORM_DESCRIPTIONS[platform] ||
    "Descubre los mejores juegos disponibles para esta plataforma.";

  // 🎮 Filtrar productos por plataforma (ya desde el contexto)
  const filteredGames = products.filter((p) =>
    p.platform?.some((pl) =>
      pl.toLowerCase().includes(readableName.toLowerCase())
    )
  );

  return (
    <section className="container mx-auto px-6 py-16 text-white">
      {/* 🧭 Encabezado */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-fuchsia-400 mb-3 font-exo">
          {readableName}
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
          {description}
        </p>
      </div>

      {/* 🎮 Resultados */}
      {filteredGames.length === 0 ? (
        <div className="bg-gray-800/40 p-8 rounded-xl border border-white/10 text-center text-gray-300">
          No hay juegos disponibles para esta plataforma.
          <Link
            to="/catalogo"
            className="block mt-4 text-fuchsia-400 hover:text-fuchsia-300 font-semibold transition"
          >
            ← Volver al catálogo
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredGames.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      )}
    </section>
  );
}
