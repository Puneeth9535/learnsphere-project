import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => { logout(); navigate('/') }

  const isActive = (path) => location.pathname === path

  return (
    <nav style={{
      background: 'rgba(10,10,15,0.95)', backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)', padding: '0 2rem',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      height: 64, position: 'sticky', top: 0, zIndex: 100
    }}>
      {/* Logo */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{
          width: 36, height: 36, background: 'var(--gradient)', borderRadius: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18
        }}>📚</div>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, color: '#fff' }}>
          Learn<span style={{ color: 'var(--purple)' }}>Sphere</span>
        </span>
      </Link>

      {/* Nav Links */}
      <div style={{ display: 'flex', gap: 4 }}>
        {[['/', 'Home'], ['/courses', 'Courses']].map(([path, label]) => (
          <Link key={path} to={path} style={{
            background: isActive(path) ? 'var(--bg-elevated)' : 'transparent',
            color: isActive(path) ? 'var(--purple)' : 'var(--text-secondary)',
            padding: '8px 16px', borderRadius: 8, fontSize: 14, fontWeight: 500,
            transition: 'all 0.2s'
          }}>{label}</Link>
        ))}
        {user && (
          <Link to="/dashboard" style={{
            background: isActive('/dashboard') ? 'var(--bg-elevated)' : 'transparent',
            color: isActive('/dashboard') ? 'var(--purple)' : 'var(--text-secondary)',
            padding: '8px 16px', borderRadius: 8, fontSize: 14, fontWeight: 500
          }}>My Learning</Link>
        )}
        {user?.role === 'admin' && (
          <Link to="/admin" style={{
            background: isActive('/admin') ? 'var(--bg-elevated)' : 'transparent',
            color: isActive('/admin') ? 'var(--purple)' : 'var(--text-secondary)',
            padding: '8px 16px', borderRadius: 8, fontSize: 14, fontWeight: 500
          }}>Admin</Link>
        )}
      </div>

      {/* Auth */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        {user ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: 34, height: 34, borderRadius: '50%', background: 'var(--gradient)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontWeight: 700, fontSize: 13
              }}>{user.name?.slice(0, 2).toUpperCase()}</div>
              <span style={{ color: 'var(--text-secondary)', fontSize: 14 }}>{user.name?.split(' ')[0]}</span>
            </div>
            <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '7px 16px', fontSize: 13 }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-secondary" style={{ padding: '8px 18px', fontSize: 14 }}>Sign In</Link>
            <Link to="/register" className="btn btn-primary" style={{ padding: '8px 18px', fontSize: 14 }}>Get Started</Link>
          </>
        )}
      </div>
    </nav>
  )
}
