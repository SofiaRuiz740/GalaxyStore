// src/components/Filters.jsx
import { useShop } from '../store/ShopContext'

const GENRES = ['Todos', 'RPG', 'Roguelike', 'Carreras', 'Plataformas', 'Acción', 'Simulación']
const PLATFORMS = ['Todos', 'PC', 'Xbox', 'PlayStation', 'Switch']
const CATEGORIES = ['Todos', 'AAA', 'Indie', 'First-Party']

export default function Filters() {
  const { filters, setFilter, resetFilters } = useShop()

  return (
    <aside className="bg-gray-800/40 rounded-xl p-4 border border-white/10">
      <h3 className="font-semibold mb-3">Filtros</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Select
          label="Género"
          value={filters.genre}
          options={GENRES}
          onChange={(v) => setFilter({ genre: v })}
        />

        <Select
          label="Plataforma"
          value={filters.platform}
          options={PLATFORMS}
          onChange={(v) => setFilter({ platform: v })}
        />

        <Select
          label="Categoría"
          value={filters.category}
          options={CATEGORIES}
          onChange={(v) => setFilter({ category: v })}
        />

        {/* Precio: inputs verticales con soporte a vacío */}
        <div className="sm:col-span-2">
          <label className="text-sm text-gray-300">Precio</label>
          <div className="flex flex-col gap-2 mt-1">
            <input
              type="number"
              placeholder="Mínimo"
              className="w-full bg-gray-900/70 rounded px-2 py-1 border border-white/10"
              value={filters.price[0] === null ? '' : filters.price[0]}
              min={0}
              onChange={(e) => {
                const val = e.target.value
                setFilter({
                  price: [val === '' ? null : Number(val), filters.price[1]],
                })
              }}
            />
            <input
              type="number"
              placeholder="Máximo"
              className="w-full bg-gray-900/70 rounded px-2 py-1 border border-white/10"
              value={filters.price[1] === null ? '' : filters.price[1]}
              min={0}
              onChange={(e) => {
                const val = e.target.value
                setFilter({
                  price: [filters.price[0], val === '' ? null : Number(val)],
                })
              }}
            />
          </div>
        </div>
      </div>

      <button
        onClick={resetFilters}
        className="mt-4 text-sm px-4 py-2 rounded-lg border border-white/10 hover:bg-white/10"
      >
        Limpiar filtros
      </button>
    </aside>
  )
}

function Select({ label, value, options, onChange }) {
  return (
    <div>
      <label className="text-sm text-gray-300">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full bg-gray-900/70 rounded-lg px-3 py-2 border border-white/10"
      >
        {options.map((op) => (
          <option key={op} value={op}>
            {op}
          </option>
        ))}
      </select>
    </div>
  )
}
