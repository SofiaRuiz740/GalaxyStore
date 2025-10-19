import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./store/AuthContext";
import { ShopProvider } from "./store/ShopContext";

// 🧩 Layout principal
import TopHeader from "./components/layout/TopHeader";
import MainNavbar from "./components/layout/MainNavbar";
import Footer from "./components/layout/Footer";
import Chatbot from "./components/layout/Chatbot";

// 🏠 Páginas base
import Home from "./pages/core/Home";
import NotFound from "./pages/core/NotFound";

// 👤 Usuario
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";

// 🎮 Catálogo principal
import Products from "./pages/catalog/Products";
import ProductDetail from "./pages/catalog/ProductDetail";

// 🎮 Catálogo extendido
import GenreView from "./pages/catalog/GenreView";
import PlatformView from "./pages/catalog/PlatformView";
import ModeView from "./pages/catalog/ModeView";
import ExploreAll from "./pages/catalog/ExploreAll";
import ExploreNew from "./pages/catalog/ExploreNew";
import ExploreBestSellers from "./pages/catalog/ExploreBestSellers";

// 💳 Checkout
import Cart from "./pages/checkout/Cart";
import Checkout from "./pages/checkout/Checkout";
import PaymentSuccess from "./pages/checkout/PaymentSuccess";
import Wishlist from "./pages/checkout/Wishlist";
import PrivateRoute from "./routes/PrivateRoute";

// 📚 Biblioteca
import Library from "./pages/library/Library";
import MyGames from "./pages/library/MyGames";

// 🌐 Comunidad
import Community from "./pages/community/Community";
import Reviews from "./pages/community/Reviews";
import Upcoming from "./pages/community/Upcoming";
import UpcomingDetail from "./pages/community/UpcomingDetail"; // ✅ corregido (singular)

// 💰 Ofertas
import Offers from "./pages/offers/Offers";
import OffersWeek from "./pages/offers/OffersWeek";
import FreeGames from "./pages/offers/FreeGames";
import Promos from "./pages/offers/Promos";
import MegaDiscounts from "./pages/offers/MegaDiscounts";

// 🆘 Soporte
import SupportCenter from "./pages/support/SupportCenter";
import SupportFAQ from "./pages/support/SupportFAQ";
import SupportRefunds from "./pages/support/SupportRefunds";
import SupportStatus from "./pages/support/SupportStatus";
import SupportContact from "./pages/support/SupportContact";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <ShopProvider>
          <div className="min-h-screen bg-[#0b0c22] text-white flex flex-col overflow-x-hidden w-full">
            {/* 🧭 Layout general */}
            <TopHeader />
            <MainNavbar />

            <main className="flex-grow pt-28 w-full max-w-7xl mx-auto px-4">
              <Routes>

                {/* 🏠 BASE */}
                <Route path="/" element={<Home />} />
                <Route path="*" element={<NotFound />} />

                {/* 👤 USUARIO */}
                <Route path="/iniciar-sesion" element={<Login />} />
                <Route path="/registro" element={<Register />} />
                <Route path="/recuperar" element={<ForgotPassword />} />
                <Route path="/restablecer" element={<ResetPassword />} />

                {/* 🎮 CATÁLOGO PRINCIPAL */}
                <Route path="/catalogo" element={<Products />} />
                <Route path="/catalogo/producto/:id" element={<ProductDetail />} />

                {/* 🎮 CATÁLOGO EXTENDIDO */}
                <Route path="/catalogo/genero/:genre" element={<GenreView />} />
                <Route path="/catalogo/plataforma/:platform" element={<PlatformView />} />
                <Route path="/catalogo/modo/:mode" element={<ModeView />} />
                <Route path="/catalogo/explorar/todos" element={<ExploreAll />} />
                <Route path="/catalogo/explorar/novedades" element={<ExploreNew />} />
                <Route path="/catalogo/explorar/mas-vendidos" element={<ExploreBestSellers />} />

                {/* 💳 CHECKOUT (PROTEGIDO) */}
                <Route
                  path="/carrito"
                  element={
                    <PrivateRoute>
                      <Cart />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/pago"
                  element={
                    <PrivateRoute>
                      <Checkout />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/pago-exitoso"
                  element={
                    <PrivateRoute>
                      <PaymentSuccess />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/lista-deseos"
                  element={
                    <PrivateRoute>
                      <Wishlist />
                    </PrivateRoute>
                  }
                />

                {/* 📚 BIBLIOTECA (PROTEGIDO) */}
                <Route
                  path="/biblioteca"
                  element={
                    <PrivateRoute>
                      <Library />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/biblioteca/mis-juegos"
                  element={
                    <PrivateRoute>
                      <MyGames />
                    </PrivateRoute>
                  }
                />

                {/* 🌐 COMUNIDAD */}
                <Route path="/comunidad" element={<Community />} />
                <Route path="/comunidad/resenas" element={<Reviews />} />
                <Route path="/comunidad/eventos" element={<Upcoming />} />
                <Route path="/comunidad/evento/:id" element={<UpcomingDetail />} /> {/* ✅ RUTA SINGULAR */}

                {/* 💰 OFERTAS */}
                <Route path="/ofertas" element={<Offers />} />
                <Route path="/ofertas/semana" element={<OffersWeek />} />
                <Route path="/ofertas/gratis" element={<FreeGames />} />
                <Route path="/ofertas/promociones" element={<Promos />} />
                <Route path="/ofertas/mega" element={<MegaDiscounts />} />

                {/* 🆘 SOPORTE */}
                <Route path="/soporte" element={<SupportCenter />} />
                <Route path="/soporte/centro" element={<SupportCenter />} />
                <Route path="/soporte/preguntas-frecuentes" element={<SupportFAQ />} />
                <Route path="/soporte/reembolsos" element={<SupportRefunds />} />
                <Route path="/soporte/estado" element={<SupportStatus />} />
                <Route path="/soporte/contacto" element={<SupportContact />} />

              </Routes>
            </main>

            <Footer />
            <Chatbot />
          </div>
        </ShopProvider>
      </Router>
    </AuthProvider>
  );
}
