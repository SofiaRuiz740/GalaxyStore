// src/components/SearchBar.jsx
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { useShop } from '../store/ShopContext'

export default function SearchBar() {
  const { search, setSearch } = useShop()
  return (
    <div className="relative">
      <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Buscar juegos por nombre..."
        className="w-full bg-gray-800/70 rounded-xl pl-10 pr-10 py-2 outline-none border border-white/10 focus:border-blue-400"
      />
      {search && (
        <button
          onClick={() => setSearch('')}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded"
        >
          <XMarkIcon className="w-5 h-5 text-gray-300" />
        </button>
      )}
    </div>
  )
}
