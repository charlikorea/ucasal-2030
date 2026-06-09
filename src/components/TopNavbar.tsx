import React from 'react';
import { Menu, ShieldCheck, Wifi, WifiOff } from 'lucide-react';
import { FacultyProfile } from '../data/faculties';

interface TopNavbarProps {
  currentFaculty: FacultyProfile;
  connectionStatus: 'connected' | 'disconnected';
  onMenuClick: () => void; // Trigger to open sidebar drawer on mobile
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  currentFaculty,
  connectionStatus,
  onMenuClick,
}) => {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-ucasal-gray-200 shadow-sm z-30">
      <div className="flex items-center gap-3">
        {/* Hamburger Menu - Mobile only */}
        <button
          onClick={onMenuClick}
          className="p-2 rounded-xl text-ucasal-blue hover:bg-ucasal-blue/5 border border-ucasal-gray-200 lg:hidden focus:ring-2 focus:ring-ucasal-blue"
          aria-label="Abrir menú"
          style={{ minWidth: '44px', minHeight: '44px' }}
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Current Context Details */}
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-extrabold text-ucasal-blue tracking-tight md:text-base">
              Facultad de {currentFaculty.name}
            </h2>
            <span className="hidden md:inline text-xs text-ucasal-gray-400">|</span>
            <span className="hidden md:inline text-xs font-semibold text-ucasal-gray-500 bg-ucasal-gray-100 px-2 py-0.5 rounded-full">
              Agente: {currentFaculty.agentName}
            </span>
          </div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="text-xs text-ucasal-gray-500 font-medium">Especialidades: </span>
            <span className="text-xs text-ucasal-red font-semibold truncate max-w-xs md:max-w-md">
              {currentFaculty.specialties.slice(0, 3).join(', ')}
              {currentFaculty.specialties.length > 3 && '...'}
            </span>
          </div>
        </div>
      </div>

      {/* Institutional Badge & Connection Indicators */}
      <div className="flex items-center gap-3">
        {/* Validated AI Badge */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-ucasal-red/5 border border-ucasal-red/25 rounded-full text-ucasal-red text-xs font-bold shadow-sm">
          <ShieldCheck className="w-4 h-4 fill-ucasal-red text-white" />
          <span className="hidden sm:inline">IA Validada por UCASAL</span>
          <span className="sm:hidden">IA Validada</span>
        </div>

        {/* Connection status tag */}
        <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shadow-inner ${
          connectionStatus === 'connected'
            ? 'bg-green-50 text-green-700 border border-green-200'
            : 'bg-red-50 text-ucasal-red border border-ucasal-red/20'
        }`}>
          {connectionStatus === 'connected' ? (
            <>
              <Wifi className="w-3.5 h-3.5" />
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="hidden md:inline">Conectado</span>
            </>
          ) : (
            <>
              <WifiOff className="w-3.5 h-3.5" />
              <span className="h-2 w-2 rounded-full bg-ucasal-red"></span>
              <span className="hidden md:inline">Desconectado</span>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
