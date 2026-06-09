import React from 'react';
import { BookOpen, GraduationCap, Briefcase, FileSignature, Landmark } from 'lucide-react';
import { SimulationMode } from '../services/mockResponses';

interface SimulationToggleProps {
  currentMode: SimulationMode;
  onChangeMode: (mode: SimulationMode) => void;
}

interface ModeOption {
  id: SimulationMode;
  label: string;
  description: string;
  icon: React.ReactNode;
  colorClass: string;
}

export const SimulationToggle: React.FC<SimulationToggleProps> = ({ currentMode, onChangeMode }) => {
  const options: ModeOption[] = [
    {
      id: 'tutoria',
      label: 'Tutoría Académica',
      description: 'Explica conceptos complejos y resuelve problemas prácticos del plan.',
      icon: <BookOpen className="w-4 h-4" />,
      colorClass: 'border-ucasal-blue text-ucasal-blue bg-ucasal-blue-light/20'
    },
    {
      id: 'examen',
      label: 'Simulación de Examen',
      description: 'Genera preguntas teóricas complejas y evalúa tus exposiciones.',
      icon: <GraduationCap className="w-4 h-4" />,
      colorClass: 'border-ucasal-red text-ucasal-red bg-ucasal-red/5'
    },
    {
      id: 'entrevista',
      label: 'Entrevista Laboral',
      description: 'Simula entrevistas profesionales para pasantías y empresas regionales.',
      icon: <Briefcase className="w-4 h-4" />,
      colorClass: 'border-orange-600 text-orange-600 bg-orange-50'
    },
    {
      id: 'asesor',
      label: 'Asesor Académico',
      description: 'Consulta sobre correlatividades, reglamentos e inscripciones de materias.',
      icon: <Landmark className="w-4 h-4" />,
      colorClass: 'border-emerald-600 text-emerald-600 bg-emerald-50'
    },
    {
      id: 'mentor',
      label: 'Mentor Profesional',
      description: 'Acompañamiento en proyectos de extensión e inserción laboral futura.',
      icon: <FileSignature className="w-4 h-4" />,
      colorClass: 'border-purple-600 text-purple-600 bg-purple-50'
    }
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-1">
        <h3 className="text-sm font-bold text-ucasal-blue uppercase tracking-wider">
          Modo de Interacción Inteligente
        </h3>
        <p className="text-xs text-ucasal-gray-500">
          Modifica el comportamiento y respuestas del agente IA según tu necesidad académica:
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {options.map((option) => {
          const isActive = currentMode === option.id;
          return (
            <button
              key={option.id}
              onClick={() => onChangeMode(option.id)}
              className={`flex flex-col items-center justify-between p-3.5 border rounded-2xl text-center transition-all duration-300 hover:shadow-md ${
                isActive
                  ? `${option.colorClass} border-2 shadow-sm font-bold scale-[1.02]`
                  : 'border-ucasal-gray-200 bg-white text-ucasal-gray-600 hover:bg-ucasal-gray-50'
              }`}
              style={{ minHeight: '100px' }}
            >
              <div className={`p-2 rounded-xl mb-2 ${
                isActive ? 'bg-white/50' : 'bg-ucasal-gray-100'
              }`}>
                {option.icon}
              </div>
              <div>
                <span className="text-xs font-bold block">{option.label}</span>
                <span className="text-[9px] text-ucasal-gray-400 font-normal leading-normal mt-1 block hidden sm:block">
                  {option.description}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
