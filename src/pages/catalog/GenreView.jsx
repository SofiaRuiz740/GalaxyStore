import { useParams, Link } from "react-router-dom";
import ProductCard from "../../components/products/ProductCard.jsx";
import { useShop } from "../../store/ShopContext.jsx"; // ✅ usamos el contexto global

const GENRE_TITLES = {
  "terror-y-horror": "Terror y Horror",
  "accion-y-aventura": "Acción y Aventura",
  "rpg-y-fantasia": "RPG y Fantasía",
  "estrategia-y-tactica": "Estrategia y Táctica",
  "simulacion-y-gestion": "Simulación y Gestión",
  "deportes-y-carreras": "Deportes y Carreras",
};

const GENRE_DESCRIPTIONS = {
  "terror-y-horror":
    "Prepárate para vivir pesadillas interactivas con los mejores juegos de terror, suspenso y horror psicológico.",
  "accion-y-aventura":
    "Embárcate en aventuras épicas llenas de acción, combates y exploración sin límites.",
  "rpg-y-fantasia":
    "Sumérgete en mundos mágicos, historias profundas y decisiones que forjan tu destino.",
  "estrategia-y-tactica":
    "Demuestra tu ingenio en juegos donde cada movimiento cuenta y la planificación es clave.",
  "simulacion-y-gestion":
    "Crea, administra y construye tu propio imperio o simulador de vida ideal.",
  "deportes-y-carreras":
    "Adrenalina pura: desde campos de fútbol hasta pistas de alta velocidad.",
};

export default function GenreView() {
  const { genre } = useParams();
  const { products } = useShop(); // ✅ obtenemos los productos desde el contexto

  const readableName = GENRE_TITLES[genre] || "Género desconocido";
  const description =
    GENRE_DESCRIPTIONS[genre] ||
    "Descubre juegos destacados de esta categoría.";

  // ✅ Filtra productos desde el contexto, no desde el archivo local
  const filteredGames = products.filter((p) =>
    p.genre?.some((g) => g.toLowerCase().includes(readableName.toLowerCase()))
  );

  return (
    <section className="container mx-auto px-6 py-16 text-white">
      {/* Encabezado */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-fuchsia-400 mb-3 font-exo">
          {readableName}
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
          {description}
        </p>
      </div>

      {/* Resultados */}
      {filteredGames.length === 0 ? (
        <div className="bg-gray-800/40 p-8 rounded-xl border border-white/10 text-center text-gray-300">
          No hay juegos disponibles para este género.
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
