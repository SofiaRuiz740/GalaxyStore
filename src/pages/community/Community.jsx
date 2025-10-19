import { Link } from "react-router-dom";
import { MessageSquare, CalendarDays } from "lucide-react";

export default function Community() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20 text-white bg-[#0b0c22]">
      <div className="max-w-4xl text-center">
        {/* 🔹 Título principal */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-fuchsia-400 mb-4 font-exo drop-shadow-[0_0_15px_rgba(236,72,153,0.4)]">
          Comunidad Galaxy
        </h1>
        <p className="text-gray-300 mb-12 text-lg leading-relaxed">
          Explora reseñas, comparte tus experiencias y mantente al día con los
          próximos eventos y lanzamientos de la comunidad gamer.
        </p>

        {/* 🔹 Opciones principales */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* 📝 Reseñas */}
          <Link
            to="/comunidad/resenas"
            className="group bg-gradient-to-br from-[#18192e] to-[#141628] border border-fuchsia-500/10 hover:border-fuchsia-400/40
                       rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-all duration-300
                       hover:shadow-[0_0_20px_rgba(236,72,153,0.25)] hover:scale-105"
          >
            <div className="bg-fuchsia-600/20 p-4 rounded-full mb-4 group-hover:bg-fuchsia-600/30 transition">
              <MessageSquare className="w-10 h-10 text-fuchsia-400" />
            </div>
            <h2 className="text-2xl font-bold mb-2 text-white">
              Reseñas de jugadores
            </h2>
            <p className="text-gray-400 text-sm">
              Lee las opiniones y valoraciones de la comunidad sobre los juegos
              más populares.
            </p>
          </Link>

          {/* 📅 Eventos */}
          <Link
            to="/comunidad/eventos"
            className="group bg-gradient-to-br from-[#18192e] to-[#141628] border border-fuchsia-500/10 hover:border-fuchsia-400/40
                       rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-all duration-300
                       hover:shadow-[0_0_20px_rgba(236,72,153,0.25)] hover:scale-105"
          >
            <div className="bg-purple-600/20 p-4 rounded-full mb-4 group-hover:bg-purple-600/30 transition">
              <CalendarDays className="w-10 h-10 text-purple-400" />
            </div>
            <h2 className="text-2xl font-bold mb-2 text-white">
              Próximos eventos
            </h2>
            <p className="text-gray-400 text-sm">
              Descubre lanzamientos, betas y actividades especiales de tus
              juegos favoritos.
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}
