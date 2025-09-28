"use client";

import upcomingGames from "../data/upcomingGames";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { useRef } from "react";

function EventCard({ event }) {
  return (
    <article
      className="group [perspective:1000px] w-[220px] sm:w-[240px] lg:w-[260px] h-[360px] flex-shrink-0 snap-start"
      title={event.name}
    >
      <div className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">

        {/* Frente */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden bg-[#0F1020]/90 [backface-visibility:hidden] shadow-lg group-hover:scale-[1.05] transition">
          <img
            src={event.cover}
            alt={event.name}
            className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute bottom-0 p-4 text-white">
            <h4 className="text-base font-bold line-clamp-2 drop-shadow-md">{event.name}</h4>
            <span className="inline-block mt-2 px-2 py-1 text-[11px] rounded-md font-semibold bg-gradient-to-r from-fuchsia-500 to-purple-600">
              {event.date}
            </span>
          </div>
        </div>

        {/* Reverso */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#1a0b2e] via-[#241239] to-[#2d1847] p-4 text-white [transform:rotateY(180deg)] [backface-visibility:hidden] flex flex-col justify-between shadow-xl">
          <div>
            <h4 className="text-lg font-semibold mb-1 text-fuchsia-300">{event.name}</h4>
            <p className="text-sm text-slate-300 line-clamp-3">{event.description}</p>
            <div className="mt-3 flex flex-wrap gap-1 text-xs">
              {event.platforms?.map((p) => (
                <span
                  key={p}
                  className="px-2 py-0.5 rounded-md bg-fuchsia-500/10 text-fuchsia-200"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* Botones */}
          <div className="flex gap-2 mt-3">
            {/* Botón morado: Ver más */}
            <Link
              to={`/producto/${event.id}`}
              className="flex-1 text-center px-3 py-2 rounded-md font-medium
                         bg-gradient-to-r from-fuchsia-500 via-purple-600 to-pink-500
                         hover:from-fuchsia-400 hover:via-purple-500 hover:to-pink-400
                         text-white shadow-md hover:shadow-lg transition transform hover:scale-105"
            >
              Ver más
            </Link>

            {/* Botón amarillo: Pre-compra */}
            {event.isPreorder && (
              <button
                className="flex-1 px-3 py-2 rounded-md font-medium
                           bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500
                           hover:from-yellow-300 hover:via-amber-400 hover:to-orange-400
                           text-black shadow-md hover:shadow-lg transition transform hover:scale-105"
              >
                Pre-compra
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function UpcomingEvents() {
  const trackRef = useRef(null);

  const scrollBy = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("article");
    const step = card ? (card.clientWidth + 24) * 3 : 780;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="my-20 px-4 max-w-7xl mx-auto">
      {/* Cabecera */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500/20 to-purple-600/20 p-2 shadow-lg">
            <Calendar className="w-7 h-7 text-fuchsia-400" />
          </div>
          <div>
            <h3 className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-400 to-pink-400">
              Próximamente
            </h3>
            <p className="text-slate-400 text-sm">
              Eventos y lanzamientos futuros
            </p>
          </div>
        </div>

        {/* Flechas (moradas como al inicio) */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollBy(-1)}
            className="w-10 h-10 flex items-center justify-center rounded-full
                       bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white
                       hover:scale-105 shadow-lg transition"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={() => scrollBy(1)}
            className="w-10 h-10 flex items-center justify-center rounded-full
                       bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white
                       hover:scale-105 shadow-lg transition"
            aria-label="Siguiente"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Carril horizontal */}
      <div
        ref={trackRef}
        className="flex overflow-x-auto gap-6 no-scrollbar snap-x snap-mandatory scroll-p-4 pb-2"
      >
        {upcomingGames.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
}
