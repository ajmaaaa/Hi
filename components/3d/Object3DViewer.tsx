'use client'

import { useEffect, useRef, useState } from 'react'
import { useMedia } from '@/components/ui/useMedia'
import Arrow from '@/components/ui/Arrow'
import { FRAME_IMAGES } from './images'

const LAST_FRAME = FRAME_IMAGES.length - 1

export default function Object3DViewer() {
  const compact = useMedia('(width < 48rem)')
  const reduceMotion = useMedia('(prefers-reduced-motion: reduce)')
  const initial = compact ? 50 : 28
  const [turn, setTurn] = useState<number | null>(null)
  const [offset, setOffset] = useState(0)
  const manual = turn !== null
  const frame = turn ?? Math.min(LAST_FRAME, initial + (reduceMotion ? 0 : offset))
  const drag = useRef<{ x: number; frame: number; pointer: number } | null>(null)

  // A deliberate turn takes priority over the scroll gesture for the rest of the visit.
  useEffect(() => {
    if (manual || reduceMotion) return
    const hero = document.getElementById('hero')!
    let pending = 0
    function update() {
      pending = 0
      const progress = Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / (hero.offsetHeight * 0.6)))
      setOffset(Math.round(progress * (LAST_FRAME - initial)))
    }
    function schedule() {
      if (!pending) pending = requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(pending)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [manual, reduceMotion, initial])

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label="Rotate Meyky’s portrait"
      aria-valuemin={1}
      aria-valuemax={FRAME_IMAGES.length}
      aria-valuenow={frame + 1}
      className="absolute inset-0 cursor-grab touch-pan-y select-none active:cursor-grabbing focus-visible:-outline-offset-8"
      onPointerDown={(event) => {
        if (!event.isPrimary || event.button !== 0) return
        drag.current = { x: event.clientX, frame, pointer: event.pointerId }
        event.currentTarget.setPointerCapture(event.pointerId)
      }}
      onPointerMove={(event) => {
        const start = drag.current
        if (start?.pointer !== event.pointerId) return
        const delta = event.clientX - start.x
        if (!manual && Math.abs(delta) < 8) return
        const next = start.frame + Math.round(delta / (compact ? 5 : 7))
        setTurn(Math.max(0, Math.min(next, LAST_FRAME)))
      }}
      onLostPointerCapture={() => { drag.current = null }}
      onKeyDown={(event) => {
        let next: number
        switch (event.key) {
          case 'ArrowLeft': case 'ArrowDown': next = frame - 1; break
          case 'ArrowRight': case 'ArrowUp': next = frame + 1; break
          case 'Home': next = 0; break
          case 'End': next = LAST_FRAME; break
          default: return
        }
        event.preventDefault()
        setTurn(Math.max(0, Math.min(next, LAST_FRAME)))
      }}
    >
      <picture>
        {!manual && frame === initial && <source media="(width < 48rem)" srcSet={FRAME_IMAGES[50].src} />}
        <img
          src={FRAME_IMAGES[frame].src}
          width="768"
          height="1024"
          alt="Line portrait of Meyky Ajmariadi"
          fetchPriority="high"
          draggable={false}
          className="pointer-events-none"
        />
      </picture>
      {!manual && (
        <span aria-hidden="true" className="pointer-events-none absolute top-[16%] right-[8%] hidden flex-col items-center gap-1 text-[clamp(.8rem,1.04vw,1.2rem)] font-semibold md:flex">
          <Arrow direction="drag" className="size-7" />
          Drag to rotate
        </span>
      )}
    </div>
  )
}
