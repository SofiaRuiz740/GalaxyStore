import { useShop } from "../../store/ShopContext";

export default function SupportContact() {
  const { contactInfo } = useShop();

  return (
    <section className="container mx-auto px-6 py-16 text-gray-200">
      {/* 🔹 Encabezado */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-fuchsia-400 mb-4">
          Contactar Soporte
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Si tienes algún problema o necesitas ayuda, puedes comunicarte con nuestro equipo de soporte a través de los siguientes medios.
        </p>
      </div>

      {/* 🔹 Tarjeta de contacto */}
      <div className="bg-[#18192e]/80 border border-fuchsia-500/20 rounded-2xl shadow-lg p-8 max-w-xl mx-auto space-y-5">
        <p className="flex items-start gap-2">
          <span className="font-semibold text-fuchsia-400">📧 Correo:</span>
          <a
            href={`mailto:${contactInfo.email}`}
            className="hover:underline text-fuchsia-300 break-all"
          >
            {contactInfo.email}
          </a>
        </p>

        <p className="flex items-start gap-2">
          <span className="font-semibold text-fuchsia-400">📞 Teléfono:</span>
          <span>{contactInfo.phone}</span>
        </p>

        <p className="flex items-start gap-2">
          <span className="font-semibold text-fuchsia-400">🕒 Horario:</span>
          <span>{contactInfo.hours}</span>
        </p>

        {contactInfo.address && (
          <p className="flex items-start gap-2">
            <span className="font-semibold text-fuchsia-400">📍 Dirección:</span>
            <span>{contactInfo.address}</span>
          </p>
        )}
      </div>

      {/* 🔹 Enlace FAQ */}
      <div className="text-center mt-10">
        <p className="text-gray-400 text-sm">
          También puedes visitar nuestro{" "}
          <a
            href="/soporte/faq"
            className="text-fuchsia-400 hover:text-fuchsia-300 font-medium underline-offset-2 hover:underline"
          >
            Centro de Preguntas Frecuentes
          </a>{" "}
          para resolver tus dudas rápidamente.
        </p>
      </div>
    </section>
  );
}
