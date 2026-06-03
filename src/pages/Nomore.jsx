import React from 'react'
import { motion } from 'framer-motion'
import FloatingPetals from '../components/FloatingPetals'
import { Navigate } from 'react-router-dom'


function Nomore() {
    const handleEnter= () => {
     window.open("https://instagram.com/naaashif","_blank");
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
      <FloatingPetals count={12} />

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 'clamp(2rem, 2.5vw, 3rem)',
          letterSpacing: '0.1em',
          color: 'var(--muted)',
          marginBottom: '2.6rem',
          width:'clamp(400px,80vw,800px)',
        }}
      >
        The website is temporarily closed after fulfilling its purpose and will not be accessible for some time.
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        onClick={handleEnter}
        style={{
          background: 'black',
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
        Tap to know <br>
        </br>more about the developer
      </motion.button>
    </motion.div>
  )
}

export default Nomore