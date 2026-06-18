/**
 * Reusable shimmer skeleton placeholder for loading states.
 * Usage:
 *   <Skeleton className="w-32 h-6" />           — single block
 *   <Skeleton className="w-full h-4" count={3} /> — 3 stacked bars
 */
export default function Skeleton({ className = '', count = 1 }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className={`skeleton-shimmer rounded-lg ${className} ${i > 0 ? 'mt-2' : ''}`}
        />
      ))}
    </>
  )
}
