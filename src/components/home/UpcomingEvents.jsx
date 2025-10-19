"use client";

import { Link } from "react-router-dom";
import { CalendarDays, Flame } from "lucide-react";
import { useShop } from "../../store/ShopContext.jsx"; // ✅ usamos el contexto global

export default function UpcomingEvents() {
  const { getUpcomingEvents } = useShop(); // ✅ obtenemos función del contexto
  const limitedEvents = getUpcomingEvents(5); // ✅ limitamos a 5 eventos

  return (
    <section className="my-24 px-6 max-w-6xl mx-auto">
      {/* 🔹 Encabezado */}
      <div className="mb-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center justify-center rounded-xl bg-fuchsia-600/10 border border-fuchsia-500/20 p-3">
            <CalendarDays className="w-7 h-7 text-fuchsia-400" />
          </div>
          <div>
            <h3 className="text-3xl font-extrabold text-white font-exo">
              Próximos lanzamientos
            </h3>
            <p className="text-gray-400 text-sm">
              Noticias y eventos que no te puedes perder
            </p>
          </div>
        </div>

        <Link
          to="/comunidad/eventos"
          className="px-5 py-2 rounded-lg font-medium
                     bg-gradient-to-r from-fuchsia-600 to-purple-600
                     hover:from-fuchsia-500 hover:to-purple-500
                     text-white text-sm shadow-md hover:shadow-fuchsia-500/40
                     transition transform hover:scale-105"
        >
          Ver todos
        </Link>
      </div>

      {/* 🔹 Lista tipo “feed” */}
      <div className="flex flex-col divide-y divide-white/10">
        {limitedEvents.map((ev) => (
          <EventRow key={ev.id} ev={ev} />
        ))}
      </div>
    </section>
  );
}

/* 🎮 Fila individual */
function EventRow({ ev }) {
  let formattedDate = "Próximamente";
  if (ev.date) {
    try {
      formattedDate = new Date(ev.date).toLocaleDateString("es-ES", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      formattedDate = "Próximamente";
    }
  }

  const isSoon =
    ev.date &&
    (new Date(ev.date) - new Date()) / (1000 * 60 * 60 * 24) <= 10;

  return (
    <Link
      to={`/comunidad/evento/${ev.id}`}  // ✅ CORREGIDO: ruta singular
      className="flex flex-col sm:flex-row gap-6 py-6 group transition-all
                 hover:bg-[#151a2f]/60 hover:shadow-[0_4px_25px_rgba(129,59,208,0.15)]
                 rounded-2xl px-4 cursor-pointer no-underline"
    >
      <div className="relative w-full sm:w-60 h-36 rounded-lg overflow-hidden flex-shrink-0 bg-gradient-to-br from-[#1c1f30] to-[#121526] border border-white/5">
        <img
          src={
            ev.image ||
            "https://cdn.cloudflare.steamstatic.com/steam/apps/256658589/header.jpg"
          }
          alt={ev.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {isSoon && (
          <div className="absolute top-2 left-2 flex items-center gap-1 bg-gradient-to-r from-orange-500 to-red-600 text-white text-xs font-semibold px-2 py-0.5 rounded-md shadow-sm">
            <Flame className="w-3 h-3" />
            Trending
          </div>
        )}
      </div>

      <div className="flex flex-col justify-center flex-1">
        <h4 className="text-lg sm:text-xl font-semibold text-white mb-1 group-hover:text-fuchsia-400 transition-colors">
          {ev.title}
        </h4>

        <p className="text-sm text-gray-400 line-clamp-2 sm:line-clamp-3 leading-relaxed">
          {ev.description || "Sin descripción disponible."}
        </p>

        <p className="mt-3 text-xs text-gray-500 font-medium">{formattedDate}</p>
      </div>
    </Link>
  );
}
