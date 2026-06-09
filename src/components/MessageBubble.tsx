import React from 'react';
import { ShieldCheck, BookOpen, AlertCircle } from 'lucide-react';
import { ChatMessage } from '../services/aiService';
import { FacultyProfile } from '../data/faculties';

interface MessageBubbleProps {
  message: ChatMessage;
  faculty: FacultyProfile;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message, faculty }) => {
  const isUser = message.sender === 'user';

  return (
    <div className={`flex gap-4 w-full animate-slide-up ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      
      {/* Avatar Section */}
      <div className="flex-shrink-0">
        {isUser ? (
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-ucasal-blue text-white font-bold text-sm shadow-md border border-ucasal-blue/10">
            CD
          </div>
        ) : (
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-ucasal-red text-white font-bold text-sm shadow-md border border-ucasal-red/20">
            {faculty.agentName.substring(0, 1)}
          </div>
        )}
      </div>

      {/* Message Bubble Container */}
      <div className={`flex flex-col max-w-[85%] sm:max-w-[70%] space-y-1.5`}>
        {/* Header / Sender Name */}
        <div className={`flex items-center gap-2 text-xs font-semibold ${
          isUser ? 'justify-end text-ucasal-gray-600' : 'text-ucasal-blue'
        }`}>
          <span>{isUser ? 'Tú (Estudiante)' : faculty.agentName}</span>
          <span className="text-ucasal-gray-400 font-normal">•</span>
          <span className="text-ucasal-gray-400 font-normal">{message.timestamp}</span>
        </div>

        {/* Bubble Text Area */}
        <div className={`px-4 py-3.5 rounded-2xl shadow-sm text-sm leading-relaxed border transition-all ${
          isUser
            ? 'bg-ucasal-blue-light/35 border-ucasal-blue-light/50 text-ucasal-blue-dark rounded-tr-none'
            : 'bg-white border-ucasal-gray-200 text-ucasal-gray-800 rounded-tl-none'
        }`}>
          {/* Format pre-formatted code block messages or paragraphs */}
          <div className="whitespace-pre-line break-words">
            {message.content}
          </div>

          {/* Source Document Citation - IA only */}
          {!isUser && message.sourceDocument && (
            <div className="mt-3 pt-2.5 border-t border-ucasal-gray-100 flex items-start gap-1.5 text-xs text-ucasal-gray-500">
              <BookOpen className="w-3.5 h-3.5 mt-0.5 text-ucasal-blue/80 flex-shrink-0" />
              <span>
                <strong className="font-semibold text-ucasal-blue/90">Fuente institucional: </strong>
                {message.sourceDocument}
              </span>
            </div>
          )}
        </div>

        {/* Verification & Audit Stamp - IA only */}
        {!isUser && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-0.5 pl-1 text-[10px] text-ucasal-gray-400">
            {/* Verified Badge */}
            <div className="flex items-center gap-1 text-green-600 font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-green-500 fill-green-50" />
              <span>Validado por Rectorado</span>
            </div>

            {/* Audit log (Trazabilidad) */}
            {message.auditTrail && (
              <div className="flex items-center gap-1 font-medium bg-ucasal-gray-100/70 border border-ucasal-gray-200 px-2 py-0.5 rounded-full">
                <AlertCircle className="w-3 h-3 text-ucasal-gray-400" />
                <span>Auditoría: {message.auditTrail}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
