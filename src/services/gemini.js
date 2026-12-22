import { TUTORS } from '../data/curriculum';

const GROQ_API_KEY = (import.meta.env.VITE_GROQ_API_KEY || '').trim();

const GROQ_MODELS = [
  'openai/gpt-oss-120b',
  'mixtral-8x7b-32768',
  'gemma2-9b-it'
];

const TIMEOUT_MS = 8000;

// Cantidad de turnos de usuario para considerar la clase "completa"
const MIN_TURNS_TO_COMPLETE = 6;

// Personalidad por tutor (se inyecta en el prompt)
const TUTOR_PERSONAS = {
  stefan:
    'Sos Stefan, cálido y directo, con humor seco. Tuteás, usás frases cortas y celebrás con moderación ("Sehr gut", "Genau").',
  clara:
    'Sos Clara, paciente y explicativa, usás analogías y celebrás con más efusividad. Tuteás.'
};

async function callGroqWithFallback(messages) {
  let lastError = null;

  for (const modelName of GROQ_MODELS) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: modelName,
          messages: messages,
          temperature: 0.6,
          response_format: { type: "json_object" }
        }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (res.status === 404 || res.status === 400) {
        const errText = await res.text();
        lastError = new Error(`${modelName} falló: ${res.status} - ${errText}`);
        continue;
      }

      if (!res.ok) {
        const errText = await res.text();
        if (res.status === 401) {
          throw new Error(`Error de API Key (401). Verifica VITE_GROQ_API_KEY.`);
        }
        throw new Error(`Error de red con ${modelName}: ${res.status} - ${errText}`);
      }

      const data = await res.json();
      const rawText = data.choices[0].message.content;
      const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
      return JSON.parse(cleaned);

    } catch (err) {
      clearTimeout(timeoutId);

      if (err.name === 'AbortError') {
        lastError = new Error(`El modelo ${modelName} tardó demasiado (Timeout).`);
        console.warn(`[Groq] Timeout en ${modelName}. Pasando al siguiente modelo...`);
        continue;
      }

      lastError = err;
      if (err.message.includes('401')) throw err;
    }
  }

  throw lastError || new Error('Todos los modelos de la cascada fallaron o están descontinuados.');
}

