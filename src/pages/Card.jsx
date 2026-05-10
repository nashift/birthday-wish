import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import FloatingPetals from '../components/FloatingPetals'
import NavDots from '../components/NavDots'

export default function Card() {
  const [flipped, setFlipped] = useState(false)
  const navigate = useNavigate()

  const handleFlip = () => {
    if (!flipped) {
      setFlipped(true)
      confetti({ particleCount: 80, spread: 80, origin: { y: 0.5 }, colors: ['#e8607a','#f4a0b0','#c9a8d4','#d4a842'] })
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -60 }}
      transition={{ duration: 0.45 }}
      style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        background: 'linear-gradient(155deg, #fff5f8 0%, #fffaf8 60%, #f8f0ff 100%)',
        padding: '2rem', position: 'relative', overflow: 'hidden'
      }}
    >
      <FloatingPetals count={14} />

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={{
          fontSize: 'clamp(0.7rem, 2.5vw, 0.8rem)', letterSpacing: '0.3em',
          textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '1.5rem'
        }}
      >
        {flipped ? 'A message from the heart 💌' : 'Tap the card to open it 👇'}
      </motion.p>

      {/* 3D Flip Card */}
      <div
        onClick={handleFlip}
        style={{
          width: 'clamp(280px, 85vw, 400px)',
          height: 'clamp(380px, 55vw, 520px)',
          perspective: '1200px',
          cursor: flipped ? 'default' : 'pointer',
          marginBottom: '2rem',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 80 }}
          style={{
            width: '100%', height: '100%',
            position: 'relative', transformStyle: 'preserve-3d',
          }}
        >
          {/* Front */}
          <div style={{
            position: 'absolute', inset: 0, backfaceVisibility: 'hidden',
            borderRadius: '24px',
            background: 'linear-gradient(145deg, #fde8ee, #fce4ff)',
            border: '1.5px solid rgba(232,96,122,0.2)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 20px 60px rgba(232,96,122,0.18), 0 4px 20px rgba(201,168,212,0.2)',
            padding: '2rem',
          }}>
            <motion.div
              animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              style={{ fontSize: 'clamp(4rem, 15vw, 6rem)', marginBottom: '1.2rem' }}
            >
              🎁
            </motion.div>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(1.4rem, 5vw, 1.8rem)',
              fontWeight: 400, color: 'var(--deep)', textAlign: 'center', lineHeight: 1.3
            }}>
              A birthday card<br />just for you
            </p>
            <p style={{ marginTop: '1.2rem', fontSize: '0.85rem', color: 'var(--muted)', letterSpacing: '0.05em' }}>
              tap to open ✨
            </p>
          </div>

          {/* Back */}
          <div style={{
            position: 'absolute', inset: 0,
            backfaceVisibility: 'hidden', transform: 'rotateY(180deg)',
            borderRadius: '24px',
            background: 'linear-gradient(145deg, #fff8f0, #fff0f8)',
            border: '1.5px solid rgba(232,96,122,0.15)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 20px 60px rgba(232,96,122,0.15)',
            padding: '2rem', textAlign: 'center',
          }}>
            <p style={{ fontSize: 'clamp(1.8rem, 6vw, 2.4rem)', marginBottom: '1rem' }}>🌷</p>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: 'italic', fontWeight: 300,
              fontSize: 'clamp(1rem, 3.5vw, 1.2rem)',
              color: 'var(--deep)', lineHeight: 1.8, marginBottom: '1.2rem'
            }}>
              "Happy Birthday, Sis! 🎀<br />
              You make every ordinary day feel<br />
              like a celebration. Today the world<br />
              celebrates <em>you</em> — and you deserve<br />
              every bit of the joy coming your way."
            </p>
            <p style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: 'clamp(1.1rem, 4vw, 1.4rem)',
              color: 'var(--rose)', fontWeight: 600
            }}>
              With all my love 💕
            </p>
          </div>
        </motion.div>
      </div>

      {flipped && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate('/memories')}
          style={{
            background: 'var(--rose)', color: 'white',
            padding: '0.85rem 2.2rem', borderRadius: '100px',
            fontSize: '0.95rem', fontWeight: 500,
            boxShadow: '0 6px 24px rgba(232,96,122,0.3)',
            position: 'relative', zIndex: 1,
          }}
        >
          See our memories →
        </motion.button>
      )}

      <NavDots />
    </motion.div>
  )
}
