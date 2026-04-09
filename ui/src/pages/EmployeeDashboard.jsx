import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Search, Calendar, ChevronDown, CheckSquare, MessageSquare, X } from 'lucide-react';

export default function EmployeeDashboard() {
  const [isFilterOpen, setIsFilterOpen] = useState(true);

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <div className="topbar">
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#0f172a' }}>EMPLOYEE</h2>
          <div className="topbar-right">
            <div className="search-input" style={{ width: '300px' }}>
              <Search size={16} style={{ top: '10px' }} />
              <input type="text" placeholder="Search team members, tasks, logs..." style={{ padding: '10px 16px 10px 40px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
            </div>
            <button className="icon-btn" style={{ background: '#f8fafc', borderColor: '#e2e8f0' }}><Calendar size={16} /></button>
            <button className="icon-btn" style={{ background: '#f8fafc', borderColor: '#e2e8f0' }}>
              <div className="avatar" style={{width: '28px', height: '28px', background: '#e2e8f0', color: '#64748b'}}>M</div>
            </button>
            <button className="icon-btn" style={{position: 'relative', background: '#f8fafc', borderColor: '#e2e8f0'}}>
              <span style={{ position: 'absolute', top: '-4px', right: '-4px', background: '#ef4444', color: 'white', fontSize: '9px', borderRadius: '10px', padding: '2px 5px', fontWeight: 'bold', border: '2px solid white'}}>9+</span>
              <MessageSquare size={16} />
            </button>
          </div>
        </div>

        <div className="dashboard-pad">
          <div className="hero-card">
            <div className="hero-content">
              <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center' }}>
                <span className="hero-badge purple">MY TASKS</span>
                <span className="hero-subtitle" style={{ color: '#94a3b8' }}>&bull; Track Progress</span>
              </div>
              <h1 className="hero-title">Task <span className="blue">Lifecycle</span></h1>
              <p className="hero-desc">Track your assigned tasks through each phase of the development lifecycle.</p>
            </div>
          </div>

          <div className="table-controls" style={{ position: 'relative' }}>
            <div className="search-input" style={{ flex: 1 }}>
              <Search size={16} />
              <input type="text" placeholder="Search tasks..." style={{ background: '#f8fafc', border: '1px solid #e2e8f0' }} />
            </div>
            <div className="control-btn" style={{ minWidth: '150px' }}>
              <div style={{display: 'flex', gap: '8px', alignItems:'center'}}>
                <Calendar size={16} color="#94a3b8" />
                <span>dd-mm-yyyy</span>
              </div>
              <Calendar size={16} />
            </div>
            <div className="control-btn active" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Calendar size={14}/><span>Today</span>
            </div>
            
            <div style={{ position: 'relative' }}>
              <div className="control-btn" onClick={() => setIsFilterOpen(!isFilterOpen)} style={{ cursor: 'pointer', background: '#f1f5f9', border: '1px solid #e2e8f0' }}>
                <span>2 Selected</span>
                <ChevronDown size={16} />
              </div>

              {isFilterOpen && (
                <div className="filter-dropdown">
                  <div className="filter-clear"><X size={12}/> Clear All Filters</div>
                  
                  <label className="filter-item">
                    <input type="checkbox" defaultChecked />
                    <div className="status-dot-sm" style={{ background: '#3b82f6' }}></div> In Progress
                  </label>
                  
                  <label className="filter-item">
                    <input type="checkbox" defaultChecked />
                    <div className="status-dot-sm" style={{ background: '#f59e0b' }}></div> Pending
                  </label>
                  
                  <label className="filter-item">
                    <input type="checkbox" />
                    <div className="status-dot-sm" style={{ background: '#10b981' }}></div> Completed
                  </label>
                  
                  <label className="filter-item">
                    <input type="checkbox" />
                    <div className="status-dot-sm" style={{ background: '#ef4444' }}></div> On Hold
                  </label>
                  
                  <label className="filter-item">
                    <input type="checkbox" />
                    <div className="status-dot-sm" style={{ background: '#64748b' }}></div> Archived
                  </label>
                </div>
              )}
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: '12px', border: '1px solid var(--border-color)', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
            <table className="task-table" cellSpacing="0" style={{ border: 'none', borderRadius: 0, boxShadow: 'none' }}>
              <thead>
                <tr>
                  <th style={{ width: '15%' }}>TASK</th>
                  <th style={{ width: '15%' }}>PROJECT</th>
                  <th style={{ width: '10%' }}>PRIORITY</th>
                  <th style={{ width: '10%' }}>RISK</th>
                  <th style={{ width: '20%' }}>LIFECYCLE</th>
                  <th style={{ width: '15%' }}>ALLOCATED HOURS</th>
                  <th style={{ width: '10%' }}>DUE DATE</th>
                  <th style={{ width: '5%', textAlign: 'center' }}>ACTIONS</th>
                </tr>
              </thead>
            </table>
            <div className="empty-state">
              <CheckSquare size={48} className="empty-state-icon" strokeWidth={1.5} />
              <p style={{ fontWeight: '600', color: '#64748b', fontSize: '14px' }}>No tasks found</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
