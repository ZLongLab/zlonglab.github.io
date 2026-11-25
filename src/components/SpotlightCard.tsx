import { useRef } from 'react'
import type { PointerEvent, ReactNode } from 'react'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
  accent?: 'glacier' | 'champagne'
}

/**
 * Architectural glass surface with subtle cursor-tracking spotlight illumination.
 */
export function SpotlightCard({ children, className = '', accent = 'glacier' }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    ref.current.style.setProperty('--mx', `${x}px`)
    ref.current.style.setProperty('--my', `${y}px`)
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      className={`spotlight-card spotlight-${accent} ${className}`.trim()}
    >
      <div className="spotlight-glow" aria-hidden="true" />
      <div className="spotlight-inner">{children}</div>
    </div>
  )
}
