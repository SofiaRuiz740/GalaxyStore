import { Link } from "react-router-dom"
import {
  ArrowRight,
  Gamepad2,        // Consola (Xbox / PlayStation)
  Monitor,         // PC
  Laptop,          // Switch (portátil)
  User,            // Un jugador
  Users,           // Multijugador
  Crosshair,       // Shooter
  Swords,          // RPG
  Car,             // Carreras
  Trophy,          // Deportes
  Brain,           // Estrategia
  Sparkles,        // Indie
} from "lucide-react"

// Tarjeta reutilizable
function ExploreCard({ label, to, icon, withArrow = false, variant = "default" }) {
  return (
    <Link to={to} className={`card card-${variant}`}>
      <div className="card-content">
        <span className="card-icon">{icon}</span>
        <h4 className="card-label">{label}</h4>
      </div>

      {withArrow && (
        <div className="card-arrow">
          <ArrowRight size={20} />
        </div>
      )}
    </Link>
  )
}

// Plataformas
const platforms = [
  { label: "Xbox", to: "/productos?plataforma=xbox", icon: <Gamepad2 size={42} />, variant: "platform" },
  { label: "PlayStation", to: "/productos?plataforma=playstation", icon: <Gamepad2 size={42} />, variant: "platform" },
  { label: "PC", to: "/productos?plataforma=pc", icon: <Monitor size={42} />, variant: "platform" },
  { label: "Nintendo Switch", to: "/productos?plataforma=switch", icon: <Laptop size={42} />, variant: "platform" },
]

// Modos
const modes = [
  { label: "Un jugador", to: "/productos?modo=un-jugador", icon: <User size={42} />, variant: "mode" },
  { label: "Multijugador", to: "/productos?modo=multijugador", icon: <Users size={42} />, variant: "mode" },
]

// Géneros
const genres = [
  { label: "Shooter", to: "/productos?genero=shooter", icon: <Crosshair size={42} />, variant: "genre" },
  { label: "RPG", to: "/productos?genero=rpg", icon: <Swords size={42} />, variant: "genre" },
  { label: "Carreras", to: "/productos?genero=carreras", icon: <Car size={42} />, variant: "genre" },
  { label: "Deportes", to: "/productos?genero=deportes", icon: <Trophy size={42} />, variant: "genre" },
  { label: "Estrategia", to: "/productos?genero=estrategia", icon: <Brain size={42} />, variant: "genre" },
  { label: "Indie", to: "/productos?genero=indie", icon: <Sparkles size={42} />, variant: "genre" },
]

// Componente principal
export default function ExploreCategories() {
  return (
    <section className="explore">
      <h2 className="explore-title">Explorar</h2>

      {/* Plataformas */}
      <div className="explore-section">
        <h3 className="explore-subtitle">Plataformas</h3>
        <div className="explore-grid grid-4">
          {platforms.map((p) => (
            <ExploreCard key={p.label} {...p} />
          ))}
        </div>
      </div>

      {/* Modos */}
      <div className="explore-section">
        <h3 className="explore-subtitle">Modos de juego</h3>
        <div className="explore-grid grid-2">
          {modes.map((m) => (
            <ExploreCard key={m.label} {...m} withArrow />
          ))}
        </div>
      </div>

      {/* Géneros */}
      <div className="explore-section">
        <h3 className="explore-subtitle">Géneros</h3>
        <div className="explore-grid grid-3">
          {genres.map((g) => (
            <ExploreCard key={g.label} {...g} withArrow />
          ))}
        </div>
      </div>
    </section>
  )
}
