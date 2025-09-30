// src/hooks/useRecentlyViewed.js
import { useEffect, useState } from "react"

const KEY = "recentlyViewed"

export function useRecentlyViewed(limit = 10) {
  const [items, setItems] = useState([])

  // Cargar al inicio
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(KEY) || "[]")
      setItems(stored)
    } catch {
      setItems([])
    }
  }, [])

  // Agregar un producto
  const push = (item) => {
    setItems((prev) => {
      const next = [item, ...prev.filter((x) => x.id !== item.id)].slice(0, limit)
      localStorage.setItem(KEY, JSON.stringify(next))
      return next
    })
  }

  // Limpiar historial
  const clear = () => {
    localStorage.removeItem(KEY)
    setItems([])
  }

  return { items, push, clear }
}
