import { Link, useLocation } from 'react-router-dom'

export default function PaymentSuccess() {
  const { state } = useLocation()
  return (
    <section className="text-center space-y-3">
      <h2 className="text-3xl font-bold text-emerald-400">¡Pago completado!</h2>
      <p className="text-gray-300">
        {state?.email ? `Te enviamos un recibo a ${state.email}.` : 'Tu pedido ha sido confirmado.'}
      </p>
      <div className="text-xl font-bold">Total: ${state?.orderTotal ?? '—'}</div>
      <Link to="/productos" className="inline-block mt-3 px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-400 font-semibold">
        Seguir explorando
      </Link>
    </section>
  )
}
