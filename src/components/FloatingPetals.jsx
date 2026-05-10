import { useEffect, useRef } from 'react'

const PETALS = ['🌸', '🌺', '🌼', '🌷', '✿', '❀']

export default function FloatingPetals({ count = 18 }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    container.innerHTML = ''

    for (let i = 0; i < count; i++) {
      const petal = document.createElement('div')
      const emoji = PETALS[Math.floor(Math.random() * PETALS.length)]
      const size = Math.random() * 20 + 14
      const left = Math.random() * 100
      const delay = Math.random() * 8
      const duration = Math.random() * 6 + 7
      const drift = (Math.random() - 0.5) * 120

      petal.textContent = emoji
      petal.style.cssText = `
        position: fixed;
        top: -60px;
        left: ${left}%;
        font-size: ${size}px;
        opacity: 0;
        pointer-events: none;
        z-index: 0;
        animation: petalFall ${duration}s ${delay}s linear infinite;
        --drift: ${drift}px;
      `
      container.appendChild(petal)
    }
  }, [count])

  return (
    <>
      <style>{`
        @keyframes petalFall {
          0% { opacity: 0; transform: translateY(0) translateX(0) rotate(0deg); }
          10% { opacity: 0.8; }
          90% { opacity: 0.4; }
          100% { opacity: 0; transform: translateY(105vh) translateX(var(--drift)) rotate(360deg); }
        }
      `}</style>
      <div ref={containerRef} style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }} />
    </>
  )
}
