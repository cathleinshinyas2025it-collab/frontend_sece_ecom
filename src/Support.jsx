import { useState } from 'react'
import { Link } from 'react-router-dom'
import { API_BASE_URL } from './api'

function Support() {
 const [email, setEmail] = useState('')
 const [password, setPassword] = useState('')
 const [status, setStatus] = useState('')
 const [submitting, setSubmitting] = useState(false)
 const [requestError, setRequestError] = useState(false)

 const sendLoginDetails = async (event) => {
  event.preventDefault()
  setSubmitting(true)
  setStatus('')
  setRequestError(false)
  try {
   const response = await fetch(`${API_BASE_URL}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
   const result = await response.json()
   if (!response.ok) throw new Error(result.msg || 'We couldn’t sign you in. Check your details and try again.')
   if (result.token) localStorage.setItem('token', result.token)
   window.dispatchEvent(new Event('everly-bag-updated'))
   setStatus(result.msg || 'You’re signed in.')
  } catch (error) {
    setRequestError(true)
    setStatus(error.message || 'Unable to reach the server. Please try again.')
  } finally {
    setSubmitting(false)
  }
 }

  return (
    <main className="auth-layout">
      <aside className="auth-aside">
        <div>
          <p className="eyebrow">Good to have you back</p>
          <h1>Your next favorite is waiting.</h1>
          <p>Sign in to your Everly account, or get in touch if you need a hand.</p>
        </div>
        <div className="auth-aside-quote">Questions? We’re here to help you find your way.</div>
      </aside>
      <section className="auth-panel">
        <form className="auth-card" onSubmit={sendLoginDetails}>
          <h2>Welcome back</h2>
          <p>Enter your account details to sign in.</p>
          <div className="form-field">
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              className="form-control"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              className="form-control"
              type="password"
              autoComplete="current-password"
              placeholder="Your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
          <button className="button form-submit" type="submit" disabled={submitting}>
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
          {status && <p className={`form-message${requestError ? ' error' : ''}`} role={requestError ? 'alert' : 'status'}>{status}</p>}
          <p className="auth-switch">New to Everly? <Link to="/register">Create an account</Link></p>
        </form>
      </section>
    </main>
  )
}

export default Support