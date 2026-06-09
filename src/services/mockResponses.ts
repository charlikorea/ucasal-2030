
export interface SimulationResponse {
  content: string;
  sourceDocument: string;
  auditTrail: string;
}

export type SimulationMode = 'tutoria' | 'examen' | 'entrevista' | 'asesor' | 'mentor';

// ─── UCASAL DATOS REALES ──────────────────────────────────────────────────────
// Fuente: ucasal.edu.ar (relevado junio 2026)
// 40.000 alumnos · 140 carreras · 30% becados · Campus Campo Castañares, Salta
// Portal alumnos: autogestion.ucasal.edu.ar
// Biblioteca digital: eLibro / ebiblio.ucasal.edu.ar
// Sede central: Campo Castañares s/n, Salta Capital (4400)
// Tel. informes: (0387) 426-8007

// ─── UTILIDADES DE MATCHING ───────────────────────────────────────────────────
const match = (q: string, ...keywords: string[]) =>
  keywords.some(kw => q.includes(kw));

// ═══════════════════════════════════════════════════════════════════════════════
// MODO TUTORÍA — respuestas académicas concretas
// ═══════════════════════════════════════════════════════════════════════════════
export function getTutoriaResponse(facultyId: string, q: string): SimulationResponse {

  // INGENIERÍA
  if (facultyId === 'ingenieria') {
    if (match(q, 'algoritmo', 'codigo', 'programacion', 'python', 'typescript', 'java', 'c++')) {
      return {
        content: `**Algoritmos y Programación — Ingeniería UCASAL**\n\nEn la cátedra de *Algoritmos y Estructuras de Datos* usamos la notación Big-O para medir eficiencia. Ejemplo práctico de búsqueda binaria en TypeScript:\n\n\`\`\`typescript\nfunction busquedaBinaria(arr: number[], target: number): number {\n  let izq = 0, der = arr.length - 1;\n  while (izq <= der) {\n    const mid = Math.floor((izq + der) / 2);\n    if (arr[mid] === target) return mid;\n    arr[mid] < target ? izq = mid + 1 : der = mid - 1;\n  }\n  return -1; // No encontrado\n}\n\`\`\`\n\n**Complejidad:** O(log n) tiempo · O(1) espacio\n\n¿Querés que practiquemos ordenamiento, grafos o recursión?`,
        sourceDocument: 'Programa Analítico — Algoritmos y Estructuras de Datos, Ingeniería UCASAL 2024',
        auditTrail: 'Argos IA — Tutoría de Programación'
      };
    }
    if (match(q, 'ia', 'inteligencia artificial', 'machine learning', 'red neuronal', 'deep learning')) {
      return {
        content: `**Inteligencia Artificial — Ingeniería UCASAL**\n\nLa materia IA del Plan 2022 cubre:\n\n1. **Regresión lineal/logística** → fundamento estadístico\n2. **Árboles de decisión y Random Forest** → clasificación\n3. **Redes Neuronales Artificiales (ANN)** → con TensorFlow/PyTorch\n4. **Modelos de Lenguaje (LLM)** → aplicaciones actuales\n\n**Pipeline básico para entrenar un modelo:**\n- Recolectar y limpiar datos (pandas, numpy)\n- Dividir en train/val/test (70-15-15%)\n- Seleccionar arquitectura y función de pérdida\n- Evaluar con métricas: accuracy, F1-score, AUC-ROC\n\n¿Querés profundizar en redes convolucionales para visión artificial o en NLP?`,
        sourceDocument: 'Plan de Estudios Ingeniería Informática — Asignatura: Inteligencia Artificial, UCASAL',
        auditTrail: 'Argos IA — Tutoría de IA y Ciencia de Datos'
      };
    }
    if (match(q, 'electronica', 'circuito', 'señal', 'fisica', 'mecanica', 'termodinamica')) {
      return {
        content: `**Física e Ingeniería — UCASAL**\n\nLos laboratorios de Ingeniería en el Campus Campo Castañares cuentan con equipamiento para:\n\n- **Circuitos eléctricos:** osciloscopios, generadores de señal, multímetros digitales\n- **Mecánica:** bancos de prueba para estática y dinámica\n- **Termodinámica:** calorímetros y equipos de transferencia de calor\n\n**Ley de Ohm (fundamento):** V = I · R\n**Teorema de Thévenin:** cualquier red lineal = fuente de tensión + resistencia en serie\n\n¿Sobre qué tema específico necesitás ejercicios o explicación teórica?`,
        sourceDocument: 'Guía de Laboratorios de Física e Ingeniería, UCASAL 2024',
        auditTrail: 'Argos IA — Tutoría de Ciencias Exactas'
      };
    }
    return {
      content: `**Tutoría de Ingeniería — Argos IA (UCASAL)**\n\nAnalicé tu consulta. Soy el agente especializado de la Facultad de Ingeniería.\n\nPuedo ayudarte con:\n- 💻 Programación (Python, TypeScript, C++, Java)\n- 🤖 Inteligencia Artificial y Machine Learning\n- ⚡ Circuitos eléctricos y electrónica\n- 📐 Matemáticas: cálculo, álgebra lineal, ecuaciones diferenciales\n- 🏗️ Ingeniería civil: estructuras, mecánica de suelos\n\n¿Cuál es el tema o materia específica que necesitás resolver?`,
      sourceDocument: 'Plan de Estudios Vigentes — Facultad de Ingeniería UCASAL 2024',
      auditTrail: 'Argos IA — Consulta General de Ingeniería'
    };
  }

  // CIENCIAS JURÍDICAS
  if (facultyId === 'ciencias-juridicas') {
    if (match(q, 'constitucion', 'derecho constitucional', 'supremacia', 'articulo 31', 'corte suprema')) {
      return {
        content: `**Derecho Constitucional — UCASAL**\n\n**Art. 31 CN — Supremacía Constitucional:**\n_"Esta Constitución, las leyes de la Nación que en su consecuencia se dicten por el Congreso y los tratados con las potencias extranjeras son la ley suprema de la Nación."_\n\n**Pirámide de Kelsen en Argentina:**\n1. Constitución Nacional + Tratados DDHH (Art. 75 inc. 22)\n2. Otros tratados internacionales\n3. Leyes nacionales\n4. Decretos del PEN\n5. Normativa provincial y municipal\n\n**Fallos clave de la CSJN:**\n- *Marbury v. Madison* (influencia anglosajona)\n- *Siri* (1957) — primer amparo argentino\n- *Sejean* (1986) — inconstitucionalidad de ley de matrimonio\n\n¿Querés practicar subsunción jurídica sobre un caso concreto?`,
        sourceDocument: 'Constitución Nacional Argentina, Art. 31 — Cátedra Derecho Constitucional UCASAL',
        auditTrail: 'Justicia IA — Tutoría de Derecho Público'
      };
    }
    if (match(q, 'civil', 'contrato', 'obligacion', 'responsabilidad', 'codigo civil')) {
      return {
        content: `**Derecho Civil y Comercial — UCASAL**\n\nEl Código Civil y Comercial (Ley 26.994, vigente desde 2015) unificó el régimen civil y mercantil.\n\n**Contratos — Elementos esenciales (Art. 957 y ss.):**\n- **Consentimiento:** oferta + aceptación\n- **Objeto:** lícito, posible, determinado\n- **Causa:** fin inmediato que motivó el acto\n\n**Responsabilidad Civil (Art. 1716):**\n> Toda persona tiene el deber de no dañar a otro. Si lo hace, debe reparar el daño causado.\n\n**Factores de atribución:**\n- Subjetivos: dolo y culpa\n- Objetivos: riesgo creado (automotores, actividades peligrosas)\n\n¿Querés analizar un caso concreto o practicar subsunción?`,
        sourceDocument: 'Código Civil y Comercial de la Nación, Ley 26.994 — Cátedra Derecho Privado UCASAL',
        auditTrail: 'Justicia IA — Tutoría de Derecho Privado'
      };
    }
    if (match(q, 'penal', 'delito', 'dolo', 'culpa', 'pena', 'codigo penal')) {
      return {
        content: `**Derecho Penal — UCASAL**\n\n**Estructura de la Teoría del Delito:**\n\n1. **Tipicidad:** el hecho encuadra en una norma penal (Art. 1 CP)\n2. **Antijuricidad:** no hay causas de justificación (legítima defensa, estado de necesidad)\n3. **Culpabilidad:** el autor pudo actuar de otro modo (imputabilidad, dolo/culpa)\n\n**Dolo vs. Culpa:**\n- **Dolo:** conocimiento y voluntad de realizar el tipo penal\n- **Culpa:** imprudencia, negligencia o impericia sin intención dañosa\n\n**Escala penal de delitos comunes:**\n- Homicidio simple: 8 a 25 años (Art. 79 CP)\n- Robo simple: 1 a 6 años (Art. 164 CP)\n- Estafa: 1 a 6 años (Art. 172 CP)\n\n¿Querés ejercitar con un caso práctico?`,
        sourceDocument: 'Código Penal de la Nación Argentina — Cátedra Derecho Penal UCASAL',
        auditTrail: 'Justicia IA — Tutoría de Derecho Penal'
      };
    }
    return {
      content: `**Justicia IA — Tutoría de Ciencias Jurídicas (UCASAL)**\n\nPuedo ayudarte con:\n- 📜 Derecho Constitucional (CN, CSJN, control de constitucionalidad)\n- ⚖️ Derecho Civil y Comercial (contratos, familia, sucesiones)\n- 🔒 Derecho Penal (teoría del delito, proceso penal)\n- 🏛️ Derecho Administrativo (acto administrativo, recursos)\n- 🌍 Derecho Internacional Público y Privado\n\nDescribime tu consulta o el caso que necesitás resolver.`,
      sourceDocument: 'Plan de Estudios — Facultad de Ciencias Jurídicas UCASAL 2024',
      auditTrail: 'Justicia IA — Consulta General de Derecho'
    };
  }

  // ESCUELA DE NEGOCIOS
  if (facultyId === 'escuela-negocios') {
    if (match(q, 'finanz', 'van', 'tir', 'flujo de caja', 'inversion', 'roi', 'presupuesto')) {
      return {
        content: `**Finanzas Corporativas — Escuela de Negocios UCASAL**\n\n**VAN (Valor Actual Neto):**\n\`VAN = Σ [FCt / (1+r)^t] - I0\`\n- Si VAN > 0 → proyecto viable\n- Si VAN < 0 → rechazar\n\n**TIR (Tasa Interna de Retorno):**\nEs la tasa que hace VAN = 0. Si TIR > WACC → proyecto viable.\n\n**Ejemplo práctico:**\n- Inversión inicial (I0): $100.000\n- Flujos: Año 1: $40.000 · Año 2: $50.000 · Año 3: $45.000\n- Tasa de descuento (r): 10%\n- VAN = 40.000/1.1 + 50.000/1.21 + 45.000/1.331 - 100.000 = **+$9.467** ✅\n\n¿Querés calcular el WACC o analizar escenarios de sensibilidad?`,
        sourceDocument: 'Finanzas Corporativas — Escuela de Negocios UCASAL, Plan 2024',
        auditTrail: 'Sinergia IA — Tutoría de Finanzas'
      };
    }
    if (match(q, 'marketing', 'mercado', 'cliente', 'ventas', 'estrategia', 'marca')) {
      return {
        content: `**Marketing Estratégico — Escuela de Negocios UCASAL**\n\n**Las 4P del Marketing Mix:**\n- **Producto:** diseño, calidad, ciclo de vida\n- **Precio:** penetración, descremado, psicológico\n- **Plaza (Distribución):** canales directos e indirectos\n- **Promoción:** publicidad, RRPP, marketing digital\n\n**Análisis FODA aplicado:**\n| | Interno | Externo |\n|---|---|---|\n| **Positivo** | Fortalezas | Oportunidades |\n| **Negativo** | Debilidades | Amenazas |\n\n**Segmentación de mercado:**\n- Geográfica (noroeste argentino, Salta)\n- Demográfica (18-35 años, universitarios)\n- Psicográfica (valores, estilo de vida)\n- Conductual (frecuencia de compra)\n\n¿Querés desarrollar un plan de marketing para un producto específico?`,
        sourceDocument: 'Marketing I y II — Escuela de Negocios UCASAL, Plan 2024',
        auditTrail: 'Sinergia IA — Tutoría de Marketing'
      };
    }
    return {
      content: `**Sinergia IA — Tutoría de Negocios (UCASAL)**\n\nPuedo ayudarte con:\n- 💰 Finanzas Corporativas (VAN, TIR, WACC, estados contables)\n- 📊 Marketing Estratégico (4P, segmentación, branding)\n- 🏢 Administración de Empresas (gestión, procesos, RRHH)\n- 📈 Economía (micro y macro, modelos econométricos)\n- 🚀 Emprendimiento e Innovación (canvas, pitch, inversión)\n\n¿Cuál es el tema o caso empresarial que querés resolver?`,
      sourceDocument: 'Plan de Estudios — Escuela de Negocios UCASAL 2024',
      auditTrail: 'Sinergia IA — Consulta General de Negocios'
    };
  }

  // CIENCIAS DE LA SALUD
  if (facultyId === 'ciencias-salud') {
    if (match(q, 'anatomia', 'fisiologia', 'organo', 'sistema', 'celula', 'tejido')) {
      return {
        content: `**Anatomía y Fisiología — Ciencias de la Salud UCASAL**\n\n**Sistemas del cuerpo humano:**\n\n| Sistema | Función principal | Órganos clave |\n|---|---|---|\n| Cardiovascular | Transporte O2/nutrientes | Corazón, arterias, venas |\n| Respiratorio | Intercambio gaseoso | Pulmones, alvéolos, diafragma |\n| Nervioso | Control y coordinación | Encéfalo, médula, nervios |\n| Endócrino | Regulación hormonal | Hipófisis, tiroides, páncreas |\n| Inmunológico | Defensa | Bazo, ganglios, linfocitos |\n\n**Fisiología cardiovascular — Ciclo cardíaco:**\n1. Sístole auricular → llenado ventricular\n2. Sístole ventricular → eyección de sangre (FC normal: 60-100 lpm)\n3. Diástole → relajación y llenado\n\n¿Querés profundizar en algún sistema específico?`,
        sourceDocument: 'Anatomía Humana I y Fisiología — Ciencias de la Salud UCASAL',
        auditTrail: 'Sana IA — Tutoría de Ciencias Básicas de la Salud'
      };
    }
    if (match(q, 'diagnostico', 'paciente', 'clinico', 'sintoma', 'enfermedad', 'patologia', 'tratamiento')) {
      return {
        content: `**Razonamiento Clínico — Ciencias de la Salud UCASAL**\n\n**Protocolo de abordaje clínico (método científico aplicado):**\n\n1. **Anamnesis:** motivo de consulta, historia actual, antecedentes personales y familiares\n2. **Examen Físico:** signos vitales (PA, FC, FR, Temp, SpO2), inspección, palpación, percusión, auscultación\n3. **Hipótesis diagnóstica:** diagnóstico diferencial ordenado por probabilidad\n4. **Métodos complementarios:** laboratorio (hemograma, bioquímica), imagen (RX, eco, TAC, RMN)\n5. **Diagnóstico definitivo y plan terapéutico**\n\n**Signos vitales normales en adulto:**\n- PA: 120/80 mmHg\n- FC: 60-100 lpm\n- FR: 12-20 rpm\n- Temperatura: 36-37.5°C\n- SpO2: ≥ 95%\n\n¿Querés analizar un caso clínico específico?`,
        sourceDocument: 'Semiología Médica — Cátedra de Ciencias de la Salud UCASAL',
        auditTrail: 'Sana IA — Tutoría de Semiología y Clínica'
      };
    }
    return {
      content: `**Sana IA — Tutoría de Ciencias de la Salud (UCASAL)**\n\nPuedo ayudarte con:\n- 🫀 Anatomía y Fisiología (sistemas, órganos, funciones)\n- 🩺 Semiología (anamnesis, examen físico, signos vitales)\n- 💊 Farmacología (mecanismo de acción, interacciones)\n- 🧬 Bioquímica y Microbiología\n- 🏥 Salud Pública y Epidemiología\n\n¿Cuál es el tema o caso clínico que necesitás resolver?`,
      sourceDocument: 'Plan de Estudios — Facultad de Ciencias de la Salud UCASAL 2024',
      auditTrail: 'Sana IA — Consulta General de Salud'
    };
  }

  // ARQUITECTURA
  if (facultyId === 'arquitectura') {
    if (match(q, 'estructura', 'carga', 'hormigon', 'acero', 'construccion', 'resistencia')) {
      return {
        content: `**Estructuras y Construcción — Arquitectura UCASAL**\n\n**Sistemas estructurales principales:**\n- **Hormigón armado:** alta compresión, necesita armadura para tracción (Norma CIRSOC 201)\n- **Acero:** alta resistencia a tracción y compresión, construcción rápida\n- **Madera:** material renovable, buena relación resistencia/peso\n- **Mampostería:** muros portantes, limitado a cargas compresivas\n\n**Cargas en una estructura:**\n| Tipo | Descripción | Ejemplo |\n|---|---|---|\n| Permanentes | No varían | Peso propio |\n| Variables | Cambian en el tiempo | Uso, viento |\n| Accidentales | Poco frecuentes | Sismo, explosión |\n\nSalta está en **Zona Sísmica 2** (INPRES-CIRSOC 103). ¿Querés calcular una viga o analizar una planta estructural?`,
        sourceDocument: 'Estructuras I y II — Facultad de Arquitectura UCASAL, CIRSOC 201',
        auditTrail: 'Arte IA — Tutoría de Estructuras'
      };
    }
    return {
      content: `**Arte IA — Tutoría de Arquitectura (UCASAL)**\n\nPuedo ayudarte con:\n- 🏗️ Estructuras (hormigón, acero, madera, normas CIRSOC)\n- 📐 Diseño Arquitectónico (composición, espacios, escala)\n- 🌆 Urbanismo (planificación, zonificación, ciudad)\n- 🌿 Sustentabilidad (bioclimática, eficiencia energética)\n- 🏛️ Historia de la Arquitectura\n\n¿Qué tema o proyecto necesitás resolver?`,
      sourceDocument: 'Plan de Estudios — Facultad de Arquitectura y Urbanismo UCASAL 2024',
      auditTrail: 'Arte IA — Consulta General de Arquitectura'
    };
  }

  // FALLBACK GENERAL con keywords universales
  if (match(q, 'examen', 'parcial', 'final', 'rendir', 'fecha')) {
    return {
      content: `**Calendario de Exámenes — UCASAL 2026**\n\nLos turnos de exámenes para 2026 son:\n\n| Turno | Meses aproximados |\n|---|---|\n| Febrero / Marzo | 9 feb — 6 mar |\n| Julio | 6 — 24 jul |\n| Diciembre / Enero | 30 nov — 13 feb |\n\n**Para inscribirte a un examen final:**\n1. Ingresá a **autogestion.ucasal.edu.ar**\n2. Sección: *Exámenes → Inscripción a Finales*\n3. El sistema cierra la inscripción **5 días hábiles antes** del turno\n\n¿Necesitás información sobre correlatividades o condiciones de regularidad?`,
      sourceDocument: 'Calendario Académico UCASAL 2026 — Secretaría Académica',
      auditTrail: 'Asistente Académico — Información de Exámenes'
    };
  }

  if (match(q, 'tramite', 'inscripcion', 'bedelía', 'bedelia', 'certificado', 'equivalencia', 'reincorporacion')) {
    return {
      content: `**Trámites Administrativos — UCASAL**\n\n**Portal de Autogestión:** autogestion.ucasal.edu.ar\n\n**Trámites disponibles online:**\n- 📋 Inscripción a cursadas y exámenes finales\n- 📄 Certificado de alumno regular\n- 🔄 Solicitud de equivalencias\n- 📊 Estado de cuenta / matrícula\n- 🎓 Trámite de diploma (egresados)\n\n**Bedelía presencial:**\n- Campus Campo Castañares, Salta Capital\n- Horario: Lunes a Viernes 8:00 — 20:00 hs\n- Tel: (0387) 426-8007\n\n**Documentación básica requerida:** DNI + constancia de inscripción + libre deuda de Tesorería\n\n¿Cuál es el trámite específico que necesitás gestionar?`,
      sourceDocument: 'Guía del Estudiante — Trámites y Bedelía UCASAL',
      auditTrail: 'Asistente Administrativo UCASAL'
    };
  }

  if (match(q, 'beca', 'descuento', 'aranceles', 'cuota', 'pago', 'financiamiento')) {
    return {
      content: `**Becas y Aranceles — UCASAL**\n\nUCASAL ofrece **30% de sus alumnos con algún tipo de beca o descuento**.\n\n**Tipos de becas disponibles:**\n- 🎓 **Beca de Honor:** para alumnos con promedio ≥ 8.0 sin aplazos\n- 💰 **Beca Socioeconómica:** según situación familiar (PROGRESAR compatible)\n- 👨‍👩‍👧 **Beca Familiar:** descuento por más de un familiar inscripto\n- 🏆 **Beca Deportiva:** para atletas de alto rendimiento\n- 🌎 **Beca UCASAL Internacional:** para movilidad estudiantil\n\n**Para solicitar tu beca:**\n1. Ingresá a ucasal.edu.ar → sección Becas\n2. Completá el formulario antes del **31 de marzo** (becas anuales)\n3. Presentá documentación en Tesorería del Campus\n\n¿Querés saber los requisitos de una beca en particular?`,
      sourceDocument: 'Reglamento de Becas — UCASAL, Secretaría Económica',
      auditTrail: 'Asistente de Becas y Aranceles UCASAL'
    };
  }

  if (match(q, 'biblioteca', 'libro', 'material', 'bibliografia', 'elibro', 'digital')) {
    return {
      content: `**Biblioteca y Recursos Académicos — UCASAL**\n\n**Biblioteca "San Francisco de Sales" — Campus:**\n- Ubicación: Edificio central, planta baja, Campo Castañares\n- Horario: Lunes a Viernes 8:00 — 21:00 hs / Sábados 9:00 — 13:00 hs\n- Catálogo online: biblioteca.ucasal.edu.ar\n\n**Biblioteca Digital (acceso 24/7):**\n- **eLibro:** más de 90.000 libros académicos digitales\n- Acceso en: elibro.net (con tu cuenta @ucasal.edu.ar)\n- **eBiblio Salta:** portal provincial complementario\n\n**Bases de datos disponibles:**\n- EBSCO Academic · SciELO · Dialnet · Redalyc\n\n¿Necesitás bibliografía de alguna materia específica? Dame el nombre de la cátedra y te oriento.`,
      sourceDocument: 'Guía de Servicios — Biblioteca San Francisco de Sales, UCASAL',
      auditTrail: 'Asistente de Biblioteca UCASAL'
    };
  }

  if (match(q, 'tesis', 'trabajo final', 'tif', 'investigacion', 'metodologia', 'apa', 'hipotesis')) {
    return {
      content: `**Tesis y Trabajo Final de Integración (TIF) — UCASAL**\n\n**Estructura obligatoria según Reglamento UCASAL:**\n\n1. **Portada** — título, autor, director, fecha\n2. **Resumen / Abstract** — máx. 250 palabras\n3. **Introducción** — problema, justificación, objetivos\n4. **Marco Teórico** — estado del arte, referencias\n5. **Diseño Metodológico** — tipo, muestra, instrumentos\n6. **Resultados y Análisis**\n7. **Conclusiones**\n8. **Referencias** — formato APA 7ma edición\n\n**Tipos de investigación:**\n- **Cualitativa:** entrevistas, observación, análisis documental\n- **Cuantitativa:** encuestas, estadísticas, experimentos\n- **Mixta:** combinación de ambas\n\n**Director de tesis:** se asigna por la Secretaría de Investigación de tu facultad.\n¿Querés revisar tu hipótesis o el planteamiento del problema?`,
      sourceDocument: 'Reglamento de Tesis y TIF — Secretaría de Investigación UCASAL',
      auditTrail: 'Asistente de Tesis y Metodología UCASAL'
    };
  }

  // Respuesta general informativa
  return {
    content: `**Asistente Académico UCASAL**\n\nSoy el agente de IA del Ecosistema Universitario UCASAL 2030. UCASAL cuenta con:\n\n- 🎓 **40.000 alumnos** activos\n- 📚 **140 carreras** de pregrado, grado y posgrado\n- 💰 **30% de alumnos con becas** o descuentos\n- 🌍 **UCASAL Internacional** — movilidad estudiantil\n- 📍 Campus: **Campo Castañares s/n, Salta Capital**\n- 🌐 Web: **ucasal.edu.ar**\n- 📞 Informes: **(0387) 426-8007**\n\nEscribime tu consulta específica sobre materias, trámites, becas, carreras, fechas de examen o cualquier tema académico.`,
    sourceDocument: 'Portal Oficial UCASAL — ucasal.edu.ar (relevado junio 2026)',
    auditTrail: 'Asistente General UCASAL 2030'
  };
}

