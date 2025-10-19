import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";

// 📦 Datos principales
import { PRODUCTS } from "../data/products";
import { DISCOUNTS } from "../data/discounts";
import { ORDERS } from "../data/orders";
import { reviews as REVIEWS } from "../data/home/reviews.js";
import { events as EVENTS } from "../data/home/events.js";
import { FREE_GAMES } from "../data/freegames.js";

// 💬 Datos de soporte (centralizados)
import { contactInfo as CONTACT_INFO } from "../data/support/contactInfo.js";
import { faqs as FAQS } from "../data/support/faq.js";

// ------------------------
// 💾 Helpers de persistencia
// ------------------------
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const load = (k, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(k)) || fallback;
  } catch {
    return fallback;
  }
};

const ShopContext = createContext();

// ------------------------
// 🌌 Contexto principal
// ------------------------
export function ShopProvider({ children }) {
  const location = useLocation();
  const { user, isLoggedIn } = useAuth();

  // Claves por usuario (persistencia)
  const CART_KEY = user ? `gx_cart_${user.id}` : "gx_cart_guest";
  const WISH_KEY = user ? `gx_wishlist_${user.id}` : "gx_wishlist_guest";

  // ------------------------
  // 🧠 Estado inicial
  // ------------------------
  const initialState = {
    products: PRODUCTS,
    cart: load(CART_KEY, {}),
    wishlist: load(WISH_KEY, {}),
    filters: load("gx_filters", {
      genre: "Todos",
      platform: "Todos",
      mode: "Todos",
      price: ["", ""],
    }),
    search: load("gx_search", ""),
    reviews: REVIEWS,
    recentlyViewed: load("gx_recently_viewed", []),
    events: EVENTS,
    freeGames: FREE_GAMES,
    contactInfo: CONTACT_INFO, // ✅ Soporte
    faqs: FAQS, // ✅ Soporte
  };

  // ------------------------
  // ⚙️ Reducer principal
  // ------------------------
  function reducer(state, action) {
    switch (action.type) {
      case "SET_PRODUCTS":
        return { ...state, products: action.products };

      case "ADD_TO_CART": {
        const cart = { ...state.cart };
        cart[action.id] = (cart[action.id] || 0) + 1;
        return { ...state, cart };
      }

      case "REMOVE_FROM_CART": {
        const cart = { ...state.cart };
        delete cart[action.id];
        return { ...state, cart };
      }

      case "CLEAR_CART":
        return { ...state, cart: {} };

      case "TOGGLE_WISHLIST": {
        const wishlist = { ...state.wishlist };
        wishlist[action.id]
          ? delete wishlist[action.id]
          : (wishlist[action.id] = true);
        return { ...state, wishlist };
      }

      case "SET_FILTERS":
        return { ...state, filters: action.filters };

      case "SET_SEARCH":
        return { ...state, search: action.search };

      case "SET_REVIEWS":
        return { ...state, reviews: action.reviews };

      case "ADD_RECENTLY_VIEWED": {
        const updated = [
          action.product,
          ...state.recentlyViewed.filter((p) => p.id !== action.product.id),
        ].slice(0, 10);
        return { ...state, recentlyViewed: updated };
      }

      default:
        return state;
    }
  }

  const [state, dispatch] = useReducer(reducer, initialState);

  // ------------------------
  // 💾 Persistencia localStorage
  // ------------------------
  useEffect(() => save(CART_KEY, state.cart), [state.cart, CART_KEY]);
  useEffect(() => save(WISH_KEY, state.wishlist), [state.wishlist, WISH_KEY]);
  useEffect(() => save("gx_filters", state.filters), [state.filters]);
  useEffect(() => save("gx_search", state.search), [state.search]);
  useEffect(() => save("gx_recently_viewed", state.recentlyViewed), [state.recentlyViewed]);

  // ------------------------
  // 🌐 Filtros desde la URL
  // ------------------------
  const maps = {
    genero: {
      "accion-y-aventura": "Acción y aventura",
      "terror-y-horror": "Terror y horror",
      "rpg-y-fantasia": "RPG y fantasía",
      "estrategia-y-tactica": "Estrategia y táctica",
      "simulacion-y-gestion": "Simulación y gestión",
      "deportes-y-carreras": "Deportes y carreras",
    },
    plataforma: {
      pc: "PC",
      xbox: "Xbox",
      playstation: "PlayStation",
      "nintendo-switch": "Nintendo Switch",
    },
    modo: {
      solitario: "Solitario",
      cooperativo: "Cooperativo",
      "multijugador-online": "Multijugador online",
    },
  };

  useEffect(() => {
    if (!location.pathname.startsWith("/catalogo")) return;

    const parts = location.pathname.split("/").filter(Boolean);
    const [, tipo, valor] = parts;
    if (!tipo || !valor) return;

    const newFilters = { ...state.filters };
    if (maps[tipo] && maps[tipo][valor]) {
      if (tipo === "genero") newFilters.genre = maps.genero[valor];
      if (tipo === "plataforma") newFilters.platform = maps.plataforma[valor];
      if (tipo === "modo") newFilters.mode = maps.modo[valor];
      dispatch({ type: "SET_FILTERS", filters: newFilters });
    }
  }, [location.pathname]);

  // ------------------------
  // 🔍 Filtrado dinámico
  // ------------------------
  const filtered = useMemo(() => {
    const { genre, platform, mode, price } = state.filters;
    const q = state.search.trim().toLowerCase();

    const minPrice = parseFloat(price[0]) || 0;
    const maxPrice = parseFloat(price[1]) || Infinity;

    const has = (val, needle) => {
      if (!needle || needle === "Todos") return true;
      if (Array.isArray(val))
        return val.map((s) => (s || "").toLowerCase()).includes(needle.toLowerCase());
      return (val || "").toLowerCase() === needle.toLowerCase();
    };

    return state.products.filter((p) => {
      const okGenre = has(p.genre, genre);
      const okPlat = has(p.platform, platform);
      const okMode = has(p.mode, mode);
      const okPrice = p.price >= minPrice && p.price <= maxPrice;
      const okSearch = !q || p.name.toLowerCase().includes(q);
      return okGenre && okPlat && okMode && okPrice && okSearch;
    });
  }, [state.products, state.filters, state.search]);

  // ------------------------
  // 🏆 Secciones dinámicas
  // ------------------------
  const getBestSellers = (limit) =>
    [...state.products]
      .filter((p) => (p.rating ?? 0) >= 4.2)
      .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
      .slice(0, limit);

  const getNewReleases = (limit) =>
    [...state.products].filter((p) => p.isNew).slice(0, limit);

  const getFeaturedOffers = (limit = 8) =>
    state.products
      .filter((p) => DISCOUNTS[p.id])
      .map((p) => {
        const discount = DISCOUNTS[p.id];
        const newPrice = +(p.price * (1 - discount)).toFixed(2);
        return { ...p, discount, oldPrice: p.price, price: newPrice };
      })
      .sort((a, b) => (b.discount ?? 0) - (a.discount ?? 0))
      .slice(0, limit);

  const getRecommended = (limit) =>
    state.products.filter((p) => p.recommended).slice(0, limit);

  const getUpcomingEvents = (limit = 5) =>
    [...state.events]
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .slice(0, limit);

  // ------------------------
  // 🔧 Controladores
  // ------------------------
  const setFilter = (newValues) =>
    dispatch({ type: "SET_FILTERS", filters: { ...state.filters, ...newValues } });

  const resetFilters = () =>
    dispatch({
      type: "SET_FILTERS",
      filters: { genre: "Todos", platform: "Todos", mode: "Todos", price: ["", ""] },
    });

  const setSearch = (text) => dispatch({ type: "SET_SEARCH", search: text });

  // ------------------------
  // 🛒 Carrito y Wishlist
  // ------------------------
  const requireLogin = () => {
    if (!isLoggedIn) throw new Error("Debes iniciar sesión para realizar esta acción");
  };

  const addToCart = (product) => {
    requireLogin();
    if (!product?.id) return;
    dispatch({ type: "ADD_TO_CART", id: product.id });
  };

  const removeFromCart = (id) => dispatch({ type: "REMOVE_FROM_CART", id });
  const clearCart = () => dispatch({ type: "CLEAR_CART" });
  const toggleWishlist = (id) => {
    requireLogin();
    dispatch({ type: "TOGGLE_WISHLIST", id });
  };

  const checkout = () => {
    requireLogin();
    if (Object.keys(state.cart).length === 0)
      throw new Error("Tu carrito está vacío");

    const cartItems = Object.entries(state.cart).map(([id, qty]) => {
      const product = state.products.find((p) => p.id === id);
      const discount = DISCOUNTS[id] || 0;
      const finalPrice = product ? product.price * (1 - discount) : 0;
      return { ...product, qty, discount, finalPrice };
    });

    const total = cartItems.reduce(
      (sum, item) => sum + item.finalPrice * item.qty,
      0
    );

    const newOrder = {
      id: "o" + (ORDERS.length + 1),
      userId: user.id,
      items: cartItems,
      total: total.toFixed(2),
      date: new Date().toISOString().slice(0, 10),
    };

    ORDERS.push(newOrder);
    clearCart();
    return newOrder;
  };

  // ------------------------
  // 👀 Vistos recientemente
  // ------------------------
  const addRecentlyViewed = (product) => {
    if (!product?.id) return;
    dispatch({ type: "ADD_RECENTLY_VIEWED", product });
  };

  // ------------------------
  // 🌍 Valor global (contexto)
  // ------------------------
  const cartCount = Object.values(state.cart).reduce((a, b) => a + b, 0);

  const value = {
    // 🏪 Datos base
    products: state.products,
    filtered,
    reviews: state.reviews,
    events: state.events,
    freeGames: state.freeGames,

    // 📞 Soporte
    contactInfo: state.contactInfo,
    faqs: state.faqs,

    // 🛍️ Carrito y wishlist
    cart: state.cart,
    wishlist: state.wishlist,
    cartCount,
    addToCart,
    removeFromCart,
    clearCart,
    toggleWishlist,
    checkout,

    // 🔎 Filtros y búsqueda
    filters: state.filters,
    search: state.search,
    setFilter,
    resetFilters,
    setSearch,

    // 🌟 Funciones especiales
    getBestSellers,
    getNewReleases,
    getFeaturedOffers,
    getRecommended,
    getUpcomingEvents,

    // 👁️ Recientes
    recentlyViewed: state.recentlyViewed,
    addRecentlyViewed,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

// ------------------------
// 🪄 Hook personalizado
// ------------------------
export function useShop() {
  return useContext(ShopContext);
}
