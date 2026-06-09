import React from 'react';
import { FileSpreadsheet, Briefcase, UserCheck, BookOpen, GraduationCap, Calendar, Compass, Library } from 'lucide-react';
import { SimulationMode } from '../services/mockResponses';

interface ToolsSectionProps {
  onTriggerTool: (query: string, mode: SimulationMode) => void;
}

interface ToolItem {
  name: string;
  description: string;
  icon: React.ReactNode;
  mode: SimulationMode;
  query: string;
  colorClass: string;
}

export const ToolsSection: React.FC<ToolsSectionProps> = ({ onTriggerTool }) => {
  const tools: ToolItem[] = [
    {
      name: 'Generador de Exámenes',
      description: 'Crea un modelo de examen formal con 3 preguntas sobre tu plan de estudios.',
      icon: <GraduationCap className="w-5 h-5 text-ucasal-red" />,
      mode: 'examen',
      query: 'Por favor, genera un examen modelo escrito de 3 preguntas teóricas complejas de desarrollo basándote en el programa analítico oficial.',
      colorClass: 'hover:border-ucasal-red/30 hover:bg-ucasal-red/[0.02]'
    },
    {
      name: 'Simulador de Entrevistas',
      description: 'Practica para entrevistas de inserción profesional usando metodología STAR.',
      icon: <Briefcase className="w-5 h-5 text-orange-600" />,
      mode: 'entrevista',
      query: 'Hola. Deseo iniciar un simulacro de entrevista de trabajo para un perfil junior relacionado con mi carrera. Por favor, hazme la primera pregunta.',
      colorClass: 'hover:border-orange-500/30 hover:bg-orange-50/20'
    },
    {
      name: 'Mentor Profesional',
      description: 'Recibe sugerencias de especialización y vinculación laboral en la región.',
      icon: <UserCheck className="w-5 h-5 text-purple-600" />,
      mode: 'mentor',
      query: '¿Qué áreas de especialización tienen mayor demanda en el mercado actual para mi carrera y qué pasantías institucionales existen?',
      colorClass: 'hover:border-purple-500/30 hover:bg-purple-50/20'
    },
    {
      name: 'Asistente de Tesis',
      description: 'Guía de redacción científica y validación del diseño metodológico.',
      icon: <BookOpen className="w-5 h-5 text-ucasal-blue" />,
      mode: 'tutoria',
      query: 'Necesito estructurar el marco metodológico y redactar las hipótesis para mi proyecto de tesis o TIF. ¿Qué normativas APA y de formato debo seguir?',
      colorClass: 'hover:border-ucasal-blue/30 hover:bg-ucasal-blue/[0.02]'
    },
    {
      name: 'Recomendador de Materias',
      description: 'Verifica correlatividades complejas del plan y sugerencias de inscripción.',
      icon: <Compass className="w-5 h-5 text-emerald-600" />,
      mode: 'asesor',
      query: '¿Cuáles son las materias correlativas clave que debo regularizar o rendir el próximo semestre para no retrasar mi cursado?',
      colorClass: 'hover:border-emerald-500/30 hover:bg-emerald-50/20'
    },
    {
      name: 'Planificador Académico',
      description: 'Organización automática de fechas de parciales y turnos de examen.',
      icon: <Calendar className="w-5 h-5 text-blue-600" />,
      mode: 'asesor',
      query: '¿Cuáles son las fechas límite de inscripción a los turnos de exámenes finales ordinarios de este mes según el calendario académico?',
      colorClass: 'hover:border-blue-500/30 hover:bg-blue-50/20'
    },
    {
      name: 'Centro de Recursos',
      description: 'Acceso a guías de trámites oficiales de bedelía y biblioteca.',
      icon: <FileSpreadsheet className="w-5 h-5 text-yellow-600" />,
      mode: 'tutoria',
      query: '¿Dónde descargo el Reglamento General de Alumnos de UCASAL y las guías de trámites administrativos?',
      colorClass: 'hover:border-yellow-500/30 hover:bg-yellow-50/20'
    },
    {
      name: 'Biblioteca Inteligente',
      description: 'Búsqueda bibliográfica inteligente y citas normativas oficiales.',
      icon: <Library className="w-5 h-5 text-teal-600" />,
      mode: 'tutoria',
      query: '¿Qué bibliografía básica oficial y complementaria me recomiendas consultar para rendir libre esta materia en los próximos turnos?',
      colorClass: 'hover:border-teal-500/30 hover:bg-teal-50/20'
    }
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-1">
        <h3 className="text-sm font-bold text-ucasal-blue uppercase tracking-wider">
          Herramientas Inteligentes de Productividad
        </h3>
        <p className="text-xs text-ucasal-gray-500">
          Haz clic en cualquier herramienta para configurar el agente e iniciar una consulta automatizada en el chat:
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {tools.map((tool, i) => (
          <button
            key={i}
            onClick={() => onTriggerTool(tool.query, tool.mode)}
            className={`flex flex-col text-left p-4 bg-white border border-ucasal-gray-200 rounded-2xl transition-all duration-300 hover-premium hover:shadow-md cursor-pointer ${tool.colorClass}`}
            style={{ minHeight: '130px' }}
          >
            <div className="p-2 rounded-xl bg-ucasal-gray-50 shadow-inner flex-shrink-0 w-max mb-3">
              {tool.icon}
            </div>
            <div className="flex-1">
              <h4 className="text-xs font-extrabold text-ucasal-blue-dark">
                {tool.name}
              </h4>
              <p className="text-[10px] text-ucasal-gray-500 font-medium leading-relaxed mt-1">
                {tool.description}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
