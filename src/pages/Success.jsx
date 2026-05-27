import { useNavigate } from 'react-router-dom'

export default function Success() {
  const navigate = useNavigate()
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '24px' }}>
      <div>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🎉</div>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 32, fontWeight: 400, marginBottom: 12 }}>You're all set!</h1>
        <p style={{ fontSize: 16, color: 'var(--gray-600)', marginBottom: 32 }}>
          Welcome to ListingAI Pro. Unlimited listings, Arabic & English, all tones.
        </p>
        <button
          onClick={() => navigate('/tool')}
          style={{ fontSize: 15, fontWeight: 500, padding: '13px 28px', background: 'var(--black)', color: 'var(--white)', borderRadius: 'var(--radius-sm)', border: 'none', cursor: 'pointer' }}
        >
          Start generating →
        </button>
      </div>
    </div>
  )
}
