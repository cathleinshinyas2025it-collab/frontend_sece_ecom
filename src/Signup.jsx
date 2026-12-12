import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { API_BASE_URL } from './api'

export default function Signup() {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const [status, setStatus] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [requestError, setRequestError] = useState(false)

  const onSubmit = async (values) => {
    setSubmitting(true)
    setStatus('')
    setRequestError(false)
    try {
      const response = await fetch(`${API_BASE_URL}/api/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.msg || 'We couldn’t create your account. Please try again.')
      setStatus(result.msg || 'Your account has been created.')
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
          <p className="eyebrow">Welcome to Everly</p>
          <h1>Make room for good finds.</h1>
          <p>Create an account and start exploring a collection made for everyday living.</p>
        </div>
        <div className="auth-aside-quote">“The best finds are the ones that just fit.”</div>
      </aside>
      <section className="auth-panel">
        <form className="auth-card" onSubmit={handleSubmit(onSubmit)} noValidate>
          <h2>Create your account</h2>
          <p>It only takes a moment to get started.</p>
          <div className="form-field">
            <label htmlFor="username">Your name</label>
            <input id="username" className="form-control" autoComplete="name" placeholder="e.g. Alex_Morgan" {...register('username', { required: 'Please enter your name.', minLength: { value: 3, message: 'Name must be at least 3 characters.' }, maxLength: { value: 30, message: 'Name must be under 30 characters.' }, pattern: { value: /^[a-zA-Z0-9_]+$/, message: 'Use only letters, numbers and underscores.' } })} />
            {errors.username && <p className="form-error">{errors.username.message}</p>}
          </div>
          <div className="form-field">
            <label htmlFor="email">Email address</label>
            <input id="email" className="form-control" type="email" autoComplete="email" placeholder="you@example.com" {...register('email', { required: 'Please enter your email.', pattern: { value: /^\S+@\S+$/i, message: 'Enter a valid email address.' } })} />
            {errors.email && <p className="form-error">{errors.email.message}</p>}
          </div>
          <div className="form-field">
            <label htmlFor="password">Password</label>
            <input id="password" className="form-control" type="password" autoComplete="new-password" placeholder="At least 8 characters" {...register('password', { required: 'Please choose a password.', minLength: { value: 8, message: 'Password must be at least 8 characters.' }, maxLength: { value: 72, message: 'Password must be under 72 characters.' }, validate: (value) => (/[a-z]/.test(value) && /[A-Z]/.test(value) && /[0-9]/.test(value)) || 'Use lowercase, uppercase and a number.' })} />
            {errors.password && <p className="form-error">{errors.password.message}</p>}
          </div>
          <div className="form-field">
            <label htmlFor="role">I’m here as a</label>
            <select id="role" className="form-select" defaultValue="buyer" {...register('role', { required: 'Please choose an account type.' })}>
              <option value="buyer">Buyer</option>
              <option value="seller">Seller</option>
            </select>
            {errors.role && <p className="form-error">{errors.role.message}</p>}
          </div>
          <button className="button form-submit" type="submit" disabled={submitting}>
            {submitting ? 'Creating account…' : 'Create account'}
          </button>
          {status && <p className={`form-message${requestError ? ' error' : ''}`} role={requestError ? 'alert' : 'status'}>{status}</p>}
          <p className="auth-switch">Already have an account? <Link to="/support">Sign in</Link></p>
        </form>
      </section>
    </main>
  )
}