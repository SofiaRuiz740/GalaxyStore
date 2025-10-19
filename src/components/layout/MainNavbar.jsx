import { NavLink, Link } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDownIcon } from "@heroicons/react/24/solid";
import clsx from "clsx";

/* === ESTILO BASE DE LINKS === */
const baseLink =
  "relative px-4 py-3 text-base font-medium tracking-wide flex items-center gap-1 text-gray-200 transition-all duration-300 hover:text-fuchsia-400";

export default function MainNavbar() {
  const [open, setOpen] = useState(null);
  const toggle = (menu) => setOpen(open === menu ? null : menu);

  return (
    <nav className="fixed top-24 left-0 w-full bg-[#0b0c22]/95 border-b border-fuchsia-500/20 shadow-md backdrop-blur-md z-[9999]">
      <div className="container mx-auto flex items-center justify-center gap-8 h-14 font-poppins">
        <NavItem to="/" label="Inicio" />
        <DropdownMega
          label="Catálogo"
          open={open === "catalogo"}
          onHover={() => toggle("catalogo")}
          columns={[
            {
              title: "Por género",
              items: [
                { label: "Acción y aventura", to: "/catalogo/genero/accion-y-aventura" },
                { label: "Terror y horror", to: "/catalogo/genero/terror-y-horror" },
                { label: "RPG y fantasía", to: "/catalogo/genero/rpg-y-fantasia" },
                { label: "Estrategia y táctica", to: "/catalogo/genero/estrategia-y-tactica" },
                { label: "Simulación y gestión", to: "/catalogo/genero/simulacion-y-gestion" },
                { label: "Deportes y carreras", to: "/catalogo/genero/deportes-y-carreras" },
              ],
            },
            {
              title: "Por plataforma",
              items: [
                { label: "PC", to: "/catalogo/plataforma/pc" },
                { label: "PlayStation", to: "/catalogo/plataforma/playstation" },
                { label: "Xbox", to: "/catalogo/plataforma/xbox" },
                { label: "Nintendo Switch", to: "/catalogo/plataforma/nintendo-switch" },
              ],
            },
            {
              title: "Por modo de juego",
              items: [
                { label: "Solitario", to: "/catalogo/modo/solitario" },
                { label: "Cooperativo", to: "/catalogo/modo/cooperativo" },
                { label: "Multijugador online", to: "/catalogo/modo/multijugador-online" },
              ],
            },
            {
              title: "Explorar",
              items: [
                { label: "Todos los juegos", to: "/catalogo/explorar/todos" },
                { label: "Novedades recientes", to: "/catalogo/explorar/novedades" },
                { label: "Más vendidos", to: "/catalogo/explorar/mas-vendidos" },
              ],
            },
          ]}
        />
        <DropdownSimple
          label="Ofertas"
          open={open === "ofertas"}
          onHover={() => toggle("ofertas")}
          items={[
            { label: "Ofertas de la semana", to: "/ofertas/semana" },
            { label: "Mega descuentos", to: "/ofertas/mega" },
            { label: "Promos y paquetes", to: "/ofertas/promociones" },
            { label: "Juegos gratuitos", to: "/ofertas/gratis" },
          ]}
        />
        <DropdownSimple
          label="Mi biblioteca"
          open={open === "biblioteca"}
          onHover={() => toggle("biblioteca")}
          items={[
            { label: "Mi biblioteca", to: "/biblioteca" },
            { label: "Mis juegos", to: "/biblioteca/mis-juegos" },
          ]}
        />
        <DropdownSimple
          label="Comunidad"
          open={open === "comunidad"}
          onHover={() => toggle("comunidad")}
          items={[
            { label: "Reseñas", to: "/comunidad/resenas" },
            { label: "Próximos eventos", to: "/comunidad/eventos" },
          ]}
        />
        <DropdownSimple
          label="Soporte"
          open={open === "soporte"}
          onHover={() => toggle("soporte")}
          items={[
            { label: "Centro de ayuda", to: "/soporte/centro" },
            { label: "Preguntas frecuentes", to: "/soporte/preguntas-frecuentes" },
            { label: "Reembolsos", to: "/soporte/reembolsos" },
            { label: "Estado del servicio", to: "/soporte/estado" },
            { label: "Contacto", to: "/soporte/contacto" },
          ]}
        />
      </div>
    </nav>
  );
}

/* === NAV ITEM === */
function NavItem({ to, label }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        clsx(
          baseLink,
          isActive ? "text-fuchsia-400" : "hover:text-fuchsia-400"
        )
      }
    >
      {label}
    </NavLink>
  );
}

/* === DROPDOWN SIMPLE === */
function DropdownSimple({ label, open, onHover, items }) {
  return (
    <div className="relative group" onMouseEnter={onHover} onMouseLeave={onHover}>
      <button className={baseLink}>
        {label}
        <ChevronDownIcon
          className={`w-4 h-4 text-fuchsia-400 ml-1 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 top-full mt-2 bg-[#18192e]/95 border border-fuchsia-500/10 rounded-lg shadow-2xl w-56 p-3 z-[10000] backdrop-blur-md"
          >
            {items.map((item, i) => (
              <Link
                key={i}
                to={item.to}
                className="block px-3 py-1.5 rounded-md text-gray-200 hover:bg-fuchsia-500/20 hover:text-fuchsia-300 transition-all duration-200"
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* === DROPDOWN MEGA === */
function DropdownMega({ label, open, onHover, columns }) {
  return (
    <div className="relative group" onMouseEnter={onHover} onMouseLeave={onHover}>
      <button className={baseLink}>
        {label}
        <ChevronDownIcon
          className={`w-4 h-4 text-fuchsia-400 ml-1 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="absolute left-1/2 -translate-x-1/2 top-full mt-2 bg-[#18192e]/95 border border-fuchsia-500/10 rounded-xl shadow-2xl p-6 grid grid-cols-4 gap-6 w-[800px] z-[10000] backdrop-blur-md"
          >
            {columns.map((col, i) => (
              <div key={i}>
                <h4 className="text-sm font-semibold text-fuchsia-400 uppercase mb-3 tracking-wide">
                  {col.title}
                </h4>
                <div className="space-y-1">
                  {col.items.map((item, j) => (
                    <Link
                      key={j}
                      to={item.to}
                      className="block py-1.5 px-2 rounded-md text-gray-200 hover:bg-fuchsia-500/20 hover:text-fuchsia-300 transition-all duration-200"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
