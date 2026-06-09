import React, { useState } from 'react';
import { BookOpen, GraduationCap, Briefcase, FileSignature, Landmark, Menu } from 'lucide-react';
import { useFacultyAgent } from '../hooks/useFacultyAgent';
import { Sidebar } from '../components/Sidebar';
import { ChatWindow } from '../components/ChatWindow';
import { SimulationMode } from '../services/mockResponses';

const MODES = [
  { id: 'tutoria' as SimulationMode,   label: 'Tutoría',   icon: <BookOpen className="w-3.5 h-3.5" />,       color: 'bg-blue-600'   },
  { id: 'examen' as SimulationMode,    label: 'Examen',    icon: <GraduationCap className="w-3.5 h-3.5" />,  color: 'bg-red-600'    },
  { id: 'entrevista' as SimulationMode,label: 'Entrevista',icon: <Briefcase className="w-3.5 h-3.5" />,      color: 'bg-orange-500' },
  { id: 'asesor' as SimulationMode,    label: 'Asesor',    icon: <Landmark className="w-3.5 h-3.5" />,       color: 'bg-emerald-600'},
  { id: 'mentor' as SimulationMode,    label: 'Mentor',    icon: <FileSignature className="w-3.5 h-3.5" />,  color: 'bg-purple-600' },
];

export const Dashboard: React.FC = () => {
  const {
    currentFaculty,
    currentFacultyId,
    simulationMode,
    conversations,
    isTyping,
    connectionStatus,
    sendMessage,
    clearHistory,
    selectFaculty,
    changeMode,
    toggleConnection,
    facultyProfiles,
  } = useFacultyAgent();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-ucasal-gray-50 overflow-hidden">

      {/* Sidebar */}
      <Sidebar
        faculties={facultyProfiles}
        currentFacultyId={currentFacultyId}
        onSelectFaculty={selectFaculty}
        connectionStatus={connectionStatus}
        onToggleConnection={toggleConnection}
        onClearHistory={clearHistory}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main: solo el chat */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">

        {/* ── Top bar compacta ─────────────────────────────────────────── */}
        <header className="flex items-center gap-3 px-4 py-2.5 bg-ucasal-blue-dark border-b border-ucasal-blue/20 shrink-0">
          {/* Hamburger mobile */}
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 lg:hidden transition-colors"
            aria-label="Abrir panel"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Logo compacto */}
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-ucasal-red">
              <span className="text-sm font-black text-white">U</span>
            </div>
            <span className="text-sm font-bold text-white tracking-wide hidden sm:block">UCASAL 2030</span>
          </div>

          {/* Facultad activa */}
          <div className="flex-1 text-center">
            <span className="text-xs font-semibold text-white/80">
              {currentFaculty.agentName}
              <span className="text-white/40 mx-1">·</span>
              <span className="text-white/60">{currentFaculty.name}</span>
            </span>
          </div>

          {/* Indicador conexión */}
          <div className="flex items-center gap-1.5 text-xs font-medium">
            <span className={`w-1.5 h-1.5 rounded-full ${connectionStatus === 'connected' ? 'bg-green-400' : 'bg-red-400'}`} />
            <span className={`hidden sm:block ${connectionStatus === 'connected' ? 'text-green-400' : 'text-red-400'}`}>
              {connectionStatus === 'connected' ? 'En línea' : 'Desconectado'}
            </span>
          </div>
        </header>

        {/* ── Selector de modo (strip horizontal) ──────────────────────── */}
        <div className="flex items-center gap-1.5 px-4 py-2 bg-white border-b border-ucasal-gray-200 overflow-x-auto shrink-0">
          <span className="text-[10px] font-bold text-ucasal-gray-400 uppercase tracking-widest mr-1 whitespace-nowrap hidden sm:block">
            Modo:
          </span>
          {MODES.map(m => {
            const active = simulationMode === m.id;
            return (
              <button
                key={m.id}
                onClick={() => changeMode(m.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                  active
                    ? `${m.color} text-white shadow-sm scale-105`
                    : 'bg-ucasal-gray-100 text-ucasal-gray-600 hover:bg-ucasal-gray-200'
                }`}
              >
                {m.icon}
                {m.label}
              </button>
            );
          })}
        </div>

        {/* ── Chat ocupa todo el espacio restante ───────────────────────── */}
        <div className="flex-1 min-h-0 overflow-hidden">
          <ChatWindow
            messages={conversations}
            faculty={currentFaculty}
            isTyping={isTyping}
            onSendMessage={sendMessage}
            connectionStatus={connectionStatus}
          />
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
