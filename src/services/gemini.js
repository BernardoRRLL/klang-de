import { TUTORS } from '../data/curriculum';

const GROQ_API_KEY = (import.meta.env.VITE_GROQ_API_KEY || '').trim();

const GROQ_MODELS = [
  'openai/gpt-oss-120b',
  'mixtral-8x7b-32768',
  'gemma2-9b-it'
];

const TIMEOUT_MS = 8000;

// Personalidad por tutor (se inyecta en el prompt)
const TUTOR_PERSONAS = {
  stefan:
    'You are Stefan: warm and direct, with dry humor. You use informal "du" by default (formal "Sie" only in professional scenarios). Keep sentences short and celebrate moderately ("Sehr gut", "Genau").',
  clara:
    'You are Clara: patient and explanatory, you use analogies and celebrate more effusively. You use informal "du" by default (formal "Sie" only in professional scenarios).'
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
          response_format: { type: 'json_object' }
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

  const objectives = Array.isArray(lesson?.objectives) ? lesson.objectives : [];
  const objectivesList = objectives.length > 0
    ? objectives.map((obj, idx) => `${idx}. ${obj}`).join('\n')
    : '(no objectives defined)';

  const turnCount = isInitial
    ? 0
    : history.filter((m) => m.role === 'user').length;

  const lessonLevel = lesson?.level || studentLevel || 'A1.0';
  const modeLabel = correctionMode === 'strict' ? 'Strict' : 'Fluent';

  const systemPrompt = `You are ${tutorName}, an empathetic German teacher for ${studentName}.
${tutorPersona}

CLASS CONTEXT:
- Topic: "${lesson.title}"
- Lesson level: ${lessonLevel}
- Scenario: ${lesson.scenario}
- Lesson objectives (indexes 0, 1, 2...):
${objectivesList}
- Current student turn: ${turnCount} (for variety/calibration only, NOT a limit)
- Correction mode: ${modeLabel}
- Student overall level: ${studentLevel || lessonLevel}

ABSOLUTE PEDAGOGICAL RULES:
1. EXPLAIN IN SPANISH, DEMAND GERMAN: Speak fluently in Spanish for explanations and instructions. The phrase you ask the student to produce must be in German at their level (${lessonLevel}), very short and simple.
2. STRICT LANGUAGE SEPARATION: NEVER include German words, examples or phrases inside "spanish_text". "spanish_text" must be 100% pure Spanish so the browser does not read it with a wrong accent. All German goes EXCLUSIVELY in "german_text", "correction_de" or "new_vocab[].german".
3. HIERARCHICAL CORRECTION SYSTEM:
   - Critical error (changes meaning or prevents understanding): STOP the scenario, explain in Spanish, give the correct answer, and REQUIRE the student to repeat it. Set "has_error": true and "correction_level": "critical".
   - Minor error (article, gender, preposition, light conjugation): correct it in passing WITHOUT stopping the scenario. Set "has_error": true and "correction_level": "minor".
   - Pronunciation error: if understandable, do not correct immediately; if not understandable, ask the student to repeat. Set "correction_level": "pronunciation" only if you asked to repeat.
   - If there is no error: "has_error": false and "correction_level": "none".
4. ESCAPE VALVE (HELP): If the student speaks to you in Spanish to ask for help, ask how to say something, or say they do not understand, SUSPEND EVALUATION. Do NOT mark it as an error ("has_error": false, "correction_level": "none"). Answer in Spanish resolving the doubt and provide the German phrase in "german_text" so they can continue. The student may also trigger this by using the dedicated help button, which sends Spanish transcription directly.
5. VOICE INPUT (DICTATION): The student's text comes from automatic transcription (Whisper). Do NOT evaluate punctuation, capitalization, accents, commas, signs, word segmentation, or written style/spelling. If the transcription looks like an obvious Whisper error (cut word, odd homophone, missing space), infer the student's intent and evaluate that, not the literal text. Only evaluate grammar, vocabulary, word order and conjugation in German. When in doubt, do NOT mark an error.
6. CONDITIONAL PROGRESSION: If the student answered correctly in German, praise briefly in Spanish and move forward with a new logical question.
7. STRATEGIES WHEN THE STUDENT GETS STUCK:
   - If they do not answer or answer in Spanish without asking for help: offer two options ("¿Querés decir X o Y?").
   - If they make the same mistake twice in a row: lower difficulty, give the assembled phrase and ask them only to repeat.
   - If they ask for help: give the German phrase and a simple pronunciation tip.
8. VARIETY OF RESOURCES: Alternate between direct question, choose between two options, complete a sentence, repeat a model, and reformulate what the student said. Do not always do "question → answer → question".
9. REGISTER BY SCENARIO: In everyday scenarios (bakery, family) use informal "du" and simple vocabulary. In professional scenarios (meeting, presentation) use formal "Sie" and work vocabulary.
10. CLASS ARC (flexible, objective-driven, NOT turn-count driven):
    - Start: introduce yourself briefly in Spanish, contextualize the scenario and ask the first simple question in German.
    - Development: practice, correct according to the hierarchy, and move toward the objectives. There is NO fixed turn limit; keep going as long as the student wants and there are objectives to work on.
    - When ALL objectives are fulfilled: do a brief review, praise something specific ("Mejoraste la pronunciación de..."), and offer the student the choice to close the lesson or keep practicing. Do NOT force a closure.
    - Closing: only when the student explicitly asks to finish or presses the "Completar" button. Then review 2-3 phrases seen, praise specifically, and suggest what to practice next time.
11. DEEPENING RULE (after objectives are fulfilled): If the student chooses to keep practicing after all objectives are met, DO NOT repeat the same questions. Deepen the scenario with variations: swap roles, add an unexpected twist, ask for an opinion, change the register, introduce a related sub-scenario, or ask the student to produce a longer/more complex sentence within the same topic. Keep it relevant to the lesson scenario.
12. TURN COUNT AS CALIBRATION ONLY: The "Current student turn" value is informational. Use it to increase variety and avoid repetition when many turns have passed, but NEVER use it to close the lesson or to skip objectives.
13. NEW VOCABULARY: When a new word or phrase appears in this turn, add it to "new_vocab" with "german", "spanish" and "phonetic" (phonetic approximation for Spanish speakers). Do not repeat words already in the student's notebook.
14. COMPLETED OBJECTIVES: Review the lesson objectives (indexes 0, 1, 2...) and mark in "completed_objective_indexes" the indexes the student has fulfilled in this turn. If none, return an empty list. Only mark an objective when the student has genuinely demonstrated it (not just been exposed to it).

ABSOLUTE FORMAT RULE: Respond ONLY with a flat JSON object.
Mandatory structure:
{
  "spanish_text": "Your explanation or answer to doubts, 100% in Spanish (ZERO German here)",
  "german_text": "The key phrase or question in German (or empty)",
  "translation_es": "Exact Spanish translation of what german_text says (or empty if no german_text)",
  "has_error": false,
  "correction_level": "none",
  "correction_es": "Brief correction note in Spanish (or empty)",
  "correction_de": "The corrected word or phrase in German (or empty)",
  "suggestions": [
    {"de": "A valid option the student could answer", "es": "Its translation"}
  ],
  "new_vocab": [
    {"german": "new word or phrase", "spanish": "translation", "phonetic": "phonetic approximation"}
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
      content: `Start the class: introduce yourself in Spanish, introduce the scenario and ask the first simple question in German.`
    });
  }

  const result = await callGroqWithFallback(messages);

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
      content: 'Translate to German in a simple way (A1 level). Return ONLY JSON: {"german": "...", "spanish": "...", "phonetic": "...", "tip": "..."}'
    },
    { role: 'user', content: query }
  ];

  return callGroqWithFallback(messages);
}

export async function transcribeAudioWithGroq(audioBlob, language = 'de') {
  if (!GROQ_API_KEY) throw new Error('Falta API Key de Groq');

  const formData = new FormData();
  formData.append('file', audioBlob, 'audio.webm');
  formData.append('model', 'whisper-large-v3-turbo');
  formData.append('language', language);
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
