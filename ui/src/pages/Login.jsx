import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (email.includes('employee')) {
      navigate('/employee');
    } else {
      navigate('/manager');
    }
  };

  return (
    <div className="login-bg">
      <div className="login-card">
        <div style={{ color: '#8b5cf6', fontSize: '32px', fontWeight: 'bold', fontFamily: 'serif' }}>T</div>
        <h1 className="login-title">Talent Ops</h1>
        <p className="login-subtitle">Enter the Zone</p>
        
        <form onSubmit={handleLogin}>
          <div style={{ position: 'relative' }}>
            <input 
              type="email" 
              placeholder="Email" 
              className="login-input" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
            />
          </div>
          <div style={{ position: 'relative' }}>
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="Password" 
              className="login-input" 
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            <div onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '16px', top: '16px', cursor: 'pointer' }}>
              {showPassword ? <EyeOff size={18} color="#94a3b8" /> : <Eye size={18} color="#94a3b8" />}
            </div>
          </div>
          
          <div style={{ textAlign: 'right', fontSize: '11px', fontWeight: '700', color: '#64748b', cursor: 'pointer', marginTop: '8px' }}>
            FORGOT PASSWORD?
          </div>
          
          <button type="submit" className="login-btn-full">
            LOGIN
          </button>
        </form>

        <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid #e2e8f0' }}>
          <p style={{ fontSize: '11px', color: '#64748b', fontWeight: '600', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Quick Login Demo</p>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
            <button 
              type="button" 
              style={{ background: '#f8fafc', color: '#475569', padding: '6px 16px', borderRadius: '6px', fontSize: '12px', fontWeight: '600', border: '1px solid #e2e8f0', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
              onClick={() => { setEmail('manager@talentops.com'); setPassword('password123'); }}
            >
              <div style={{width: '6px', height: '6px', borderRadius: '50%', background: '#3b82f6'}}></div> Manager
            </button>
            <button 
              type="button" 
              style={{ background: '#f8fafc', color: '#475569', padding: '6px 16px', borderRadius: '6px', fontSize: '12px', fontWeight: '600', border: '1px solid #e2e8f0', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
              onClick={() => { setEmail('employee@talentops.com'); setPassword('password123'); }}
            >
              <div style={{width: '6px', height: '6px', borderRadius: '50%', background: '#8b5cf6'}}></div> Employee
            </button>
          </div>
        </div>

        <div style={{ marginTop: '24px', fontSize: '11px', color: '#94a3b8', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '4px', cursor: 'pointer', fontWeight: '500' }}>
          <span>&larr;</span> BACK TO HOME
        </div>
      </div>
    </div>
  );
}
