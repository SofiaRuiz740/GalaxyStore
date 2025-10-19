import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  const videos = ["/videos/video1.mp4", "/videos/video2.mp4"];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [videoError, setVideoError] = useState(false);

  const getRandomIndex = () => {
    let newIndex;
    do {
      newIndex = Math.floor(Math.random() * videos.length);
    } while (newIndex === currentIndex && videos.length > 1);
    return newIndex;
  };

  useEffect(() => {
    setCurrentIndex(Math.floor(Math.random() * videos.length));
    const interval = setInterval(() => setCurrentIndex(getRandomIndex()), 20000);
    return () => clearInterval(interval);
  }, []);

  const handleVideoError = () => setVideoError(true);

  return (
    <section className="relative h-[90vh] flex items-center justify-center text-center text-white overflow-hidden hero-clean">
      {/* 🎥 Video de fondo */}
      {!videoError ? (
        <video
          key={videos[currentIndex]}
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

      {/* 🌌 Overlay visual elegante */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c22]/95 via-[#0b0c22]/60 to-transparent"></div>
      <div className="absolute inset-0 hero-galaxy-overlay"></div>

      {/* 🪐 Contenido principal */}
      <div className="relative z-10 max-w-3xl px-6 fade-in-hero">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight drop-shadow-[0_0_12px_rgba(236,72,153,0.8)]">
          Tu portal a <span className="text-fuchsia-400">mundos épicos</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-8">
          Descubre, colecciona y juega los mejores títulos digitales, al instante
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            to="/catalogo"
            className="btn-hero-primary"
          >
            Ver catálogo
          </Link>
          <Link
            to="/ofertas"
            className="btn-hero-secondary"
          >
            Ofertas
          </Link>
        </div>
      </div>

      {/* ✨ Línea inferior */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-fuchsia-500 via-purple-500 to-blue-500"></div>
    </section>
  );
}
