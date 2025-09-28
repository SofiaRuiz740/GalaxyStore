import { useMemo, useState } from 'react'
import { ChatBubbleLeftRightIcon, PaperAirplaneIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { useShop } from '../store/ShopContext'

const FAQ = [
  { q: '¿Cómo funciona la compra?', a: 'Añade juegos al carrito y procede al pago (simulado en esta demo).' },
  { q: '¿Hay reembolsos?', a: 'En la versión real se definirán políticas; aquí es solo interfaz.' },
  { q: '¿Métodos de pago?', a: 'Tarjeta y billeteras digitales (en producción con backend Django).' },
]

export default function Chatbot() {
  const { products } = useShop()
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [messages, setMessages] = useState([{ from: 'bot', text: '¡Hola! Soy tu asistente. Pregúntame por género o plataforma y te recomiendo algo.' }])

  const recommend = (query) => {
    const q = query.toLowerCase()
    const list = products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.genre.toLowerCase().includes(q) ||
      p.platform.toLowerCase().includes(q)
    ).slice(0, 3)
    if (!list.length) return 'No encontré coincidencias. Prueba con: “RPG”, “PC”, “Indie”…'
    return 'Te recomiendo: ' + list.map(p => p.name).join(', ')
  }

  const reply = (user) => {
    const f = FAQ.find(f => user.toLowerCase().includes(f.q.toLowerCase().slice(0, 8)))
    if (f) return f.a
    return recommend(user)
  }

  const send = () => {
    const t = text.trim()
    if (!t) return
    const bot = reply(t)
    setMessages(m => [...m, { from: 'user', text: t }, { from: 'bot', text: bot }])
    setText('')
  }

  // botón flotante
  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-50 p-4 rounded-full bg-blue-500 hover:bg-blue-400 shadow-lg"
        title="Abrir chatbot"
      >
        <ChatBubbleLeftRightIcon className="w-6 h-6 text-gray-900" />
      </button>
    )
  }

  // ventana abierta
  return (
    <div className="fixed bottom-5 right-5 z-50 w-80 max-w-[90vw] rounded-2xl bg-gray-900 border border-white/10 shadow-xl overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 bg-gray-800/60">
        <div className="font-semibold">Asistente Galaxystore</div>
        <button onClick={() => setOpen(false)} className="p-1 rounded hover:bg-white/10">
          <XMarkIcon className="w-5 h-5" />
        </button>
      </div>

      <div className="h-64 overflow-y-auto p-3 space-y-2">
        {messages.map((m, i) => (
          <div key={i} className={`max-w-[85%] px-3 py-2 rounded-xl text-sm ${
            m.from === 'bot' ? 'bg-gray-800/60' : 'bg-blue-500 text-gray-900 ml-auto'
          }`}>
            {m.text}
          </div>
        ))}
      </div>

      <div className="p-2 flex items-center gap-2 border-t border-white/10">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="Escribe tu mensaje…"
          className="flex-1 bg-gray-900 rounded-lg px-3 py-2 border border-white/10 outline-none"
        />
        <button onClick={send} className="p-2 rounded-lg bg-blue-500 hover:bg-blue-400">
          <PaperAirplaneIcon className="w-5 h-5 text-gray-900" />
        </button>
      </div>
    </div>
  )
}
