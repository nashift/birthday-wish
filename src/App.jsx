import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Landing from './pages/Landing'
import Card from './pages/Card'
import Memories from './pages/Memories'
import Wishes from './pages/Wishes'

export default function App() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Landing />} />
        <Route path="/card" element={<Card />} />
        <Route path="/memories" element={<Memories />} />
        <Route path="/wishes" element={<Wishes />} />
      </Routes>
    </AnimatePresence>
  )
}
