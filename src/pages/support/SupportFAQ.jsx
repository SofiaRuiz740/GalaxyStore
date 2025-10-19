import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { useShop } from "../../store/ShopContext.jsx";

export default function SupportFAQ() {
  const { faqs } = useShop(); // ✅ se obtiene desde el contexto global
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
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
        Preguntas Frecuentes
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-gray-400 text-center mb-10 max-w-2xl mx-auto"
      >
        Encuentra respuestas a las dudas más comunes sobre GalaxyStore.
      </motion.p>

      {/* 🔹 Lista de preguntas */}
      {faqs.length === 0 ? (
        <div className="p-6 bg-gray-800/40 rounded-xl border border-white/10 text-center">
          <p className="text-gray-300">No hay preguntas disponibles por ahora.</p>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-5">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-[#18192e]/70 border border-fuchsia-500/10 rounded-xl overflow-hidden shadow-md hover:shadow-fuchsia-500/20 transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center text-left px-6 py-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/40"
                aria-expanded={openIndex === index}
              >
                <span className="text-lg font-semibold text-fuchsia-300">
                  {faq.question}
                </span>
                <ChevronDownIcon
                  className={`w-5 h-5 text-fuchsia-300 transform transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="px-6 pb-4 text-gray-300 leading-relaxed border-t border-fuchsia-500/10"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
