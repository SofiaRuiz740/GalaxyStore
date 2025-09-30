import { createContext, useContext, useEffect, useMemo, useReducer } from "react"
import { PRODUCTS } from "../data/products"
import { DISCOUNTS } from "../data/discounts"

// Helpers para localStorage
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v))
const load = (k, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(k)) || fallback
  } catch {
    return fallback
  }
}

const ShopContext = createContext()

export function ShopProvider({ children }) {
  const initialState = {
    products: PRODUCTS,
    cart: load("gx_cart", {}),
    wishlist: load("gx_wishlist", {}),
    filters: load("gx_filters", {
      genre: "Todos",
      platform: "Todos",
      category: "Todos",
      price: [0, 200],
    }),
    search: load("gx_search", ""),
  }

  function reducer(state, action) {
    switch (action.type) {
      case "INIT_FROM_STORAGE":
        return { ...state }
      case "ADD_TO_CART": {
        const cart = { ...state.cart }
        cart[action.id] = (cart[action.id] || 0) + 1
        return { ...state, cart }
      }
      case "REMOVE_FROM_CART": {
        const cart = { ...state.cart }
        delete cart[action.id]
        return { ...state, cart }
      }
      case "SET_FILTERS":
        return { ...state, filters: action.filters }
      case "SET_SEARCH":
        return { ...state, search: action.search }
      default:
        return state
    }
  }

  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    dispatch({ type: "INIT_FROM_STORAGE" })
  }, [])

  useEffect(() => { save("gx_cart", state.cart) }, [state.cart])
  useEffect(() => { save("gx_wishlist", state.wishlist) }, [state.wishlist])
  useEffect(() => { save("gx_filters", state.filters) }, [state.filters])
  useEffect(() => { save("gx_search", state.search) }, [state.search])

  // 🔎 Productos filtrados/buscados (corregido para arrays)
  const filtered = useMemo(() => {
    const { genre, platform, category, price } = state.filters
    const q = state.search.trim().toLowerCase()

    const has = (val, needle) => {
      if (!needle || needle === "Todos") return true
      if (Array.isArray(val)) return val.map(s => (s||"").toLowerCase()).includes(needle.toLowerCase())
      return (val || "").toLowerCase() === needle.toLowerCase()
    }

    return state.products.filter(p => {
      const okGenre = has(p.genre, genre)
      const okPlat  = has(p.platform, platform)
      const okCat   = has(p.category, category)
      const okPrice = p.price >= price[0] && p.price <= price[1]
      const okSearch = !q || p.name.toLowerCase().includes(q)
      return okGenre && okPlat && okCat && okPrice && okSearch
    })
  }, [state.products, state.filters, state.search])

  // Totales de carrito
  const cartItems = useMemo(() =>
    Object.entries(state.cart).map(([id, qty]) => {
      const product = state.products.find(p => p.id === id)
      return { ...product, qty }
    }),
    [state.cart, state.products]
  )

  const cartTotal = useMemo(() =>
    cartItems.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cartItems]
  )

  const value = {
    products: state.products,
    filtered,
    cart: state.cart,
    wishlist: state.wishlist,
    filters: state.filters,
    search: state.search,
    cartItems,
    cartTotal,
    dispatch,
  }

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export function useShop() {
  return useContext(ShopContext)
}
