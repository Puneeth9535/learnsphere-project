import { useState, useEffect } from 'react'
import api from '../utils/api'
import CourseCard from '../components/CourseCard'

const categories = ['All', 'Programming', 'Web Development', 'Data Science', 'Design', 'Security', 'Computer Science']
const levels = ['All', 'Beginner', 'Intermediate', 'Advanced']

export default function Courses() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [level, setLevel] = useState('All')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    setLoading(true)
    const params = new URLSearchParams({ page, limit: 9 })
    if (search) params.append('search', search)
    if (category !== 'All') params.append('category', category)
    if (level !== 'All') params.append('level', level)

    api.get(`/courses?${params}`)
      .then(r => { setCourses(r.data.courses || []); setTotalPages(r.data.pages || 1) })
      .catch(() => setCourses([]))
      .finally(() => setLoading(false))
  }, [search, category, level, page])

  const handleSearch = (e) => { setSearch(e.target.value); setPage(1) }

  return (
    <div style={{ padding: '40px 2rem' }}>
      <div className="container">
        <h1 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)', fontSize: 32, margin: '0 0 8px' }}>All Courses</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: 28 }}>Discover expert-led courses across multiple domains</p>

        {/* Filters */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 28, flexWrap: 'wrap' }}>
          <input
            value={search} onChange={handleSearch}
            placeholder="🔍  Search courses or instructors..."
            style={{ flex: 1, minWidth: 220, background: 'var(--bg-card)', border: '1px solid var(--border-accent)', color: 'var(--text-primary)', padding: '10px 16px', borderRadius: 10, fontSize: 14, outline: 'none' }}
          />
          <select value={category} onChange={e => { setCategory(e.target.value); setPage(1) }}
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border-accent)', color: 'var(--text-secondary)', padding: '10px 14px', borderRadius: 10, fontSize: 14 }}>
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>
          <select value={level} onChange={e => { setLevel(e.target.value); setPage(1) }}
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border-accent)', color: 'var(--text-secondary)', padding: '10px 14px', borderRadius: 10, fontSize: 14 }}>
            {levels.map(l => <option key={l}>{l}</option>)}
          </select>
        </div>

        {/* Grid */}
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
            {[1,2,3,4,5,6].map(i => <div key={i} className="skeleton" style={{ height: 340, borderRadius: 16 }} />)}
          </div>
        ) : courses.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>😕</div>
            <p style={{ color: 'var(--text-muted)' }}>No courses found. Try a different search.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
            {courses.map(c => <CourseCard key={c._id} course={c} />)}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 36 }}>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)} style={{
                width: 38, height: 38, borderRadius: 8, border: '1px solid',
                borderColor: page === p ? 'var(--purple)' : 'var(--border-accent)',
                background: page === p ? 'rgba(168,85,247,0.15)' : 'var(--bg-card)',
                color: page === p ? 'var(--purple)' : 'var(--text-secondary)',
                fontWeight: 600, fontSize: 14
              }}>{p}</button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
