import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { FacultyProfile } from '../data/faculties';

interface SidebarProps {
  faculties: FacultyProfile[];
  currentFacultyId: string;
  onSelectFaculty: (id: string) => void;
  connectionStatus: 'connected' | 'disconnected';
  onToggleConnection: () => void;
  onClearHistory: () => void;
  isOpen: boolean; // For mobile drawer state
  onClose: () => void; // Close mobile drawer
}

export const Sidebar: React.FC<SidebarProps> = ({
  faculties,
  currentFacultyId,
  onSelectFaculty,
  connectionStatus,
  onToggleConnection,
  onClearHistory,
  isOpen,
  onClose,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter faculties based on search query
  const filteredFaculties = faculties.filter((faculty) =>
    faculty.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faculty.agentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faculty.specialties.some(spec => spec.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const getIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName] || Icons.BookOpen;
    return <IconComponent className="w-5 h-5" />;
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-ucasal-gray-900/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col w-72 bg-ucasal-blue-dark text-white border-r border-ucasal-blue/20 transition-transform duration-300 lg:translate-x-0 lg:static lg:z-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Header / Logo */}
        <div className="flex items-center justify-between p-5 border-b border-ucasal-blue-light/10">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-ucasal-red shadow-lg shadow-ucasal-red/20 border border-ucasal-red/30">
              <span className="text-xl font-bold tracking-tight text-white">U</span>
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-wide bg-gradient-to-r from-white via-ucasal-gray-100 to-ucasal-gray-300 bg-clip-text text-transparent">
                UCASAL 2030
              </h1>
              <span className="text-xs text-ucasal-gray-400 font-medium tracking-wider uppercase">
                Academic AI Ecosystem
              </span>
            </div>
          </div>
          {/* Close button for mobile drawer */}
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-ucasal-blue-light/10 lg:hidden"
            aria-label="Cerrar panel"
            style={{ minWidth: '44px', minHeight: '44px' }}
          >
            <Icons.X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Box */}
        <div className="p-4 border-b border-ucasal-blue-light/10">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-ucasal-gray-400">
              <Icons.Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Buscar facultad o especialidad..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm bg-ucasal-blue-dark/50 border border-ucasal-blue-light/20 rounded-xl text-white placeholder-ucasal-gray-400 focus:outline-none focus:ring-2 focus:ring-ucasal-red focus:border-transparent transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-ucasal-gray-400 hover:text-white"
                aria-label="Limpiar búsqueda"
              >
                <Icons.X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Faculty Selector List */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          <div className="px-3 mb-2 text-xs font-semibold text-ucasal-gray-400 uppercase tracking-wider">
            Facultades y Programas
          </div>
          {filteredFaculties.length > 0 ? (
            filteredFaculties.map((faculty) => {
              const isActive = faculty.id === currentFacultyId;
              return (
                <button
                  key={faculty.id}
                  onClick={() => {
                    onSelectFaculty(faculty.id);
                    onClose(); // Auto-close drawer on mobile
                  }}
                  className={`flex items-center w-full gap-3 px-3 py-3 rounded-xl text-left text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-ucasal-red text-white shadow-md shadow-ucasal-red/15'
                      : 'text-ucasal-gray-300 hover:bg-ucasal-blue-light/10 hover:text-white'
                  }`}
                  style={{ minHeight: '44px' }}
                >
                  <div className={`p-1.5 rounded-lg ${isActive ? 'bg-white/20' : 'bg-ucasal-blue-light/10'}`}>
                    {getIcon(faculty.iconName)}
                  </div>
                  <div className="flex-1 truncate">
                    <div className="font-semibold truncate">{faculty.name}</div>
                    <div className={`text-xs truncate ${isActive ? 'text-ucasal-gray-200' : 'text-ucasal-gray-400'}`}>
                      {faculty.agentName}
                    </div>
                  </div>
                  <Icons.ChevronRight className={`w-4 h-4 opacity-50 ${isActive ? 'opacity-100' : ''}`} />
                </button>
              );
            })
          ) : (
            <div className="px-3 py-4 text-sm text-ucasal-gray-400 italic">
              No se encontraron facultades
            </div>
          )}
        </div>

        {/* Configurations & Controls */}
        <div className="p-4 border-t border-ucasal-blue-light/10 space-y-2">
          <button
            onClick={onClearHistory}
            className="flex items-center justify-center w-full gap-2 px-4 py-2 text-xs font-semibold text-ucasal-gray-300 bg-ucasal-blue-light/5 hover:bg-ucasal-blue-light/10 hover:text-white border border-ucasal-blue-light/10 rounded-xl transition-all"
            style={{ minHeight: '44px' }}
          >
            <Icons.History className="w-4 h-4" />
            Limpiar Chat de Facultad
          </button>
          
          <div className="flex items-center justify-between p-2 rounded-xl bg-ucasal-blue-light/5 border border-ucasal-blue-light/10 text-xs">
            <span className="font-medium text-ucasal-gray-300">Conexión IA:</span>
            <button
              onClick={onToggleConnection}
              className={`px-3 py-1 rounded-lg font-bold transition-all ${
                connectionStatus === 'connected'
                  ? 'bg-green-600/20 text-green-400 border border-green-500/30'
                  : 'bg-ucasal-red/20 text-ucasal-red border border-ucasal-red/30'
              }`}
              style={{ minHeight: '28px' }}
            >
              {connectionStatus === 'connected' ? 'En Línea' : 'Desconectado'}
            </button>
          </div>
        </div>

        {/* User Card Status */}
        <div className="p-4 border-t border-ucasal-blue-light/10 bg-ucasal-blue-dark/80">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-ucasal-blue-light text-ucasal-blue font-bold shadow-inner">
                CD
              </div>
              <div className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-ucasal-blue-dark ${
                connectionStatus === 'connected' ? 'bg-green-500' : 'bg-ucasal-red'
              }`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate">Carlos Demo</p>
              <p className="text-xs text-ucasal-gray-400 truncate">carlos.demo@ucasal.edu.ar</p>
            </div>
            <button 
              className="p-1.5 rounded-lg hover:bg-ucasal-blue-light/10 text-ucasal-gray-300 hover:text-white"
              aria-label="Configuraciones de perfil"
              style={{ minWidth: '44px', minHeight: '44px' }}
            >
              <Icons.Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
