import React, { useState, useEffect } from 'react';
import { X, Upload, Sparkles } from 'lucide-react';

export default function TaskModal({ onClose, onTaskCreated }) {
  const [activeTab, setActiveTab] = useState('Requirements');
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    allocated_hours: 8,
    employee_id: ''
  });

  useEffect(() => {
    fetch('http://localhost:5000/api/users/employees')
      .then(res => res.json())
      .then(data => setEmployees(data.data || []))
      .catch(err => console.error(err));
  }, []);

  const handleSubmit = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          priority: formData.priority,
          allocated_hours: formData.allocated_hours,
          manager_id: '1f2787fc-2d6e-44e4-a15d-cb7f0d4ca62a', // Using dummy mapped manager UUID
          employee_ids: formData.employee_id ? [formData.employee_id] : []
        })
      });
      if (response.ok) {
        if (onTaskCreated) onTaskCreated();
        onClose();
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <div className="modal-title">
            <h2>Assign New Task</h2>
            <p>Create and assign tasks to your team</p>
          </div>
          <button className="modal-close" onClick={onClose}><X size={24} /></button>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label>Task Title *</label>
            <input type="text" placeholder="e.g. Implement User Authentication" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea placeholder="Detailed description of the task..." value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
          </div>

          <div className="form-group">
            <label>Assign To *</label>
            <div className="radio-group" style={{ marginBottom: '12px' }}>
              <label className="radio-label">
                <input type="radio" name="assign" defaultChecked /> Individual Employee
              </label>
              <label className="radio-label">
                <input type="radio" name="assign" /> Entire Team
              </label>
              <label className="radio-label">
                <input type="radio" name="assign" /> Multiple Members
              </label>
            </div>
            <div style={{ position: 'relative' }}>
              <select value={formData.employee_id} onChange={e => setFormData({...formData, employee_id: e.target.value})} style={{ appearance: 'none', paddingRight: '30px', width: '100%', padding: '10px', border: '1px solid var(--border-color)', borderRadius: '6px' }}>
                <option value="" disabled>Select Employee</option>
                {employees.map(emp => (
                  <option key={emp.id} value={emp.id}>{emp.full_name}</option>
                ))}
              </select>
              <span style={{ position: 'absolute', right: '10px', top: '10px', fontSize: '12px', color: '#64748b' }}>Showing: Project Team</span>
            </div>
          </div>

          <div className="form-group">
            <label>Priority</label>
            <div className="radio-group" value={formData.priority} onChange={e => setFormData({...formData, priority: e.target.value})}>
              <label className="radio-label"><input type="radio" name="priority" value="low" defaultChecked={formData.priority==='low'} /> Low</label>
              <label className="radio-label"><input type="radio" name="priority" value="medium" defaultChecked={formData.priority==='medium'} /> Medium</label>
              <label className="radio-label"><input type="radio" name="priority" value="high" defaultChecked={formData.priority==='high'}/> High</label>
            </div>
          </div>

          <div className="flex-row">
            <div className="form-group">
              <label>Start Date</label>
              <input type="date" defaultValue="2026-04-09" />
            </div>
            <div className="form-group">
              <label>Start Time</label>
              <input type="time" defaultValue="09:00" />
            </div>
          </div>

          <div className="flex-row">
            <div className="form-group">
              <label>Due Date</label>
              <input type="date" defaultValue="2026-04-09" />
            </div>
            <div className="form-group">
              <label>Due Time</label>
              <input type="time" defaultValue="17:00" />
            </div>
          </div>

          <div className="flex-row" style={{ background: '#f0f9ff', padding: '16px', borderRadius: '8px', border: '1px solid #e0f2fe' }}>
            <div className="form-group">
              <label style={{ color: '#0369a1' }}>Required Skills</label>
              <input type="text" placeholder="Add skill tags..." style={{ border: '1px solid #bae6fd' }} />
            </div>
            <div className="form-group">
              <label style={{ color: '#0369a1' }}>Allocated Hours</label>
              <input type="number" defaultValue="8" style={{ border: '1px solid #bae6fd' }} />
            </div>
          </div>

          <div className="form-group">
            <label style={{ color: '#dc2626' }}>Required Lifecycle Stages *</label>
            
            {['Requirement Refinement', 'Design Guidance', 'Build Guidance', 'Acceptance Criteria'].map(stage => (
              <div className="stage-card" key={stage}>
                <div className="stage-card-header">
                  <div className="stage-title">
                    <input type="checkbox" defaultChecked /> {stage}
                  </div>
                  <button className="btn-upload"><Upload size={14} /> Add Specs</button>
                </div>
                <div className="stage-card-body">
                  <textarea placeholder={`Add specific instructions or requirements for the ${stage} stage...`}></textarea>
                </div>
              </div>
            ))}
            
            <p style={{ fontSize: '13px', color: '#94a3b8', marginTop: '4px' }}>Uncheck stages not needed. Upload guidance docs for stages if necessary.</p>
          </div>

          <div className="form-group" style={{ marginTop: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <label style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#1e293b' }}>
                📝 Pre-define Execution Steps <span style={{ color: '#64748b', fontWeight: 'normal' }}>(Optional)</span>
              </label>
              <button style={{ padding: '8px 12px', background: '#e2e8f0', color: '#64748b', borderRadius: '6px', fontSize: '13px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Sparkles size={14} /> Generate Steps (AI)
              </button>
            </div>
            
            <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '12px' }}>Checklist for each lifecycle phase</p>
            
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              {['Requirements', 'Design', 'Build', 'Acceptance', 'Deployment'].map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{ 
                    padding: '8px 16px', 
                    borderRadius: '6px', 
                    fontSize: '13px', 
                    fontWeight: '600',
                    border: activeTab === tab ? '1px solid #3b82f6' : '1px solid var(--border-color)',
                    color: activeTab === tab ? '#3b82f6' : '#64748b',
                    background: activeTab === tab ? '#eff6ff' : 'white'
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div style={{ background: '#f8fafc', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '24px 16px', textAlign: 'center' }}>
              <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '16px' }}>No steps added for this phase yet.</p>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input type="text" placeholder="+ Add a step for this phase..." style={{ flex: 1, padding: '10px 14px', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '13px' }} />
                <button style={{ padding: '10px 20px', background: '#e2e8f0', color: '#94a3b8', borderRadius: '6px', fontSize: '13px', fontWeight: '600' }}>Add</button>
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={handleSubmit}>Assign Task</button>
        </div>
      </div>
    </div>
  );
}
