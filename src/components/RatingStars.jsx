import { StarIcon } from '@heroicons/react/24/solid'

export default function RatingStars({ value = 0, size = 4 }) {
  const n = Math.round(value)
  return (
    <div className="flex items-center gap-1 text-amber-400">
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon key={i} className={`w-${size} h-${size} ${i < n ? '' : 'opacity-30'}`} />
      ))}
      <span className="text-xs text-gray-300 ml-1">{Number(value).toFixed(1)}</span>
    </div>
  )
}