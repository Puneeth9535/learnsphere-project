import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login, loading } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    if (!form.email || !form.password) { setError('Please fill in all fields.'); return }
    const result = await login(form.email, form.password)
    if (result.success) navigate('/')
    else setError(result.message)
  }

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div className="card animate-fade" style={{ width: '100%', maxWidth: 400, padding: 36 }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>📚</div>
          <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)', margin: '0 0 4px', fontSize: 24 }}>Welcome back</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 14, margin: 0 }}>Sign in to continue learning</p>
        </div>

        {error && (
          <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#ef4444', padding: '10px 14px', borderRadius: 8, fontSize: 14, marginBottom: 16 }}>{error}</div>
        )}

        <div style={{ marginBottom: 14 }}>
          <label style={{ color: 'var(--text-secondary)', fontSize: 13, display: 'block', marginBottom: 6 }}>Email</label>
          <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})}
            placeholder="you@example.com"
            style={{ width: '100%', background: 'var(--bg-primary)', border: '1px solid var(--border-accent)', color: 'var(--text-primary)', padding: '11px 14px', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
          />
        </div>
        <div style={{ marginBottom: 22 }}>
          <label style={{ color: 'var(--text-secondary)', fontSize: 13, display: 'block', marginBottom: 6 }}>Password</label>
          <input type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})}
            placeholder="••••••••" onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            style={{ width: '100%', background: 'var(--bg-primary)', border: '1px solid var(--border-accent)', color: 'var(--text-primary)', padding: '11px 14px', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
          />
        </div>
        <button onClick={handleSubmit} disabled={loading} className="btn btn-primary"
          style={{ width: '100%', justifyContent: 'center', padding: '13px', fontSize: 15 }}>
          {loading ? 'Signing in...' : 'Sign In'}
        </button>

        <div style={{ background: 'var(--bg-primary)', border: '1px solid var(--border)', borderRadius: 10, padding: '12px 14px', marginTop: 16, fontSize: 13, color: 'var(--text-muted)' }}>
          <strong style={{ color: 'var(--text-secondary)' }}>Demo credentials:</strong><br />
          Admin: <code style={{ color: 'var(--purple)' }}>admin@learnsphere.com</code> / <code style={{ color: 'var(--purple)' }}>admin123</code><br />
          Student: <code style={{ color: 'var(--indigo)' }}>student@learnsphere.com</code> / <code style={{ color: 'var(--indigo)' }}>student123</code>
        </div>

        <p style={{ color: 'var(--text-muted)', fontSize: 14, textAlign: 'center', marginTop: 20 }}>
          Don't have an account? <Link to="/register" style={{ color: 'var(--purple)' }}>Register</Link>
        </p>
      </div>
    </div>
  )
}
