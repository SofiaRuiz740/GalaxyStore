export default function DiscountBadge({ discount }) {
  if (!discount) return null;

  const percent = Math.round(discount * 100);

  return (
    <span
      aria-label={`Descuento del ${percent}%`}
      className="absolute top-2 left-2 z-10 text-xs px-2 py-1 rounded-full
                 bg-gradient-to-r from-pink-500 to-fuchsia-500
                 text-gray-900 font-extrabold shadow-lg shadow-pink-500/20
                 transform scale-100 group-hover:scale-105 transition-transform duration-300"
    >
      -{percent}%
    </span>
  );
}
