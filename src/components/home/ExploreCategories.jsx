import { Link } from "react-router-dom";

// 🖼️ Importa los fondos y personajes desde src/assets
import god from "../../assets/god.svg";
import resident from "../../assets/resident.svg";
import star from "../../assets/star.svg";
import ea from "../../assets/ea.svg";
import minecraft from "../../assets/minecraft.svg";
import react from "../../assets/react.svg";
import zelda from "../../assets/zelda.svg";
import messi from "../../assets/messi.svg";
import steve from "../../assets/steve.svg";
import sara from "../../assets/sara.svg";
import linkChar from "../../assets/link.svg";
import leon from "../../assets/leon.svg";
import kratos from "../../assets/kratos.svg";
import nintendo from "../../assets/nintendo.svg";
import pc from "../../assets/pc.svg";
import play from "../../assets/play.svg";
import xbox from "../../assets/xbox.svg";
import hp from "../../assets/hp.svg";
import xboxmarca from "../../assets/xboxmarca.svg";
import nintendomarca from "../../assets/nintendomarca.svg";
import playmarca from "../../assets/playmarca.svg";


// 🎮 GÉNEROS (con slugs reales)
const genres = [
  {
    name: "Acción y Aventura",
    slug: "accion-y-aventura",
    bg: god,
    character: kratos,
    position: "-top-24 scale-[1.3]",
  },
  {
    name: "Terror y Horror",
    slug: "terror-y-horror",
    bg: resident,
    character: leon,
    position: "-top-16 scale-[1.15]",
  },
  {
    name: "RPG y Fantasía",
    slug: "rpg-y-fantasia",
    bg: zelda,
    character: linkChar,
    position: "-top-20 scale-[1.25]",
  },
  {
    name: "Estrategia y Táctica",
    slug: "estrategia-y-tactica",
    bg: star,
    character: sara,
    position: "-top-14 scale-[1.1]",
  },
  {
    name: "Simulación y Gestión",
    slug: "simulacion-y-gestion",
    bg: minecraft,
    character: steve,
    position: "-top-18 scale-[1.2]",
  },
  {
    name: "Deportes y Carreras",
    slug: "deportes-y-carreras",
    bg: ea,
    character: messi,
    position: "-top-20 scale-[1.25]",
  },
];

// 💻 PLATAFORMAS (slugs reales)
const platforms = [
  { name: "PC", slug: "pc", bg: hp, character: pc, position: "-top-10 scale-[1.2]" },
  { name: "PlayStation", slug: "playstation", bg: playmarca, character: play , position: "-top-16 scale-[1.15]" },
  { name: "Xbox", slug: "xbox", bg: xboxmarca, character: xbox, position: "-top-20 scale-[1.2]" },
  { name: "Nintendo Switch", slug: "nintendo-switch", bg: nintendomarca, character: nintendo, position: "-top-18 scale-[1.15]" },
];

// 🤝 MODOS (slugs reales)
const modes = [
  { name: "Solitario", slug: "solitario", bg: ea, character: react, position: "-top-16 scale-[1.1]" },
  { name: "Cooperativo", slug: "cooperativo", bg: star, character: god, position: "-top-20 scale-[1.25]" },
  { name: "Multijugador Online", slug: "multijugador-online", bg: resident, character: zelda, position: "-top-18 scale-[1.2]" },
];

// 🧩 Tarjeta individual optimizada
function CategoryCard({ item, basePath }) {
  return (
    <Link
      to={`${basePath}/${item.slug}`}
      className="relative group rounded-xl shadow-lg border border-transparent bg-[#0e0e1a]
                 hover:border-fuchsia-400/20 transition-all duration-300 overflow-visible w-full h-[280px]"
    >
      {/* Fondo (lazy load) */}
      <img
        src={item.bg}
        alt={`${item.name} background`}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover opacity-75 will-change-transform"
      />

      {/* Capa oscura */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-10 pointer-events-none" />

      {/* Personaje */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 z-20 flex justify-center items-end h-[280px] pointer-events-none ${item.position}`}
      >
        <img
          src={item.character}
          alt={item.name}
          loading="lazy"
          decoding="async"
          className="object-contain will-change-transform transition-transform duration-500 ease-out
                     group-hover:scale-110 group-hover:-translate-y-2 drop-shadow-[0_0_20px_rgba(0,0,0,0.4)]"
        />
      </div>

      {/* Nombre */}
      <div className="absolute bottom-0 inset-x-0 z-30 flex items-end justify-center h-[110px] bg-gradient-to-t from-black/90 via-black/50 to-transparent rounded-b-xl">
        <h3 className="text-white text-2xl font-bold mb-4 drop-shadow-md font-exo">{item.name}</h3>
      </div>
    </Link>
  );
}

// 🧭 Sección genérica
function ExploreSection({ title, data, basePath }) {
  return (
    <div className="overflow-visible">
      <h2 className="text-3xl font-extrabold text-white text-center mb-14 font-exo">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-40 overflow-visible">
        {data.map((item) => (
          <CategoryCard key={item.slug} item={item} basePath={basePath} />
        ))}
      </div>
    </div>
  );
}

// 🌌 Principal
export default function ExploreCategories() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto space-y-40 overflow-visible">
      <ExploreSection title="Explora por género" data={genres} basePath="/catalogo/genero" />
      <ExploreSection title="Explora por plataforma" data={platforms} basePath="/catalogo/plataforma" />
      <ExploreSection title="Explora por modo de juego" data={modes} basePath="/catalogo/modo" />
    </section>
  );
}
