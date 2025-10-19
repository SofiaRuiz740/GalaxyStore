import { Link } from "react-router-dom";
import { useShop } from "../../store/ShopContext";
import { FaTrashAlt } from "react-icons/fa";

export default function Cart() {
  const { cart, products, removeFromCart, clearCart, checkout } = useShop();

  // 🔹 Convertir carrito a lista de productos completos
  const cartItems = Object.entries(cart).map(([id, qty]) => {
    const product = products.find((p) => p.id === id);
    return product ? { ...product, qty } : null;
  }).filter(Boolean);

  // 🔹 Calcular total general
  const total = cartItems.reduce((sum, p) => sum + p.price * p.qty, 0);

  // 🧩 Si el carrito está vacío
  if (cartItems.length === 0) {
    return (
      <section className="container mx-auto px-6 py-24 text-center text-gray-300">
        <h2 className="text-3xl font-bold text-fuchsia-400 mb-4">Tu carrito está vacío</h2>
        <p className="mb-8">Parece que aún no agregaste ningún juego.</p>
        <Link
          to="/catalogo/explorar/todos"
          className="bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-semibold px-6 py-3 rounded-lg transition"
        >
          Explorar juegos
        </Link>
      </section>
    );
  }

  // 🧾 Vista de carrito lleno
  return (
    <section className="container mx-auto px-6 py-16 space-y-10">
      {/* 🏷️ Encabezado */}
      <div className="flex justify-between items-center border-b border-white/10 pb-4">
        <h1 className="text-3xl font-bold text-fuchsia-400">Tu carrito</h1>
        <button
          onClick={clearCart}
          className="text-sm text-gray-400 hover:text-fuchsia-400 transition"
        >
          Vaciar carrito
        </button>
      </div>

      {/* 🛒 Lista de productos */}
      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-10">
        {/* 🧾 Productos */}
        <div className="space-y-6">
          {cartItems.map((p) => (
            <div
              key={p.id}
              className="flex items-center bg-gray-900/40 rounded-xl p-4 shadow-sm border border-white/10 hover:shadow-fuchsia-600/20 transition"
            >
              <img
                src={p.cover}
                alt={p.name}
                className="w-24 h-24 object-cover rounded-lg mr-6"
              />

              <div className="flex-1">
                <h3 className="text-white font-bold text-lg line-clamp-1">{p.name}</h3>
                <p className="text-gray-400 text-sm mt-1">{p.platform}</p>

                <div className="mt-3 flex items-center gap-3">
                  <span className="text-fuchsia-400 font-semibold">${p.price.toFixed(2)}</span>
                  <span className="text-gray-400 text-sm">× {p.qty}</span>
                </div>
              </div>

              {/* 🗑️ Eliminar */}
              <button
                onClick={() => removeFromCart(p.id)}
                className="text-gray-400 hover:text-red-500 transition ml-4"
                title="Eliminar del carrito"
              >
                <FaTrashAlt />
              </button>
            </div>
          ))}
        </div>

        {/* 💰 Resumen del pedido */}
        <div className="bg-gray-900/60 rounded-xl p-6 border border-white/10 space-y-6">
          <h2 className="text-xl font-bold text-fuchsia-400 mb-4">Resumen de compra</h2>

          <div className="space-y-2 text-gray-300">
            {cartItems.map((p) => (
              <div key={p.id} className="flex justify-between text-sm">
                <span>
                  {p.name.length > 22 ? p.name.slice(0, 22) + "..." : p.name} × {p.qty}
                </span>
                <span>${(p.price * p.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-4 flex justify-between text-lg font-bold text-white">
            <span>Total:</span>
            <span className="text-fuchsia-400">${total.toFixed(2)}</span>
          </div>

          <button
            onClick={() => {
              try {
                const order = checkout();
                console.log("✅ Pedido realizado:", order);
              } catch (e) {
                alert(e.message);
              }
            }}
            className="w-full bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-semibold py-3 rounded-lg transition"
          >
            Proceder al pago
          </button>

          <Link
            to="/catalogo/explorar/todos"
            className="block text-center text-gray-400 hover:text-fuchsia-400 text-sm mt-4 transition"
          >
            Seguir explorando
          </Link>
        </div>
      </div>
    </section>
  );
}
