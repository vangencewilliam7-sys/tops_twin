import React, { useState, useEffect, useRef } from 'react';
import { X, Zap, ZapOff, Settings, Activity, Brain, Users, ChevronRight, AlertTriangle, Clock, TrendingUp, ArrowRight } from 'lucide-react';
import { useTwin } from '../context/TwinContext';
import { DEMO_EVENTS, MASTER_CASES, PROJECT } from '../data/dummyData';
import { analyzeOverload, analyzeDeadlineImpact, suggestReallocation, generateManagerStyleInstruction } from '../services/twinAI';
import TwinSetupModal from './TwinSetupModal';
import TwinKeyModal from './TwinKeyModal';

export default function TwinPanel() {
  const {
    isOn, setIsOn, isPanelOpen, setIsPanelOpen,
    isSetupComplete, isBooting, setIsBooting, setIsSetupComplete,
    activeTab, setActiveTab, events, addEvent, setEvents,
    currentEventIdx, setCurrentEventIdx,
    aiReasoningHistory, addReasoning, setAiReasoningHistory, aiLoading, setAiLoading,
    triggerEscalation, apiKey,
    demoTasks, setDemoTasks, demoTeam, setDemoTeam, setMutatedTaskIds
  } = useTwin();

  const [showSetup, setShowSetup] = useState(false);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [bootPhase, setBootPhase] = useState(0);
  const [stylePreview, setStylePreview] = useState('');
  const aiPanelRef = useRef(null);

  // Toggle handler
  const handleToggle = () => {
    if (!isOn) {
      setIsOn(true);
      if (!isSetupComplete) {
        setShowSetup(true);
      }
    } else {
      setIsOn(false);
      setIsSetupComplete(false);
      setEvents([]);
      setCurrentEventIdx(-1);
      setAiReasoningHistory([]);
      setMutatedTaskIds([]);
      setBootPhase(0);
      setStylePreview('');
    }
  };

  // Boot-up animation
  useEffect(() => {
    if (!isBooting) return;
    const phases = [1, 2, 3, 4];
    const timers = phases.map((p, i) => setTimeout(() => {
      setBootPhase(p);
      if (p === 3 && apiKey) {
        generateManagerStyleInstruction(apiKey).then(text => setStylePreview(text));
      }
    }, (i + 1) * 1400));
    return () => timers.forEach(clearTimeout);
  }, [isBooting]);

  // Scroll AI panel to bottom automatically when new message added
  useEffect(() => {
    if (aiPanelRef.current) {
      aiPanelRef.current.scrollTop = aiPanelRef.current.scrollHeight;
    }
  }, [aiReasoningHistory, aiLoading]);

  // Fire next demo event
  const fireNextEvent = async () => {
    const nextIdx = currentEventIdx + 1;
    if (nextIdx >= DEMO_EVENTS.length) return;
    
    const event = DEMO_EVENTS[nextIdx];
    addEvent({ ...event, timestamp: new Date().toISOString() });
    setCurrentEventIdx(nextIdx);
    setActiveTab('events');

    // Auto-trigger AI analysis
    setTimeout(async () => {
      setActiveTab('reasoning');
      setAiLoading(true);

      if (!apiKey) {
        addReasoning({ id: Date.now(), title: event.title, text: '⚠ No OpenAI key configured. Please add VITE_OPENAI_KEY=sk-... to your ui/.env file and restart the dev server.', eventId: event.id });
        setAiLoading(false);
        return;
      }

      let response = '';

      if (event.type === 'overload') {
        const emp = demoTeam.find(m => m.id === event.employee);
        const empTasks = demoTasks.filter(t => t.assignee === event.employee);
        response = await analyzeOverload(apiKey, emp, empTasks, demoTeam);
        
        // --- REAL LIVE MUTATION OF DASHBOARD STATE ---
        // Change assignee from emp-002 (Kosana) to emp-003 (Ravi)
        setDemoTasks(prev => prev.map(t => 
          t.id === 'task-001' ? { ...t, assignee: 'emp-003', status: 'in_progress', priority: 'high' } : t
        ));
        
        // Update hours capacity for characters
        setDemoTeam(prev => prev.map(m => {
          if (m.id === 'emp-002') return { ...m, usedHours: m.usedHours - 4, status: 'occupied' }; // Kosana freed up
          if (m.id === 'emp-003') return { ...m, usedHours: m.usedHours + 4 }; // Ravi gets 4 hours
          return m;
        }));
        setMutatedTaskIds(prev => [...prev, 'task-001']);
        // ----------------------------------------------
      } else if (event.type === 'deadline') {
        const task = demoTasks.find(t => t.id === event.taskId);
        const reason = "The third-party API documentation was outdated, had to reverse-engineer the endpoints. Also hit a CORS issue that took 4 hours to debug.";
        response = await analyzeDeadlineImpact(apiKey, task, PROJECT.deadline, reason, demoTeam);
      } else if (event.type === 'reallocation') {
        const blockedTask = demoTasks.find(t => t.id === 'task-001');
        response = await suggestReallocation(apiKey, demoTeam, blockedTask, PROJECT.budgetRemaining);
      } else if (event.type === 'conflict') {
        response = '⛔ SEVERE INTERPERSONAL CONFLICT DETECTED\n\nConflict between Kosana Harshitha and Ravi Kumar regarding task re-assignment.\n\n🚫 All AI actions are now BLOCKED.\n📞 Pinging Project Manager for human intervention...\n\n"This requires human judgment. I cannot handle interpersonal dynamics."';
        setTimeout(() => triggerEscalation(), 2000);
      }

      setAiLoading(false);
      addReasoning({ id: Date.now(), title: event.title, text: response, eventId: event.id });
    }, 1500);
  };

  if (!isPanelOpen) return null;

  const severityColor = {
    warning: '#f59e0b',
    critical: '#ef4444',
    info: '#3b82f6',
    escalation: '#dc2626',
  };

  return (
    <>
      <div className={`twin-panel ${isPanelOpen ? 'open' : ''}`}>
        {/* Header */}
        <div className="twin-panel-header">
          <div className="twin-panel-title">
            <div className={`twin-orb ${isOn ? 'active' : ''}`}>
              <Brain size={16} />
            </div>
            <div>
              <h3>Digital Twin</h3>
              <span className={`twin-status-text ${isOn ? 'on' : 'off'}`}>
                {isOn ? (isBooting ? 'Booting...' : 'Active') : 'Inactive'}
              </span>
            </div>
          </div>
          <div className="twin-panel-actions">
            <button className="twin-icon-btn" onClick={() => setShowKeyModal(true)} title="API Settings">
              <Settings size={14} />
            </button>
            <label className="twin-toggle">
              <input type="checkbox" checked={isOn} onChange={handleToggle} />
              <span className="twin-toggle-slider" />
            </label>
            <button className="twin-icon-btn" onClick={() => setIsPanelOpen(false)}>
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="twin-panel-body">
          {!isOn ? (
            <div className="twin-inactive-state">
              <div className="twin-inactive-icon"><ZapOff size={40} /></div>
              <h4>Twin is Inactive</h4>
              <p>Toggle the switch above to activate the Digital Twin and start monitoring your project.</p>
            </div>
          ) : isBooting ? (
            <div className="twin-boot-screen">
              <div className="twin-boot-title">🧠 Initializing Twin...</div>
              <div className="twin-boot-steps">
                <div className={`twin-boot-step ${bootPhase >= 1 ? 'done' : ''}`}>
                  <div className="boot-dot" /> Loading Expert Profile...
                </div>
                <div className={`twin-boot-step ${bootPhase >= 2 ? 'done' : ''}`}>
                  <div className="boot-dot" /> Ingesting RAG Knowledge Base...
                </div>
                {bootPhase >= 2 && (
                  <div className="twin-rag-cards">
                    {MASTER_CASES.map((mc, i) => (
                      <div className="twin-rag-card" key={mc.id} style={{ animationDelay: `${i * 0.3}s` }}>
                        <span className="rag-type">{mc.type}</span>
                        <h5>{mc.title}</h5>
                        <div className="rag-relevance">{mc.relevance}% match</div>
                      </div>
                    ))}
                  </div>
                )}
                <div className={`twin-boot-step ${bootPhase >= 3 ? 'done' : ''}`}>
                  <div className="boot-dot" /> Calibrating Manager Style...
                </div>
                {bootPhase >= 3 && stylePreview && (
                  <div className="twin-style-preview">
                    <div className="style-label">Sample instruction in your style:</div>
                    <p>{stylePreview}</p>
                  </div>
                )}
                <div className={`twin-boot-step ${bootPhase >= 4 ? 'done' : ''}`}>
                  <div className="boot-dot" /> Twin Ready ✅
                </div>
              </div>
            </div>
          ) : isSetupComplete ? (
            <>
              {/* Tabs */}
              <div className="twin-tabs">
                <button className={`twin-tab ${activeTab === 'events' ? 'active' : ''}`} onClick={() => setActiveTab('events')}>
                  <Activity size={14} /> Events
                </button>
                <button className={`twin-tab ${activeTab === 'reasoning' ? 'active' : ''}`} onClick={() => setActiveTab('reasoning')}>
                  <Brain size={14} /> AI Reasoning
                </button>
                <button className={`twin-tab ${activeTab === 'team' ? 'active' : ''}`} onClick={() => setActiveTab('team')}>
                  <Users size={14} /> Team Status
                </button>
              </div>

              {/* Tab Content */}
              <div className="twin-tab-content">
                {activeTab === 'events' && (
                  <div className="twin-events">
                    <button
                      className="twin-fire-event-btn"
                      onClick={fireNextEvent}
                      disabled={currentEventIdx >= DEMO_EVENTS.length - 1}
                    >
                      <Zap size={14} />
                      {currentEventIdx >= DEMO_EVENTS.length - 1
                        ? 'All events fired'
                        : `Fire Event ${currentEventIdx + 2}/${DEMO_EVENTS.length}`}
                    </button>

                    {events.length === 0 ? (
                      <div className="twin-empty-events">
                        <Activity size={32} strokeWidth={1} />
                        <p>No events yet. Click the button above to simulate the first event.</p>
                      </div>
                    ) : events.map(evt => (
                      <div className="twin-event-card" key={evt.id} style={{ borderLeftColor: severityColor[evt.severity] }}>
                        <div className="twin-event-header">
                          <span className="twin-event-badge" style={{ background: severityColor[evt.severity] + '20', color: severityColor[evt.severity] }}>
                            {evt.severity.toUpperCase()}
                          </span>
                          <span className="twin-event-time">
                            <Clock size={12} /> {new Date(evt.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                        <h4>{evt.title}</h4>
                        <p>{evt.message}</p>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'reasoning' && (
                  <div className="twin-reasoning" ref={aiPanelRef} style={{ paddingBottom: '20px' }}>
                    {aiReasoningHistory.length === 0 && !aiLoading ? (
                      <div className="twin-empty-events">
                        <Brain size={32} strokeWidth={1} />
                        <p>Fire an event to trigger AI analysis.</p>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {aiReasoningHistory.map((item) => (
                          <div className="twin-ai-response" key={item.id}>
                            <div className="twin-ai-header">
                              <Brain size={16} /> <span>Twin Analysis: {item.title}</span>
                            </div>
                            <pre className="twin-ai-text">{item.text}</pre>
                          </div>
                        ))}
                        
                        {aiLoading && (
                          <div className="twin-thinking" style={{ height: '80px', marginTop: '10px' }}>
                            <div className="twin-thinking-dots">
                              <span /><span /><span />
                            </div>
                            <p>Twin is analyzing...</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'team' && (
                  <div className="twin-team-status">
                    {demoTeam.map(m => {
                      const loadPercent = Math.min(100, Math.round((m.usedHours / m.capacityHours) * 100));
                      const barColor = loadPercent > 90 ? '#ef4444' : loadPercent > 60 ? '#f59e0b' : '#10b981';
                      const memberTasks = demoTasks.filter(t => t.assignee === m.id);
                      return (
                        <div className="twin-member-card" key={m.id}>
                          <div className="twin-member-top">
                            <img src={m.avatar} alt={m.name} />
                            <div className="twin-member-info">
                              <h4>{m.name}</h4>
                              <span>{m.role}</span>
                            </div>
                            <div className={`twin-member-status ${m.status}`}>
                              {m.status === 'overloaded' ? '🔴' : m.status === 'occupied' ? '🟡' : '🟢'} {m.status}
                            </div>
                          </div>
                          <div className="twin-capacity-bar">
                            <div className="twin-capacity-label">
                              <span>Capacity</span>
                              <span>{m.usedHours}h / {m.capacityHours}h ({loadPercent}%)</span>
                            </div>
                            <div className="twin-capacity-track">
                              <div className="twin-capacity-fill" style={{ width: `${loadPercent}%`, background: barColor }} />
                            </div>
                          </div>
                          <div className="twin-member-tasks">
                            {memberTasks.map(t => (
                              <div className="twin-member-task" key={t.id}>
                                <span className={`twin-task-dot ${t.status}`} />
                                <span style={{ flex: 1 }}>{t.title}</span>
                                <span className="twin-task-hrs">{t.usedHours}/{t.allocatedHours}h</span>
                              </div>
                            ))}
                          </div>
                          <div className="twin-member-stats">
                            <div><TrendingUp size={12} /> Quality: {m.performanceScore}%</div>
                            <div>Avg: {m.avgCompletionTime}h/task</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          ) : null}
        </div>
      </div>

      {showSetup && <TwinSetupModal onClose={() => setShowSetup(false)} />}
      {showKeyModal && <TwinKeyModal onClose={() => setShowKeyModal(false)} />}
    </>
  );
}
