import { motion } from "framer-motion";
import { useShop } from "../../store/ShopContext.jsx";

export default function SupportRefunds() {
  const { contactInfo } = useShop(); // ✅ Obtenemos datos globales del contexto

  return (
    <section className="container mx-auto px-6 py-16 text-gray-200">
      {/* 🔹 Encabezado */}
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-4xl font-extrabold text-transparent bg-gradient-to-r from-fuchsia-400 via-purple-400 to-blue-500 bg-clip-text mb-6 text-center"
      >
        Reembolsos
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-gray-400 text-center mb-10 max-w-2xl mx-auto"
      >
        Aprende cómo funcionan las políticas de devolución y cómo solicitar un reembolso en GalaxyStore.
      </motion.p>

      {/* 🔹 Contenido principal */}
      <div className="max-w-3xl mx-auto bg-[#18192e]/80 border border-fuchsia-500/10 rounded-2xl shadow-lg p-8 space-y-5">
        <p className="text-gray-300 leading-relaxed">
          En <span className="text-fuchsia-400 font-semibold">GalaxyStore</span>, puedes solicitar un{" "}
          <span className="text-fuchsia-300 font-medium">reembolso dentro de los primeros 14 días</span>{" "}
          después de la compra, siempre que el juego no haya sido jugado por más de{" "}
          <span className="text-fuchsia-300 font-medium">2 horas</span>.
        </p>

        <p className="text-gray-300 leading-relaxed">
          Para iniciar el proceso, dirígete a tu{" "}
          <a
            href="/biblioteca/mis-juegos"
            className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2"
          >
            biblioteca de juegos
          </a>{" "}
          y selecciona el título que deseas devolver. Desde allí, podrás iniciar una solicitud de
          reembolso.
        </p>

        <p className="text-gray-400 text-sm border-t border-fuchsia-500/10 pt-4">
          Si tienes dudas adicionales o problemas con tu solicitud, contacta con nuestro equipo de soporte en{" "}
          <a
            href={`mailto:${contactInfo.email}`}
            className="text-fuchsia-400 hover:underline"
          >
            {contactInfo.email}
          </a>{" "}
          o llámanos al <span className="text-fuchsia-300">{contactInfo.phone}</span>.
        </p>
      </div>
    </section>
  );
}
