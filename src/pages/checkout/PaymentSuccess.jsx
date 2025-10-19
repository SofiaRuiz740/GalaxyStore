import { Link, useLocation } from "react-router-dom";

export default function PaymentSuccess() {
  const { state } = useLocation();
  const order = state?.order;

  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-4">
      <h2 className="text-3xl font-bold text-emerald-400">
        ¡Pago completado!
      </h2>

      {order ? (
        <>
          <p className="text-gray-300">
            Tu pedido{" "}
            <span className="text-fuchsia-400 font-semibold">#{order.id}</span>{" "}
            ha sido registrado correctamente.
          </p>
          <div className="text-gray-400 text-sm">
            Fecha: {order.date} · Total:{" "}
            <span className="text-white font-semibold">${order.total}</span>
          </div>
          <div className="mt-4 bg-gray-800/40 border border-white/10 rounded-xl p-4 w-full max-w-md text-left text-sm">
            <h3 className="text-fuchsia-400 font-semibold mb-2">
              Detalle de la compra:
            </h3>
            <ul className="space-y-1">
              {order.items.map((item) => (
                <li
                  key={item.id}
                  className="flex justify-between text-gray-300"
                >
                  <span>{item.name}</span>
                  <span>
                    {item.qty} × ${item.finalPrice.toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : (
        <p className="text-gray-400">
          No se encontró información del pedido.
        </p>
      )}

      <Link
        to="/catalogo"
        className="inline-block mt-5 px-5 py-2 rounded-lg bg-blue-500 hover:bg-blue-400 font-semibold"
      >
        Seguir explorando
      </Link>
    </section>
  );
}
