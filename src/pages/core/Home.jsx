// 📦 Contexto global
import { useShop } from "../../store/ShopContext.jsx";

// 🏠 Componentes del Home
import Hero from "../../components/home/Hero.jsx";
import OffersScroller from "../../components/home/OffersScroller.jsx";
import BestSellers from "../../components/home/BestSellers.jsx";
import NewReleases from "../../components/home/NewReleases.jsx";
import UpcomingEvents from "../../components/home/UpcomingEvents.jsx";
import Recommended from "../../components/home/Recommended.jsx";
import ExploreCategories from "../../components/home/ExploreCategories.jsx";
import RecentlyViewedSection from "../../components/home/RecentlyViewed.jsx";
import CommunityReviews from "../../components/home/CommunityReviews.jsx";

export default function Home() {
  const {  reviews, events } = useShop();

  return (
    <section className="space-y-20">
      {/* 1️⃣ Hero principal */}
      <div className="pt-16">
        <Hero />
      </div>

      {/* 2️⃣ Ofertas destacadas */}
      <section id="ofertas">
        <OffersScroller />
      </section>

      {/* 3️⃣ Más vendidos */}
      <section id="mas-vendidos">
        <BestSellers />
      </section>

      {/* 4️⃣ Novedades recientes */}
      <section id="novedades">
        <NewReleases />
      </section>

      {/* 5️⃣ Próximos eventos */}
      <section id="eventos">
        <UpcomingEvents events={events} />
      </section>

      {/* 6️⃣ Recomendados personalizados */}
      <Recommended />

      {/* 7️⃣ Explorar categorías */}
      <ExploreCategories />

      {/* 8️⃣ Vistos recientemente */}
      <RecentlyViewedSection />

      {/* 9️⃣ Opiniones de la comunidad */}
      <CommunityReviews reviews={reviews} />
    </section>
  );
}
