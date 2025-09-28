export default function DiscountBadge({ discount }) {
  if (!discount) return null
  return (
    <span className="absolute top-2 left-2 z-10 text-xs px-2 py-1 rounded-full bg-pink-500 text-gray-900 font-bold">
      -{Math.round(discount * 100)}%
    </span>
  )
}
