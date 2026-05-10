import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import NavDots from '../components/NavDots'
import FloatingPetals from '../components/FloatingPetals'

const WISHES = [
  { text: 'May every dream you\'ve held close finally unfold before you this year.' },
  { text: 'May you be surrounded by people who love you as fiercely as you love them.' },
  { text: 'May laughter find you easily and joy become your everyday companion.' },
  { text: 'May this year bring you adventures that fill your heart and stories worth telling.' },
  { text: 'May you always know how deeply, endlessly, completely you are loved — by me, always.' },
]

export default function Wishes() {
  const fired = useRef(false)
  const [celebrating, setCelebrating] = useState(false)
  const [visibleCount, setVisibleCount] = useState(1)

  useEffect(() => {
    if (fired.current) return
    fired.current = true
    setTimeout(() => {
      confetti({ particleCount: 150, spread: 120, origin: { y: 0.4 }, colors: ['#e8607a','#f4a0b0','#c9a8d4','#d4a842','#fde8ee'], shapes: ['circle','star'] })
    }, 600)
  }, [])

  const celebrate = () => {
    setCelebrating(true)
    const end = Date.now() + 3000
    const colors = ['#e8607a','#f4a0b0','#c9a8d4','#d4a842']
    const frame = () => {
      confetti({ particleCount: 6, angle: 60, spread: 55, origin: { x: 0 }, colors })
      confetti({ particleCount: 6, angle: 120, spread: 55, origin: { x: 1 }, colors })
      if (Date.now() < end) requestAnimationFrame(frame)
      else setCelebrating(false)
    }
    frame()
  }

  const revealNext = () => {
    if (visibleCount < WISHES.length) {
      setVisibleCount(v => v + 1)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45 }}
      onClick={revealNext}
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(155deg, #fff0f6 0%, #fffaf8 55%, #f5f0ff 100%)',
        padding: 'clamp(2rem, 5vw, 4rem) clamp(1rem, 4vw, 2rem)',
        paddingBottom: '8rem',
        position: 'relative',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        overflowX: 'hidden',
        cursor: visibleCount < WISHES.length ? 'pointer' : 'default'
      }}
    >
      <FloatingPetals count={22} />

      <div style={{ maxWidth: '600px', width: '100%', position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(2rem, 5vw, 3rem)' }}
        >
          <p style={{ fontSize: '0.75rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.5rem' }}>
            From my heart to yours
          </p>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(2.2rem, 8vw, 3.8rem)',
            fontWeight: 300, color: 'var(--deep)', lineHeight: 1.1, marginBottom: '0.5rem'
          }}>
            My Wishes for You
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>This birthday and every one after</p>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(0.8rem, 2.5vw, 1.2rem)' }}>
          <AnimatePresence>
            {WISHES.slice(0, visibleCount).map((w, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 120 }}
                style={{
                  background: 'rgba(255,255,255,0.8)',
                  backdropFilter: 'blur(8px)',
                  borderRadius: '16px',
                  border: '1px solid rgba(232,96,122,0.15)',
                  padding: 'clamp(1rem, 3vw, 1.4rem) clamp(1.2rem, 3vw, 1.6rem)',
                  display: 'flex', alignItems: 'flex-start', gap: '1rem',
                  boxShadow: '0 4px 20px rgba(232,96,122,0.07)',
                }}
              >
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: 'italic', fontWeight: 300,
                  fontSize: 'clamp(1rem, 3vw, 1.15rem)',
                  color: 'var(--deep)', lineHeight: 1.7
                }}>{w.text}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {visibleCount < WISHES.length && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--muted)', fontSize: '0.85rem', letterSpacing: '0.05em' }}
          >
            tap anywhere to read more
          </motion.p>
        )}

        {visibleCount === WISHES.length && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            style={{
              textAlign: 'center',
              marginTop: 'clamp(2rem, 5vw, 3rem)',
              padding: 'clamp(1.5rem, 4vw, 2.5rem)',
              background: 'linear-gradient(135deg, rgba(232,96,122,0.08), rgba(201,168,212,0.1))',
              borderRadius: '24px',
              border: '1px solid rgba(232,96,122,0.15)',
            }}
          >
            <p style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: 'clamp(1.5rem, 5vw, 2.2rem)',
              fontWeight: 600, color: 'var(--rose)', marginBottom: '0.5rem'
            }}>
              Happy Birthday, Sis!
            </p>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: 'italic', fontSize: 'clamp(0.95rem, 3vw, 1.05rem)',
              color: 'var(--muted)', lineHeight: 1.7, marginBottom: '1.5rem'
            }}>
              No words can hold how much you mean to me.<br />
              you will always be best sister to me .<br />
              I love you endlessly — always.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              onClick={celebrate}
              disabled={celebrating}
              style={{
                background: 'linear-gradient(135deg, var(--rose), #e090c8)',
                color: 'white', padding: '0.9rem 2rem',
                borderRadius: '100px', fontSize: '0.95rem', fontWeight: 500,
                boxShadow: '0 6px 24px rgba(232,96,122,0.35)',
              }}
            >
              flowers
            </motion.button>
          </motion.div>
        )}
      </div>

      <NavDots />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        style={{
          position: 'absolute',
          bottom: '0.5rem',
          width: '100%',
          textAlign: 'center',
          zIndex: 10
        }}
      >
        <p style={{ fontSize: '0.85rem', color: 'var(--muted)', letterSpacing: '0.05em' }} className='mb-0'>
          made with love by <a href="https://instagram.com/naaashif" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--rose)', textDecoration: 'none', fontWeight: 600 }}>Nashif</a>
        </p>
      </motion.div>
    </motion.div>
  )
}
