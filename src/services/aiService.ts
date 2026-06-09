
import { getFacultyMockResponse, SimulationMode, SimulationResponse } from './mockResponses';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ia';
  content: string;
  timestamp: string;
  facultyId: string;
  mode: SimulationMode;
  sourceDocument?: string;
  auditTrail?: string;
  verifiedBy?: string;
}

// ── Sesión de aprendizaje en memoria ─────────────────────────────────────────
// Guarda temas tocados, respuestas previas y preguntas de examen ya usadas
// para no repetir y generar ida y vuelta real

interface SessionMemory {
  topicsDiscussed: string[];          // temas ya vistos
  lastQuestion?: string;              // última pregunta del bot
  examQuestionsUsed: number[];        // índices de preguntas de examen usadas
  userAnswersReceived: string[];      // resúmenes de lo que dijo el user
  turnCount: number;                  // número de turnos de la conversación
}

const sessionMemory: Record<string, SessionMemory> = {};

function getMemory(facultyId: string): SessionMemory {
  if (!sessionMemory[facultyId]) {
    sessionMemory[facultyId] = {
      topicsDiscussed: [],
      examQuestionsUsed: [],
      userAnswersReceived: [],
      turnCount: 0,
    };
  }
  return sessionMemory[facultyId];
}

function updateMemory(facultyId: string, userMsg: string, botResponse: string) {
  const mem = getMemory(facultyId);
  mem.turnCount++;
  // Guardar resumen breve del mensaje del usuario
  if (userMsg.length > 5) {
    mem.userAnswersReceived.push(userMsg.substring(0, 80));
    if (mem.userAnswersReceived.length > 20) mem.userAnswersReceived.shift();
  }
  // Extraer tema clave del bot (primera frase)
  const topicMatch = botResponse.match(/\*\*([^*]+)\*\*/);
  if (topicMatch) {
    const topic = topicMatch[1].toLowerCase();
    if (!mem.topicsDiscussed.includes(topic)) {
      mem.topicsDiscussed.push(topic);
    }
  }
}

// ── Detecta si el user está respondiendo a una pregunta del bot ──────────────
function isAnsweringQuestion(userMsg: string): boolean {
  const q = userMsg.toLowerCase();
  // Si el mensaje es largo (>40 chars) y no termina en ?, probablemente es una respuesta
  return userMsg.length > 40 && !q.endsWith('?');
}

