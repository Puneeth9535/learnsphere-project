import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../utils/api'
import { useAuth } from '../context/AuthContext'

// Helper: convert embed URL → clickable YouTube watch URL
const toYouTubeLink = (embedUrl) => {
  if (!embedUrl) return null
  const match = embedUrl.match(/embed\/([a-zA-Z0-9_-]+)/)
  if (!match) return null
  return `https://www.youtube.com/watch?v=${match[1]}`
}

export default function Dashboard() {
  const { user } = useAuth()
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/enrollments/my')
      .then(r => setEnrollments(r.data || []))
      .catch(() => setEnrollments([]))
      .finally(() => setLoading(false))
  }, [])

  const stats = [
    ['📚', enrollments.length, 'Enrolled Courses'],
    ['🏆', enrollments.filter(e => e.completed).length, 'Completed'],
    ['⏱', enrollments.length * 8, 'Hours Learned'],
    ['🔥', '7', 'Day Streak'],
  ]

  return (
    <div style={{ padding: '40px 2rem' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 36 }}>
          <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 20 }}>
            {user?.name?.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)', margin: 0, fontSize: 26 }}>
              Welcome back, {user?.name?.split(' ')[0]}!
            </h1>
            <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: 14 }}>{user?.email}</p>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 16, marginBottom: 36 }}>
          {stats.map(([icon, val, label]) => (
            <div key={label} className="card" style={{ padding: 20, textAlign: 'center' }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{icon}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, color: 'var(--purple)', fontWeight: 700 }}>{val}</div>
              <div style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Enrolled Courses */}
        <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)', fontSize: 22, marginBottom: 16 }}>My Courses</h2>
        {loading ? (
          <div style={{ display: 'grid', gap: 12 }}>
            {[1,2,3].map(i => <div key={i} className="skeleton" style={{ height: 76, borderRadius: 14 }} />)}
          </div>
        ) : enrollments.length === 0 ? (
          <div className="card" style={{ padding: '48px', textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📖</div>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: 8 }}>No courses yet</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>Start learning by enrolling in a course.</p>
            <Link to="/courses" className="btn btn-primary">Browse Courses</Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 14 }}>
            {enrollments.map(enrollment => {
              const course = enrollment.course || enrollment.courseId
              if (!course) return null
              const progress = enrollment.progressPercent || enrollment.progress || 0

              // Get YouTube link from first video of first module
              const firstVideoUrl = course.modules?.[0]?.videos?.[0]?.videoUrl
                || course.modules?.[0]?.videos?.[0]?.url
              const ytLink = toYouTubeLink(firstVideoUrl)

              return (
                <div key={enrollment._id} className="card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 10, background: 'linear-gradient(135deg, #1e1e3f, #2d1b4e)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>
                    {course.thumbnail?.startsWith('http') ? (
                      <img src={course.thumbnail} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 10 }} />
                    ) : '📚'}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: 'var(--text-primary)', fontWeight: 600, marginBottom: 4, fontSize: 15 }}>{course.title}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: 13 }}>by {course.instructor}</div>
                    <div style={{ marginTop: 8 }}>
                      <div style={{ width: '100%', height: 4, background: 'var(--border)', borderRadius: 2 }}>
                        <div style={{ width: `${progress}%`, height: '100%', background: 'var(--gradient)', borderRadius: 2, transition: 'width 0.5s' }} />
                      </div>
                      {/* ── CHANGED: progress % + YouTube link side by side ── */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 4 }}>
                        <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>{progress}% complete</span>
                        {ytLink && (
                          <a
                            href={ytLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: 'inline-flex', alignItems: 'center', gap: 4,
                              fontSize: 11, color: '#ff0000', fontWeight: 700,
                              textDecoration: 'none', background: 'rgba(255,0,0,0.08)',
                              border: '1px solid rgba(255,0,0,0.2)', borderRadius: 4,
                              padding: '1px 7px', lineHeight: 1.6,
                            }}
                          >
                            ▶ YouTube
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                  <Link to={`/courses/${course._id}`} className="btn btn-secondary" style={{ fontSize: 13, whiteSpace: 'nowrap' }}>
                    {progress > 0 ? 'Continue' : 'Start'} →
                  </Link>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
