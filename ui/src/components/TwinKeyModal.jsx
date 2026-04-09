import React, { useState } from 'react';
import { X, Key, Eye, EyeOff, Check } from 'lucide-react';
import { useTwin } from '../context/TwinContext';

export default function TwinKeyModal({ onClose }) {
  const { apiKey, setApiKey } = useTwin();
  const [showKey, setShowKey] = useState(false);
  const [tempKey, setTempKey] = useState(apiKey);

  const handleSave = () => {
    setApiKey(tempKey);
    onClose();
  };

  return (
    <div className="twin-modal-overlay" onClick={onClose}>
      <div className="twin-key-modal" onClick={e => e.stopPropagation()}>
        <div className="twin-key-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="twin-key-icon"><Key size={18} /></div>
            <div>
              <h3>API Configuration</h3>
              <p>Paste your OpenAI key below (temporary session only)</p>
            </div>
          </div>
          <button className="twin-close-btn" onClick={onClose}><X size={16} /></button>
        </div>
        <div className="twin-key-body">
          <div className="twin-key-status" style={{ padding: '20px 0', textAlign: 'center' }}>
            {apiKey ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <Check size={32} color="#10b981" /> 
                <span style={{ color: '#10b981', fontWeight: 600, fontSize: '14px' }}>Securely Connected via .env</span>
                <span style={{ color: '#64748b', fontSize: '12px' }}>Your key is active perfectly in the background.</span>
              </div>
            ) : (
              <span style={{ color: '#ef4444' }}>⚠ No key provided in your ui/.env file.</span>
            )}
          </div>
        </div>
        <div className="twin-key-footer">
          <button className="twin-btn-primary" onClick={handleSave}>Save & Close</button>
        </div>
      </div>
    </div>
  );
}
