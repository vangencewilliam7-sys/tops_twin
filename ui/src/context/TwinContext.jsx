import React, { createContext, useContext, useState, useCallback } from 'react';
import { TASKS, TEAM_MEMBERS } from '../data/dummyData';

const TwinContext = createContext(null);

export function TwinProvider({ children }) {
  const [isOn, setIsOn] = useState(false);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [isSetupComplete, setIsSetupComplete] = useState(false);
  const [isBooting, setIsBooting] = useState(false);
  const [isEscalated, setIsEscalated] = useState(false);
  const [activeTab, setActiveTab] = useState('events');
  const [events, setEvents] = useState([]);
  const [currentEventIdx, setCurrentEventIdx] = useState(-1);
  
  // Changed to an array of reasoning objects so it looks like a chat history
  const [aiReasoningHistory, setAiReasoningHistory] = useState([]);
  const [aiLoading, setAiLoading] = useState(false);
  
  const [apiKey, setApiKey] = useState(import.meta.env.VITE_OPENAI_KEY || '');

  // Live state that drives both the Twin Panel and the main Dashboard
  const [demoTasks, setDemoTasks] = useState(TASKS);
  const [demoTeam, setDemoTeam] = useState(TEAM_MEMBERS);
  const [mutatedTaskIds, setMutatedTaskIds] = useState([]);

  const addEvent = useCallback((event) => {
    setEvents(prev => [event, ...prev]);
  }, []);

  const addReasoning = useCallback((reasoning) => {
    setAiReasoningHistory(prev => [...prev, reasoning]);
  }, []);

  const triggerEscalation = useCallback(() => {
    setIsEscalated(true);
  }, []);

  const clearEscalation = useCallback(() => {
    setIsEscalated(false);
  }, []);

  const value = {
    isOn, setIsOn,
    isPanelOpen, setIsPanelOpen,
    isSetupComplete, setIsSetupComplete,
    isBooting, setIsBooting,
    isEscalated, triggerEscalation, clearEscalation,
    activeTab, setActiveTab,
    events, addEvent, setEvents,
    currentEventIdx, setCurrentEventIdx,
    aiReasoningHistory, setAiReasoningHistory, addReasoning,
    aiLoading, setAiLoading,
    apiKey, setApiKey,
    demoTasks, setDemoTasks,
    demoTeam, setDemoTeam,
    mutatedTaskIds, setMutatedTaskIds
  };

  return <TwinContext.Provider value={value}>{children}</TwinContext.Provider>;
}

export function useTwin() {
  const ctx = useContext(TwinContext);
  if (!ctx) throw new Error('useTwin must be inside TwinProvider');
  return ctx;
}