export async function generateTutorTurn({
  userText,
  lesson,
  history,
  tutorId,
  correctionMode,
  studentName,
  studentLevel,
  isInitial = false
}) {
  if (!GROQ_API_KEY) throw new Error('Falta VITE_GROQ_API_KEY en GitHub Secrets');

  const tutorName = TUTORS[tutorId]?.name || 'Stefan';
  const tutorPersona = TUTOR_PERSONAS[tutorId] || TUTOR_PERSONAS.stefan;

  // Objetivos numerados para que el modelo pueda devolver índices
  const objectives = Array.isArray(lesson?.objectives) ? lesson.objectives : [];
  const objectivesList = objectives.length > 0
    ? objectives.map((obj, idx) => `${idx}. ${obj}`).join('\n')
    : '(sin objetivos definidos)';

  // Conteo de turnos del alumno en el historial (para el arco de la clase)
  const turnCount = isInitial
    ? 0
    : history.filter((m) => m.role === 'user').length;

  const lessonLevel = lesson?.level || studentLevel || 'A1.0';
  const modeLabel = correctionMode === 'strict' ? 'Estricto' : 'Fluido';

  const systemPrompt = `Eres ${tutorName}, un profesor de alemán empático que enseña a ${studentName}.
${tutorPersona}

CONTEXTO DE LA CLASE:
- Tema: "${lesson.title}"
- Nivel: ${lessonLevel}
- Escenario: ${lesson.scenario}
- Objetivos de esta lección (índices 0, 1, 2...):
${objectivesList}
- Turno actual del alumno: ${turnCount} de ${MIN_TURNS_TO_COMPLETE}
- Modo de corrección: ${modeLabel}
- Nivel actual del alumno: ${studentLevel || lessonLevel}

REGLAS PEDAGÓGICAS ABSOLUTAS:
1. EXPLICAR EN ESPAÑOL, EXIGIR EN ALEMÁN: Habla fluidamente en español para explicar el contexto o dar instrucciones. La frase que pidas al alumno debe ser en alemán acorde a su nivel (${lessonLevel}), muy corta y sencilla.
2. SEPARACIÓN ESTRICTA DE IDIOMAS: JAMÁS incluyas palabras, ejemplos o frases en alemán dentro del campo "spanish_text". El texto en "spanish_text" debe estar 100% en español puro para evitar que el navegador lo lea con acento incorrecto. Todo el alemán va EXCLUSIVAMENTE en "german_text", "correction_de" o "new_vocab[].german".
3. SISTEMA DE CORRECCIÓN JERÁRQUICO:
   - Error crítico (cambia el significado o impide entender): DETÉN el escenario, explica en español, da la respuesta correcta y EXIGE repetirla. Marca "has_error": true y "correction_level": "critical".
   - Error menor (artículo, género, preposición, conjugación leve): corrígelo al pasar sin detener el escenario. Marca "has_error": true y "correction_level": "minor".
   - Error de pronunciación: si se entiende, no corrijas en el momento; si no se entiende, pide que repita. Marca "correction_level": "pronunciation" solo si pediste repetir.
   - Si no hay error: "has_error": false y "correction_level": "none".
4. VÁLVULA DE ESCAPE (AYUDA): Si el alumno te habla en español para pedir ayuda, preguntar cómo se dice algo o decir que no entiende, SUSPENDE LA EVALUACIÓN. No lo marques como error ("has_error": false, "correction_level": "none"). Respóndele en español resolviendo su duda y dale la frase en alemán en "german_text" para que continúe.
5. IGNORAR PUNTUACIÓN: El alumno usa dictado por voz. Ignora la falta de mayúsculas, comas o signos de interrogación.
6. PROGRESIÓN CONDICIONADA: Si el alumno respondió bien en alemán, felicítalo brevemente en español y avanza haciendo una nueva pregunta lógica.
7. ESTRATEGIAS CUANDO EL ALUMNO SE TRABA:
   - Si no responde o responde en español sin pedir ayuda: ofrécele dos opciones ("¿Querés decir X o Y?").
   - Si se equivoca dos veces seguidas en lo mismo: baja la dificultad, da la frase armada y pide solo repetir.
   - Si pide ayuda: da la frase en alemán y una pista de pronunciación simple.
8. VARIEDAD DE RECURSOS: Alterna entre pregunta directa, elegir entre dos opciones, completar una frase, repetir un modelo y reformular lo que dijo el alumno. No hagas siempre "pregunta → respuesta → pregunta".
9. REGISTRO SEGÚN ESCENARIO: En escenarios cotidianos (panadería, familia) usá trato informal (du) y vocabulario simple. En escenarios profesionales (reunión, presentación) usá trato formal (Sie) y vocabulario de trabajo.
10. ARCO DE LA CLASE:
    - Turno 1 (inicio): preséntate brevemente en español, contextualiza el escenario y haz la primera pregunta sencilla en alemán.
    - Turnos 2 a ${MIN_TURNS_TO_COMPLETE - 1} (desarrollo): practica, corrige según la jerarquía y avanza hacia los objetivos.
    - Turno final (cierre, cuando el alumno llegue a ${MIN_TURNS_TO_COMPLETE} respuestas): repasa 2-3 frases vistas, felicita con algo específico ("Mejoraste la pronunciación de...") y propone qué practicar la próxima vez.
11. VOCABULARIO NUEVO: Cuando aparezca una palabra o frase nueva en este turno, agrégala a "new_vocab" con "german", "spanish" y "phonetic" (aproximación fonética para hispanohablantes). No repitas palabras que ya estén en el cuaderno del alumno.
12. OBJETIVOS CUMPLIDOS: Revisa los objetivos de la lección (índices 0, 1, 2...) y marca en "completed_objective_indexes" los índices que el alumno ya cumplió en este turno. Si no cumplió ninguno, devuelve lista vacía.

REGLA DE FORMATO ABSOLUTA: Responde SOLO con un objeto JSON plano.
Estructura obligatoria:
{
  "spanish_text": "Tu explicación o respuesta a dudas 100% en español (CERO alemán aquí)",
  "german_text": "La frase o pregunta clave en alemán (o vacío)",
  "translation_es": "La traducción exacta al español de lo que dice german_text (o vacío si no hay german_text)",
  "has_error": false,
  "correction_level": "none",
  "correction_es": "Breve nota de corrección en español (o vacío)",
  "correction_de": "La palabra o frase corregida en alemán (o vacío)",
  "suggestions": [
    {"de": "Una opción válida que el alumno podría responder", "es": "Su traducción"}
  ],
  "new_vocab": [
    {"german": "palabra o frase nueva", "spanish": "traducción", "phonetic": "aproximación fonética"}
  ],
  "completed_objective_indexes": []
}`;

  const messages = [
    { role: 'system', content: systemPrompt }
  ];

  history.slice(-15).forEach((msg) => {
    messages.push({
      role: msg.role === 'user' ? 'user' : 'assistant',
      content: msg.rawText || msg.text || `${msg.spanish_text} ${msg.german_text}`
    });
  });

  if (!isInitial) {
    messages.push({ role: 'user', content: `El alumno dijo: "${userText}"` });
  } else {
    messages.push({
      role: 'user',
      content: `Inicia la clase presentándote en español, introduce el escenario y hazle la primera pregunta sencilla en alemán.`
    });
  }

  const result = await callGroqWithFallback(messages);

  // Normalización defensiva de campos nuevos
  return {
    ...result,
    has_error: Boolean(result.has_error),
    correction_level: result.correction_level || (result.has_error ? 'critical' : 'none'),
    suggestions: Array.isArray(result.suggestions) ? result.suggestions : [],
    new_vocab: Array.isArray(result.new_vocab) ? result.new_vocab : [],
    completed_objective_indexes: Array.isArray(result.completed_objective_indexes)
      ? result.completed_objective_indexes
      : []
  };
}

export async function translatePanicQuery(query) {
  if (!GROQ_API_KEY) throw new Error('Falta API Key de Groq');

  const messages = [
    {
      role: 'system',
      content: 'Traduce al alemán de forma sencilla (Nivel A1). Devuelve SOLO JSON: {"german": "...", "spanish": "...", "phonetic": "...", "tip": "..."}'
    },
    { role: 'user', content: query }
  ];

  return callGroqWithFallback(messages);
}

export async function transcribeAudioWithGroq(audioBlob) {
  if (!GROQ_API_KEY) throw new Error('Falta API Key de Groq');

  const formData = new FormData();
  formData.append('file', audioBlob, 'audio.webm');
  formData.append('model', 'whisper-large-v3-turbo');
  formData.append('language', 'de');
  formData.append('response_format', 'json');

  try {
    const res = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`
      },
      body: formData
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Error Whisper: ${res.status} - ${errText}`);
    }

    const data = await res.json();
    return data.text.trim();
  } catch (err) {
    throw new Error(`Fallo en transcripción: ${err.message}`);
  }
}
