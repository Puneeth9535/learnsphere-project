import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../utils/api'
import CourseCard from '../components/CourseCard'

const stats = [['50,000+', 'Active Learners'], ['200+', 'Expert Courses'], ['95%', 'Completion Rate'], ['4.8★', 'Avg Rating']]
const features = [
  { icon: '🎯', title: 'Expert Instructors', desc: 'Learn from industry professionals with real-world experience.' },
  { icon: '🏆', title: 'Certificates', desc: 'Earn recognized certificates upon course completion.' },
  { icon: '📱', title: 'Learn Anywhere', desc: 'Access courses on any device, at your own pace.' },
  { icon: '💬', title: 'Community', desc: 'Join a global community of passionate learners.' },
]

export default function Home() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/courses?limit=3')
      .then(r => setCourses(r.data.courses || []))
      .catch(() => setCourses([]))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(160deg, #0a0a0f 0%, #0f0f2a 50%, #0a0a0f 100%)',
        padding: '90px 2rem 80px', textAlign: 'center', position: 'relative', overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(99,102,241,0.1) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(168,85,247,0.1) 0%, transparent 50%)' }} />
        <div style={{ position: 'relative', maxWidth: 720, margin: '0 auto' }} className="animate-fade">
          <div style={{ display: 'inline-block', background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)', color: '#a5b4fc', fontSize: 13, padding: '6px 18px', borderRadius: 20, marginBottom: 28, fontWeight: 500 }}>
            🚀 The Future of Online Learning
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 64px)', color: '#f8fafc', lineHeight: 1.15, margin: '0 0 22px', fontWeight: 700 }}>
            Expand Your Skills.<br />
            <span style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Accelerate Your Career.
            </span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 18, margin: '0 0 40px', lineHeight: 1.75, maxWidth: 560, marginLeft: 'auto', marginRight: 'auto' }}>
            Join over 50,000 learners mastering in-demand skills with expert-led courses, certificates, and a community that pushes you forward.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/courses" className="btn btn-primary btn-lg">Explore Courses →</Link>
            <Link to="/register" className="btn btn-secondary btn-lg">Get Started Free</Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: 'var(--bg-card)', padding: '36px 2rem', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 24, textAlign: 'center' }}>
          {stats.map(([num, label]) => (
            <div key={label}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 700, color: 'var(--purple)', marginBottom: 4 }}>{num}</div>
              <div style={{ color: 'var(--text-muted)', fontSize: 14 }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Courses */}
      <section style={{ padding: '64px 2rem' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)', fontSize: 28, margin: '0 0 6px' }}>Featured Courses</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: 14, margin: 0 }}>Handpicked by our learning experts</p>
            </div>
            <Link to="/courses" className="btn btn-secondary">View All →</Link>
          </div>
          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
              {[1,2,3].map(i => <div key={i} className="skeleton" style={{ height: 340, borderRadius: 16 }} />)}
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
              {courses.map(c => <CourseCard key={c._id} course={c} />)}
            </div>
          )}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '60px 2rem', background: 'var(--bg-card)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)', fontSize: 28, textAlign: 'center', margin: '0 0 40px' }}>Why LearnSphere?</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24 }}>
            {features.map(f => (
              <div key={f.title} className="card" style={{ padding: 24, textAlign: 'center' }}>
                <div style={{ fontSize: 36, marginBottom: 14 }}>{f.icon}</div>
                <h3 style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: 18, margin: '0 0 10px' }}>{f.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '60px 2rem' }}>
        <div className="container">
          <div style={{ background: 'linear-gradient(135deg, #1e1b4b, #2d1b4e)', borderRadius: 20, padding: '56px 40px', textAlign: 'center', border: '1px solid #3b2a6e' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', color: '#f8fafc', fontSize: 30, margin: '0 0 12px' }}>Ready to start learning?</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 28, fontSize: 16 }}>Get unlimited access to all courses. Start your free trial today.</p>
            <Link to="/register" className="btn btn-primary btn-lg">Start Learning Free</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