// ═══════════════════════════════════════════════════════════════════════════════
// MODO EXAMEN — preguntas concretas por facultad
// ═══════════════════════════════════════════════════════════════════════════════
export function getExamenResponse(facultyId: string, _q: string): SimulationResponse {
  const byKeyword: Record<string, SimulationResponse> = {
    ingenieria: {
      content: '**[SIMULACIÓN DE EXAMEN — INGENIERÍA]**\n\n> *Contexto:* Examen oral de Algoritmos y Estructuras de Datos (2do año)\n\n**Pregunta 1 — Teórica (20 pts)**\nExplicá la diferencia entre **complejidad temporal** y **complejidad espacial**. Definí notación Big-O y ejemplificá con un algoritmo O(n²).\n\n**Pregunta 2 — Práctica (40 pts)**\nDado el array [3, 1, 4, 1, 5, 9, 2, 6], implementá en pseudocódigo o TypeScript el algoritmo **QuickSort**, indicando el pivot elegido y los subproblemas resultantes.\n\n**Pregunta 3 — Análisis (40 pts)**\nComparás dos implementaciones de un grafo: **lista de adyacencia** vs **matriz de adyacencia**. ¿Cuándo conviene usar cada una? Justificá con complejidad.\n\n*Tiempo: 60 minutos. Podés usar calculadora. Respondé por escrito y luego evaluaré con rúbrica oficial.*',
      sourceDocument: 'Rúbrica de Examen — Algoritmos y Estructuras de Datos, UCASAL 2024',
      auditTrail: 'Simulador de Exámenes — Ingeniería UCASAL'
    },
    'ciencias-juridicas': {
      content: `**[SIMULACIÓN DE EXAMEN — DERECHO]**\n\n> *Contexto:* Examen parcial de Derecho Civil II (Contratos)\n\n**Caso práctico (60 pts):**\nJuan vende su automóvil a Pedro mediante un boleto de compraventa firmado el 15/04/2026. Pedro paga el 50% y promete el resto en 30 días. Al día 28, Juan vende el mismo auto a Carlos, quien desconocía el contrato anterior. Pedro se entera y consulta a un abogado.\n\n- a) ¿Existe un contrato válido entre Juan y Pedro? Fundamentá.\n- b) ¿Puede Juan vender a Carlos? ¿Qué figura jurídica aplica?\n- c) ¿Qué acciones tiene Pedro? ¿Nulidad, daños y perjuicios, o resolución?\n- d) Citá los artículos del Código Civil y Comercial aplicables.\n\n**Pregunta teórica (40 pts):**\nDefiní los elementos esenciales del contrato según el CCCN y diferenciá contratos bilaterales de unilaterales.\n\n*Tiempo: 90 minutos. Podés usar el Código.*`,
      sourceDocument: 'Rúbrica de Examen — Derecho Civil II, Facultad de Ciencias Jurídicas UCASAL',
      auditTrail: 'Simulador de Exámenes — Ciencias Jurídicas UCASAL'
    },
    'escuela-negocios': {
      content: `**[SIMULACIÓN DE EXAMEN — ADMINISTRACIÓN / FINANZAS]**\n\n> *Contexto:* Examen final de Finanzas Corporativas\n\n**Problema (60 pts):**\nUna empresa evalúa un proyecto con los siguientes datos:\n- Inversión inicial: $500.000\n- Flujos netos: Año 1: $150.000 | Año 2: $200.000 | Año 3: $250.000 | Año 4: $180.000\n- Tasa de descuento (WACC): 12% anual\n\nCalculá:\na) El **VAN** del proyecto (¿conviene realizarlo?)\nb) La **TIR** aproximada (método de interpolación)\nc) El **Período de Recupero (Payback)** simple y descontado\n\n**Pregunta teórica (40 pts):**\nExplicá qué es el **WACC** y cómo se calcula. ¿Por qué es fundamental para la evaluación de proyectos?\n\n*Tiempo: 80 minutos. Podés usar calculadora científica.*`,
      sourceDocument: 'Rúbrica de Examen — Finanzas Corporativas, Escuela de Negocios UCASAL',
      auditTrail: 'Simulador de Exámenes — Escuela de Negocios UCASAL'
    },
    'ciencias-salud': {
      content: `**[SIMULACIÓN DE EXAMEN — CIENCIAS DE LA SALUD]**\n\n> *Contexto:* Examen de Semiología y Diagnóstico\n\n**Caso clínico (60 pts):**\nPaciente masculino, 58 años, con antecedentes de HTA y diabetes tipo 2. Consulta por dolor precordial opresivo de 2 horas de evolución, irradiado a brazo izquierdo, con diaforesis y náuseas. TA: 160/95 mmHg. FC: 110 lpm. SpO2: 93%.\n\n- a) ¿Cuál es tu diagnóstico presuntivo y diagnóstico diferencial?\n- b) ¿Qué estudios solicitás de inmediato y por qué?\n- c) Describí el protocolo de tratamiento inicial según guías AHA/ESC\n- d) ¿Cuáles son los criterios de hospitalización?\n\n**Pregunta teórica (40 pts):**\nExplicá la fisiopatología del Síndrome Coronario Agudo (SCA) y clasificá los tipos según el ECG y biomarcadores.\n\n*Tiempo: 90 minutos. Podés usar formulario de valores normales.*`,
      sourceDocument: 'Rúbrica de Examen — Semiología y Clínica, Ciencias de la Salud UCASAL',
      auditTrail: 'Simulador de Exámenes — Ciencias de la Salud UCASAL'
    }
  };

  if (byKeyword[facultyId]) return byKeyword[facultyId];

  return {
    content: `**[SIMULACIÓN DE EXAMEN — UCASAL]**\n\n> *Facultad:* ${facultyId.replace(/-/g, ' ').toUpperCase()}\n\n**Pregunta 1 (35 pts):** Describí los fundamentos teóricos centrales de tu área de estudio y su aplicación práctica en el contexto profesional actual del NOA.\n\n**Pregunta 2 (35 pts):** Presentá un caso práctico real o hipotético de tu disciplina y aplicá los métodos académicos que estudiaste para resolverlo.\n\n**Pregunta 3 (30 pts):** ¿Cuál es el marco normativo o regulatorio vigente en tu área? Citá al menos 3 fuentes clave (leyes, normas o autores de referencia).\n\n*Tiempo: 60 minutos.*`,
    sourceDocument: 'Reglamento General de Evaluaciones — UCASAL 2024',
    auditTrail: 'Simulador de Exámenes — UCASAL 2030'
  };
}

