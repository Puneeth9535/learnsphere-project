import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const { register, loading } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.password) { setError('Please fill in all fields.'); return }
    if (form.password !== form.confirm) { setError('Passwords do not match.'); return }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return }
    const result = await register(form.name, form.email, form.password)
    if (result.success) navigate('/')
    else setError(result.message)
  }

  const fields = [
    { key: 'name', label: 'Full Name', type: 'text', placeholder: 'John Doe' },
    { key: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
    { key: 'password', label: 'Password', type: 'password', placeholder: '••••••••' },
    { key: 'confirm', label: 'Confirm Password', type: 'password', placeholder: '••••••••' },
  ]

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div className="card animate-fade" style={{ width: '100%', maxWidth: 420, padding: 36 }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>🚀</div>
          <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)', margin: '0 0 4px', fontSize: 24 }}>Create your account</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 14, margin: 0 }}>Start your learning journey today</p>
        </div>

        {error && (
          <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#ef4444', padding: '10px 14px', borderRadius: 8, fontSize: 14, marginBottom: 16 }}>{error}</div>
        )}

        {fields.map(f => (
          <div key={f.key} style={{ marginBottom: 14 }}>
            <label style={{ color: 'var(--text-secondary)', fontSize: 13, display: 'block', marginBottom: 6 }}>{f.label}</label>
            <input type={f.type} value={form[f.key]} onChange={e => setForm({...form, [f.key]: e.target.value})}
              placeholder={f.placeholder}
              style={{ width: '100%', background: 'var(--bg-primary)', border: '1px solid var(--border-accent)', color: 'var(--text-primary)', padding: '11px 14px', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
            />
          </div>
        ))}

        <button onClick={handleSubmit} disabled={loading} className="btn btn-primary"
          style={{ width: '100%', justifyContent: 'center', padding: '13px', fontSize: 15, marginTop: 8 }}>
          {loading ? 'Creating account...' : 'Create Account'}
        </button>

        <p style={{ color: 'var(--text-muted)', fontSize: 14, textAlign: 'center', marginTop: 20 }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--purple)' }}>Sign in</Link>
        </p>
      </div>
    </div>
  )
}
