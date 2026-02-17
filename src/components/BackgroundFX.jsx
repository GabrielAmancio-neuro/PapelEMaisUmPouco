import { useEffect, useRef } from 'react'

export default function BackgroundFX() {
  const ref = useRef(null)
  const l1 = useRef(null)
  const l2 = useRef(null)
  const l3 = useRef(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return

    let raf = 0
    let mx = 0, my = 0, tx = 0, ty = 0, t = 0

    const onPointer = (e) => {
      const { innerWidth: w, innerHeight: h } = window
      const cx = 'clientX' in e ? e.clientX : (e.touches?.[0]?.clientX || 0)
      const cy = 'clientY' in e ? e.clientY : (e.touches?.[0]?.clientY || 0)
      mx = (cx / w - 0.5)
      my = (cy / h - 0.5)
      if (!raf) raf = requestAnimationFrame(update)
    }

    const update = () => {
      t += 0.016
      // alvo “auto” para movimento mesmo sem interação
      const ax = Math.sin(t * 0.3) * 0.15
      const ay = Math.cos(t * 0.25) * 0.12
      const targetX = mx * 0.6 + ax * 0.4
      const targetY = my * 0.6 + ay * 0.4
      tx += (targetX - tx) * 0.06
      ty += (targetY - ty) * 0.06
      const dx1 = `translate3d(${tx * 60}px, ${ty * 48}px, 0)`
      const dx2 = `translate3d(${tx * -80}px, ${ty * -62}px, 0)`
      const dx3 = `translate3d(${tx * 50}px, ${ty * -40}px, 0)`
      if (l1.current) l1.current.style.transform = dx1
      if (l2.current) l2.current.style.transform = dx2
      if (l3.current) l3.current.style.transform = dx3
      raf = requestAnimationFrame(update)
    }

    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('touchmove', onPointer, { passive: true })
    raf = requestAnimationFrame(update)
    return () => {
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('touchmove', onPointer)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={ref} className="pointer-events-none fixed inset-0 -z-10" aria-hidden>
      {/* Azul royal (accent) */}
      <div ref={l1} className="fx-layer" style={{ width: 600, height: 600, top: '-12%', left: '-14%' }}>
        <div className="fx-orb fx-animate-slow bg-accent-20 mix" style={{ inset: 0 }} />
      </div>
      {/* Amarelo (accent2) */}
      <div ref={l2} className="fx-layer" style={{ width: 560, height: 560, bottom: '-16%', right: '-14%' }}>
        <div className="fx-orb fx-animate-slower bg-accent2-20 mix" style={{ inset: 0 }} />
      </div>
      {/* Coral (primary) */}
      <div ref={l3} className="fx-layer" style={{ width: 480, height: 480, top: '26%', right: '6%' }}>
        <div className="fx-orb fx-animate-slow bg-primary-20 mix" style={{ inset: 0 }} />
      </div>
    </div>
  )
}
