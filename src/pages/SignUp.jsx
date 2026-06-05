import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './SignUp.module.css'

const SignUp = () => {
  const navigate = useNavigate()
  const [step, setStep] = useState('form')
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')

  const handleSubmitForm = (e) => {
    e.preventDefault()
    console.log('sending otp to', email)
    setStep('otp')
  }

  const handleVerifyOtp = (e) => {
    e.preventDefault()
    console.log('verifying otp', otp)
    navigate('/app')
  }

  return (
    <div className={styles.container}>
      <a href="/" className={styles.logo}>Vai</a>

      <div className={styles.card}>

        {step === 'form' && (
          <>
            <h1 className={styles.title}>Create account</h1>
            <p className={styles.subtitle}>We'll send a code to your email to verify.</p>

            <form onSubmit={handleSubmitForm} className={styles.form}>
              <div className={styles.field}>
                <label className={styles.label}>Display name</label>
                <input
                  type="text"
                  value={displayName}
                  onChange={e => setDisplayName(e.target.value)}
                  placeholder="how your partner sees you"
                  required
                  className={styles.input}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className={styles.input}
                />
              </div>

              <button type="submit" className={styles.button}>
                Send code
              </button>
            </form>

            <p className={styles.footer}>
              Already have an account?{' '}
              <a href="/signin" className={styles.footerLink}>Sign in</a>
            </p>
          </>
        )}

        {step === 'otp' && (
          <>
            <h1 className={styles.title}>Check your email</h1>
            <p className={styles.subtitle}>
              We sent a code to <span>{email}</span>
            </p>

            <form onSubmit={handleVerifyOtp} className={styles.form}>
              <div className={styles.field}>
                <label className={styles.label}>Your code</label>
                <input
                  type="text"
                  value={otp}
                  onChange={e => setOtp(e.target.value)}
                  placeholder="000000"
                  required
                  maxLength={6}
                  className={styles.otpInput}
                />
              </div>

              <button type="submit" className={styles.button}>
                Verify
              </button>
            </form>

            <p className={styles.footer}>
              Wrong email?{' '}
              <button onClick={() => setStep('form')} className={styles.footerButton}>
                Go back
              </button>
            </p>
          </>
        )}

      </div>
    </div>
  )
}

export default SignUp