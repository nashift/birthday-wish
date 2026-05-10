import { useNavigate, useLocation } from 'react-router-dom'

const PAGES = ['/', '/card', '/memories', '/wishes']
const LABELS = ['Home', 'Card', 'Memories', 'Wishes']

export default function NavDots() {
  const navigate = useNavigate()
  const location = useLocation()
  const current = PAGES.indexOf(location.pathname)

  return (
    <div style={{
      position: 'fixed', bottom: '28px', left: '50%', transform: 'translateX(-50%)',
      display: 'flex', gap: '12px', zIndex: 100,
      background: 'rgba(255,250,248,0.7)', backdropFilter: 'blur(10px)',
      padding: '10px 20px', borderRadius: '50px',
      border: '1px solid rgba(232,96,122,0.2)',
      boxShadow: '0 4px 20px rgba(232,96,122,0.1)'
    }}>
      {PAGES.map((page, i) => (
        <button
          key={page}
          onClick={() => navigate(page)}
          title={LABELS[i]}
          style={{
            width: i === current ? '28px' : '10px',
            height: '10px',
            borderRadius: '10px',
            background: i === current ? 'var(--rose)' : 'var(--blush)',
            transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
            opacity: i === current ? 1 : 0.5,
          }}
        />
      ))}
    </div>
  )
}
