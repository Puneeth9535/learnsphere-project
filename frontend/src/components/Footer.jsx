import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-card)', padding: '40px 2rem 24px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 32, marginBottom: 32 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <span style={{ fontSize: 20 }}>📚</span>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, color: '#fff' }}>
                Learn<span style={{ color: 'var(--purple)' }}>Sphere</span>
              </span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.7 }}>Empowering learners worldwide with expert-led courses and certifications.</p>
          </div>
          <div>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: 12, fontSize: 14, fontWeight: 600 }}>Platform</h4>
            {[['/', 'Home'], ['/courses', 'All Courses'], ['/dashboard', 'My Learning']].map(([to, label]) => (
              <div key={to} style={{ marginBottom: 8 }}><Link to={to} style={{ color: 'var(--text-muted)', fontSize: 14 }}>{label}</Link></div>
            ))}
          </div>
          <div>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: 12, fontSize: 14, fontWeight: 600 }}>Support</h4>
            {['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service'].map(item => (
              <div key={item} style={{ marginBottom: 8, color: 'var(--text-muted)', fontSize: 14 }}>{item}</div>
            ))}
          </div>
        </div>
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20, textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
          © {new Date().getFullYear()} LearnSphere. Built with Node.js, MongoDB & React.
        </div>
      </div>
    </footer>
  )
}
