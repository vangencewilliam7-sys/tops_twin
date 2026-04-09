import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import TaskModal from '../components/TaskModal';
import { Search, Calendar, ChevronDown, CheckCircle, Eye, Edit2, Archive, MessageSquare, Clock, AlertTriangle } from 'lucide-react';
import { useTwin } from '../context/TwinContext';

export default function ManagerDashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  
  // Directly subscribe to Twin Context state for real-time reactivity
  const { demoTasks, demoTeam, mutatedTaskIds } = useTwin();

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <div className="topbar">
          <h2 style={{ fontSize: '18px', fontWeight: '600' }}>EMPLOYEE</h2>
          <div className="topbar-right">
            <div className="search-input" style={{ width: '300px' }}>
              <Search size={16} style={{ top: '10px' }} />
              <input type="text" placeholder="Search team members, tasks, logs..." style={{ padding: '8px 16px 8px 40px', background: '#f8fafc' }} />
            </div>
            <button className="icon-btn"><Search size={16} /></button>
            <button className="icon-btn"><div className="avatar" style={{width: '28px', height: '28px'}}>M</div></button>
            <button className="icon-btn" style={{position: 'relative'}}>
              <span style={{ position: 'absolute', top: '-2px', right: '-2px', background: 'red', color: 'white', fontSize: '10px', borderRadius: '4px', padding: '0 4px', fontWeight: 'bold'}}>9+</span>
              <MessageSquare size={16} />
            </button>
          </div>
        </div>

        <div className="dashboard-pad">
          <div className="hero-card">
            <div className="hero-content">
              <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center' }}>
                <span className="hero-badge">TASK MANAGEMENT</span>
                <span className="hero-subtitle">&bull; Team Collaboration</span>
              </div>
              <h1 className="hero-title">Team <span>Tasks</span></h1>
              <p className="hero-desc">Manage and track all team tasks in one place</p>
            </div>
            <div className="hero-actions">
              <button className="btn-new-task" onClick={() => setIsModalOpen(true)}>
                <span>+</span> New Task
              </button>
              <button className="btn-export">
                Export CSV
              </button>
            </div>
          </div>

          <div className="table-controls">
            <div className="search-input">
              <Search size={16} />
              <input type="text" placeholder="Search tasks..." />
            </div>
            <div className="control-btn" style={{ minWidth: '150px' }}>
              <div style={{display: 'flex', gap: '8px', alignItems:'center'}}>
                <Calendar size={16} color="#94a3b8" />
                <span>dd-mm-yyyy</span>
              </div>
              <Calendar size={16} />
            </div>
            <div className="control-btn active">
              <CheckCircle size={16} />
              <span>Today</span>
            </div>
            <div className="control-btn">
              <span>{demoTasks.length} Visible</span>
              <ChevronDown size={16} />
            </div>
          </div>

          <table className="task-table" cellSpacing="0">
            <thead>
              <tr>
                <th style={{ width: '25%' }}>TASK</th>
                <th style={{ width: '20%' }}>ASSIGNEE</th>
                <th style={{ width: '15%' }}>LIFECYCLE</th>
                <th style={{ width: '10%' }}>DUE</th>
                <th style={{ width: '8%' }}>HOURS</th>
                <th style={{ width: '12%' }}>PRIORITY</th>
                <th style={{ width: '5%' }}>RISK</th>
                <th style={{ width: '5%' }}>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {demoTasks.map(task => {
                const assignee = demoTeam.find(m => m.id === task.assignee);
                const isMutated = mutatedTaskIds.includes(task.id);
                
                return (
                  <tr key={task.id} className={isMutated ? "row-breathing" : ""}>
                    <td style={{ fontWeight: '600', color: '#0f172a' }}>
                      <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: task.status === 'in_progress' ? '#3b82f6' : task.status === 'delayed' ? '#ef4444' : '#cbd5e1', marginRight: '12px' }}></span>
                      {task.title}
                    </td>
                    <td>
                      {assignee ? (
                        <div className="assignee-cell" style={isMutated ? { animation: 'glowFlip 1s ease-out' } : {}}>
                          <img src={assignee.avatar} alt={assignee.name[0]} style={{ borderRadius: '50%', width: '28px', height: '28px' }} />
                          <span style={{ fontWeight: '500', color: '#1e293b' }}>{assignee.name}</span>
                        </div>
                      ) : (
                        <span style={{ color: '#94a3b8', fontSize: '13px' }}>Unassigned</span>
                      )}
                    </td>
                    <td>
                      <div className="lifecycle-container">
                        <div className="lifecycle-node active">R</div>
                      </div>
                    </td>
                    <td style={{ fontSize: '13px', color: '#475569', fontWeight: '500' }}>
                      <Calendar size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '6px', color: '#94a3b8' }}/>
                      {task.deadline}
                    </td>
                    <td style={{ fontSize: '13px', color: isMutated ? '#3b82f6' : '#475569', fontWeight: '500' }}>
                      <Clock size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '6px', color: '#94a3b8' }}/>{task.usedHours}/{task.allocatedHours}h
                    </td>
                    <td>
                      <span className={`twin-priority ${task.priority}`} style={{textTransform: 'uppercase'}}>{task.priority}</span>
                    </td>
                    <td>
                      {task.status === 'delayed' ? <AlertTriangle size={16} color="#ef4444" /> : null}
                    </td>
                    <td>
                      <div className="action-btns">
                        <button className="action-btn view" onClick={() => navigate(`/task/${task.id}`)}><Eye size={14}/> View</button>
                        <button className="action-btn edit"><Edit2 size={14}/> Edit</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      {isModalOpen && <TaskModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
}
