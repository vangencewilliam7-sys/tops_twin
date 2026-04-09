import React, { useState, useEffect } from 'react';
import { ArrowLeft, MessageSquare, X, Upload, Calendar, Clock, AlertCircle, FileText, Check } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import NotesModal from '../components/NotesModal';

export default function TaskDetails() {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:5000/api/tasks/${taskId}`)
      .then(res => res.json())
      .then(result => {
        setData(result);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [taskId]);

  if (loading) return <div style={{ padding: '60px', textAlign: 'center', background: '#f8fafc', minHeight: '100vh', color: '#64748b' }}>Loading task details...</div>;
  if (!data || !data.task) return <div style={{ padding: '60px', textAlign: 'center', background: '#f8fafc', minHeight: '100vh', color: '#64748b' }}>Task not found!</div>;

  const { task, stages, hardlines } = data;

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
      {/* Header */}
      <div className="page-header">
        <div className="header-left">
          <button className="back-btn" onClick={() => navigate(-1)}><ArrowLeft size={18} /></button>
          <div className="breadcrumbs">
            <span>Tasks</span> &gt; <span>Digital Twin</span> &gt; <span className="active" style={{maxWidth:'150px', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis', display:'inline-block', verticalAlign:'bottom'}}>{task.title}</span>
          </div>
        </div>
        <div className="header-right">
          <div className={`status-badge ${task.status === 'in_progress' ? 'active' : ''}`} style={{ background: task.status === 'in_progress' ? '#eff6ff' : '' }}>
            <div className="status-dot" style={{ background: task.status === 'in_progress' ? '#3b82f6' : '#94a3b8' }}></div> {task.status.replace('_', ' ').toUpperCase()}
          </div>
          <button className="btn-outline" onClick={() => setIsNotesOpen(true)}>
            <MessageSquare size={14} /> Task Notes
          </button>
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '6px' }} onClick={() => navigate(-1)}>
            Done <X size={14} />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="task-layout" style={{ backgroundImage: 'radial-gradient(#e2e8f0 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
        <div className="task-main">
          {/* Top Card */}
          <div className="card">
            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
              <span className="tag-blue">DIGITAL TWIN</span>
              <span className="tag-orange" style={{ textTransform: 'uppercase' }}>★ {task.priority} PRIORITY</span>
            </div>
            <h1 style={{ fontSize: '32px', color: '#0f172a', fontWeight: '700', marginBottom: '24px' }}>{task.title}</h1>
            <div className="overview-box">
              <h4>OVERVIEW</h4>
              <p style={{ fontSize: '14px', color: '#475569', whiteSpace: 'pre-wrap' }}>{task.description}</p>
            </div>
          </div>

          {/* Time Info Cards */}
          <div className="card-grid-3">
            <div className="info-box">
              <span className="info-label">START DATE & TIME</span>
              <div className="info-value">
                <Calendar size={16} color="#3b82f6" /> {new Date(task.created_at).toLocaleDateString()}
              </div>
              <div style={{ fontSize: '13px', color: '#64748b', marginLeft: '24px' }}>09:00</div>
            </div>
            <div className="info-box">
              <span className="info-label">DUE DATE & TIME</span>
              <div className="info-value">
                <Calendar size={16} color="#ef4444" /> {new Date(task.created_at).toLocaleDateString()}
              </div>
              <div style={{ fontSize: '13px', color: '#64748b', marginLeft: '24px' }}>17:00</div>
            </div>
            <div className="info-box blue-bg">
              <span className="info-label" style={{ color: '#3b82f6' }}>ALLOCATED TIME</span>
              <div className="info-value large">
                {task.allocated_hours} <small>hrs</small>
              </div>
            </div>
          </div>

          {/* Execution Steps */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#0f172a' }}>📝 Execution Steps</h3>
              <span style={{ fontSize: '13px', color: '#94a3b8' }}>{stages.length} Phases Available</span>
            </div>

            {stages.length === 0 ? <p style={{fontSize:'13px', color:'#64748b'}}>No execution steps defined yet.</p> : stages.map(stage => (
              <div className={`step-card ${stage.status === 'active' ? 'active' : ''}`} key={stage.id} style={{marginBottom: '16px'}}>
                <div className="step-header">
                  <div className={`step-title ${stage.status === 'active' ? 'blue' : ''}`}>{stage.stage_name} {stage.status === 'active' && <span className="badge-active">ACTIVE</span>}</div>
                </div>
                <div className="step-body" style={{ paddingBottom: '16px' }}>
                  {stage.manager_notes && (
                    <div className="notes-section">
                      <label>MANAGER NOTES</label>
                      <p style={{ fontSize: '13px', color: '#1e293b' }}>{stage.manager_notes}</p>
                    </div>
                  )}
                  {(!stage.tops_task_steps || stage.tops_task_steps.length === 0) ? (
                    <p style={{ fontSize: '12px', fontStyle: 'italic', color: '#94a3b8', margin: '8px 0' }}>No steps for this phase.</p>
                  ) : (
                    <div style={{ marginTop: '12px' }}>
                      {stage.tops_task_steps.map(step => (
                        <div key={step.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                           <input type="checkbox" defaultChecked={step.is_completed} style={{cursor:'pointer'}} />
                           <span style={{ fontSize: '13px', textDecoration: step.is_completed ? 'line-through' : 'none', color: step.is_completed ? '#94a3b8' : '#0f172a' }}>{step.title}</span> 
                           <span style={{fontSize: '11px', color: '#94a3b8', background:'#f1f5f9', padding:'2px 6px', borderRadius:'4px'}}>{step.allocated_hours}h</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {stage.status === 'active' && (
                    <div className="step-input-row" style={{ marginTop: '12px' }}>
                      <input type="text" placeholder="+ Add step to active phase..." />
                      <input type="number" defaultValue="2" />
                      <span style={{ fontSize: '13px', color: '#64748b' }}>h</span>
                      <button className="btn-blue">Add</button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Workflow Timeline */}
          <div className="card">
            <div className="timeline-header">
              <h3 style={{ fontSize: '16px', fontWeight: '600' }}>Workflow Timeline</h3>
              <span style={{ fontSize: '13px', color: '#64748b', fontWeight: '600' }}>{stages.filter(s => s.status === 'completed').length} / {stages.length} Phases Completed</span>
            </div>
            <div className="timeline-track">
              <div className="timeline-line"></div>
              {stages.length === 0 ? <div style={{fontSize:'12px', textAlign:'center', marginTop:'10px', color:'#94a3b8'}}>No phases yet.</div> : stages.map(stage => (
                <div className="timeline-node" key={stage.id}>
                  <div className={`node-circle ${stage.status === 'completed' || stage.status === 'active' ? 'active' : ''}`}>{stage.status === 'completed' && <Check size={16} />}</div>
                  <div style={{ textAlign: 'center' }}>
                    <div className={`node-label ${stage.status === 'completed' || stage.status === 'active' ? 'active' : ''}`}>{stage.stage_name}</div>
                    <div className={`node-status ${stage.status === 'completed' || stage.status === 'active' ? 'active' : ''}`}>{stage.status.replace('_', ' ').toUpperCase()}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Submissions */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
              <FileText size={18} color="#10b981" />
              <h3 style={{ fontSize: '16px', fontWeight: '600' }}>Verified Submissions</h3>
            </div>
            <div style={{ background: '#f8fafc', border: '1px dashed #e2e8f0', borderRadius: '8px', padding: '48px', textAlign: 'center' }}>
              <p style={{ fontSize: '14px', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>No submissions verified yet.</p>
              <p style={{ fontSize: '12px', color: '#94a3b8' }}>Submit your work in the right sidebar to start the review process.</p>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="task-sidebar">
          <div className="card" style={{ padding: '24px 20px' }}>
            <div className="time-box">
              <div className="time-row"><span>EXPECTED TIME</span><span>{task.allocated_hours}h</span></div>
              <div className="time-row blue"><span>SPENT TIME</span><span>0h</span></div>
            </div>

            <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Upload size={16} /> Submission Hub
            </h3>
            <div className="upload-box">
              <div className="upload-icon"><Upload size={16} /></div>
              <h5>Select Files</h5>
              <p>PDF, ZIP, Images (Max 50MB)</p>
            </div>
            <textarea style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '13px', minHeight: '80px', resize: 'vertical' }} placeholder="Add a comment or link your repo..."></textarea>
            <button className="btn-disabled">Submit for Review &rarr;</button>
          </div>

          <div style={{ padding: '0 20px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#0f172a', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <AlertCircle size={16} color="#d97706" /> Issues & Blockers
            </h3>
            <div style={{ border: '1px dashed #e2e8f0', borderRadius: '8px', padding: '16px', textAlign: 'center', marginBottom: '12px', fontStyle: 'italic', fontSize: '13px', color: '#94a3b8' }}>
              No blockers reported yet.
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input type="text" placeholder="Any blockers?" style={{ flex: 1, padding: '10px 12px', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '13px' }} />
              <button style={{ background: '#e2e8f0', color: '#94a3b8', padding: '10px 16px', borderRadius: '6px', fontSize: '13px', fontWeight: '600' }}>Report</button>
            </div>
          </div>
        </div>
      </div>
      
      {isNotesOpen && <NotesModal onClose={() => setIsNotesOpen(false)} />}
    </div>
  );
}
