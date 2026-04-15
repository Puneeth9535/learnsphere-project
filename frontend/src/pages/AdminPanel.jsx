import { useState, useEffect } from 'react'
import api from '../utils/api'

export default function AdminPanel() {
  const [tab, setTab] = useState('dashboard')
  const [courses, setCourses] = useState([])
  const [users, setUsers] = useState([])
  const [stats, setStats] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.get('/admin/stats').catch(() => ({ data: {} })),
      api.get('/admin/courses').catch(() => ({ data: [] })),
      api.get('/admin/users').catch(() => ({ data: [] })),
    ]).then(([s, c, u]) => {
      setStats(s.data || {})
      setCourses(Array.isArray(c.data) ? c.data : c.data?.courses || [])
      setUsers(Array.isArray(u.data) ? u.data : u.data?.users || [])
    }).finally(() => setLoading(false))
  }, [])

  const handleDeleteCourse = async (id) => {
    if (!confirm('Delete this course?')) return
    await api.delete(`/courses/${id}`)
    setCourses(courses.filter(c => c._id !== id))
  }

  const tabs = ['dashboard', 'courses', 'users']

  const statCards = [
    ['👥', stats.totalUsers || users.length, 'Total Users', 'var(--indigo)'],
    ['📚', stats.totalCourses || courses.length, 'Total Courses', 'var(--purple)'],
    ['🎓', stats.totalEnrollments || '—', 'Enrollments', 'var(--green)'],
    ['💰', stats.revenue ? `$${stats.revenue}` : '—', 'Revenue', '#f59e0b'],
  ]

  return (
    <div style={{ padding: '40px 2rem' }}>
      <div className="container">
        <h1 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)', fontSize: 28, margin: '0 0 24px' }}>Admin Dashboard</h1>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 0, marginBottom: 28, borderBottom: '1px solid var(--border)' }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              background: 'transparent', color: tab === t ? 'var(--purple)' : 'var(--text-muted)',
              border: 'none', padding: '10px 20px', cursor: 'pointer', fontSize: 14, fontWeight: 500,
              borderBottom: tab === t ? '2px solid var(--purple)' : '2px solid transparent',
              textTransform: 'capitalize', transition: 'all 0.2s'
            }}>{t}</button>
          ))}
        </div>

        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {[1,2,3,4].map(i => <div key={i} className="skeleton" style={{ height: 100, borderRadius: 14 }} />)}
          </div>
        ) : (
          <>
            {tab === 'dashboard' && (
              <div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 32 }}>
                  {statCards.map(([icon, val, label, color]) => (
                    <div key={label} className="card" style={{ padding: 20 }}>
                      <div style={{ fontSize: 26, marginBottom: 8 }}>{icon}</div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, color, fontWeight: 700 }}>{val}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: 13 }}>{label}</div>
                    </div>
                  ))}
                </div>
                <div className="card" style={{ padding: 24 }}>
                  <h3 style={{ color: 'var(--text-primary)', margin: '0 0 16px', fontFamily: 'var(--font-display)' }}>Quick Overview</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.7 }}>
                    Welcome to the LearnSphere admin panel. Use the <strong style={{ color: 'var(--purple)' }}>Courses</strong> tab to manage course listings, and the <strong style={{ color: 'var(--purple)' }}>Users</strong> tab to manage registered accounts.
                  </p>
                </div>
              </div>
            )}

            {tab === 'courses' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>{courses.length} courses total</span>
                </div>
                <div className="card" style={{ overflow: 'hidden' }}>
                  {courses.length === 0 && <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>No courses found. Run the seed script first.</div>}
                  {courses.map((c, i) => (
                    <div key={c._id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 20px', borderBottom: i < courses.length - 1 ? '1px solid var(--border)' : 'none' }}>
                      <div style={{ width: 40, height: 40, borderRadius: 8, background: 'linear-gradient(135deg, #1e1e3f, #2d1b4e)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>📚</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ color: 'var(--text-primary)', fontSize: 14, fontWeight: 500 }}>{c.title}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>{c.category} · {c.level} · {c.instructor}</div>
                      </div>
                      <span style={{ color: c.isFree ? 'var(--green)' : 'var(--text-secondary)', fontSize: 13 }}>{c.isFree ? 'Free' : `$${c.price}`}</span>
                      <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>{(c.totalStudents || 0).toLocaleString()} students</span>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <span style={{ background: c.isPublished ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)', color: c.isPublished ? 'var(--green)' : 'var(--red)', fontSize: 11, padding: '2px 10px', borderRadius: 20 }}>
                          {c.isPublished ? 'Published' : 'Draft'}
                        </span>
                        <button onClick={() => handleDeleteCourse(c._id)} style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--red)', border: 'none', padding: '4px 12px', borderRadius: 6, cursor: 'pointer', fontSize: 12 }}>Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'users' && (
              <div className="card" style={{ overflow: 'hidden' }}>
                {users.length === 0 && <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>No users found. Run the seed script first.</div>}
                {users.map((u, i) => (
                  <div key={u._id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 20px', borderBottom: i < users.length - 1 ? '1px solid var(--border)' : 'none' }}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 13, flexShrink: 0 }}>
                      {u.name?.slice(0, 2).toUpperCase()}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ color: 'var(--text-primary)', fontSize: 14 }}>{u.name}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>{u.email}</div>
                    </div>
                    <span style={{ background: u.role === 'admin' ? 'rgba(168,85,247,0.15)' : 'var(--bg-elevated)', color: u.role === 'admin' ? 'var(--purple)' : 'var(--text-muted)', fontSize: 12, padding: '3px 12px', borderRadius: 20 }}>{u.role}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>{(u.enrolledCourses?.length || 0)} courses</span>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