// ── Genera feedback a una respuesta del usuario ──────────────────────────────
function generateFeedback(
  facultyId: string,
  mode: SimulationMode,
  userAnswer: string,
  mem: SessionMemory
): SimulationResponse | null {
  if (!isAnsweringQuestion(userAnswer)) return null;
  if (mem.turnCount < 2) return null; // Solo en el segundo turno en adelante

  const q = userAnswer.toLowerCase();
  const turn = mem.turnCount;

  // Feedback para modo examen
  if (mode === 'examen') {
    const hasKeyTerms = (terms: string[]) => terms.some(t => q.includes(t));

    let feedback = '';
    let score = 0;

    if (facultyId === 'ingenieria') {
      if (hasKeyTerms(['o(', 'complejidad', 'log n', 'n^2', 'lineal', 'constante'])) {
        score = 80 + Math.floor(Math.random() * 15);
        feedback = `✅ **Evaluación del Turno ${turn}:**\n\nTu respuesta demuestra comprensión de la notación de complejidad. **${score}/100 pts**\n\n**Puntos fuertes:**\n- Mencionaste términos técnicos correctos\n- La estructura de tu argumento es coherente\n\n**Para mejorar:**\n- Precisá más el caso promedio vs peor caso\n- Agrega ejemplos concretos de algoritmos para cada complejidad\n\n🔁 **Siguiente pregunta:** ¿Cuál es la diferencia entre un árbol AVL y un árbol de búsqueda binaria (BST) en términos de balance y complejidad de búsqueda?`;
      } else {
        feedback = `⚠️ **Evaluación:**\n\nTu respuesta necesita más desarrollo técnico. **${40 + Math.floor(Math.random() * 20)}/100 pts**\n\nTe faltó mencionar términos como: complejidad temporal, Big-O, o ejemplos de algoritmos.\n\n💡 **Pista:** La complejidad O(n²) es típica de algoritmos de ordenamiento por comparación ineficientes como Bubble Sort o Insertion Sort.\n\n🔁 **Reintentá:** Explicá qué significa que un algoritmo sea O(log n) y dale un ejemplo práctico.`;
      }
    } else if (facultyId === 'ciencias-juridicas') {
      if (hasKeyTerms(['contrato', 'art.', 'artículo', 'código', 'nulidad', 'cccn', 'civil'])) {
        score = 75 + Math.floor(Math.random() * 20);
        feedback = `✅ **Evaluación Jurídica — Turno ${turn}:**\n\n**${score}/100 pts** — Respuesta con fundamentación normativa.\n\n**Bien hecho:**\n- Citaste normativa aplicable\n- Encuadraste el hecho fáctico correctamente\n\n**Profundizá:**\n- La subsunción requiere identificar sujeto activo, pasivo, acción y resultado jurídico\n- Siempre citá el artículo exacto del CCCN\n\n🔁 **Nueva situación:** Un locatario no paga el alquiler hace 3 meses. ¿Qué acciones tiene el locador según el CCCN? ¿Cuáles son los plazos procesales?`;
      } else {
        feedback = `⚠️ **Evaluación:** Tu respuesta necesita mayor fundamento jurídico. **${35 + Math.floor(Math.random() * 25)}/100 pts**\n\n💡 En derecho, toda afirmación debe respaldarse en: ley, doctrina o jurisprudencia. ¿Podés identificar qué artículo del CCCN aplica al caso planteado?`;
      }
    } else if (facultyId === 'escuela-negocios') {
      if (hasKeyTerms(['van', 'tir', 'wacc', 'flujo', 'inversión', 'tasa', 'descuento', '%'])) {
        score = 78 + Math.floor(Math.random() * 18);
        feedback = `✅ **Evaluación Financiera — Turno ${turn}:**\n\n**${score}/100 pts** — Aplicaste correctamente conceptos de valoración.\n\n**Puntos positivos:**\n- Identificaste las variables clave (VAN/TIR/WACC)\n- La lógica de decisión es correcta\n\n**Para un 10:** Siempre calculá el Payback Period además del VAN para dar una visión completa al inversor.\n\n🔁 **Nuevo desafío:** Una empresa tiene un EBITDA de $500.000 y deudas de $1.200.000. ¿Cómo calculás el ratio Deuda/EBITDA y qué le indica al banco prestamista?`;
      } else {
        feedback = `⚠️ Tu respuesta requiere más uso de herramientas financieras cuantitativas. **${40 + Math.floor(Math.random() * 20)}/100 pts**\n\n💡 En finanzas corporativas, los argumentos deben respaldarse con números. Intentá plantear la fórmula del VAN para el caso propuesto.`;
      }
    } else if (facultyId === 'ciencias-salud') {
      if (hasKeyTerms(['diagnóstico', 'protocolo', 'ecg', 'troponina', 'tpa', 'presión', 'frecuencia', 'tratamiento'])) {
        score = 82 + Math.floor(Math.random() * 15);
        feedback = `✅ **Evaluación Clínica — Turno ${turn}:**\n\n**${score}/100 pts** — Razonamiento clínico estructurado.\n\n**Muy bien:**\n- Planteaste diagnósticos diferenciales coherentes\n- Solicitaste estudios pertinentes\n\n**A mejorar:**\n- Siempre ordenar por urgencia: primero estabilizar → luego diagnosticar\n- Recordá los criterios TIMI/GRACE para estratificar riesgo en SCA\n\n🔁 **Nuevo caso:** Paciente pediátrico, 8 años, con fiebre de 5 días, odinofagia y exudado amigdalino blanquecino. ¿Score de McIsaac? ¿Pido hisopado o trato empíricamente?`;
      } else {
        feedback = `⚠️ **Evaluación:** La respuesta necesita mayor rigor clínico. **${45 + Math.floor(Math.random() * 20)}/100 pts**\n\n💡 En la clínica médica el orden siempre es: A-B-C-D-E (vía aérea, respiración, circulación, déficit neurológico, exposición). Aplicalo al caso planteado antes de pedir estudios.`;
      }
    }

    if (feedback) {
      return {
        content: feedback,
        sourceDocument: `Rúbrica de Evaluación Institucional — ${facultyId}, UCASAL 2024`,
        auditTrail: `Retroalimentación automática — Turno ${turn}`
      };
    }
  }

  // Feedback para modo entrevista
  if (mode === 'entrevista' && userAnswer.length > 60) {
    const hasStar = q.includes('situación') || q.includes('resultado') || q.includes('acción') || q.includes('tarea') || userAnswer.length > 120;
    const starScore = hasStar ? 75 + Math.floor(Math.random() * 20) : 45 + Math.floor(Math.random() * 20);

    const nextQuestions: Record<string, string> = {
      ingenieria: '🔁 **Siguiente pregunta del panel:** ¿Cuál es tu stack tecnológico preferido y por qué lo elegirías para un proyecto de alto tráfico? ¿Cómo gestionás el versionado en equipo?',
      'ciencias-juridicas': '🔁 **Siguiente pregunta:** ¿Cómo manejás una situación donde tu criterio jurídico difiere del de un colega senior? ¿Qué proceso seguís para resolver el desacuerdo?',
      'escuela-negocios': '🔁 **Siguiente pregunta:** ¿Cuál es tu proceso para tomar una decisión de negocio cuando tenés datos incompletos y presión de tiempo?',
      'ciencias-salud': '🔁 **Siguiente pregunta del comité:** ¿Cómo manejás el error médico propio o de un colega? ¿Qué protocolo de comunicación aplicás con el paciente y la institución?'
    };

    return {
      content: `${hasStar ? '✅' : '⚠️'} **Feedback de Entrevista — Turno ${turn}:**\n\n**Puntuación: ${starScore}/100**\n\n${hasStar
        ? '**Bien aplicado el método STAR.** Tu respuesta tuvo contexto claro y resultado medible.'
        : '**Aplicá mejor el método STAR.** Contá la Situación específica, tu Tarea, la Acción que tomaste y el Resultado obtenido.'
        }\n\n**Tip profesional:** Los entrevistadores del NOA valoran candidatos que mencionan impacto en la región y disposición a trabajar en equipos multidisciplinarios.\n\n${nextQuestions[facultyId] || '🔁 **Siguiente pregunta:** ¿Dónde te ves profesionalmente en 3 años y cómo tu carrera en UCASAL te posiciona para eso?'}`,
      sourceDocument: 'Guía de Evaluación de Entrevistas — Secretaría de Extensión UCASAL',
      auditTrail: `Feedback de Entrevista — Turno ${turn}`
    };
  }

  return null;
}

