import React, { useState } from 'react';
import { X, Zap, Users, Calendar, CheckCircle } from 'lucide-react';
import { PROJECT, TEAM_MEMBERS, TASKS } from '../data/dummyData';
import { useTwin } from '../context/TwinContext';

export default function TwinSetupModal({ onClose }) {
  const { setIsSetupComplete, setIsBooting } = useTwin();
  const [step, setStep] = useState(1);

  const handleActivate = () => {
    setIsBooting(true);
    onClose();
    setTimeout(() => {
      setIsSetupComplete(true);
      setIsBooting(false);
    }, 6000);
  };

  return (
    <div className="twin-modal-overlay" onClick={onClose}>
      <div className="twin-setup-modal" onClick={e => e.stopPropagation()}>
        <div className="twin-setup-header">
          <div>
            <h2>🧠 Expert Setup — Project Configuration</h2>
            <p>Configure your project before handing off to the Digital Twin</p>
          </div>
          <button className="twin-close-btn" onClick={onClose}><X size={16} /></button>
        </div>

        <div className="twin-setup-steps">
          <div className={`twin-setup-step ${step >= 1 ? 'active' : ''}`} onClick={() => setStep(1)}>
            <div className="step-num">1</div>
            <span>Project</span>
          </div>
          <div className="step-line" />
          <div className={`twin-setup-step ${step >= 2 ? 'active' : ''}`} onClick={() => setStep(2)}>
            <div className="step-num">2</div>
            <span>Team</span>
          </div>
          <div className="step-line" />
          <div className={`twin-setup-step ${step >= 3 ? 'active' : ''}`} onClick={() => setStep(3)}>
            <div className="step-num">3</div>
            <span>Tasks</span>
          </div>
        </div>

        <div className="twin-setup-body">
          {step === 1 && (
            <div className="twin-setup-section">
              <div className="twin-form-group">
                <label><Calendar size={14} /> Project Name</label>
                <input type="text" defaultValue={PROJECT.name} className="twin-input" />
              </div>
              <div className="twin-form-row">
                <div className="twin-form-group">
                  <label>Start Date</label>
                  <input type="date" defaultValue={PROJECT.startDate} className="twin-input" />
                </div>
                <div className="twin-form-group">
                  <label>Final Deadline</label>
                  <input type="date" defaultValue={PROJECT.deadline} className="twin-input" />
                </div>
              </div>
              <div className="twin-form-group">
                <label>Budget (₹)</label>
                <input type="number" defaultValue={PROJECT.budget} className="twin-input" />
              </div>
              <div className="twin-form-group">
                <label>Description</label>
                <textarea defaultValue={PROJECT.description} className="twin-input" rows={3} />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="twin-setup-section">
              <div className="twin-team-grid">
                {TEAM_MEMBERS.map(m => (
                  <div className="twin-team-card" key={m.id}>
                    <img src={m.avatar} alt={m.name} />
                    <div className="twin-team-info">
                      <h4>{m.name}</h4>
                      <span>{m.role}</span>
                      <div className="twin-skill-tags">
                        {m.skills.slice(0, 3).map(s => <span key={s} className="twin-skill-tag">{s}</span>)}
                      </div>
                    </div>
                    <div className="twin-team-capacity">
                      <span>{m.capacityHours}h/day</span>
                      <CheckCircle size={16} color="#10b981" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="twin-setup-section">
              <table className="twin-task-table">
                <thead>
                  <tr>
                    <th>Task</th>
                    <th>Assignee</th>
                    <th>Priority</th>
                    <th>Hours</th>
                    <th>Deadline</th>
                  </tr>
                </thead>
                <tbody>
                  {TASKS.map(t => {
                    const assignee = TEAM_MEMBERS.find(m => m.id === t.assignee);
                    return (
                      <tr key={t.id}>
                        <td style={{ fontWeight: 600 }}>{t.title}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <img src={assignee?.avatar} alt="" style={{ width: 24, height: 24, borderRadius: '50%' }} />
                            <span style={{ fontSize: 13 }}>{assignee?.name}</span>
                          </div>
                        </td>
                        <td><span className={`twin-priority ${t.priority}`}>{t.priority}</span></td>
                        <td>{t.allocatedHours}h</td>
                        <td style={{ fontSize: 13, color: '#64748b' }}>{t.deadline}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="twin-setup-footer">
          {step > 1 && (
            <button className="twin-btn-secondary" onClick={() => setStep(step - 1)}>← Back</button>
          )}
          <div style={{ flex: 1 }} />
          {step < 3 ? (
            <button className="twin-btn-primary" onClick={() => setStep(step + 1)}>Next →</button>
          ) : (
            <button className="twin-btn-activate" onClick={handleActivate}>
              <Zap size={16} /> Activate Project → Hand Off to Twin
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
