import { useShop } from '../store/ShopContext'
import { Link } from 'react-router-dom'

export default function Cart() {
  const { cartItems, cartTotal, addToCart, removeFromCart, deleteFromCart } = useShop()

  if (cartItems.length === 0) {
    return (
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Carrito</h2>
        <p className="text-gray-300">Tu carrito está vacío.</p>
        <Link to="/productos" className="inline-block px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-400 font-semibold">
          Ir al catálogo
        </Link>
      </section>
    )
  }

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">Carrito</h2>
      <div className="space-y-3">
        {cartItems.map(item => (
          <div key={item.id} className="flex items-center justify-between bg-gray-800/40 border border-white/10 rounded-xl p-3">
            <div className="flex items-center gap-3">
              <img src={item.cover} alt={item.name} className="w-14 h-14 object-cover rounded" />
              <div>
                <div className="font-semibold">{item.name}</div>
                <div className="text-sm text-gray-400">${item.price.toFixed(2)} · x{item.qty}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => removeFromCart(item.id)} className="px-2 py-1 rounded border border-white/10 hover:bg-white/10">−</button>
              <button onClick={() => addToCart(item.id)} className="px-2 py-1 rounded border border-white/10 hover:bg-white/10">+</button>
              <button onClick={() => deleteFromCart(item.id)} className="px-2 py-1 rounded border border-red-400/40 text-red-300 hover:bg-red-500/10">Quitar</button>
              <div className="w-24 text-right font-semibold">${item.subtotal.toFixed(2)}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between bg-gray-800/40 border border-white/10 rounded-xl p-4">
        <div className="text-gray-300">Total</div>
        <div className="text-xl font-bold">${cartTotal}</div>
      </div>

      <Link to="/pago" className="inline-block px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 font-bold">
        Proceder al pago
      </Link>
    </section>
  )
}