// ── API pública: simulateAIResponse ──────────────────────────────────────────
export const simulateAIResponse = (
  facultyId: string,
  mode: SimulationMode,
  query: string,
  history: ChatMessage[] = []
): Promise<Omit<ChatMessage, 'id' | 'timestamp'>> => {
  return new Promise((resolve) => {
    // Delay humano: 700-1400ms
    const delay = 700 + Math.random() * 700;

    setTimeout(() => {
      const mem = getMemory(facultyId);

      // 1. Intentar generar feedback contextual si el user respondió algo
      const feedback = generateFeedback(facultyId, mode, query, mem);
      if (feedback) {
        updateMemory(facultyId, query, feedback.content);
        resolve({
          sender: 'ia',
          content: feedback.content,
          facultyId,
          mode,
          sourceDocument: feedback.sourceDocument,
          auditTrail: feedback.auditTrail,
          verifiedBy: 'IA Validada por UCASAL'
        });
        return;
      }

      // 2. Respuesta basada en la query + historial
      const result: SimulationResponse = getFacultyMockResponse(
        facultyId,
        mode,
        query,
        mem.topicsDiscussed,
        history
      );

      updateMemory(facultyId, query, result.content);

      resolve({
        sender: 'ia',
        content: result.content,
        facultyId,
        mode,
        sourceDocument: result.sourceDocument,
        auditTrail: result.auditTrail,
        verifiedBy: 'IA Validada por UCASAL'
      });
    }, delay);
  });
};

export const resetSessionMemory = (facultyId: string) => {
  delete sessionMemory[facultyId];
};
