import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, Clock, Settings, LogOut, MessageSquare, Briefcase, BarChart } from 'lucide-react';

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <div className="sidebar">
      <div 
        style={{ color: '#fff', fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', cursor: 'pointer' }}
        onClick={() => navigate('/')}
      >
        &gt;
      </div>
      
      <div className="sidebar-icon" onClick={() => navigate('/manager')} title="Manager View"><LayoutDashboard size={20} /></div>
      <div className="sidebar-icon" onClick={() => navigate('/employee')} title="Employee View"><MessageSquare size={20} /></div>
      <div className="sidebar-icon"><Users size={20} /></div>
      <div className="sidebar-icon"><BarChart size={20} /></div>
      <div className="sidebar-icon active"><Briefcase size={20} /></div>
      <div className="sidebar-icon"><Clock size={20} /></div>
      
      <div style={{ flex: 1 }}></div>
      
      <div className="sidebar-icon"><Users size={20} /></div>
      <div className="sidebar-icon"><Settings size={20} /></div>
      <div className="sidebar-icon" style={{ color: '#dc3545', marginTop: '10px', cursor: 'pointer' }} onClick={() => navigate('/')} title="Logout"><LogOut size={20} /></div>
    </div>
  );
}
