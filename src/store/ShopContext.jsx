// src/store/ShopContext.jsx
import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { PRODUCTS } from '../data/products'

// --- Estado + acciones ---
const initial = {
  products: PRODUCTS,
  search: '',
  filters: { genre: 'Todos', platform: 'Todos', category: 'Todos', price: [0, 100] },
  cart: {},        // { [id]: quantity }
  wishlist: {},    // { [id]: true }
}

// Helpers para localStorage
const load = (key, fallback) => {
  try { const x = localStorage.getItem(key); return x ? JSON.parse(x) : fallback } catch { return fallback }
}
const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)) } catch {} }

function reducer(state, action) {
  switch (action.type) {
    case 'INIT_FROM_STORAGE': {
      const cart = load('gx_cart', {})
      const wishlist = load('gx_wishlist', {})
      const filters = load('gx_filters', state.filters)
      const search = load('gx_search', '')
      return { ...state, cart, wishlist, filters, search }
    }
    case 'SET_SEARCH':
      return { ...state, search: action.payload }
    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, ...action.payload } }
    case 'RESET_FILTERS':
      return { ...state, filters: initial.filters, search: '' }
    case 'ADD_TO_CART': {
      const id = action.payload
      const qty = (state.cart[id] || 0) + 1
      return { ...state, cart: { ...state.cart, [id]: qty } }
    }
    case 'REMOVE_FROM_CART': {
      const id = action.payload
      const next = { ...state.cart }
      if (!next[id]) return state
      next[id] -= 1
      if (next[id] <= 0) delete next[id]
      return { ...state, cart: next }
    }
    case 'DELETE_FROM_CART': {
      const id = action.payload
      const next = { ...state.cart }; delete next[id]
      return { ...state, cart: next }
    }
    case 'TOGGLE_WISHLIST': {
      const id = action.payload
      const next = { ...state.wishlist }
      next[id] ? delete next[id] : (next[id] = true)
      return { ...state, wishlist: next }
    }
    default: return state
  }
}

const ShopContext = createContext(null)
export const useShop = () => useContext(ShopContext)

export function ShopProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial)

  // Cargar desde localStorage una vez
  useEffect(() => { dispatch({ type: 'INIT_FROM_STORAGE' }) }, [])
  // Guardar cambios
  useEffect(() => { save('gx_cart', state.cart) }, [state.cart])
  useEffect(() => { save('gx_wishlist', state.wishlist) }, [state.wishlist])
  useEffect(() => { save('gx_filters', state.filters) }, [state.filters])
  useEffect(() => { save('gx_search', state.search) }, [state.search])

  // Productos filtrados/buscados
  const filtered = useMemo(() => {
    const { genre, platform, category, price } = state.filters
    const q = state.search.trim().toLowerCase()
    return state.products.filter(p => {
      const okGenre = genre === 'Todos' || p.genre === genre
      const okPlat = platform === 'Todos' || p.platform === platform
      const okCat  = category === 'Todos' || p.category === category
      const okPrice = p.price >= price[0] && p.price <= price[1]
      const okSearch = !q || p.name.toLowerCase().includes(q)
      return okGenre && okPlat && okCat && okPrice && okSearch
    })
  }, [state.products, state.filters, state.search])

  // Totales de carrito
  const cartItems = useMemo(() => Object.entries(state.cart)
    .map(([id, qty]) => {
      const product = state.products.find(p => p.id === id)
      return { ...product, qty, subtotal: +(product.price * qty).toFixed(2) }
    }), [state.cart, state.products])

  const cartCount = useMemo(() => cartItems.reduce((a, b) => a + b.qty, 0), [cartItems])
  const cartTotal = useMemo(() => cartItems.reduce((a, b) => a + b.subtotal, 0).toFixed(2), [cartItems])

  const value = {
    ...state,
    filtered,
    cartItems, cartCount, cartTotal,
    setSearch: (s) => dispatch({ type: 'SET_SEARCH', payload: s }),
    setFilter: (obj) => dispatch({ type: 'SET_FILTER', payload: obj }),
    resetFilters: () => dispatch({ type: 'RESET_FILTERS' }),
    addToCart: (id) => dispatch({ type: 'ADD_TO_CART', payload: id }),
    removeFromCart: (id) => dispatch({ type: 'REMOVE_FROM_CART', payload: id }),
    deleteFromCart: (id) => dispatch({ type: 'DELETE_FROM_CART', payload: id }),
    toggleWishlist: (id) => dispatch({ type: 'TOGGLE_WISHLIST', payload: id }),
  }

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}
