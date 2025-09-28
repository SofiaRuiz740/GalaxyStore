import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="min-h-[50vh] flex flex-col items-center justify-center text-center space-y-4">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="text-gray-300">La página que buscas no existe.</p>
      <Link to="/" className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-400 font-semibold">
        Volver al inicio
      </Link>
    </section>
  )
}
