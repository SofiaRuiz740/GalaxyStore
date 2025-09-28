import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

export default function Hero() {
  // Array de videos en /public/videos
  const videos = [
    "/videos/video1.mp4",
    "/videos/video2.mp4",
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [videoError, setVideoError] = useState(false)

  // Elegir un video aleatorio distinto al actual
  const getRandomIndex = () => {
    let newIndex
    do {
      newIndex = Math.floor(Math.random() * videos.length)
    } while (newIndex === currentIndex && videos.length > 1)
    return newIndex
  }

  useEffect(() => {
    // Video inicial aleatorio
    setCurrentIndex(Math.floor(Math.random() * videos.length))

    // Cambio cada 20 segundos
    const interval = setInterval(() => {
      setCurrentIndex(getRandomIndex())
    }, 20000) // 20 segundos

    return () => clearInterval(interval)
  }, [])

  const handleVideoError = () => {
    setVideoError(true)
  }

  return (
    <section className="relative h-[90vh] flex items-center justify-center text-center text-white overflow-hidden">
      {/* Video de fondo o imagen de respaldo */}
      {!videoError ? (
        <video
          key={videos[currentIndex]} // reinicia el video al cambiar
          src={videos[currentIndex]}
          autoPlay
          muted
          loop
          playsInline
          onError={handleVideoError}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
        />
      ) : (
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900"></div>
      )}

      {/* Overlay oscuro + aura animada */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-900/70 to-gray-900/40"></div>
      <div className="absolute inset-0 animate-gradient bg-gradient-to-r from-fuchsia-600/20 via-purple-600/20 to-blue-600/20 mix-blend-overlay"></div>

      {/* Contenido */}
      <div className="relative z-10 max-w-3xl px-6 animate-fade-in">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight drop-shadow-[0_0_12px_rgba(236,72,153,0.8)]">
          Tu portal a <span className="text-fuchsia-400">mundos épicos</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-8">
          Juegos digitales para PC y consolas. Descubre ofertas, filtra por género,
          crea tu wishlist y paga en minutos.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            to="/productos"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-bold transition shadow-lg hover:shadow-fuchsia-500/30"
          >
            Ver catálogo
          </Link>
          <Link
            to="/ofertas"
            className="px-6 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg font-bold transition shadow-lg hover:shadow-purple-500/30"
          >
            Ofertas
          </Link>
        </div>
      </div>

      {/* Borde inferior degradado */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-fuchsia-500 via-purple-500 to-blue-500"></div>
    </section>
  )
}
