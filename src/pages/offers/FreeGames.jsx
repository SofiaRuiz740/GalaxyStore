import { useShop } from "../../store/ShopContext.jsx";

export default function FreeGames() {
  const { freeGames } = useShop(); // ✅ ahora vienen del contexto

  return (
    <section className="container mx-auto px-6 py-16 text-white">
      <h1 className="text-3xl font-bold text-fuchsia-400 mb-4">
        Juegos Gratuitos
      </h1>
      <p className="text-gray-300 mb-8">
        Disfruta de títulos populares totalmente gratis. ¡Sin costo y sin
        trucos!
      </p>

      {freeGames.length === 0 ? (
        <div className="p-6 bg-gray-800/40 rounded-xl border border-white/10">
          <p className="text-gray-300">No hay juegos gratuitos disponibles.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {freeGames.map((game) => (
            <div
              key={game.id}
              className="bg-[#18192e]/80 border border-fuchsia-500/10 hover:border-fuchsia-400/40
                         rounded-xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_15px_rgba(236,72,153,0.3)]"
            >
              <img
                src={game.image}
                alt={game.name}
                className="w-full h-48 object-cover"
              />

              <div className="p-5">
                <h3 className="text-lg font-semibold text-fuchsia-300">
                  {game.name}
                </h3>
                <p className="text-sm text-gray-400 mt-1">
                  {game.category} · {game.mode}
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  {game.platform.join(" / ")}
                </p>

                <div className="mt-4 text-center">
                  <span className="text-emerald-400 font-bold text-sm bg-emerald-900/40 px-3 py-1 rounded-lg">
                    GRATIS
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
