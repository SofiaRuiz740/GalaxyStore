import { useShop } from "../store/ShopContext"
import Hero from "../components/Hero"
import OffersScroller from "../components/OffersScroller"
import BestSellers from "../components/BestSellers"
import NewReleases from "../components/NewReleases"
import UpcomingEvents from "../components/UpcomingEvents"
import Recommended from "../components/Recommended"
import ExploreCategories from "../components/ExploreCategories"
import RecentlyViewedSection from "../components/RecentlyViewed"
import CommunityReviews from "../components/CommunityReviews"

// 👇 Importa los banners de promo
import promoSlides from "../data/promoSlides"

// 👇 Importa las reseñas de la comunidad
import sampleReviews from "../data/communityReviews"

export default function Home() {
  const { products, user } = useShop()

  // Productos organizados por secciones
  const offers = products.slice(0, 8)
  const bestSellers = products.slice(0, 5)
  const newReleases = products.filter((p) => p.isNew)

  return (
    <section className="space-y-20">
      {/* 1. Hero principal */}
      <Hero />

      {/* 2. Ofertas */}
      <OffersScroller offers={offers} />

      {/* 3. Más vendidos */}
      <BestSellers products={bestSellers} />

      {/* 4. Novedades */}
      <NewReleases products={newReleases} />

      {/* 5. Eventos */}
      <UpcomingEvents events />

      {/* 6. Recomendados */}
      <Recommended allProducts={products} promoSlides={promoSlides} user={user} />

      {/* 7. Explorar categorías */}
      <ExploreCategories />

      {/* 8. Vistos recientemente */}
      <RecentlyViewedSection />

      {/* 9. Reseñas comunidad */}
      <CommunityReviews reviews={sampleReviews} />
    </section>
  )
}
