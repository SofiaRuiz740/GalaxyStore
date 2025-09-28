import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useShop } from '../store/ShopContext'
import RatingStars from '../components/RatingStars'
import ReviewList from '../components/ReviewList'
import RecommendedGrid from '../components/RecommendedGrid'
import { REVIEWS } from '../data/reviews'
import { HeartIcon, ShoppingCartIcon } from '@heroicons/react/24/solid'
import { motion } from 'framer-motion'

export default function ProductDetail() {
  const { id } = useParams()
  const { products, addToCart, wishlist, toggleWishlist, filtered } = useShop()
  const product = products.find(p => p.id === id)

  // ✅ Guardar en historial de vistos recientemente
  useEffect(() => {
    if (product) {
      const prev = JSON.parse(localStorage.getItem("recentlyViewed") || "[]")
      const updated = [product, ...prev.filter(p => p.id !== product.id)].slice(0, 10)
      localStorage.setItem("recentlyViewed", JSON.stringify(updated))
    }
  }, [product])

  if (!product) {
    return (
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Producto no encontrado</h2>
        <Link to="/productos" className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-400 font-semibold">
          Volver al catálogo
        </Link>
      </section>
    )
  }

  const wished = !!wishlist[product.id]
  const reviews = REVIEWS[product.id] || []
  const recommended = filtered
    .filter(p => p.id !== product.id && p.genre === product.genre)
    .slice(0, 4)

  const [adding, setAdding] = useState(false)

  const handleAdd = () => {
    addToCart(product.id)
    setAdding(true)
    setTimeout(() => setAdding(false), 800)
  }

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-gray-800/40 border border-white/10 rounded-2xl overflow-hidden">
        <img src={product.cover} alt={product.name} className="w-full object-cover" />
      </div>

      <div className="space-y-3">
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <RatingStars value={product.rating} size={5} />
        <p className="text-gray-300 text-sm">{product.genre} · {product.platform} · {product.category}</p>

        <div className="flex items-center gap-4">
          <div className="text-3xl font-bold">${product.price.toFixed(2)}</div>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleAdd}
            className={`px-5 py-2 rounded-xl font-semibold flex items-center gap-2 
                        ${adding ? 'bg-emerald-500' : 'bg-blue-500 hover:bg-blue-400'}`}
          >
            <ShoppingCartIcon className="w-5 h-5" />
            {adding ? '¡Añadido!' : 'Añadir al carrito'}
          </motion.button>

          <button
            onClick={() => toggleWishlist(product.id)}
            className="p-2 rounded-lg border border-white/10 hover:bg-white/10"
            title={wished ? 'Quitar de wishlist' : 'Agregar a wishlist'}
          >
            <HeartIcon className={`w-5 h-5 ${wished ? 'text-pink-500' : 'text-gray-300'}`} />
          </button>
        </div>

        <div className="mt-4">
          <h3 className="font-semibold mb-2">Descripción</h3>
          <p className="text-gray-300">
            Aventura épica y acción envolvente. Explora, combate jefes y progresa con builds únicas.
            (Descripción simulada para demo).
          </p>
        </div>

        <div className="mt-6">
          <h3 className="font-semibold mb-2">Reseñas</h3>
          <ReviewList items={reviews} />
        </div>
      </div>

      <div className="lg:col-span-2">
        <RecommendedGrid products={recommended} />
      </div>
    </section>
  )
}
