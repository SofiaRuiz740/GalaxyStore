import {
  Star,
  ShoppingCart,
  Heart as HeartIcon,
  ChevronLeft,
  ChevronRight,
  Gamepad2,
  TrendingUp,
} from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"

const Rating = ({ value }) => (
  <span className="flex items-center text-yellow-400 text-xs font-semibold">
    <Star className="w-3 h-3 fill-yellow-400 mr-1" /> {value ?? "4.7"}
  </span>
)

const HeartToggle = ({ isFav, onToggle }) => (
  <button
    onClick={onToggle}
    className={`p-2 rounded-full transition-colors duration-300 ${
      isFav
        ? "bg-pink-600 hover:bg-pink-700 text-white"
        : "bg-white/20 hover:bg-white/40 text-pink-500"
    }`}
  >
    <HeartIcon className="w-4 h-4" />
  </button>
)

const BannerCarousel = ({ slides, auto = true }) => {
  const [i, setI] = useState(0)
  const go = (n) => setI((p) => (p + n + slides.length) % slides.length)

  useEffect(() => {
    if (!auto || slides.length <= 1) return
    const t = setInterval(() => go(1), 5000)
    return () => clearInterval(t)
  }, [auto, slides.length])

  if (!slides || slides.length === 0) return null

  return (
    <div className="relative w-full h-[420px] rounded-2xl overflow-hidden shadow-2xl">
      {slides.map((s, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-700 ${
            idx === i ? "opacity-100" : "opacity-0"
          }`}
        >
          <img src={s.img} alt={s.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white drop-shadow-lg">
              {s.title}
            </h2>
            <p className="text-gray-200 mt-2 max-w-xl text-sm md:text-base drop-shadow">
              {s.text}
            </p>
            <div className="mt-4 flex items-center gap-4">
              {s.link && (
                <a
                  href={s.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-gray-300 underline hover:text-white transition-colors duration-200"
                >
                  {s.linkText || "Visitar sitio"}
                </a>
              )}
              <button className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 rounded-xl text-white font-semibold shadow-lg transition-all duration-300">
                <ShoppingCart className="w-4 h-4" /> Comprar ahora
              </button>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={() => go(-1)}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-pink-600 hover:bg-pink-700 text-white p-2 rounded-full shadow-lg transition-colors duration-300"
        aria-label="Anterior"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={() => go(1)}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-pink-600 hover:bg-pink-700 text-white p-2 rounded-full shadow-lg transition-colors duration-300"
        aria-label="Siguiente"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="absolute bottom-3 w-full flex justify-center gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              idx === i
                ? "bg-pink-500 scale-110"
                : "bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </div>
  )
}

const SideListItem = ({ product, index }) => {
  const [fav, setFav] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="flex gap-3 bg-white/10 hover:bg-white/20 rounded-xl p-3 items-center shadow-lg backdrop-blur-md transition-all duration-300"
    >
      <img
        src={product.cover}
        alt={product.title}
        className="w-20 h-20 object-cover rounded-lg flex-none"
      />
      <div className="flex-1 min-w-0">
        <h4 className="text-white font-semibold truncate">{product.title}</h4>
        <div className="flex items-center justify-between mt-1">
          <span className="text-xs text-gray-300 truncate">
            {product.genre ?? "Indefinido"}
          </span>
          <Rating value={product.rating} />
        </div>
        <div className="flex gap-2 mt-3">
          <button className="px-3 py-1.5 text-xs bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 text-white rounded-lg flex items-center shadow transition-all duration-300">
            <ShoppingCart className="w-3 h-3 mr-1" /> Añadir
          </button>
          <HeartToggle isFav={fav} onToggle={() => setFav((p) => !p)} />
        </div>
      </div>
    </motion.div>
  )
}

const InterestCard = ({ product }) => {
  const [fav, setFav] = useState(false)

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="relative w-[200px] flex-shrink-0 rounded-xl overflow-hidden bg-gray-900 shadow-lg group transition-all duration-300"
    >
      <a href={`/producto/${product.id}`}>
        <img
          src={product.cover}
          alt={product.title}
          className="h-56 w-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 flex flex-col justify-end">
          <h5 className="text-white font-bold text-sm truncate">{product.title}</h5>
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-300">{product.genre}</span>
            <Rating value={product.rating} />
          </div>
        </div>
      </a>
      <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-2 rounded-full shadow-lg hover:opacity-90 transition-all duration-300">
          <ShoppingCart className="w-4 h-4" />
        </button>
        <HeartToggle isFav={fav} onToggle={() => setFav((p) => !p)} />
      </div>
    </motion.div>
  )
}

export default function Recommended({ allProducts = [], promoSlides = [] }) {
  if (!allProducts.length) return null

  const sideList = allProducts.slice(0, 3)
  const interest = allProducts.slice(3)

  const scrollRef = useRef(null)
  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "left" ? -250 : 250,
        behavior: "smooth",
      })
    }
  }

  return (
    <section className="my-20 px-6 max-w-7xl mx-auto space-y-12">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-3 text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 drop-shadow-lg">
          <TrendingUp className="w-7 h-7 text-pink-500" /> Recomendados para ti
        </h2>
        <a
          href="/productos"
          className="flex items-center gap-2 px-6 py-2 text-sm font-semibold rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 text-white shadow-lg transition-all duration-300"
        >
          <Gamepad2 className="w-4 h-4" /> Ver catálogo
        </a>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <BannerCarousel slides={promoSlides} />
        </div>
        <div className="space-y-4">
          {sideList.map((p, idx) => (
            <SideListItem key={p.id} product={p} index={idx} />
          ))}
        </div>
      </div>

      {interest.length > 0 && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-xl font-bold text-white">
              <Gamepad2 className="w-5 h-5 text-pink-500" /> Podría interesarte
            </h3>
            <div className="flex gap-2">
              <button
                onClick={() => scroll("left")}
                className="bg-pink-600 hover:bg-pink-700 text-white p-2 rounded-full shadow-lg transition-colors duration-300"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scroll("right")}
                className="bg-pink-600 hover:bg-pink-700 text-white p-2 rounded-full shadow-lg transition-colors duration-300"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto scrollbar-hide pb-2 scroll-smooth"
          >
            {interest.map((p) => (
              <InterestCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
