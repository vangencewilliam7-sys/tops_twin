import React from 'react';
import { X, AlertTriangle, Phone, Shield, MessageSquare } from 'lucide-react';
import { useTwin } from '../context/TwinContext';

export default function TwinEscalation() {
  const { clearEscalation } = useTwin();

  return (
    <div className="escalation-overlay">
      <div className="escalation-pulse-ring" />
      <div className="escalation-modal">
        <div className="escalation-header">
          <div className="escalation-icon-wrap">
            <AlertTriangle size={32} />
          </div>
          <h2>⛔ TWIN EMULATION HALTED</h2>
          <p>Severe interpersonal conflict detected. All AI actions have been blocked.</p>
        </div>

        <div className="escalation-body">
          <div className="escalation-conflict-card">
            <div className="escalation-label">CONFLICT DETECTED</div>
            <div className="escalation-parties">
              <div className="escalation-party">
                <img src="https://ui-avatars.com/api/?name=Kosana+Harshitha&background=ec4899&color=fff" alt="K" />
                <span>Kosana Harshitha</span>
              </div>
              <div className="escalation-vs">VS</div>
              <div className="escalation-party">
                <img src="https://ui-avatars.com/api/?name=Ravi+Kumar&background=10b981&color=fff" alt="R" />
                <span>Ravi Kumar</span>
              </div>
            </div>
            <p className="escalation-reason">
              Conflict regarding task re-assignment of "API Integration Module". Kosana expressed frustration 
              over the autonomous re-allocation. Ravi raised concerns about being given additional work without consultation.
            </p>
          </div>

          <div className="escalation-actions-section">
            <div className="escalation-status-row">
              <Shield size={16} />
              <span>AI Actions: <strong style={{ color: '#ef4444' }}>BLOCKED</strong></span>
            </div>
            <div className="escalation-status-row">
              <Phone size={16} />
              <span>PM Status: <strong style={{ color: '#f59e0b' }}>PINGING...</strong></span>
            </div>
          </div>

          <div className="escalation-twin-msg">
            <MessageSquare size={16} />
            <p>"This situation requires human judgment. I cannot handle interpersonal dynamics. 
            I have prepared a summary of the conflict and recommended talking points for your intervention."</p>
          </div>

          <div className="escalation-talking-points">
            <h4>Recommended Talking Points:</h4>
            <ul>
              <li>Acknowledge both perspectives — Kosana's workload concern and Ravi's autonomy</li>
              <li>Clarify that the Twin's re-assignment was based on project risk, not performance judgment</li>
              <li>Discuss workload distribution preferences as a team</li>
              <li>Establish a protocol for future re-assignments (notify before moving tasks)</li>
            </ul>
          </div>
        </div>

        <div className="escalation-footer">
          <button className="escalation-btn-intervene" onClick={clearEscalation}>
            <Phone size={16} /> I'll Handle This — Resume Twin
          </button>
        </div>
      </div>
    </div>
  );
}
