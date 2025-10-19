import { useParams, Link } from "react-router-dom";
import ProductCard from "../../components/products/ProductCard.jsx";
import { useShop } from "../../store/ShopContext.jsx"; // ✅ usamos el contexto global

// 🎮 Mapeo de modos amigables
const MODE_TITLES = {
  solitario: "Solitario",
  cooperativo: "Cooperativo",
  "multijugador-online": "Multijugador Online",
};

const MODE_DESCRIPTIONS = {
  solitario:
    "Juega a tu ritmo y disfruta aventuras épicas para un solo jugador, con historias profundas e inmersivas.",
  cooperativo:
    "Comparte la diversión con tus amigos y supera desafíos en equipo en estos emocionantes modos cooperativos.",
  "multijugador-online":
    "Compite o colabora con jugadores de todo el mundo en experiencias multijugador en línea inolvidables.",
};

export default function ModeView() {
  const { mode } = useParams();
  const { products } = useShop(); // ✅ obtenemos los productos del contexto

  const readableName = MODE_TITLES[mode] || "Modo de juego";
  const description =
    MODE_DESCRIPTIONS[mode] ||
    "Explora los mejores títulos según el tipo de experiencia que prefieras.";

  // 🕹️ Filtrar productos por modo
  const filteredGames = products.filter((p) => {
    const modes = Array.isArray(p.mode)
      ? p.mode
      : [p.mode || p.category || ""];
    return modes.some((m) =>
      m.toLowerCase().includes(readableName.toLowerCase())
    );
  });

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
          No hay juegos disponibles para este modo de juego.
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
