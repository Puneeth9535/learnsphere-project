import { Link } from 'react-router-dom'

const levelColors = { Beginner: '#22c55e', Intermediate: '#f59e0b', Advanced: '#ef4444' }

export default function CourseCard({ course }) {
  return (
    <Link to={`/courses/${course._id}`} style={{ display: 'block', textDecoration: 'none' }}>
      <div className="card" style={{ overflow: 'hidden', transition: 'all 0.25s' }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = 'var(--indigo)' }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'var(--border)' }}>
        {/* Thumbnail */}
        <div style={{ height: 150, background: 'linear-gradient(135deg, #1e1e3f, #2d1b4e)', position: 'relative', overflow: 'hidden' }}>
          {course.thumbnail?.startsWith('http') ? (
            <img src={course.thumbnail} alt={course.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: 52 }}>📚</div>
          )}
          {course.isFree && (
            <span style={{ position: 'absolute', top: 10, right: 10, background: '#22c55e', color: '#fff', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 20 }}>FREE</span>
          )}
        </div>

        {/* Content */}
        <div style={{ padding: 16 }}>
          <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
            <span className="badge" style={{ color: 'var(--purple)' }}>{course.category}</span>
            <span className="badge" style={{ color: levelColors[course.level] }}>{course.level}</span>
          </div>
          <h3 style={{ color: 'var(--text-primary)', fontSize: 15, fontWeight: 600, margin: '0 0 6px', lineHeight: 1.4, fontFamily: 'var(--font-display)' }}>
            {course.title}
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: 13, margin: '0 0 12px' }}>by {course.instructor}</p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14, fontSize: 13 }}>
            <span style={{ color: '#f59e0b' }}>★</span>
            <span style={{ color: '#f59e0b', fontWeight: 600 }}>{course.rating}</span>
            <span style={{ color: 'var(--text-muted)' }}>({(course.totalStudents || 0).toLocaleString()})</span>
            <span style={{ color: 'var(--text-muted)', marginLeft: 'auto' }}>⏱ {course.duration}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 700, fontSize: 18, color: course.isFree ? 'var(--green)' : 'var(--text-primary)' }}>
              {course.isFree ? 'Free' : `$${course.price}`}
            </span>
            <span style={{ background: 'var(--gradient)', color: '#fff', padding: '7px 16px', borderRadius: 8, fontSize: 13, fontWeight: 600 }}>
              View Course →
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
