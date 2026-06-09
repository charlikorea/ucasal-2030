import React from 'react';
import { MessageSquare, Cpu, Timer, ThumbsUp, Users } from 'lucide-react';
import { FacultyProfile } from '../data/faculties';

interface KPISectionProps {
  currentFaculty: FacultyProfile;
  messageCount: number;
}

interface KPICard {
  title: string;
  value: string;
  subText: string;
  icon: React.ReactNode;
  colorClass: string;
}

export const KPISection: React.FC<KPISectionProps> = ({ currentFaculty, messageCount }) => {
  const cards: KPICard[] = [
    {
      title: 'Consultas Realizadas',
      value: `${24 + messageCount}`,
      subText: 'En esta sesión de estudio',
      icon: <MessageSquare className="w-5 h-5 text-ucasal-blue" />,
      colorClass: 'bg-ucasal-blue/5 border-ucasal-blue/15'
    },
    {
      title: 'Facultad Activa',
      value: currentFaculty.name,
      subText: `Agente: ${currentFaculty.agentName}`,
      icon: <Cpu className="w-5 h-5 text-ucasal-red" />,
      colorClass: 'bg-ucasal-red/5 border-ucasal-red/15'
    },
    {
      title: 'Tiempo de Respuesta',
      value: '0.8s',
      subText: 'Promedio con IA híbrida',
      icon: <Timer className="w-5 h-5 text-emerald-600" />,
      colorClass: 'bg-emerald-50 border-emerald-200'
    },
    {
      title: 'Satisfacción Estudiantil',
      value: '98.4%',
      subText: 'Basado en 2,340 encuestas',
      icon: <ThumbsUp className="w-5 h-5 text-yellow-600" />,
      colorClass: 'bg-yellow-50 border-yellow-200'
    },
    {
      title: 'Usuarios Activos',
      value: '1,420',
      subText: 'Estudiantes en línea ahora',
      icon: <Users className="w-5 h-5 text-purple-600" />,
      colorClass: 'bg-purple-50 border-purple-200'
    }
  ];

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-bold text-ucasal-blue uppercase tracking-wider">
        Métricas de Rendimiento y Operatividad
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {cards.map((card, i) => (
          <div
            key={i}
            className={`flex items-start gap-3.5 p-4 border rounded-2xl bg-white hover-premium hover:shadow-md transition-all duration-200 ${card.colorClass}`}
          >
            <div className="p-2 rounded-xl bg-white shadow-inner flex-shrink-0">
              {card.icon}
            </div>
            <div className="min-w-0">
              <span className="text-[10px] text-ucasal-gray-400 font-semibold tracking-wider uppercase block truncate">
                {card.title}
              </span>
              <span className="text-base font-extrabold text-ucasal-gray-800 mt-1 block truncate">
                {card.value}
              </span>
              <span className="text-[9px] text-ucasal-gray-500 font-medium mt-0.5 block truncate">
                {card.subText}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
