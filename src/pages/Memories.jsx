import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import NavDots from '../components/NavDots'
import FloatingPetals from '../components/FloatingPetals'

const MEMORIES = [
  { src: '/1.jpg', caption: 'Capturing moments' },
  { src: '/2.png', caption: 'Always smiling' },
  { src: '/3.jpg', caption: 'Unforgettable days' },
  { src: '/4.png', caption: 'Together forever' },
  { src: '/5.png', caption: 'Making memories' },
  { src: '/6.png', caption: 'Beautiful times' },
  { src: '/7.jpg', caption: 'Cherished memories' },
  { src: '/8.jpg', caption: 'Joyful laughs' },
  { src: '/9.jpg', caption: 'Golden hours' },
  { src: '/10.jpg', caption: 'Sweetest moments' },
  { src: '/11.jpg', caption: 'Endless fun' },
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
        padding: 'clamp(2rem, 5vw, 4rem) 0',
        paddingBottom: '6rem',
        position: 'relative',
        overflowX: 'hidden'
      }}
    >
      <FloatingPetals count={12} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(2rem, 5vw, 3.5rem)', padding: '0 clamp(1rem, 4vw, 2rem)' }}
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
            The ones that made us <em>us</em>
          </p>
        </motion.div>

        <div style={{ position: 'relative', width: '100%', overflow: 'hidden', padding: '1rem 0 2rem' }}>
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ repeat: Infinity, ease: 'linear', duration: 30 }}
            style={{ display: 'flex', width: 'max-content' }}
          >
            {[0, 1].map((set) => (
              <div key={set} style={{ display: 'flex', gap: 'clamp(1rem, 3vw, 1.5rem)', paddingRight: 'clamp(1rem, 3vw, 1.5rem)' }}>
                {MEMORIES.map((m, i) => (
                  <div key={`${set}-${i}`} style={{
                    width: 'clamp(240px, 40vw, 320px)',
                    flexShrink: 0,
                    borderRadius: '20px',
                    overflow: 'hidden',
                    boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
                    background: 'white',
                    position: 'relative',
                    aspectRatio: '3/4'
                  }}>
                    <img src={m.src} alt={m.caption} style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block'
                    }} />
                    <div style={{
                      position: 'absolute',
                      bottom: 0, left: 0, right: 0,
                      background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)',
                      padding: '2.5rem 1.5rem 1.5rem',
                      color: 'white',
                      textAlign: 'center'
                    }}>
                      <h3 style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: '1.25rem',
                        fontWeight: 400,
                        margin: 0,
                        textShadow: '0 2px 4px rgba(0,0,0,0.3)',
                        letterSpacing: '0.02em'
                      }}>{m.caption}</h3>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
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
            Tap to continue →
          </motion.button>
        </motion.div>
      </div>

      <NavDots />
    </motion.div>
  )
}
