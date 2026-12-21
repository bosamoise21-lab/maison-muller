import { useState } from 'react'

const ADMIN_EMAIL = 'bosamoise21@gmail.com'
const ADMIN_PASSWORD_HASH =
  '8424d0ea0df2638c8a2178d730a9490fa80578b21cba265eb7a6c478ba3df95d'

async function passwordHash(password) {
  const data = new TextEncoder().encode(password)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function submitLogin(event) {
    event.preventDefault()
    setLoading(true)
    setError('')

    const validEmail = email.trim().toLowerCase() === ADMIN_EMAIL
    const hashedPassword = await passwordHash(password)
    if (validEmail && hashedPassword === ADMIN_PASSWORD_HASH) {
      sessionStorage.setItem('maison-muller-admin', 'authenticated')
      onLogin()
    } else {
      setError('Adresse e-mail ou mot de passe incorrect.')
    }

    setLoading(false)
  }

  return (
    <section className="admin-login section-shell">
      <form className="admin-login-card" onSubmit={submitLogin}>
        <p className="eyebrow"><span /> ADMINISTRATION</p>
        <h1>Connexion</h1>
        <label>
          Adresse e-mail
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="username"
            required
          />
        </label>
        <label>
          Mot de passe
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
          />
        </label>
        {error && <p className="admin-login-error" role="alert">{error}</p>}
        <button className="button button-dark" type="submit" disabled={loading}>
          {loading ? 'Connexion…' : 'Se connecter'}
        </button>
      </form>
    </section>
  )
}

export default AdminLogin
