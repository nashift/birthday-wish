import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import FloatingPetals from '../components/FloatingPetals'
import NavDots from '../components/NavDots'

export default function Landing() {
  const navigate = useNavigate()
  const fired = useRef(false)
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    if (fired.current) return
    fired.current = true
    const timer = setTimeout(() => {
      const end = Date.now() + 2800
      const colors = ['#e8607a', '#f4a0b0', '#c9a8d4', '#d4a842', '#fde8ee']
      const frame = () => {
        confetti({ particleCount: 5, angle: 60, spread: 65, origin: { x: 0 }, colors })
        confetti({ particleCount: 5, angle: 120, spread: 65, origin: { x: 1 }, colors })
        if (Date.now() < end) requestAnimationFrame(frame)
      }
      frame()
    }, 400)
    return () => clearTimeout(timer)
  }, [])

  const handleEnter = () => {
    setEntered(true)
    confetti({
      particleCount: 120,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#e8607a', '#f4a0b0', '#c9a8d4', '#fde8ee', '#d4a842'],
      shapes: ['circle', 'star'],
    })
    setTimeout(() => navigate('/card'), 900)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.5 }}
      style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        background: 'linear-gradient(160deg, #fff0f5 0%, #fffaf8 50%, #f5f0ff 100%)',
        padding: '2rem', textAlign: 'center', position: 'relative', overflow: 'hidden'
      }}
    >
      <FloatingPetals count={20} />

      <motion.div
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
        style={{ fontSize: 'clamp(3.5rem, 12vw, 6rem)', marginBottom: '1rem', lineHeight: 1 }}
      >
        🎂
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 'clamp(0.7rem, 2.5vw, 0.85rem)',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: 'var(--muted)',
          marginBottom: '0.6rem'
        }}
      >
        A special day for my special someone
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, type: 'spring' }}
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(3rem, 10vw, 5.5rem)',
          fontWeight: 300,
          lineHeight: 1.1,
          color: 'var(--deep)',
          marginBottom: '0.4rem'
        }}
      >
        Happy Birthday
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize: 'clamp(3.5rem, 13vw, 7rem)',
          fontWeight: 700,
          color: 'var(--rose)',
          lineHeight: 1,
          marginBottom: '2.5rem',
        }}
      >
        chinnu
      </motion.h2>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        onClick={handleEnter}
        disabled={entered}
        style={{
          background: 'linear-gradient(135deg, var(--rose), var(--lavender))',
          color: 'white',
          padding: 'clamp(0.8rem, 3vw, 1rem) clamp(2rem, 6vw, 3rem)',
          borderRadius: '100px',
          fontSize: 'clamp(0.9rem, 3vw, 1.05rem)',
          fontWeight: 500,
          letterSpacing: '0.05em',
          boxShadow: '0 8px 30px rgba(232,96,122,0.35)',
          transition: 'box-shadow 0.2s',
        }}
      >
        Tap to continue
      </motion.button>

      <NavDots />
    </motion.div>
  )
}
