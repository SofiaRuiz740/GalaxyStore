import { FaStar } from "react-icons/fa";
import { useShop } from "../../store/ShopContext.jsx";

export default function Reviews() {
  const { reviews } = useShop(); // ✅ ahora viene del contexto global

  return (
    <section className="container mx-auto px-6 py-16 text-white">
      <h1 className="text-3xl font-bold text-fuchsia-400 mb-6 font-exo">
        Reseñas de la Comunidad
      </h1>
      <p className="text-gray-300 mb-10 max-w-3xl">
        Opiniones, valoraciones y experiencias compartidas por nuestra comunidad.
      </p>

      {reviews.length === 0 ? (
        <div className="p-6 bg-gray-800/40 rounded-xl border border-white/10">
          <p className="text-gray-300">No hay reseñas publicadas aún.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((r) => (
            <div
              key={r.id}
              className="bg-[#18192e]/80 border border-fuchsia-500/10 rounded-xl p-6
                         hover:bg-fuchsia-500/10 hover:border-fuchsia-400/40 transition-all duration-300
                         flex flex-col justify-between shadow-md hover:shadow-fuchsia-500/20"
            >
              {/* 👤 Usuario y rating */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-fuchsia-500 flex items-center justify-center text-black font-bold text-lg shadow-md">
                  {r.author?.[0]?.toUpperCase()}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{r.author}</h3>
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

              {/* 📝 Contenido */}
              <h4 className="text-fuchsia-300 font-semibold mb-1">{r.title}</h4>
              <p className="text-gray-400 text-sm mb-3">{r.date}</p>
              <p className="text-gray-300 text-sm leading-relaxed flex-1">{r.content}</p>

              <p className="text-yellow-400 font-semibold mt-4">⭐ {r.rating}/5</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
