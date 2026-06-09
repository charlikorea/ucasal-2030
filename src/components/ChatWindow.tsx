import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, ShieldCheck, Cpu } from 'lucide-react';
import { ChatMessage } from '../services/aiService';
import { FacultyProfile } from '../data/faculties';
import { MessageBubble } from './MessageBubble';

interface ChatWindowProps {
  messages: ChatMessage[];
  faculty: FacultyProfile;
  isTyping: boolean;
  onSendMessage: (text: string) => void;
  connectionStatus: 'connected' | 'disconnected';
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
  messages,
  faculty,
  isTyping,
  onSendMessage,
  connectionStatus,
}) => {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Automatic scroll to bottom on new messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || connectionStatus === 'disconnected') return;
    onSendMessage(inputText);
    setInputText('');
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleAttachClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Simulate file analysis
      const simulatedText = `[Archivo adjunto: ${file.name}] Analiza este documento para resolver mis consultas.`;
      onSendMessage(simulatedText);
    }
  };

  return (
    <div className="flex flex-col bg-ucasal-gray-50 overflow-hidden h-full relative">
      
      {/* Scrollable Message Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        
        {/* Welcome Card - Top of the Chat */}
        <div className="p-5 bg-white border border-ucasal-gray-200 rounded-2xl shadow-sm space-y-4 max-w-4xl mx-auto">
          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-ucasal-blue-light text-ucasal-blue">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-ucasal-blue">
                Ecosistema de Aprendizaje Inteligente — {faculty.agentName}
              </h3>
              <p className="text-xs text-ucasal-gray-500 font-medium mt-0.5">
                Facultad de {faculty.name}
              </p>
            </div>
          </div>
          
          <div className="space-y-3">
            <p className="text-xs text-ucasal-gray-600 leading-relaxed bg-ucasal-gray-50 p-3 rounded-xl border border-ucasal-gray-200/50">
              {faculty.description}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 border border-ucasal-gray-200/80 rounded-xl bg-white space-y-1">
                <span className="font-bold text-ucasal-blue">Especialidades del Agente:</span>
                <ul className="list-disc list-inside text-ucasal-gray-600 space-y-0.5">
                  {faculty.specialties.map((spec, i) => (
                    <li key={i}>{spec}</li>
                  ))}
                </ul>
              </div>
              <div className="p-3 border border-ucasal-gray-200/80 rounded-xl bg-white space-y-1">
                <span className="font-bold text-ucasal-blue">Personalidad Académica:</span>
                <ul className="list-disc list-inside text-ucasal-gray-600 space-y-0.5">
                  {faculty.personality.map((pers, i) => (
                    <li key={i}>{pers}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Message Bubble List */}
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} faculty={faculty} />
        ))}

        {/* Typing State Indicator */}
        {isTyping && (
          <div className="flex gap-4 w-full animate-pulse">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-ucasal-red text-white font-bold text-sm shadow-md">
              {faculty.agentName.substring(0, 1)}
            </div>
            <div className="flex flex-col space-y-1">
              <span className="text-xs font-semibold text-ucasal-blue">{faculty.agentName} está respondiendo</span>
              <div className="px-4 py-3 bg-white border border-ucasal-gray-200 rounded-2xl rounded-tl-none flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-ucasal-gray-400 animate-typing" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 rounded-full bg-ucasal-gray-400 animate-typing" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 rounded-full bg-ucasal-gray-400 animate-typing" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}

        {/* Anchor scroll */}
        <div ref={messagesEndRef} />
      </div>

      {/* Input panel fixed bottom */}
      <div className="p-4 bg-white border-t border-ucasal-gray-200 shadow-md">
        <form onSubmit={handleSubmit} className="flex gap-3 items-end max-w-4xl mx-auto">
          {/* File attachment inputs */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.txt"
            className="hidden"
          />
          <button
            type="button"
            onClick={handleAttachClick}
            disabled={connectionStatus === 'disconnected'}
            className="flex items-center justify-center w-11 h-11 bg-ucasal-gray-100 hover:bg-ucasal-gray-200 border border-ucasal-gray-200 rounded-xl text-ucasal-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
            title="Adjuntar programa académico, reglamento o documento"
            aria-label="Adjuntar archivo institucional"
            style={{ minWidth: '44px', minHeight: '44px' }}
          >
            <Paperclip className="w-5 h-5" />
          </button>

          {/* Text Input area */}
          <div className="flex-1 relative">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyPress}
              disabled={connectionStatus === 'disconnected'}
              placeholder={
                connectionStatus === 'connected'
                  ? `Pregúntale a ${faculty.agentName} sobre cursados, exámenes o prácticas...`
                  : 'Agente desconectado. Active la conexión en el panel lateral.'
              }
              rows={1}
              className="w-full pl-4 pr-10 py-3 text-sm bg-ucasal-gray-50 border border-ucasal-gray-200 rounded-xl focus:bg-white placeholder-ucasal-gray-400 focus:outline-none focus:ring-2 focus:ring-ucasal-blue focus:border-transparent transition-all max-h-24 resize-none disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ minHeight: '44px' }}
            />
          </div>

          {/* Send message button */}
          <button
            type="submit"
            disabled={!inputText.trim() || connectionStatus === 'disconnected'}
            className="flex items-center justify-center w-11 h-11 bg-ucasal-red hover:bg-ucasal-red-hover text-white rounded-xl transition-all shadow-md shadow-ucasal-red/15 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none flex-shrink-0"
            aria-label="Enviar mensaje"
            style={{ minWidth: '44px', minHeight: '44px' }}
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        {/* Footer Warning Institutional */}
        <div className="flex items-center justify-center gap-1.5 mt-2.5 text-[10px] text-ucasal-gray-500 text-center">
          <ShieldCheck className="w-3.5 h-3.5 text-ucasal-blue fill-ucasal-blue-light" />
          <span className="font-semibold text-ucasal-blue-dark">
            Todas las respuestas provienen de información validada por UCASAL.
          </span>
        </div>
      </div>
    </div>
  );
};
