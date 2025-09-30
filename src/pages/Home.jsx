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

// Datos estáticos actuales
import recommended from "../data/home/recommended"
import reviews from "../data/home/reviews"
import { DISCOUNTS } from "../data/discounts"

// Selectores (API-ready)
import { getFeaturedOffers } from "../data/home/offers"
import { getBestSellers } from "../data/home/bestSellers"
import { getNewReleases } from "../data/home/newReleases"
import events from "../data/home/events"

export default function Home() {
  const { products, user } = useShop()

  // 👉 Usamos funciones separadas (listo para API)
  const offers = getFeaturedOffers(products, DISCOUNTS, 8)
  const bestSellers = getBestSellers(products, 5)
  const newReleases = getNewReleases(products)

  return (
    <section className="space-y-20">
      {/* 1. Hero principal */}
      <Hero />

      {/* 2. Ofertas */}
      <section id="ofertas">
        <OffersScroller offers={offers} />
      </section>

      {/* 3. Más vendidos */}
      <section id="mas-vendidos">
        <BestSellers products={bestSellers} />
      </section>

      {/* 4. Novedades */}
      <section id="novedades">
        <NewReleases products={newReleases} />
      </section>

      {/* 5. Eventos */}
      <section id="eventos">
        <UpcomingEvents events={events} />
      </section>

      {/* 6. Recomendados */}
      <Recommended allProducts={products} recommended={recommended} user={user} />

      {/* 7. Explorar categorías */}
      <ExploreCategories />

      {/* 8. Vistos recientemente */}
      <RecentlyViewedSection />

      {/* 9. Reseñas comunidad */}
      <CommunityReviews reviews={reviews} />
    </section>
  )
}
