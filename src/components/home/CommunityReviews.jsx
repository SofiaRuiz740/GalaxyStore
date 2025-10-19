import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { useShop } from "../../store/ShopContext";

export default function CommunityReviews() {
  const { reviews } = useShop();

  if (!reviews.length) return null;

  return (
    <section className="my-20 px-4 max-w-7xl mx-auto">
      {/* Encabezado */}
      <div className="flex items-center justify-between mb-10">
        <h3 className="text-3xl font-extrabold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent font-exo">
          Opiniones de la Comunidad
        </h3>

        <Link
          to="/comunidad/resenas"
          className="px-5 py-2 rounded-lg font-semibold bg-gradient-to-r from-yellow-400 to-orange-500
                     hover:from-yellow-300 hover:to-orange-400 text-black text-sm shadow-md hover:shadow-lg transition"
        >
          Ver todas
        </Link>
      </div>

      {/* Tarjetas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {reviews.slice(0, 3).map((r) => (
          <div
            key={r.id}
            className="bg-[#18192e]/80 border border-white/10 hover:border-yellow-400/40
                       rounded-xl p-6 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,200,0,0.25)]
                       flex flex-col justify-between"
          >
            {/* Usuario */}
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-yellow-500 flex items-center justify-center text-black font-bold text-lg shadow-md">
                {r.author?.[0]?.toUpperCase() || "?"}
              </div>
              <div>
                <h4 className="text-white font-semibold text-lg">{r.author}</h4>
                <div className="flex text-yellow-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar
                      key={i}
                      size={14}
                      className={i < r.rating ? "text-yellow-400" : "text-gray-600"}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Comentario */}
            <p className="text-gray-300 text-sm leading-relaxed line-clamp-4 flex-1">
              {r.content}
            </p>

            {/* Rating */}
            <div className="mt-4 text-sm text-yellow-400 font-semibold">
              ⭐ {r.rating}/5
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
