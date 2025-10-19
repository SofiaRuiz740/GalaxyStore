export default function SupportHelp() {
  return (
    <section className="container mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-fuchsia-400 mb-4">Centro de Ayuda - Asistencia</h1>
      <p className="text-gray-300 mb-4">
        Bienvenido al área de asistencia de GalaxyStore. Aquí puedes obtener ayuda rápida
        para resolver problemas comunes o contactar con nuestro equipo de soporte.
      </p>

      <div className="grid md:grid-cols-2 gap-8 mt-8">
        <div className="bg-[#141633] rounded-lg p-6 border border-fuchsia-500/10 shadow-md">
          <h2 className="text-xl font-semibold text-fuchsia-300 mb-3">Guías Rápidas</h2>
          <ul className="space-y-2 text-gray-400">
            <li>🔹 Cómo instalar tus juegos</li>
            <li>🔹 Solución a errores de descarga</li>
            <li>🔹 Reembolsos y pagos</li>
          </ul>
        </div>

        <div className="bg-[#141633] rounded-lg p-6 border border-fuchsia-500/10 shadow-md">
          <h2 className="text-xl font-semibold text-fuchsia-300 mb-3">Contacto Directo</h2>
          <p className="text-gray-400 mb-4">
            Si no encuentras lo que buscas, puedes comunicarte directamente con nuestro equipo de soporte.
          </p>
          <a
            href="/soporte/contacto"
            className="inline-block px-6 py-2 bg-fuchsia-500 text-white rounded hover:bg-fuchsia-600 transition-all"
          >
            Ir a Contacto
          </a>
        </div>
      </div>
    </section>
  )
}
