import React from 'react';
import { X, FileText, Send } from 'lucide-react';

export default function NotesModal({ onClose }) {
  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '600px', height: '600px' }}>
        <div className="modal-header" style={{ padding: '20px 24px', borderBottom: '1px solid #f1f5f9' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', background: '#3b82f6', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
              <FileText size={20} />
            </div>
            <div className="modal-title">
              <h2 style={{ fontSize: '18px', color: '#0f172a' }}>Task Notes</h2>
              <p style={{ color: '#94a3b8', fontSize: '13px' }}>1111</p>
            </div>
          </div>
          <button className="modal-close" onClick={onClose}><X size={20} /></button>
        </div>

        <div className="modal-body" style={{ padding: '0', flex: 1, display: 'flex', flexDirection: 'column' }}>
          
          <div style={{ padding: '24px', borderBottom: '1px solid #f1f5f9' }}>
            <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '1px solid #94a3b8' }}></div>
              Manyala Vardhan &bull; 09/04/2026
            </div>
            
            <textarea 
              placeholder="Write your note here..." 
              style={{ width: '100%', height: '120px', padding: '16px', border: '1px solid var(--border-color)', borderRadius: '8px', resize: 'none', fontSize: '14px', marginBottom: '16px' }}
            />
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: '12px', color: '#f59e0b', fontWeight: '500' }}>! Notes cannot be edited after saving</div>
              <button style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#cbd5e1', color: 'white', padding: '10px 20px', borderRadius: '6px', fontSize: '14px', fontWeight: '600' }}>
                <Send size={16} /> Save Note
              </button>
            </div>
          </div>
          
          <div style={{ flex: 1, backgroundColor: '#fcfcfd', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
            <FileText size={48} color="#e2e8f0" style={{ marginBottom: '16px' }} />
            <p style={{ fontSize: '16px', color: '#64748b', fontWeight: '500', marginBottom: '4px' }}>No notes yet</p>
            <p style={{ fontSize: '14px', color: '#94a3b8' }}>Be the first to add a note!</p>
          </div>
          
        </div>
      </div>
    </div>
  );
}
