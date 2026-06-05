import logo from '../../assets/logo.png' // 1. Import your new logo

const NavLanding = ({ onSignUp }) => {
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '1.2rem 2.5rem',
      background: 'rgba(22,18,14,0.7)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--border)',
      zIndex: 50,
    }}>
      <a href="#" style={{
        display: 'flex',       // 2. Added to align image and text side-by-side
        alignItems: 'center',  // 3. Added to vertically center them
        gap: '0.6rem',         // 4. Added space between the logo and "Vai"
        fontFamily: 'var(--font-comic)',
        fontSize: '1.9rem',
        fontWeight: 'bold',
        letterSpacing: '0.08em',
        color: 'var(--ink)',
        textDecoration: 'none',
        WebkitFontSmoothing: 'antialiased',
        filter: 'blur(0.3px)',
      }}>
        {/* 5. Added the image tag right before the text */}
        <img 
          src={logo} 
          alt="" 
          style={{ width: '32px', height: '32px', objectFit: 'contain' }} 
        />
        Vai
      </a>

      <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
        <button onClick={onSignUp} style={{
          background: 'none',
          border: '1px solid var(--border-med)',
          color: 'var(--muted)',
          borderRadius: '2rem',
          padding: '0.5rem 1.2rem',
          fontFamily: 'var(--font-body)',
          fontSize: '0.78rem',
          fontWeight: 300,
          cursor: 'pointer',
          letterSpacing: '0.03em',
          transition: 'all 0.2s',
        }}
          onMouseEnter={e => {
            e.target.style.borderColor = 'rgba(240,230,214,0.3)'
            e.target.style.color = 'var(--ink)'
          }}
          onMouseLeave={e => {
            e.target.style.borderColor = 'var(--border-med)'
            e.target.style.color = 'var(--muted)'
          }}
        >
          Sign up
        </button>
      </div>
    </nav>
  )
}

export default NavLanding