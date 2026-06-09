import { useState, useEffect } from 'react';
import { facultyProfiles } from '../data/faculties';
import { simulateAIResponse, ChatMessage } from '../services/aiService';
import { SimulationMode } from '../services/mockResponses';

export interface AuditLogEntry {
  id: string;
  user: string;
  timestamp: string;
  action: string;
  facultyName: string;
  modeName: string;
}

const STORAGE_KEYS = {
  CURRENT_FACULTY: 'ucasal_current_faculty',
  SIMULATION_MODE: 'ucasal_simulation_mode',
  CONVERSATIONS: 'ucasal_conversations',
  AUDIT_LOGS: 'ucasal_audit_logs',
};

export const useFacultyAgent = () => {
  // 1. Current Faculty State
  const [currentFacultyId, setCurrentFacultyId] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEYS.CURRENT_FACULTY) || 'ingenieria';
  });

  // 2. Current Simulation Mode State
  const [simulationMode, setSimulationMode] = useState<SimulationMode>(() => {
    return (localStorage.getItem(STORAGE_KEYS.SIMULATION_MODE) as SimulationMode) || 'tutoria';
  });

  // 3. Isolated Conversations State (Record<facultyId, ChatMessage[]>)
  const [conversations, setConversations] = useState<Record<string, ChatMessage[]>>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CONVERSATIONS);
    return saved ? JSON.parse(saved) : {};
  });

  // 4. Typing State
  const [isTyping, setIsTyping] = useState<boolean>(false);

  // 5. Connection Status
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'disconnected'>('connected');

  // 6. Audit Trail Logs (Trazabilidad)
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS);
    return saved ? JSON.parse(saved) : [];
  });

  // Synchronize preferences to LocalStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CURRENT_FACULTY, currentFacultyId);
  }, [currentFacultyId]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SIMULATION_MODE, simulationMode);
  }, [simulationMode]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CONVERSATIONS, JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(auditLogs));
  }, [auditLogs]);

  const currentFaculty = facultyProfiles.find(f => f.id === currentFacultyId) || facultyProfiles[0];

  // Initialize welcome message if conversation is empty
  useEffect(() => {
    if (!conversations[currentFacultyId] || conversations[currentFacultyId].length === 0) {
      const welcomeMsg: ChatMessage = {
        id: `welcome-${currentFacultyId}-${Date.now()}`,
        sender: 'ia',
        content: currentFaculty.welcomeMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        facultyId: currentFacultyId,
        mode: simulationMode,
        verifiedBy: 'IA Validada por UCASAL',
        sourceDocument: 'Mensaje de Bienvenida Oficial, Rectorado UCASAL',
        auditTrail: 'Inicialización de canal seguro de mentoría'
      };

      setConversations(prev => ({
        ...prev,
        [currentFacultyId]: [welcomeMsg]
      }));
    }
  }, [currentFacultyId, currentFaculty, conversations]);

  // Send message action
  const sendMessage = async (text: string) => {
    if (!text.trim() || connectionStatus === 'disconnected') return;

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const fullDate = new Date().toLocaleDateString() + ' ' + timestamp;
    
    // User message object
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      content: text,
      timestamp,
      facultyId: currentFacultyId,
      mode: simulationMode
    };

    // Update conversation with user message
    setConversations(prev => ({
      ...prev,
      [currentFacultyId]: [...(prev[currentFacultyId] || []), userMsg]
    }));

    // Create Audit Log Entry (Trazabilidad)
    const auditEntry: AuditLogEntry = {
      id: `audit-${Date.now()}`,
      user: 'estudiante.demo@ucasal.edu.ar', // Simulating authenticated institutional user
      timestamp: fullDate,
      action: `Consulta: "${text.substring(0, 30)}${text.length > 30 ? '...' : ''}"`,
      facultyName: currentFaculty.name,
      modeName: getModeLabel(simulationMode)
    };
    
    setAuditLogs(prev => [auditEntry, ...prev].slice(0, 100)); // Cap at 100 audit entries for local preview

    // Set typing state
    setIsTyping(true);

    try {
      // Simulate response
      const response = await simulateAIResponse(currentFacultyId, simulationMode, text);
      
      const iaMsg: ChatMessage = {
        ...response,
        id: `ia-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setConversations(prev => ({
        ...prev,
        [currentFacultyId]: [...(prev[currentFacultyId] || []), iaMsg]
      }));
    } catch (err) {
      console.error('Error simulating AI response:', err);
    } finally {
      setIsTyping(false);
    }
  };

  // Clear conversation history for active faculty
  const clearHistory = () => {
    setConversations(prev => ({
      ...prev,
      [currentFacultyId]: []
    }));
  };

  const selectFaculty = (id: string) => {
    setCurrentFacultyId(id);
  };

  const changeMode = (mode: SimulationMode) => {
    setSimulationMode(mode);
  };

  const toggleConnection = () => {
    setConnectionStatus(prev => prev === 'connected' ? 'disconnected' : 'connected');
  };

  return {
    currentFaculty,
    currentFacultyId,
    simulationMode,
    conversations: conversations[currentFacultyId] || [],
    isTyping,
    connectionStatus,
    auditLogs,
    sendMessage,
    clearHistory,
    selectFaculty,
    changeMode,
    toggleConnection,
    facultyProfiles,
  };
};

// Helper function to map mode id to readable string
const getModeLabel = (mode: SimulationMode): string => {
  const labels: Record<SimulationMode, string> = {
    tutoria: 'Tutoría Académica',
    examen: 'Simulación de Examen',
    entrevista: 'Entrevista Laboral',
    asesor: 'Asesor Académico',
    mentor: 'Mentor Profesional'
  };
  return labels[mode];
};
