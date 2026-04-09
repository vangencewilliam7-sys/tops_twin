import React from 'react';
import { Bot } from 'lucide-react';
import { useTwin } from '../context/TwinContext';
import TwinPanel from './TwinPanel';
import TwinEscalation from './TwinEscalation';

export default function TwinFAB() {
  const { isPanelOpen, setIsPanelOpen, isOn, isEscalated, events } = useTwin();
  const hasNewEvents = events.length > 0;

  return (
    <>
      {/* Floating Action Button */}
      <button
        className={`twin-fab ${isOn ? 'active' : ''} ${isPanelOpen ? 'hidden' : ''}`}
        onClick={() => setIsPanelOpen(true)}
        title="Digital Twin"
      >
        <Bot size={24} />
        {hasNewEvents && isOn && <span className="twin-fab-badge">{events.length}</span>}
        {isOn && <span className="twin-fab-pulse" />}
      </button>

      {/* Panel */}
      <TwinPanel />

      {/* Escalation Overlay */}
      {isEscalated && <TwinEscalation />}
    </>
  );
}
