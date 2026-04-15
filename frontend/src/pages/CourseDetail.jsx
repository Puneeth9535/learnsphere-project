import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { API } from '../context/AuthContext';
import { useAuth } from '../context/AuthContext';

/* ═══════════════════════
   SMALL HELPERS
═══════════════════════ */
const StarRating = ({ rating }) => {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <span>
      {'★'.repeat(full)}
      {half ? '½' : ''}
      {'☆'.repeat(empty)}
    </span>
  );
};

const Chip = ({ children, color = '#6c3cee' }) => (
  <span style={{
    display:'inline-flex', alignItems:'center', gap:'4px',
    padding:'4px 12px', borderRadius:'20px', fontSize:'12px', fontWeight:700,
    background:`rgba(${color === '#6c3cee' ? '108,60,238' : color === '#f59e0b' ? '245,158,11' : '16,185,129'},.15)`,
    color, letterSpacing:'0.3px', textTransform:'uppercase',
  }}>
    {children}
  </span>
);

/* ═══════════════════════
   MAIN COMPONENT
═══════════════════════ */
export default function CourseDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [course,       setCourse]       = useState(null);
  const [isEnrolled,   setIsEnrolled]   = useState(false);
  const [loading,      setLoading]      = useState(true);
  const [actionLoad,   setActionLoad]   = useState(false);
  const [openMod,      setOpenMod]      = useState(0);
  const [activeTab,    setActiveTab]    = useState('curriculum'); // curriculum | learn | requirements

  useEffect(() => {
    API.get(`/courses/${id}`)
      .then(r => setCourse(r.data))
      .catch(() => toast.error('Course not found'))
      .finally(() => setLoading(false));
    if (user) {
      API.get(`/enrollments/check/${id}`)
        .then(r => setIsEnrolled(r.data.isEnrolled))
        .catch(() => {});
    }
  }, [id, user]);

  // ── Razorpay SDK loader ───────────────────────────────────
  const loadRazorpay = () =>
    new Promise(resolve => {
      if (window.Razorpay) return resolve(true);
      const s = document.createElement('script');
      s.src = 'https://checkout.razorpay.com/v1/checkout.js';
      s.onload  = () => resolve(true);
      s.onerror = () => resolve(false);
      document.body.appendChild(s);
    });

  // ── Main action handler ───────────────────────────────────
  const handleAction = async () => {
    if (!user) return navigate('/login');
    setActionLoad(true);
    try {
      // Free course → direct enroll
      if (course.isFree || course.price === 0) {
        await API.post('/enrollments/enroll', { courseId: id });
        toast.success('🎓 Enrolled! Start learning now.');
        setIsEnrolled(true);
        setActionLoad(false);
        return;
      }

      // Paid course → Razorpay
      const ok = await loadRazorpay();
      if (!ok) { toast.error('Could not load payment gateway. Check your connection.'); setActionLoad(false); return; }

      // Step 1: create order on backend
      const { data: order } = await API.post('/payments/create-order', { courseId: id });

      // ── DEMO MODE: no Razorpay keys → auto-succeed ────────
      if (order.demo) {
        await new Promise(r => setTimeout(r, 1500));
        await API.post('/payments/verify', { courseId: id, demo: true });
        toast.success('🎉 Payment successful! You are now enrolled. (Demo Mode)');
        setIsEnrolled(true);
        setActionLoad(false);
        return;
      }

      // ── LIVE MODE: open Razorpay checkout ─────────────────
      const rzp = new window.Razorpay({
        key:         order.keyId,
        amount:      order.amount,
        currency:    order.currency,
        name:        'LearnSphere',
        description: course.title,
        image:       course.thumbnail || '',
        order_id:    order.orderId,
        theme:       { color: '#8b5cf6' },
        handler: async (response) => {
          try {
            await API.post('/payments/verify', {
              courseId,
              razorpay_order_id:   response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature:  response.razorpay_signature,
            });
            toast.success('🎉 Payment successful! You are now enrolled.');
            setIsEnrolled(true);
          } catch (e) {
            toast.error(e.response?.data?.message || 'Payment verification failed');
          }
        },
        modal: { ondismiss: () => setActionLoad(false) },
      });
      rzp.on('payment.failed', r => {
        toast.error(r.error?.description || 'Payment failed. Please try again.');
        setActionLoad(false);
      });
      rzp.open();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Action failed');
      setActionLoad(false);
    }
  };

  /* ── loading ── */
  if (loading) return (
    <div style={{ display:'flex', justifyContent:'center', alignItems:'center', height:'70vh', flexDirection:'column', gap:'16px' }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <div style={{ width:'44px', height:'44px', border:'3px solid #2a2c4a', borderTopColor:'#8b5cf6', borderRadius:'50%', animation:'spin 0.8s linear infinite' }}/>
      <span style={{ color:'#8b8db8', fontSize:'15px' }}>Loading course…</span>
    </div>
  );
  if (!course) return (
    <div style={{ textAlign:'center', padding:'100px 20px', color:'#8b8db8' }}>
      <div style={{ fontSize:'48px', marginBottom:'16px' }}>🔍</div>
      <h2 style={{ fontFamily:'Syne,sans-serif', marginBottom:'8px', color:'#f1f0ff' }}>Course Not Found</h2>
      <Link to="/courses" style={{ color:'#8b5cf6' }}>← Browse Courses</Link>
    </div>
  );

  const totalVideos  = course.modules?.reduce((a,m) => a + (m.videos?.length||0), 0) || 0;
  const previewCount = course.modules?.reduce((a,m) => a + (m.videos?.filter(v=>v.isPreview)?.length||0), 0) || 0;
  const lockedCount  = totalVideos - previewCount;

  return (
    <div style={{ minHeight:'100vh', fontFamily:'DM Sans,sans-serif' }}>
      <style>{`
        @keyframes spin   { to { transform:rotate(360deg); } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
        .tab-btn:hover { color:#f1f0ff !important; }
        .mod-toggle:hover { background:rgba(108,60,238,0.08) !important; }
        .vid-row-detail:hover { background:rgba(255,255,255,0.03) !important; }
        .buy-btn:hover { filter:brightness(1.1); transform:translateY(-2px); box-shadow:0 12px 32px rgba(244,63,94,0.45) !important; }
        .enroll-btn:hover { filter:brightness(1.1); transform:translateY(-2px); box-shadow:0 12px 32px rgba(108,60,238,0.45) !important; }
      `}</style>

      {/* ═══════════════════════════════
          HERO BANNER
      ═══════════════════════════════ */}
      <div style={{
        background:'linear-gradient(160deg,#080918 0%,#160a38 55%,#080918 100%)',
        padding:'52px 0 40px', borderBottom:'1px solid rgba(42,44,74,0.5)',
        position:'relative', overflow:'hidden',
      }}>
        {/* decorative blobs */}
        <div style={{ position:'absolute', top:'-80px', right:'25%', width:'400px', height:'400px', background:'radial-gradient(circle,rgba(108,60,238,0.12),transparent 70%)', borderRadius:'50%', pointerEvents:'none' }}/>
        <div style={{ position:'absolute', bottom:'-60px', left:'10%', width:'300px', height:'300px', background:'radial-gradient(circle,rgba(244,63,94,0.08),transparent 70%)', borderRadius:'50%', pointerEvents:'none' }}/>

        <div className="container" style={{ display:'grid', gridTemplateColumns:'1fr 360px', gap:'56px', alignItems:'start', position:'relative', zIndex:1 }}>

          {/* Left — text */}
          <div style={{ animation:'fadeUp 0.5s ease forwards' }}>
            {/* breadcrumb */}
            <div style={{ display:'flex', alignItems:'center', gap:'8px', fontSize:'12px', color:'#8b8db8', marginBottom:'16px' }}>
              <Link to="/courses" style={{ color:'#8b5cf6' }}>Courses</Link>
              <span>›</span>
              <span>{course.category}</span>
            </div>

            {/* chips */}
            <div style={{ display:'flex', gap:'8px', flexWrap:'wrap', marginBottom:'16px' }}>
              <Chip color="#6c3cee">{course.category}</Chip>
              <Chip color="#f59e0b">{course.level}</Chip>
              {course.isFree && <Chip color="#10b981">FREE</Chip>}
            </div>

            <h1 style={{ fontFamily:'Syne,sans-serif', fontSize:'clamp(24px,3.5vw,44px)', fontWeight:900, lineHeight:1.15, marginBottom:'16px', color:'#f1f0ff' }}>
              {course.title}
            </h1>

            <p style={{ color:'#a8a8c8', fontSize:'16px', lineHeight:1.75, maxWidth:'580px', marginBottom:'24px' }}>
              {course.description}
            </p>

            {/* meta row */}
            <div style={{ display:'flex', flexWrap:'wrap', gap:'20px', fontSize:'14px', color:'#a8a8c8', marginBottom:'24px' }}>
              <span style={{ display:'flex', alignItems:'center', gap:'6px' }}>
                <span style={{ color:'#fbbf24', fontSize:'16px' }}>★</span>
                <strong style={{ color:'#fbbf24' }}>{course.rating}</strong>
                <span style={{ color:'#8b8db8' }}>({course.totalStudents?.toLocaleString()} students)</span>
              </span>
              <span>👨‍🏫 {course.instructor}</span>
              <span>⏱ {course.duration}</span>
              <span>🌐 {course.language || 'English'}</span>
              <span>📹 {totalVideos} videos</span>
            </div>

            {/* preview teaser */}
            {previewCount > 0 && !isEnrolled && (
              <div style={{ display:'inline-flex', alignItems:'center', gap:'10px', background:'rgba(16,185,129,0.08)', border:'1px solid rgba(16,185,129,0.2)', borderRadius:'10px', padding:'10px 16px', fontSize:'13px' }}>
                <span style={{ color:'#10b981', fontWeight:700 }}>👁 {previewCount} FREE preview{previewCount>1?'s':''} available</span>
                <button onClick={() => navigate(`/learn/${course._id}`)} style={{ background:'rgba(16,185,129,0.2)', border:'none', borderRadius:'6px', color:'#10b981', fontSize:'12px', fontWeight:700, padding:'4px 10px', cursor:'pointer' }}>
                  Watch now →
                </button>
              </div>
            )}
          </div>

          {/* Right — purchase card */}
          <div style={{ background:'#0f1020', border:'1px solid rgba(108,60,238,0.25)', borderRadius:'20px', overflow:'hidden', position:'sticky', top:'90px', boxShadow:'0 24px 64px rgba(0,0,0,0.5)', animation:'fadeUp 0.5s 0.1s ease both' }}>
            {/* thumbnail */}
            <div style={{ position:'relative' }}>
              <img
                src={course.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500'}
                alt={course.title}
                style={{ width:'100%', height:'195px', objectFit:'cover', display:'block' }}
              />
              {/* overlay lock on paid+unenrolled */}
              {!course.isFree && !isEnrolled && (
                <div style={{ position:'absolute', inset:0, background:'rgba(0,0,0,0.45)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <div style={{ background:'rgba(255,255,255,0.1)', borderRadius:'50%', width:'64px', height:'64px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'28px', backdropFilter:'blur(4px)', border:'1px solid rgba(255,255,255,0.15)' }}>🔒</div>
                </div>
              )}
              {/* enrolled badge */}
              {isEnrolled && (
                <div style={{ position:'absolute', top:'12px', right:'12px', background:'rgba(16,185,129,0.9)', borderRadius:'8px', padding:'5px 12px', fontSize:'12px', fontWeight:800, color:'white', backdropFilter:'blur(6px)' }}>
                  ✅ Enrolled
                </div>
              )}
            </div>

            <div style={{ padding:'24px' }}>
              {/* price */}
              <div style={{ display:'flex', alignItems:'baseline', gap:'10px', marginBottom:'18px' }}>
                <span style={{ fontFamily:'Syne,sans-serif', fontSize:'38px', fontWeight:900, color: course.isFree ? '#10b981' : '#8b5cf6' }}>
                  {course.isFree ? 'Free' : `₹${course.price}`}
                </span>
                {!course.isFree && <span style={{ fontSize:'12px', color:'#8b8db8' }}>one-time · lifetime access</span>}
              </div>

              {/* CTA button */}
              {isEnrolled ? (
                <button onClick={() => navigate(`/learn/${course._id}`)} className="enroll-btn" style={{
                  width:'100%', padding:'15px', fontFamily:'Syne,sans-serif', fontSize:'15px', fontWeight:800,
                  background:'linear-gradient(135deg,#6c3cee,#8b5cf6)', border:'none', borderRadius:'12px',
                  color:'white', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px',
                  boxShadow:'0 6px 20px rgba(108,60,238,0.35)', transition:'all 0.25s', marginBottom:'10px',
                }}>
                  ▶ Continue Learning
                </button>
              ) : (
                <button onClick={handleAction} disabled={actionLoad} className={course.isFree ? 'enroll-btn' : 'buy-btn'} style={{
                  width:'100%', padding:'15px', fontFamily:'Syne,sans-serif', fontSize:'15px', fontWeight:800,
                  background: actionLoad
                    ? 'rgba(244,63,94,0.5)'
                    : course.isFree
                      ? 'linear-gradient(135deg,#6c3cee,#8b5cf6)'
                      : 'linear-gradient(135deg,#f43f5e,#dc2626)',
                  border:'none', borderRadius:'12px', color:'white',
                  cursor: actionLoad ? 'wait' : 'pointer',
                  display:'flex', alignItems:'center', justifyContent:'center', gap:'8px',
                  boxShadow: actionLoad ? 'none' : course.isFree ? '0 6px 20px rgba(108,60,238,0.35)' : '0 6px 20px rgba(244,63,94,0.35)',
                  transition:'all 0.25s', marginBottom:'10px',
                }}>
                  {actionLoad
                    ? <><span style={{ display:'inline-block', width:'16px', height:'16px', border:'2px solid rgba(255,255,255,0.3)', borderTopColor:'white', borderRadius:'50%', animation:'spin 0.7s linear infinite' }}/> Processing…</>
                    : course.isFree ? '🎓 Enroll for Free' : `💳 Buy Now — ₹${course.price}`}
                </button>
              )}

              {/* preview CTA */}
              {!isEnrolled && previewCount > 0 && (
                <button onClick={() => navigate(`/learn/${course._id}`)} style={{
                  width:'100%', padding:'12px', fontSize:'13px', fontWeight:600,
                  background:'transparent', border:'1.5px solid rgba(108,60,238,0.35)',
                  borderRadius:'12px', color:'#a78bfa', cursor:'pointer',
                  display:'flex', alignItems:'center', justifyContent:'center', gap:'6px',
                  transition:'all 0.2s', marginBottom:'16px',
                }}>
                  👁️ Watch {previewCount} Free Preview{previewCount>1?'s':''}
                </button>
              )}

              {/* meta list */}
              <div style={{ display:'flex', flexDirection:'column', gap:'9px', paddingTop:'4px', borderTop:'1px solid rgba(42,44,74,0.5)', marginTop:'4px' }}>
                {[
                  ['📹', `${totalVideos} on-demand videos`],
                  ['📚', `${course.modules?.length} structured modules`],
                  [previewCount > 0 ? '👁️' : '🔒', previewCount > 0 ? `${previewCount} free previews · ${lockedCount} premium` : 'Premium content'],
                  ['🏆', 'Certificate on completion'],
                  ['♾️', 'Lifetime access'],
                  ['📱', 'Mobile & desktop'],
                ].map(([icon, text]) => (
                  <div key={text} style={{ display:'flex', gap:'10px', fontSize:'13px', color:'#a8a8c8', alignItems:'center' }}>
                    <span style={{ width:'20px', textAlign:'center', flexShrink:0 }}>{icon}</span>
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════
          BODY TABS
      ═══════════════════════════════ */}
      <div className="container" style={{ padding:'0 24px' }}>

        {/* tab bar */}
        <div style={{ display:'flex', gap:'0', borderBottom:'1px solid rgba(42,44,74,0.5)', marginBottom:'32px', marginTop:'32px' }}>
          {[['curriculum','📋 Curriculum'],['learn','🎯 What You\'ll Learn'],['requirements','⚙️ Requirements']].map(([key, label]) => (
            <button key={key} className="tab-btn" onClick={() => setActiveTab(key)} style={{
              padding:'12px 20px', background:'transparent', border:'none',
              borderBottom: activeTab===key ? '2px solid #8b5cf6' : '2px solid transparent',
              color: activeTab===key ? '#8b5cf6' : '#8b8db8',
              fontSize:'14px', fontWeight: activeTab===key ? 700 : 400,
              cursor:'pointer', transition:'all 0.2s', fontFamily:'DM Sans,sans-serif',
            }}>
              {label}
            </button>
          ))}
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 360px', gap:'40px', paddingBottom:'60px' }}>
          <div>

            {/* ── TAB: CURRICULUM ── */}
            {activeTab === 'curriculum' && (
              <div style={{ animation:'fadeUp 0.4s ease forwards' }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'18px', flexWrap:'wrap', gap:'10px' }}>
                  <div>
                    <h2 style={{ fontFamily:'Syne,sans-serif', fontSize:'22px', fontWeight:800, marginBottom:'4px' }}>Course Curriculum</h2>
                    <p style={{ color:'#8b8db8', fontSize:'13px' }}>
                      {course.modules?.length} modules · {totalVideos} videos
                      {previewCount > 0 && <span style={{ color:'#10b981', marginLeft:'6px' }}>· {previewCount} free previews</span>}
                    </p>
                  </div>
                  <div style={{ display:'flex', gap:'16px', fontSize:'13px' }}>
                    <span style={{ display:'flex', alignItems:'center', gap:'5px', color:'#10b981' }}><span style={{ fontSize:'16px' }}>▶</span> {previewCount} Free</span>
                    <span style={{ display:'flex', alignItems:'center', gap:'5px', color:'#f87171' }}><span>🔒</span> {lockedCount} Premium</span>
                  </div>
                </div>

                <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
                  {course.modules?.map((mod, mi) => {
                    const modPreview = mod.videos?.filter(v=>v.isPreview).length || 0;
                    const modLocked  = (mod.videos?.length||0) - modPreview;
                    return (
                      <div key={mod._id} style={{ border:'1px solid rgba(42,44,74,0.6)', borderRadius:'14px', overflow:'hidden', transition:'border-color 0.2s' }}>
                        {/* module header */}
                        <button className="mod-toggle" onClick={() => setOpenMod(openMod===mi ? -1 : mi)}
                          style={{ width:'100%', display:'flex', justifyContent:'space-between', alignItems:'center', padding:'16px 20px', background: openMod===mi ? 'rgba(108,60,238,0.08)' : '#0f1020', border:'none', color:'#f1f0ff', cursor:'pointer', transition:'background 0.2s' }}>
                          <div style={{ display:'flex', gap:'14px', alignItems:'center' }}>
                            <div style={{ width:'32px', height:'32px', background:'rgba(108,60,238,0.2)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'13px', fontWeight:800, color:'#a78bfa', flexShrink:0 }}>
                              {mi+1}
                            </div>
                            <div style={{ textAlign:'left' }}>
                              <div style={{ fontFamily:'Syne,sans-serif', fontWeight:700, fontSize:'14px' }}>{mod.title}</div>
                              <div style={{ fontSize:'12px', color:'#8b8db8', marginTop:'2px' }}>
                                {mod.videos?.length||0} videos
                                {modPreview > 0 && <span style={{ color:'#10b981', marginLeft:'6px' }}>· {modPreview} free</span>}
                                {modLocked > 0 && <span style={{ color:'#f87171', marginLeft:'4px' }}>· {modLocked} premium</span>}
                              </div>
                            </div>
                          </div>
                          <span style={{ fontSize:'12px', color:'#8b8db8', marginLeft:'8px' }}>{openMod===mi ? '▲' : '▼'}</span>
                        </button>

                        {/* video rows */}
                        {openMod === mi && (
                          <div style={{ borderTop:'1px solid rgba(42,44,74,0.5)' }}>
                            {mod.videos?.map((video, vi) => (
                              <div key={video._id} className="vid-row-detail"
                                style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'12px 20px', borderBottom:'1px solid rgba(42,44,74,0.3)', transition:'background 0.15s', cursor:'default' }}>
                                <div style={{ display:'flex', gap:'12px', alignItems:'center', flex:1, overflow:'hidden' }}>
                                  {/* play/lock icon */}
                                  <div style={{
                                    width:'30px', height:'30px', borderRadius:'50%', flexShrink:0,
                                    background: video.isPreview ? 'rgba(16,185,129,0.15)' : 'rgba(244,63,94,0.1)',
                                    border:`1px solid ${video.isPreview ? 'rgba(16,185,129,0.3)' : 'rgba(244,63,94,0.2)'}`,
                                    display:'flex', alignItems:'center', justifyContent:'center', fontSize:'12px',
                                  }}>
                                    {video.isPreview ? '▶' : '🔒'}
                                  </div>

                                  <div style={{ overflow:'hidden' }}>
                                    <div style={{ fontSize:'14px', color: video.isPreview ? '#f1f0ff' : '#8b8db8', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis', maxWidth:'380px' }}>
                                      {video.title}
                                    </div>
                                    <div style={{ marginTop:'3px', display:'flex', gap:'6px', alignItems:'center' }}>
                                      {video.isPreview ? (
                                        <span style={{ fontSize:'10px', background:'rgba(16,185,129,0.15)', color:'#10b981', borderRadius:'4px', padding:'1px 7px', fontWeight:800, letterSpacing:'0.3px' }}>FREE PREVIEW</span>
                                      ) : (
                                        <span style={{ fontSize:'10px', background:'rgba(244,63,94,0.1)', color:'#f87171', borderRadius:'4px', padding:'1px 7px', fontWeight:700 }}>🔒 PREMIUM</span>
                                      )}
                                    </div>
                                  </div>
                                </div>

                                <div style={{ display:'flex', alignItems:'center', gap:'12px', flexShrink:0, marginLeft:'12px' }}>
                                  <span style={{ fontSize:'12px', color:'#8b8db8' }}>⏱ {video.duration}</span>
                                  {/* watch preview button */}
                                  {video.isPreview && !isEnrolled && (
                                    <button onClick={() => navigate(`/learn/${course._id}`)} style={{
                                      padding:'5px 12px', background:'rgba(16,185,129,0.15)', border:'1px solid rgba(16,185,129,0.25)',
                                      borderRadius:'6px', color:'#10b981', fontSize:'11px', fontWeight:700, cursor:'pointer',
                                    }}>Watch Free</button>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── TAB: WHAT YOU LEARN ── */}
            {activeTab === 'learn' && course.whatYouLearn?.length > 0 && (
              <div style={{ animation:'fadeUp 0.4s ease forwards' }}>
                <h2 style={{ fontFamily:'Syne,sans-serif', fontSize:'22px', fontWeight:800, marginBottom:'20px' }}>What You'll Learn</h2>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
                  {course.whatYouLearn.map((item, i) => (
                    <div key={i} style={{ display:'flex', gap:'10px', alignItems:'flex-start', background:'rgba(108,60,238,0.05)', border:'1px solid rgba(108,60,238,0.12)', borderRadius:'12px', padding:'14px 16px' }}>
                      <span style={{ color:'#10b981', fontSize:'16px', marginTop:'1px', flexShrink:0 }}>✓</span>
                      <span style={{ fontSize:'14px', color:'#d1d1e9', lineHeight:1.5 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── TAB: REQUIREMENTS ── */}
            {activeTab === 'requirements' && (
              <div style={{ animation:'fadeUp 0.4s ease forwards' }}>
                <h2 style={{ fontFamily:'Syne,sans-serif', fontSize:'22px', fontWeight:800, marginBottom:'20px' }}>Requirements</h2>
                {course.requirements?.length > 0 ? (
                  <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
                    {course.requirements.map((r, i) => (
                      <div key={i} style={{ display:'flex', gap:'12px', alignItems:'flex-start', background:'rgba(255,255,255,0.02)', border:'1px solid rgba(42,44,74,0.5)', borderRadius:'12px', padding:'14px 16px' }}>
                        <span style={{ color:'#8b5cf6', flexShrink:0 }}>◆</span>
                        <span style={{ fontSize:'14px', color:'#c4c4d4', lineHeight:1.6 }}>{r}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ color:'#8b8db8' }}>No specific requirements — anyone can enroll!</p>
                )}
              </div>
            )}
          </div>

          {/* ── RIGHT COLUMN: instructor + access summary ── */}
          <div>
            {/* instructor card */}
            <div style={{ background:'#0f1020', border:'1px solid rgba(42,44,74,0.6)', borderRadius:'16px', padding:'24px', marginBottom:'20px' }}>
              <h3 style={{ fontFamily:'Syne,sans-serif', fontWeight:800, fontSize:'16px', marginBottom:'16px' }}>Instructor</h3>
              <div style={{ display:'flex', gap:'14px', alignItems:'center' }}>
                <div style={{ width:'52px', height:'52px', borderRadius:'50%', background:'linear-gradient(135deg,#6c3cee,#f43f5e)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'20px', fontWeight:800, flexShrink:0 }}>
                  {course.instructor?.[0]?.toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight:700, fontSize:'15px', marginBottom:'2px' }}>{course.instructor}</div>
                  <div style={{ fontSize:'12px', color:'#8b8db8' }}>{course.category} Expert</div>
                  <div style={{ fontSize:'12px', color:'#8b8db8', marginTop:'2px' }}>⭐ {course.rating} · {course.totalStudents?.toLocaleString()} students</div>
                </div>
              </div>
            </div>

            {/* access summary */}
            <div style={{ background:'#0f1020', border:'1px solid rgba(42,44,74,0.6)', borderRadius:'16px', padding:'24px' }}>
              <h3 style={{ fontFamily:'Syne,sans-serif', fontWeight:800, fontSize:'16px', marginBottom:'16px' }}>Course Access</h3>
              <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
                {[
                  { icon:'👁️', label:'Free Previews',   value:`${previewCount} video${previewCount!==1?'s':''}`, color:'#10b981' },
                  { icon:'🔒', label:'Premium Videos',  value:`${lockedCount} video${lockedCount!==1?'s':''}`, color:'#f87171' },
                  { icon:'📚', label:'Total Modules',   value:`${course.modules?.length}`, color:'#a78bfa' },
                  { icon:'⏱️', label:'Total Duration',  value:course.duration || '—', color:'#f1f0ff' },
                ].map(r => (
                  <div key={r.label} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'8px 0', borderBottom:'1px solid rgba(42,44,74,0.3)' }}>
                    <span style={{ fontSize:'13px', color:'#8b8db8', display:'flex', gap:'7px', alignItems:'center' }}>
                      <span>{r.icon}</span>{r.label}
                    </span>
                    <span style={{ fontSize:'13px', fontWeight:700, color:r.color }}>{r.value}</span>
                  </div>
                ))}
              </div>

              {!isEnrolled && (
                <button onClick={handleAction} disabled={actionLoad} style={{
                  width:'100%', marginTop:'16px', padding:'13px', fontFamily:'Syne,sans-serif', fontSize:'14px', fontWeight:800,
                  background: actionLoad ? 'rgba(244,63,94,0.4)' : course.isFree ? 'linear-gradient(135deg,#6c3cee,#8b5cf6)' : 'linear-gradient(135deg,#f43f5e,#dc2626)',
                  border:'none', borderRadius:'10px', color:'white', cursor: actionLoad ? 'wait' : 'pointer',
                  display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', transition:'all 0.25s',
                }}>
                  {actionLoad
                    ? <><span style={{ display:'inline-block', width:'14px', height:'14px', border:'2px solid rgba(255,255,255,0.3)', borderTopColor:'white', borderRadius:'50%', animation:'spin 0.7s linear infinite' }}/> Processing</>
                    : course.isFree ? '🎓 Enroll Free' : `💳 Buy — ₹${course.price}`}
                </button>
              )}
              {isEnrolled && (
                <button onClick={() => navigate(`/learn/${course._id}`)} style={{ width:'100%', marginTop:'16px', padding:'13px', fontFamily:'Syne,sans-serif', fontSize:'14px', fontWeight:800, background:'linear-gradient(135deg,#6c3cee,#8b5cf6)', border:'none', borderRadius:'10px', color:'white', cursor:'pointer' }}>
                  ▶ Go to Course Player
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}