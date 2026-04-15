import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle, Circle, ChevronDown, ChevronUp, ArrowLeft, Award, Play } from 'lucide-react';
import { courseAPI, progressAPI, certificateAPI } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function CoursePlayer() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [course, setCourse] = useState(null);
  const [progress, setProgress] = useState({ completedVideos: [], completedModules: [], progressPercent: 0, isCompleted: false });
  const [currentVideo, setCurrentVideo] = useState(null);
  const [expandedModules, setExpandedModules] = useState({});
  const [loading, setLoading] = useState(true);
  const [marking, setMarking] = useState(false);
  const [generatingCert, setGeneratingCert] = useState(false);

  useEffect(() => {
    Promise.all([
      courseAPI.getById(courseId),
      progressAPI.getCourseProgress(courseId)
    ]).then(([cRes, pRes]) => {
      setCourse(cRes.data);
      setProgress(pRes.data || { completedVideos: [], completedModules: [], progressPercent: 0, isCompleted: false });
      // Set first video
      if (cRes.data.modules?.[0]?.videos?.[0]) {
        setCurrentVideo(cRes.data.modules[0].videos[0]);
        setExpandedModules({ [cRes.data.modules[0]._id]: true });
      }
    }).finally(() => setLoading(false));
  }, [courseId]);

  const isVideoCompleted = (videoId) => {
    return progress.completedVideos?.map(id => id.toString()).includes(videoId.toString());
  };

  const isModuleCompleted = (moduleId) => {
    return progress.completedModules?.map(id => id.toString()).includes(moduleId.toString());
  };

  const markAsCompleted = async () => {
    if (!currentVideo || marking) return;
    setMarking(true);
    try {
      const res = await progressAPI.markComplete({ courseId, videoId: currentVideo._id });
      setProgress(res.data);
      toast.success('Lesson marked as complete!');
      if (res.data.isCompleted) {
        toast.success('🎉 Course completed! You can now download your certificate.', { duration: 5000 });
      }
    } catch (err) {
      toast.error('Error saving progress');
    } finally {
      setMarking(false);
    }
  };

  const downloadCertificate = async () => {
    setGeneratingCert(true);
    try {
      const res = await certificateAPI.generate(courseId);
      navigate('/certificates');
      toast.success('Certificate generated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error generating certificate');
    } finally {
      setGeneratingCert(false);
    }
  };

  if (loading) return <div className="page-loader"><div className="spinner"></div></div>;
  if (!course) return <div style={{padding:'80px', textAlign:'center'}}><h2>Course not found</h2></div>;

  return (
    <div className="player-layout">
      {/* Video Area */}
      <div>
        <div className="video-area">
          <div className="video-embed">
            {currentVideo ? (
              <iframe src={currentVideo.videoUrl || currentVideo.url} title={currentVideo.title} allowFullScreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" />
            ) : (
              <div style={{height:'100%', display:'flex', alignItems:'center', justifyContent:'center', background:'#000', color:'var(--text2)'}}>
                <div style={{textAlign:'center'}}><Play size={48} style={{marginBottom:'12px', opacity:0.3}}/><p>Select a video to start</p></div>
              </div>
            )}
          </div>
        </div>

        <div className="video-info">
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:'16px', flexWrap:'wrap'}}>
            <div>
              <button className="btn btn-ghost btn-sm" style={{marginBottom:'12px'}} onClick={() => navigate('/dashboard')}>
                <ArrowLeft size={14}/> Back to Dashboard
              </button>
              <h2>{currentVideo?.title || 'Select a lesson'}</h2>
              <p style={{color:'var(--text2)', fontSize:'0.875rem', marginTop:'4px'}}>{course.title}</p>
            </div>
            <div style={{display:'flex', gap:'10px', flexShrink:0}}>
              {currentVideo && (
                isVideoCompleted(currentVideo._id) ? (
                  <div style={{display:'flex', alignItems:'center', gap:'6px', color:'var(--success)', fontWeight:600, fontSize:'0.875rem'}}>
                    <CheckCircle size={16}/> Completed
                  </div>
                ) : (
                  <button className={`btn btn-success btn-sm ${marking ? 'btn-disabled' : ''}`} onClick={markAsCompleted} disabled={marking}>
                    <CheckCircle size={14}/> {marking ? 'Saving...' : 'Mark as Completed'}
                  </button>
                )
              )}
              {progress.isCompleted && (
                <button className={`btn btn-accent btn-sm ${generatingCert ? 'btn-disabled' : ''}`} onClick={downloadCertificate} disabled={generatingCert}>
                  <Award size={14}/> Get Certificate
                </button>
              )}
            </div>
          </div>

          {/* Progress */}
          <div style={{marginTop:'20px'}}>
            <div style={{display:'flex', justifyContent:'space-between', fontSize:'0.85rem', color:'var(--text2)', marginBottom:'8px'}}>
              <span>Course Progress</span>
              <strong style={{color:'var(--primary-light)'}}>{progress.progressPercent || 0}%</strong>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{width:`${progress.progressPercent || 0}%`}}></div>
            </div>
            <div style={{display:'flex', gap:'16px', marginTop:'8px', fontSize:'0.78rem', color:'var(--text2)'}}>
              <span>{progress.completedVideos?.length || 0} of {course.modules?.reduce((a,m) => a + (m.videos?.length||0), 0) || 0} videos completed</span>
              <span>{progress.completedModules?.length || 0} modules done</span>
            </div>
          </div>
        </div>
      </div>

      {/* Course Sidebar */}
      <div className="course-sidebar">
        <div style={{padding:'16px 20px', borderBottom:'1px solid var(--border)', fontWeight:700, fontSize:'0.9rem'}}>
          Course Content
        </div>
        {course.modules?.map((module, i) => (
          <div key={module._id} className="module-item">
            <div className="module-header" onClick={() => setExpandedModules(prev => ({...prev, [module._id]: !prev[module._id]}))}>
              <div style={{display:'flex', alignItems:'center', gap:'8px', flex:1, minWidth:0}}>
                {isModuleCompleted(module._id)
                  ? <CheckCircle size={16} style={{color:'var(--success)', flexShrink:0}} />
                  : <div style={{width:'16px', height:'16px', borderRadius:'50%', border:'2px solid var(--border)', flexShrink:0}}></div>
                }
                <span style={{fontSize:'0.875rem', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>{module.title}</span>
              </div>
              <div style={{display:'flex', alignItems:'center', gap:'8px', flexShrink:0}}>
                <span style={{fontSize:'0.75rem', color:'var(--text2)'}}>{module.videos?.length || 0}</span>
                {expandedModules[module._id] ? <ChevronUp size={14}/> : <ChevronDown size={14}/>}
              </div>
            </div>
            {expandedModules[module._id] && module.videos?.map((video) => (
              <div
                key={video._id}
                className={`video-item ${currentVideo?._id === video._id ? 'active' : ''} ${isVideoCompleted(video._id) ? 'completed' : ''}`}
                onClick={() => setCurrentVideo(video)}
              >
                <div className={`video-check ${isVideoCompleted(video._id) ? 'done' : ''}`}>
                  {isVideoCompleted(video._id) && <CheckCircle size={12} color="#fff"/>}
                </div>
                <span style={{flex:1, fontSize:'0.82rem'}}>{video.title}</span>
                <span style={{fontSize:'0.72rem', color:'var(--text2)'}}>{video.duration}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}