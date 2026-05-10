import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import NavDots from '../components/NavDots'
import FloatingPetals from '../components/FloatingPetals'

const MEMORIES = [
  { emoji: '👧🏽👧🏽', title: 'Growing Up Together', desc: 'From pillow forts to late-night talks — every chapter has been better with you by my side.', color: '#fde8ee', border: '#f4a0b0' },
  { emoji: '🎉', title: 'Every Celebration', desc: 'You\'re the first one I call when something good happens, and the one who makes good things great.', color: '#f0e8ff', border: '#c9a8d4' },
  { emoji: '🤫', title: 'Our Secrets', desc: 'You\'re the keeper of my most embarrassing stories — and somehow you still think I\'m cool.', color: '#fff8e8', border: '#d4a842' },
  { emoji: '💪🏽', title: 'My Biggest Supporter', desc: 'You\'ve cheered me on through every dream, every stumble, and every ridiculous plan I\'ve ever had.', color: '#e8fff0', border: '#70c9a0' },
  { emoji: '😂', title: 'The Laughs', desc: 'The kind of laughter that makes your stomach hurt and tears stream down your face — only with you.', color: '#fde8ee', border: '#f4a0b0' },
  { emoji: '🌟', title: 'Our Future', desc: 'The best memories are still ahead of us. I can\'t wait to make more with you, Sis.', color: '#f0e8ff', border: '#c9a8d4' },
]

export default function Memories() {
  const navigate = useNavigate()

  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -60 }}
      transition={{ duration: 0.45 }}
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(160deg, #fff8fc 0%, #fffaf8 50%, #f8f8ff 100%)',
        padding: 'clamp(2rem, 5vw, 4rem) clamp(1rem, 4vw, 2rem)',
        paddingBottom: '6rem',
        position: 'relative',
      }}
    >
      <FloatingPetals count={12} />

      <div style={{ maxWidth: '720px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          <p style={{ fontSize: '0.75rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.6rem' }}>
            A lifetime of moments
          </p>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(2.2rem, 7vw, 3.5rem)',
            fontWeight: 300, color: 'var(--deep)', lineHeight: 1.1
          }}>
            Our Memories Together
          </h1>
          <p style={{ marginTop: '0.8rem', color: 'var(--muted)', fontSize: '0.95rem' }}>
            The ones that made us <em>us</em> 🌸
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(240px, 40vw, 300px), 1fr))',
          gap: 'clamp(1rem, 3vw, 1.5rem)',
        }}>
          {MEMORIES.map((m, i) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.3, type: 'spring', stiffness: 120 }}
              whileHover={{ y: -6, boxShadow: '0 16px 40px rgba(0,0,0,0.1)' }}
              style={{
                background: m.color,
                border: `1.5px solid ${m.border}`,
                borderRadius: '20px',
                padding: 'clamp(1.2rem, 3vw, 1.8rem)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                transition: 'box-shadow 0.3s',
              }}
            >
              <div style={{ fontSize: 'clamp(2rem, 6vw, 2.5rem)', marginBottom: '0.8rem' }}>{m.emoji}</div>
              <h3 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(1.1rem, 3vw, 1.35rem)',
                fontWeight: 600, color: 'var(--deep)', marginBottom: '0.5rem'
              }}>{m.title}</h3>
              <p style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.92rem)', color: 'var(--muted)', lineHeight: 1.7 }}>{m.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          style={{ textAlign: 'center', marginTop: 'clamp(2rem, 5vw, 3rem)' }}
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/wishes')}
            style={{
              background: 'linear-gradient(135deg, var(--rose), var(--lavender))',
              color: 'white', padding: '0.9rem 2.4rem',
              borderRadius: '100px', fontSize: '0.95rem', fontWeight: 500,
              boxShadow: '0 6px 24px rgba(232,96,122,0.3)',
            }}
          >
            Read my birthday wishes →
          </motion.button>
        </motion.div>
      </div>

      <NavDots />
    </motion.div>
  )
}
