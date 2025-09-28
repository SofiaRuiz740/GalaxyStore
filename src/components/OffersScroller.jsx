import { Link } from "react-router-dom"
import { FaTags } from "react-icons/fa"

export default function OffersScroller({ offers }) {
  const duplicatedOffers = offers ? offers.concat(offers) : []

  return (
    <section className="my-24 relative">
      <div className="mb-6 flex items-center gap-2">
        <FaTags className="text-pink-500 text-2xl" />
        <h2 className="text-3xl font-bold text-white">Ofertas Destacadas</h2>
      </div>

      {offers && offers.length > 0 ? (
        <div className="relative overflow-hidden">
          <div
            className="flex gap-6 animate-scroll-x"
            style={{
              width: `${duplicatedOffers.length * 260}px`,
              animation: 'scroll-x 40s linear infinite',
            }}
          >
            {duplicatedOffers.map((p, i) => (
              <Link
                key={i}
                to="/ofertas"
                className="group flex-shrink-0 w-64 h-96 relative rounded-xl overflow-hidden
                           shadow-lg bg-zinc-900/80 backdrop-blur border border-zinc-700
                           hover:scale-[1.03] hover:border-pink-500 transition-transform duration-500
                           active:ring-2 active:ring-pink-400/60 active:bg-pink-500/10"
              >
                {/* Imagen */}
                <img
                  src={p.cover}
                  alt={p.name}
                  className="absolute inset-0 w-full h-full object-cover brightness-75 group-hover:scale-110 transition-transform duration-700"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                {/* Contenido */}
                <div className="relative z-10 p-4 flex flex-col justify-between h-full">
                  {/* Badge descuento */}
                  {p.discount && (
                    <span className="self-start bg-pink-600/80 text-white text-xs font-semibold px-2 py-1 rounded-full shadow">
                      -{p.discount}%
                    </span>
                  )}

                  {/* Info producto */}
                  <div className="mt-auto">
                    <h4 className="text-lg font-bold text-white mb-1 truncate">
                      {p.name}
                    </h4>
                    <div className="flex items-center gap-2">
                      {p.oldPrice && (
                        <span className="text-sm text-gray-300 line-through">
                          ${p.oldPrice.toFixed(2)}
                        </span>
                      )}
                      <span className="text-pink-400 font-bold text-lg bg-pink-900/40 px-2 py-1 rounded-md transition-colors duration-300">
                        ${p.price.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-gray-400">No hay ofertas disponibles ahora mismo.</p>
      )}
    </section>
  )
}
