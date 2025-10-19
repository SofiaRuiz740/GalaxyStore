import { Link } from "react-router-dom";

export default function SupportCenter() {
  return (
    <section className="container mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-fuchsia-400 mb-4">Centro de Ayuda</h1>
      <p className="text-gray-300 mb-8">
        Bienvenido al centro de soporte de GalaxyStore. Aquí encontrarás soluciones a tus dudas y ayuda personalizada.
      </p>

      <ul className="space-y-3">
        <li>
          <Link to="/soporte/preguntas-frecuentes" className="text-fuchsia-400 hover:underline">
            Preguntas frecuentes
          </Link>
        </li>
        <li>
          <Link to="/soporte/reembolsos" className="text-fuchsia-400 hover:underline">
            Políticas de reembolso
          </Link>
        </li>
        <li>
          <Link to="/soporte/estado" className="text-fuchsia-400 hover:underline">
            Estado del servicio
          </Link>
        </li>
        <li>
          <Link to="/soporte/contacto" className="text-fuchsia-400 hover:underline">
            Contactar soporte
          </Link>
        </li>
      </ul>
    </section>
  );
}
