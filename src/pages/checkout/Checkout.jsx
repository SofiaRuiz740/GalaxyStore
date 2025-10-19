import { useShop } from "../../store/ShopContext.jsx";
import { useAuth } from "../../store/AuthContext.jsx";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Checkout() {
  const { cartItems, cartTotal, checkout } = useShop();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    card: "",
    exp: "",
    cvv: "",
  });
  const [errors, setErrors] = useState({});
  const [errorMsg, setErrorMsg] = useState("");

  // 🚫 Si no hay sesión iniciada, redirigir a login
  if (!isLoggedIn) {
    return (
      <section className="text-center space-y-4 py-16">
        <h2 className="text-2xl font-bold text-fuchsia-400">Acceso requerido</h2>
        <p className="text-gray-300">
          Debes iniciar sesión para completar tu compra.
        </p>
        <Link
          to="/iniciar-sesion"
          className="inline-block px-4 py-2 rounded-lg bg-fuchsia-600 hover:bg-fuchsia-500 font-semibold"
        >
          Ir al inicio de sesión
        </Link>
      </section>
    );
  }

  // 🚫 Si el carrito está vacío
  if (cartItems.length === 0) {
    return (
      <section className="space-y-4 py-16 text-center">
        <h2 className="text-2xl font-bold">Pago</h2>
        <p className="text-gray-300">Tu carrito está vacío.</p>
        <Link
          to="/catalogo"
          className="inline-block px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-400 font-semibold"
        >
          Ir al catálogo
        </Link>
      </section>
    );
  }

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name) errs.name = "Requerido";
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email))
      errs.email = "Email inválido";
    if (!/^\d{16}$/.test(form.card.replace(/\s/g, "")))
      errs.card = "Tarjeta de 16 dígitos";
    if (!/^\d{2}\/\d{2}$/.test(form.exp)) errs.exp = "Formato MM/AA";
    if (!/^\d{3,4}$/.test(form.cvv)) errs.cvv = "CVV 3-4 dígitos";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const pay = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setErrorMsg("");
    setLoading(true);

    try {
      // 🧾 Genera orden simulada desde ShopContext
      const order = checkout();
      navigate("/pago-exitoso", { state: { order } });
    } catch (err) {
      setErrorMsg(err.message || "Error al procesar el pago");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Resumen del carrito */}
      <div className="lg:col-span-2 space-y-4">
        <h2 className="text-2xl font-bold">Pago</h2>

        <div className="space-y-3">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-gray-800/40 border border-white/10 rounded-xl p-3"
            >
              <div className="flex items-center gap-3">
                <img
                  src={item.cover}
                  alt={item.name}
                  className="w-14 h-14 object-cover rounded"
                />
                <div>
                  <div className="font-semibold">{item.name}</div>
                  <div className="text-sm text-gray-400">
                    ${item.price.toFixed(2)} · x{item.qty}
                  </div>
                </div>
              </div>
              <div className="font-semibold">
                ${(item.finalPrice * item.qty).toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Formulario de pago */}
      <form
        className="space-y-3 bg-gray-800/40 border border-white/10 rounded-2xl p-4"
        onSubmit={pay}
      >
        <h3 className="font-semibold">Datos de pago</h3>

        <Field label="Nombre" error={errors.name}>
          <input
            name="name"
            value={form.name}
            onChange={onChange}
            className="w-full bg-gray-900/70 rounded px-3 py-2 border border-white/10"
          />
        </Field>

        <Field label="Email" error={errors.email}>
          <input
            name="email"
            value={form.email}
            onChange={onChange}
            className="w-full bg-gray-900/70 rounded px-3 py-2 border border-white/10"
          />
        </Field>

        <Field label="Tarjeta (16 dígitos)" error={errors.card}>
          <input
            name="card"
            value={form.card}
            onChange={onChange}
            maxLength={19}
            placeholder="0000000000000000"
            className="w-full bg-gray-900/70 rounded px-3 py-2 border border-white/10"
          />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Expira (MM/AA)" error={errors.exp}>
            <input
              name="exp"
              value={form.exp}
              onChange={onChange}
              placeholder="12/28"
              maxLength={5}
              className="w-full bg-gray-900/70 rounded px-3 py-2 border border-white/10"
            />
          </Field>
          <Field label="CVV" error={errors.cvv}>
            <input
              name="cvv"
              value={form.cvv}
              onChange={onChange}
              placeholder="123"
              maxLength={4}
              className="w-full bg-gray-900/70 rounded px-3 py-2 border border-white/10"
            />
          </Field>
        </div>

        {/* Mensaje de error general */}
        {errorMsg && <p className="text-red-400 text-sm">{errorMsg}</p>}

        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <div className="text-gray-300">Total</div>
          <div className="text-xl font-bold">${cartTotal.toFixed(2)}</div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-2 px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 font-bold disabled:opacity-60"
        >
          {loading ? "Procesando…" : "Pagar ahora"}
        </button>

        <p className="text-xs text-gray-400">
          *Simulación de pago (frontend). No se procesa ningún cargo real.
        </p>
      </form>
    </section>
  );
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="text-sm text-gray-300">{label}</label>
      {children}
      {error && <div className="text-xs text-red-400 mt-1">{error}</div>}
    </div>
  );
}
