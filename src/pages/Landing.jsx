import { useNavigate } from 'react-router-dom'
import NavLanding from '../components/nav/NavLanding'

const Landing = () => {
  const navigate = useNavigate()
  const handleGoToWishlist = () => navigate('/signin')
  const handleSignUp = () => navigate('/signup')

  return (
    <div>
      <NavLanding onSignUp={handleSignUp} />
      <main style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '8rem 1.5rem 4rem',
        textAlign: 'center',
      }}>
        <p style={{ fontSize: '0.67rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--octo)', marginBottom: '1.5rem' }}>
          Your shared watchlist
        </p>
        <h1 style={{
          fontFamily: 'var(--font-cooper)',
          fontSize: 'clamp(3rem, 8vw, 6.5rem)',
          lineHeight: 1.05,
          letterSpacing: '0.04em',
          color: 'var(--ink)',
          WebkitFontSmoothing: 'antialiased',
          marginBottom: '1.5rem',
        }}>
          Watch together.
          <span style={{ color: 'var(--muted)', fontSize: '0.65em', display: 'block', marginTop: '0.2rem' }}>
            Even when apart.
          </span>
        </h1>
        <p style={{ fontSize: '1rem', color: 'var(--muted)', lineHeight: 1.7, maxWidth: '420px', marginBottom: '2.5rem' }}>
          Vai is a shared film list for you and your person. Add movies, track what you've watched, and rate them together.
        </p>
        <button 
          onClick={handleGoToWishlist}
          onMouseEnter={e => {
            e.target.style.background = '#1a2d4a'
            e.target.style.color = '#fff'
            e.target.style.boxShadow = '0 0 18px rgba(100,140,200,0.3)'
          }}
          onMouseLeave={e => {
            e.target.style.background = 'var(--octo)'
            e.target.style.color = 'var(--bg)'
            e.target.style.boxShadow = 'none'
          }}
          style={{
            background: 'var(--octo)', color: 'var(--bg)',
            border: 'none', borderRadius: '2rem',
            padding: '0.85rem 2rem',
            fontFamily: 'var(--font-body)', fontSize: '0.88rem', fontWeight: 400,
            cursor: 'pointer', letterSpacing: '0.04em',
            marginBottom: '3rem',
            transition: 'all 0.2s',
          }}>
          Go to wishlist
        </button>
      </main>
    </div>
  )
}

export default Landing