// ═══════════════════════════════════════════════════════════════════════════════
// MODO ENTREVISTA LABORAL
// ═══════════════════════════════════════════════════════════════════════════════
export function getEntrevistaResponse(facultyId: string, _q: string): SimulationResponse {
  const byFaculty: Record<string, SimulationResponse> = {
    ingenieria: {
      content: `**[SIMULACIÓN DE ENTREVISTA LABORAL — TECNOLOGÍA/INGENIERÍA]**\n\n*Empresa:* Startup de software regional con base en Salta\n*Puesto:* Desarrollador Backend Junior\n\n---\n\nBienvenido/a. Te haré 3 preguntas para conocerte mejor:\n\n**1.** Contame un proyecto técnico que hayas desarrollado en la carrera (en equipo o individual). ¿Cuál fue tu rol y qué tecnologías usaste?\n\n**2.** Tenemos una API REST que empieza a dar errores de timeout bajo alta concurrencia. ¿Cómo diagnosticarías el problema? ¿Qué herramientas y estrategias aplicarías?\n\n**3.** ¿Cuál es tu experiencia con Git/GitHub? ¿Sabés trabajar con ramas (branching strategies) y pull requests en equipo?\n\n*Consejo:* Usá el método **STAR** (Situación → Tarea → Acción → Resultado) para cada respuesta. Cuando termines de responder, te doy feedback.`,
      sourceDocument: 'Guía de Inserción Laboral — Ingeniería UCASAL · Secretaría de Extensión 2026',
      auditTrail: 'Simulador de Entrevistas — Perfil Tecnológico'
    },
    'ciencias-juridicas': {
      content: `**[SIMULACIÓN DE ENTREVISTA LABORAL — ESTUDIO JURÍDICO]**\n\n*Empleador:* Estudio Jurídico especializado en Derecho Civil y Comercial, Salta\n*Puesto:* Asistente legal / Abogado Junior\n\n---\n\nBuenas tardes. Pasemos a las preguntas:\n\n**1.** ¿Cuál es tu experiencia en redacción de contratos y escritos judiciales? ¿Qué tipo de expedientes has analizado durante la carrera?\n\n**2.** Un cliente llega con una deuda de $2.000.000 de un proveedor que ya está en quiebra. ¿Qué pasos le recomendarías para verificar su acreencia y participar en el proceso concursal?\n\n**3.** ¿Cómo organizás tu carga de trabajo cuando tenés múltiples vencimientos procesales simultáneos? ¿Qué herramientas usás?\n\n*Recordá usar lenguaje técnico-jurídico y citar normativa cuando sea pertinente.*`,
      sourceDocument: 'Guía de Práctica Profesional — Ciencias Jurídicas UCASAL · Secretaría de Extensión',
      auditTrail: 'Simulador de Entrevistas — Perfil Jurídico'
    },
    'escuela-negocios': {
      content: `**[SIMULACIÓN DE ENTREVISTA LABORAL — EMPRESA / CONSULTORÍA]**\n\n*Empresa:* Consultora de Negocios regional con operaciones en NOA\n*Puesto:* Analista de Negocios Junior\n\n---\n\nBienvenido/a al proceso de selección:\n\n**1.** Describí una situación académica donde tuviste que analizar datos y tomar una decisión basada en ellos. ¿Qué herramientas usaste (Excel, Power BI, Python)?\n\n**2.** Nuestro cliente tiene un producto con ventas estancadas en Salta hace 6 meses. ¿Qué análisis harías primero para diagnosticar el problema y qué propuesta de mejora presentarías?\n\n**3.** ¿Tenés experiencia presentando proyectos o informes ante directivos? ¿Cómo manejás preguntas difíciles en una presentación?\n\n*Recordá estructurar tus respuestas con datos y resultados concretos.*`,
      sourceDocument: 'Guía de Inserción Laboral — Escuela de Negocios UCASAL 2026',
      auditTrail: 'Simulador de Entrevistas — Perfil de Negocios'
    },
    'ciencias-salud': {
      content: `**[SIMULACIÓN DE ENTREVISTA — RESIDENCIA / CLÍNICA]**\n\n*Institución:* Hospital Público Salta / Clínica Privada\n*Puesto:* Médico Residente / Profesional de la Salud\n\n---\n\nIniciamos el proceso:\n\n**1.** Describí cómo manejaste una situación de urgencia o presión alta durante tus prácticas hospitalarias o en la carrera. ¿Qué aprendiste?\n\n**2.** Ingresa una paciente mujer de 35 años con dolor abdominal agudo en fosa ilíaca derecha, fiebre de 38.5°C y leucocitosis. ¿Cuál es tu diagnóstico diferencial y pasos inmediatos?\n\n**3.** El trabajo en equipo multidisciplinario es clave en salud. Contame una experiencia donde coordinaste con otros profesionales (enfermería, diagnóstico por imágenes, farmacia).\n\n*Usá terminología clínica correcta y fundamentá tus respuestas en evidencia científica.*`,
      sourceDocument: 'Guía de Práctica Clínica y Residencias — Ciencias de la Salud UCASAL',
      auditTrail: 'Simulador de Entrevistas — Perfil Clínico/Sanitario'
    }
  };

  if (byFaculty[facultyId]) return byFaculty[facultyId];

  return {
    content: `**[SIMULACIÓN DE ENTREVISTA LABORAL — UCASAL]**\n\nBienvenido/a al simulacro. Empecemos:\n\n**1.** Contame sobre vos: ¿qué te motivó a elegir tu carrera y cuál es tu objetivo profesional en los próximos 2 años?\n\n**2.** Describí un trabajo grupal difícil que hayas tenido que completar. ¿Cuál fue tu rol y cómo resolviste los conflictos del equipo?\n\n**3.** ¿Qué habilidades técnicas y blandas creés que te diferencian como candidato?\n\n*Aplicá el método STAR en cada respuesta. Cuando termines, te daré feedback detallado.*`,
    sourceDocument: 'Guía de Inserción Laboral — Secretaría de Extensión UCASAL 2026',
    auditTrail: 'Simulador de Entrevistas — UCASAL 2030'
  };
}

