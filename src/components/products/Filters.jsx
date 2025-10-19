import { useShop } from "../../store/ShopContext.jsx"

// 🔹 Opciones unificadas (label para mostrar, value para filtrar)
const GENRES = [
  { label: "Todos", value: "Todos" },
  { label: "Acción y aventura", value: "Acción y aventura" },
  { label: "Terror y horror", value: "Terror y horror" },
  { label: "RPG y fantasía", value: "RPG y fantasía" },
  { label: "Estrategia y táctica", value: "Estrategia y táctica" },
  { label: "Simulación y gestión", value: "Simulación y gestión" },
  { label: "Deportes y carreras", value: "Deportes y carreras" },
]

const PLATFORMS = [
  { label: "Todos", value: "Todos" },
  { label: "PC", value: "PC" },
  { label: "PlayStation", value: "PlayStation" },
  { label: "Xbox", value: "Xbox" },
  { label: "Nintendo Switch", value: "Nintendo Switch" },
]

const MODES = [
  { label: "Todos", value: "Todos" },
  { label: "Solitario", value: "Solitario" },
  { label: "Cooperativo", value: "Cooperativo" },
  { label: "Multijugador online", value: "Multijugador online" },
]

export default function Filters() {
  const { filters, setFilter, resetFilters } = useShop()

  return (
    <aside className="bg-gray-800/40 rounded-xl p-4 border border-white/10">
      <h3 className="font-semibold mb-3 text-fuchsia-400">Filtros</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* 🎮 Género */}
        <Select
          label="Género"
          value={filters.genre}
          options={GENRES}
          onChange={(v) => setFilter({ genre: v })}
        />

        {/* 💻 Plataforma */}
        <Select
          label="Plataforma"
          value={filters.platform}
          options={PLATFORMS}
          onChange={(v) => setFilter({ platform: v })}
        />

        {/* 🎮 Modo */}
        <Select
          label="Modo"
          value={filters.mode}
          options={MODES}
          onChange={(v) => setFilter({ mode: v })}
        />

        {/* 💰 Precio */}
        <div className="sm:col-span-2">
          <label className="text-sm text-gray-300">Precio</label>
          <div className="flex flex-col gap-2 mt-1">
            <input
              type="number"
              placeholder="Mínimo"
              className="w-full bg-gray-900/70 rounded px-2 py-1 border border-white/10 text-gray-200 placeholder-gray-500"
              value={filters.price?.[0] ?? ""}
              min={0}
              onChange={(e) => {
                const val = e.target.value
                setFilter({
                  price: [val === "" ? 0 : Number(val), filters.price?.[1] ?? 200],
                })
              }}
            />
            <input
              type="number"
              placeholder="Máximo"
              className="w-full bg-gray-900/70 rounded px-2 py-1 border border-white/10 text-gray-200 placeholder-gray-500"
              value={filters.price?.[1] ?? ""}
              min={0}
              onChange={(e) => {
                const val = e.target.value
                setFilter({
                  price: [filters.price?.[0] ?? 0, val === "" ? 200 : Number(val)],
                })
              }}
            />
          </div>
        </div>
      </div>

      {/* 🔁 Botón de reinicio */}
      <button
        onClick={resetFilters}
        className="mt-4 text-sm px-4 py-2 rounded-lg border border-white/10 hover:bg-white/10 transition text-gray-300"
      >
        Limpiar filtros
      </button>
    </aside>
  )
}

// 🔸 Subcomponente Select
function Select({ label, value, options, onChange }) {
  return (
    <div>
      <label className="text-sm text-gray-300">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full bg-gray-900/70 rounded-lg px-3 py-2 border border-white/10 text-gray-200 focus:outline-none focus:ring-1 focus:ring-fuchsia-500"
      >
        {options.map((op) => (
          <option key={op.value} value={op.value}>
            {op.label}
          </option>
        ))}
      </select>
    </div>
  )
}
