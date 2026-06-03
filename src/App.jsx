import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Landing from './pages/Landing'
import Card from './pages/Card'
import Memories from './pages/Memories'
import Wishes from './pages/Wishes'
import Nomore from './pages/Nomore'

export default function App() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Nomore />} />
        <Route path="/start" element={<Landing />} />
        <Route path="/card" element={<Card />} />
        <Route path="/memories" element={<Memories />} />
        <Route path="/wishes" element={<Wishes />} />
      </Routes>
    </AnimatePresence>
  )
}