// ═══════════════════════════════════════════════════════════════════════════════
// MODO ASESOR — gestión académica, reglamentos, trámites
// ═══════════════════════════════════════════════════════════════════════════════
export function getAsesorResponse(q: string, _facultyId: string): SimulationResponse {
  if (match(q, 'correlativ', 'materias', 'regularidad', 'inscripcion', 'cursada', 'plan')) {
    return {
      content: `**Asesor Académico — Correlatividades y Plan de Estudios (UCASAL)**\n\n**Regla general de correlatividades (Ord. N° 05/2019):**\n- Para **inscribirte a cursar** una materia: debés tener aprobada (nota ≥ 4) o regularizada (asistencia ≥ 75%) la correlativa anterior.\n- Para **rendir final** de una materia: debés tener aprobado el final de la correlativa.\n\n**Condición de alumno regular:**\n- Aprobadas ≥ 75% de las materias del año anterior antes del 31 de marzo\n- Matrícula paga y datos actualizados en el sistema\n\n**Para verificar TU plan y correlatividades:**\n1. Ingresá a **autogestion.ucasal.edu.ar**\n2. Sección: *Mi Carrera → Plan de Estudios*\n3. Podés ver qué materias tenés pendientes y sus correlativas\n\n¿Querés que analicemos tu situación curricular paso a paso?`,
      sourceDocument: 'Ordenanza N° 05/2019 — Reglamento de Correlatividades y Regularidad, UCASAL',
      auditTrail: 'Asesor Académico — Gestión Curricular UCASAL'
    };
  }

  if (match(q, 'calendario', 'fecha', 'inscripcion', 'turno', 'diciembre', 'julio', 'febrero')) {
    return {
      content: `**Calendario Académico UCASAL 2026**\n\n**Inicio de cursadas:**\n- 1er cuatrimestre: marzo 2026\n- 2do cuatrimestre: agosto 2026\n\n**Turnos de Exámenes Finales:**\n\n| Turno | Período |\n|---|---|\n| Febrero / Marzo | 9 feb — 6 mar 2026 |\n| Julio | 6 — 24 jul 2026 |\n| Diciembre / Enero | 30 nov 2026 — 13 feb 2027 |\n\n**Inscripción a finales:** hasta **5 días hábiles antes** del examen, vía autogestion.ucasal.edu.ar\n\n**Períodos de receso:**\n- Invierno: julio (2 semanas)\n- Verano: diciembre — febrero\n\n¿Necesitás información sobre fechas de parciales o la semana de exámenes de tu facultad?`,
      sourceDocument: 'Calendario Académico Oficial UCASAL 2026 — Secretaría Académica',
      auditTrail: 'Asesor Académico — Calendario y Fechas'
    };
  }

  if (match(q, 'pasantia', 'practicas', 'extension', 'voluntariado', 'laboral')) {
    return {
      content: `**Pasantías y Extensión Universitaria — UCASAL**\n\n**Secretaría de Extensión Universitaria:**\n- Gestiona convenios con más de 200 empresas e instituciones del NOA\n- Pasantías curriculares (requisito de algunas carreras) y extracurriculares\n\n**Para acceder a pasantías:**\n1. Consultá el **tablón de avisos** en autogestion.ucasal.edu.ar\n2. Presentate en la Secretaría de Extensión (Campus, Ed. Rectorado, PB)\n3. Requisito mínimo: tener aprobado el 50% de la carrera\n\n**Programas vigentes:**\n- 🌍 **UCASAL Internacional** — movilidad a universidades de España, Brasil, México\n- 🤝 **Voluntariado Universitario** — proyectos sociales en Salta y NOA\n- 💼 **Bolsa de Trabajo UCASAL** — para egresados y estudiantes avanzados\n\n¿Te interesa una pasantía específica o la movilidad internacional?`,
      sourceDocument: 'Secretaría de Extensión — UCASAL 2026, Reglamento de Pasantías',
      auditTrail: 'Asesor Académico — Extensión y Pasantías'
    };
  }

  return {
    content: `**Asesor Académico — UCASAL 2030**\n\nSoy tu asistente para gestión académica y administrativa. Puedo informarte sobre:\n\n- 📋 **Inscripción a materias y finales** (autogestion.ucasal.edu.ar)\n- 🗓️ **Calendario académico 2026** (turnos y fechas clave)\n- 📜 **Correlatividades y regularidad** (reglamentos por carrera)\n- 🔄 **Trámites:** equivalencias, reincorporaciones, certificados\n- 💰 **Becas y aranceles** (30% de alumnos con beneficios)\n- 🌍 **Movilidad internacional y pasantías**\n\n**Contacto Bedelía:** Campo Castañares · (0387) 426-8007 · L-V 8-20 hs\n\n¿Cuál es tu consulta específica?`,
    sourceDocument: 'Portal Oficial UCASAL — ucasal.edu.ar',
    auditTrail: 'Asesor Académico General — UCASAL 2030'
  };
}

