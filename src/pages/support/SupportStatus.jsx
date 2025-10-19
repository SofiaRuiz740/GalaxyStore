import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function SupportStatus() {
  const [servers, setServers] = useState([]);

  // Simulación temporal de datos — puedes reemplazar con fetch a tu API
  useEffect(() => {
    const fakeServers = [
      { name: "GalaxyStore", status: "online" },
      { name: "BattleZone", status: "online" },
      { name: "StarRaiders", status: "maintenance" },
      { name: "FantasyQuest", status: "offline" },
    ];
    setServers(fakeServers);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "online":
        return "text-green-400";
      case "maintenance":
        return "text-yellow-400";
      case "offline":
        return "text-red-400";
      default:
        return "text-gray-400";
    }
  };

  return (
    <section className="container mx-auto px-6 py-16 text-gray-200">
      {/* 🔹 Encabezado */}
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-4xl font-extrabold text-transparent bg-gradient-to-r from-fuchsia-400 via-purple-400 to-blue-500 bg-clip-text mb-6 text-center"
      >
        Estado de Servidores
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-gray-400 text-center mb-10 max-w-2xl mx-auto"
      >
        Verifica si los servidores de GalaxyStore o tus juegos favoritos presentan fallas o mantenimiento.
      </motion.p>

      {/* 🔹 Tabla de estados */}
      <div className="max-w-3xl mx-auto bg-[#18192e]/80 border border-fuchsia-500/10 rounded-2xl shadow-lg overflow-hidden">
        <div className="grid grid-cols-2 bg-[#1f2040]/70 border-b border-fuchsia-500/10 px-6 py-3 font-semibold text-fuchsia-300">
          <span>Servidor</span>
          <span className="text-right">Estado</span>
        </div>

        {servers.map((server, index) => (
          <motion.div
            key={server.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="grid grid-cols-2 px-6 py-3 border-b border-white/5 last:border-none"
          >
            <span>{server.name}</span>
            <span
              className={`text-right font-medium capitalize ${getStatusColor(
                server.status
              )}`}
            >
              {server.status === "online"
                ? "🟢 En línea"
                : server.status === "maintenance"
                ? "🟡 Mantenimiento"
                : "🔴 Fuera de línea"}
            </span>
          </motion.div>
        ))}
      </div>

      {/* 🔹 Pie informativo */}
      <p className="text-center text-gray-500 text-sm mt-8">
        Última actualización: {new Date().toLocaleTimeString()}
      </p>
    </section>
  );
}
