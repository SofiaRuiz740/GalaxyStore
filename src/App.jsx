import { Routes, Route } from "react-router-dom"
import { AuthProvider } from "./store/AuthContext"

import Navbar from "./components/Navbar.jsx"
import Home from "./pages/Home.jsx"
import Products from "./pages/Products.jsx"
import ProductDetail from "./pages/ProductDetail.jsx"
import Cart from "./pages/Cart.jsx"
import Offers from "./pages/Offers.jsx"
import Login from "./pages/Login.jsx"
import Register from "./pages/Register.jsx"
import Checkout from "./pages/Checkout.jsx"
import Chatbot from "./components/Chatbot.jsx"
import PaymentSuccess from "./pages/PaymentSuccess.jsx"
import Wishlist from "./pages/Wishlist.jsx"
import NotFound from "./pages/NotFound.jsx"
import Footer from "./components/Footer"

import Upcoming from "./pages/Upcoming.jsx"
import UpcomingDetail from "./pages/UpcomingDetail.jsx"
import Reviews from "./pages/Reviews.jsx"
import ReviewDetail from "./pages/ReviewDetail.jsx"
import Promos from "./pages/Promos.jsx"

export default function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-900 text-white">
        <Navbar />
        <main className="pt-20">
          <Routes>
            {/* Home */}
            <Route path="/" element={<Home />} />

            {/* Productos */}
            <Route path="/productos" element={<Products />} />
            <Route path="/producto/:id" element={<ProductDetail />} />

            {/* Ofertas */}
            <Route path="/ofertas" element={<Offers />} />

            {/* Próximamente */}
            <Route path="/proximamente" element={<Upcoming />} />
            <Route path="/proximamente/:id" element={<UpcomingDetail />} />

            {/* Reseñas */}
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/reviews/:id" element={<ReviewDetail />} />

            {/* Promos */}
            <Route path="/promos" element={<Promos />} />

            {/* Carrito, pagos y usuario */}
            <Route path="/carrito" element={<Cart />} />
            <Route path="/pago" element={<Checkout />} />
            <Route path="/pago/exito" element={<PaymentSuccess />} />
            <Route path="/wishlist" element={<Wishlist />} />

            {/* Auth */}
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Register />} />

            {/* Not found */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <Chatbot />
      </div>
    </AuthProvider>
  )
}