// ═══════════════════════════════════════════════════════════════════════════════
// MODO MENTOR — orientación profesional
// ═══════════════════════════════════════════════════════════════════════════════
export function getMentorResponse(facultyId: string, _q: string): SimulationResponse {
  const byFaculty: Record<string, string> = {
    ingenieria: `**Mentor Profesional — Ingeniería/Tecnología (UCASAL)**\n\n**Demanda del mercado NOA y Argentina 2026:**\n- 🔥 **Alta demanda:** Desarrollo de software (Python, TypeScript, Kotlin), Ciberseguridad, Cloud (AWS/GCP), Data Science, IA aplicada\n- 📈 **Crecimiento:** Ingeniería de datos, DevOps/MLOps, IoT industrial\n- 💡 **Salta específico:** Proyectos mineros tech, agro-tech, FinTech regional\n\n**Tu hoja de ruta recomendada:**\n1. **Certificaciones cortas:** AWS Certified Cloud Practitioner, Google Data Analytics\n2. **Portfolio en GitHub:** mínimo 3 proyectos documentados\n3. **Soft skills:** comunicación técnica, trabajo ágil (Scrum/Kanban)\n4. **Red de contactos:** LinkedIn activo + eventos de tecnología en Salta\n\n**Primeros empleos recomendados:** pasantías en startups locales, freelance en plataformas internacionales, contribuir a proyectos open source.\n\n¿Querés que armemos juntos tu plan de desarrollo profesional?`,
    'ciencias-juridicas': `**Mentor Profesional — Derecho (UCASAL)**\n\n**Mercado laboral jurídico en Salta/NOA 2026:**\n- 🔥 **Alta demanda:** Derecho laboral (conflictos, convenios colectivos), Derecho minero/ambiental (boom minero del NOA), Derecho digital y compliance\n- 📈 **Crecimiento:** Mediación y resolución alternativa de conflictos (RAC), Derecho tributario, Legal tech\n\n**Tu hoja de ruta recomendada:**\n1. **Especialización de posgrado:** Maestría en Derecho Empresarial o Ambiental (UCASAL ofrece ambas)\n2. **Certificación en mediación:** Habilitación oficial como Mediador/a\n3. **Práctica temprana:** Consultorios jurídicos gratuitos de UCASAL (Extensión)\n4. **Red profesional:** Colegio de Abogados de Salta + eventos de networking\n\n¿Querés orientación sobre posgrados disponibles en UCASAL?`,
    'escuela-negocios': `**Mentor Profesional — Negocios (UCASAL)**\n\n**Mercado laboral de gestión y negocios en NOA 2026:**\n- 🔥 **Alta demanda:** Analistas financieros, Especialistas en marketing digital, Consultores de PYMES\n- 📈 **Crecimiento:** Emprendimiento e innovación (ecosistema Salta Startup), E-commerce regional, Gestión de proyectos (PMI/Scrum)\n\n**Tu hoja de ruta recomendada:**\n1. **Certificaciones:** Google Analytics, Meta Ads, Project Management Professional (PMP)\n2. **Excel y Power BI:** esenciales en cualquier empresa\n3. **Posgrado:** MBA en UCASAL (disponible modalidad virtual) o especialización en finanzas\n4. **Emprendimiento:** Programa de Incubación UCASAL X para proyectos propios\n\n¿Querés orientarte hacia finanzas corporativas, marketing o emprendimiento?`,
    'ciencias-salud': `**Mentor Profesional — Salud (UCASAL)**\n\n**Mercado laboral de salud en Salta/NOA 2026:**\n- 🔥 **Alta demanda:** Medicina general y especializada (déficit crítico en NOA), Enfermería profesional, Kinesiología, Nutrición\n- 📈 **Crecimiento:** Telemedicina, Salud mental (psicología clínica), Gestión hospitalaria\n\n**Tu hoja de ruta recomendada:**\n1. **Residencia hospitalaria:** convocatorias anuales del Ministerio de Salud de Salta (febrero)\n2. **Especialidades con alta demanda local:** Clínica médica, Pediatría, Guardia de emergencias\n3. **Posgrado en UCASAL:** Maestría en Salud Pública, Especialización en Gestión de Servicios de Salud\n4. **Idioma:** Inglés técnico-médico para publicaciones científicas y congresos\n\n¿Querés orientarte hacia la práctica clínica, la investigación o la gestión sanitaria?`
  };

  const content = byFaculty[facultyId] || `**Mentor Profesional — UCASAL 2030**\n\nTu perfil universitario tiene alta valoración en el mercado del NOA. Te recomiendo:\n\n1. **Especializarte** en el área con mayor demanda regional\n2. **Desarrollar habilidades digitales** (independientemente de tu carrera)\n3. **Construir tu red de contactos** desde el campus\n4. **Explorar posgrados UCASAL** para diferenciarte\n5. **Participar en UCASAL Internacional** para ganar experiencia global\n\n¿Querés que analicemos tu perfil y las oportunidades específicas de tu carrera?`;

  return {
    content,
    sourceDocument: 'Secretaría de Extensión y Vinculación Profesional — UCASAL 2026',
    auditTrail: 'Mentor Profesional — UCASAL 2030'
  };
}
export function getFacultyMockResponse(
  facultyId: string,
  mode: SimulationMode,
  query: string,
  _topicsDiscussed: string[] = [],
  _history: any[] = []
): SimulationResponse {
  switch (mode) {
    case 'tutoria':
      return getTutoriaResponse(facultyId, query);

    case 'examen':
      return getExamenResponse(facultyId, query);

    case 'entrevista':
      return getEntrevistaResponse(facultyId, query);

    case 'asesor':
      return getAsesorResponse(query, facultyId);

    case 'mentor':
      return getMentorResponse(facultyId, query);

    default:
      return getTutoriaResponse(facultyId, query);
  }
}