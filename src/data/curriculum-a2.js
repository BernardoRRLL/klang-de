import {
  History, CalendarClock, Briefcase, HeartPulse, Mic, Building2, Luggage,
  ThumbsUp, Plane, Presentation, Landmark, Sparkles
} from 'lucide-react';

// Currículum A2 (A2.1 + A2.2) — 70 lecciones
// A2.1: 7 módulos × 5 lecciones = 35
// A2.2: 7 módulos × 5 lecciones = 35

export const CURRICULUM_A2 = [
  // ============================================================
  // A2.1 — M1: Experiencias y pasado
  // ============================================================
  {
    id: 'a21-m1',
    icon: History,
    title: 'A2.1 · Experiencias y pasado',
    description: 'Contar qué hiciste, viajes, infancia y fin de semana pasado.',
    lessons: [
      {
        id: 'a21-m1-l1',
        title: '¿Qué hiciste ayer?',
        level: 'A2.1',
        scenario: 'Estás en una pausa de café en el trabajo y el profe hace de compañero. Él te pregunta qué hiciste ayer después del trabajo y vos tenés que contar dos o tres acciones usando el Perfekt. Después le preguntás qué hizo él. Trato informal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Contar una acción del día anterior usando Perfekt ("Ich habe ... gemacht").',
          'Usar correctamente "haben" o "sein" como auxiliar.',
          'Mencionar dos acciones distintas.',
          'Preguntar qué hizo el otro ("Und du? Was hast du gemacht?").',
          'Reaccionar a la respuesta del otro ("Ach, schön").',
          'Usar un conector simple ("und", "dann").',
          'Despedirte de la pausa ("Bis später").'
        ]
      },
      {
        id: 'a21-m1-l2',
        title: 'Un viaje que hiciste',
        level: 'A2.1',
        scenario: 'Estás en una reunión de amigos en Alemania y el profe hace de amigo que te pregunta por tu último viaje. Tenés que contar adónde fuiste, cuándo, con quién y qué hiciste. Él te hace preguntas de seguimiento. Trato informal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Decir adónde fuiste ("Ich bin nach ... gefahren / geflogen").',
          'Decir cuándo ("Letztes Jahr / im Sommer").',
          'Decir con quién ("Mit meiner Familie / allein").',
          'Contar una actividad del viaje ("Ich habe ... besucht").',
          'Responder a una pregunta de seguimiento.',
          'Usar un conector temporal ("zuerst", "dann", "danach").',
          'Despedirte del amigo ("Bis bald").'
        ]
      },
      {
        id: 'a21-m1-l3',
        title: 'Mi infancia',
        level: 'A2.1',
        scenario: 'Estás en una charla con un amigo alemán (el profe) sobre la niñez. Él te pregunta dónde creciste, a qué jugabas y cómo era tu escuela. Vos tenés que responder y después preguntarle lo mismo. Trato informal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Decir dónde creciste ("Ich bin in ... aufgewachsen").',
          'Decir a qué jugabas ("Ich habe ... gespielt").',
          'Decir cómo era tu escuela ("Meine Schule war ...").',
          'Preguntar por la infancia del otro ("Und du? Wie war deine Kindheit?").',
          'Usar el Perfekt para recuerdos ("Ich habe ... gemacht").',
          'Reaccionar a la respuesta del otro ("Das klingt schön").',
          'Despedirte ("Bis bald").'
        ]
      },
      {
        id: 'a21-m1-l4',
        title: 'El fin de semana pasado',
        level: 'A2.1',
        scenario: 'Estás en la oficina el lunes y el profe hace de colega. Él te pregunta qué hiciste el fin de semana y vos tenés que contarle. Él te cuenta lo que hizo él y vos reaccionás. Trato informal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Contar qué hiciste el fin de semana ("Am Wochenende habe ich ...").',
          'Usar el Perfekt con dos verbos distintos.',
          'Decir si te gustó ("Es war schön / langweilig").',
          'Preguntar qué hizo el otro ("Und du? Was hast du gemacht?").',
          'Reaccionar a la respuesta del otro.',
          'Usar "aber" para contrastar ("Ich wollte ..., aber ...").',
          'Despedirte del colega ("Bis später").'
        ]
      },
      {
        id: 'a21-m1-l5',
        title: 'Repaso: contar experiencias',
        level: 'A2.1',
        scenario: 'Estás en una entrevista informal con un amigo alemán (el profe) que quiere conocerte mejor. Tenés que contarle una experiencia reciente, una de tu infancia y un plan que tengas. Él te hace preguntas y vos respondés. Trato informal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Contar una experiencia reciente en Perfekt.',
          'Contar un recuerdo de infancia.',
          'Mencionar un plan simple ("Ich will ...").',
          'Responder a una pregunta de seguimiento.',
          'Usar conectores ("und", "aber", "dann").',
          'Mantener el intercambio al menos 5 turnos.',
          'Despedirte ("Danke für das Gespräch, bis bald").'
        ]
      }
    ]
  },

  // ============================================================
  // A2.1 — M2: Vida diaria y planes
  // ============================================================
  {
    id: 'a21-m2',
    icon: CalendarClock,
    title: 'A2.1 · Vida diaria y planes',
    description: 'Planes futuros, invitaciones, cambios de compra y citas.',
    lessons: [
      {
        id: 'a21-m2-l1',
        title: 'Planes para el futuro',
        level: 'A2.1',
        scenario: 'Estás en una cafetería con un amigo alemán (el profe) y él te pregunta qué planes tenés para el próximo año. Tenés que contar dos o tres planes usando "Ich will..." o "Ich werde...". Después le preguntás por los suyos. Trato informal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Expresar un plan con "Ich will ...".',
          'Expresar un plan con "Ich werde ...".',
          'Mencionar dos planes distintos.',
          'Preguntar por los planes del otro ("Und du? Was willst du machen?").',
          'Reaccionar a la respuesta del otro ("Das klingt gut").',
          'Usar un marcador temporal ("nächstes Jahr", "im Sommer").',
          'Despedirte ("Bis bald").'
        ]
      },
      {
        id: 'a21-m2-l2',
        title: 'Invitaciones y excusas',
        level: 'A2.1',
        scenario: 'Estás en una reunión de amigos en Alemania y el profe hace de anfitrión. Él te invita a una cena el sábado y vos tenés que aceptar o rechazar con una excusa. Si rechazás, tenés que proponer otra fecha. Trato informal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Aceptar una invitación ("Ja, gerne, ich komme").',
          'Rechazar con una excusa ("Leider nicht, ich muss ...").',
          'Proponer otra fecha ("Vielleicht nächste Woche?").',
          'Preguntar qué llevar ("Soll ich etwas mitbringen?").',
          'Preguntar a qué hora ("Um wie viel Uhr?").',
          'Confirmar la asistencia ("Ich komme um ... Uhr").',
          'Despedirte ("Bis Samstag").'
        ]
      },
      {
        id: 'a21-m2-l3',
        title: 'Devolver y cambiar compras',
        level: 'A2.1',
        scenario: 'Estás en una tienda en Alemania y el profe hace de vendedor. Volvés con un producto que no funciona y tenés que pedir cambiarlo o que te devuelvan el dinero. El vendedor puede pedirte el ticket o preguntarte qué problema tiene. Trato formal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Explicar el problema ("Das Produkt funktioniert nicht").',
          'Pedir un cambio ("Kann ich das umtauschen?").',
          'Pedir el reembolso ("Kann ich das Geld zurückbekommen?").',
          'Responder si tenés el ticket ("Ja, hier ist der Kassenbon").',
          'Aceptar o rechazar una solución ("Ja, das ist okay" / "Nein, das möchte ich nicht").',
          'Agradecer ("Danke für die Hilfe").',
          'Despedirte ("Auf Wiedersehen").'
        ]
      },
      {
        id: 'a21-m2-l4',
        title: 'Citas y horarios',
        level: 'A2.1',
        scenario: 'Estás coordinando una cita con un amigo alemán (el profe) por teléfono. Tenés que proponer día y hora, ajustar si él no puede y confirmar el lugar. Él puede proponer otra hora. Trato informal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Proponer un día y una hora ("Am Mittwoch um 18 Uhr?").',
          'Preguntar si le queda bien ("Passt dir das?").',
          'Ajustar la hora ("Dann lieber um 19 Uhr").',
          'Proponer un lugar ("Im Café am Markt").',
          'Confirmar la cita ("Also, Mittwoch um 18 Uhr").',
          'Pedir que avise si cambia algo ("Sag mir bitte Bescheid").',
          'Despedirte ("Bis Mittwoch").'
        ]
      },
      {
        id: 'a21-m2-l5',
        title: 'Repaso: planes y coordinación',
        level: 'A2.1',
        scenario: 'Estás organizando un fin de semana con un amigo alemán (el profe). Tenés que proponer un plan, coordinar hora y lugar, y resolver un cambio de última hora. Él te propone una alternativa y vos decidís. Trato informal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Proponer un plan ("Wollen wir ...?").',
          'Coordinar hora y lugar.',
          'Reaccionar a un cambio ("Kein Problem, dann ...").',
          'Proponer una alternativa ("Wir können auch ...").',
          'Confirmar el plan final.',
          'Usar un conector ("aber", "deshalb").',
          'Despedirte ("Bis Samstag").'
        ]
      }
    ]
  },

  // ============================================================
  // A2.1 — M3: Trabajo y estudios
  // ============================================================
  {
    id: 'a21-m3',
    icon: Briefcase,
    title: 'A2.1 · Trabajo y estudios',
    description: 'Coordinar reunión, estudios, proyecto y correo formal.',
    lessons: [
      {
        id: 'a21-m3-l1',
        title: 'Coordinar una reunión',
        level: 'A2.1',
        scenario: 'Estás en una oficina en Alemania y el profe hace de colega. Tenés que proponer una reunión, preguntar disponibilidad, confirmar hora y lugar, y cerrar con un acuerdo. Él puede proponer otra hora. Trato formal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Proponer una reunión ("Haben Sie Zeit für ein Meeting?").',
          'Proponer una hora ("Um 10 Uhr?").',
          'Preguntar disponibilidad ("Passt Ihnen das?").',
          'Confirmar un acuerdo ("Einverstanden").',
          'Proponer un lugar ("Im Konferenzraum").',
          'Cerrar y agradecer ("Danke, bis dann").',
          'Despedirte formalmente ("Auf Wiedersehen").'
        ]
      },
      {
        id: 'a21-m3-l2',
        title: 'Estudios y formación',
        level: 'A2.1',
        scenario: 'Estás en una escuela de idiomas en Alemania y el profe hace de coordinador. Él te pregunta qué estudiás, qué certificado querés obtener y cuánto tiempo llevás. Vos respondés y preguntás por cursos. Trato formal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Decir qué estudiás y desde cuándo ("Ich lerne ... seit ...").',
          'Decir qué certificado querés ("Ich möchte ... machen").',
          'Preguntar por un curso ("Gibt es einen Kurs für ...?").',
          'Preguntar por la duración ("Wie lange dauert der Kurs?").',
          'Preguntar por el precio ("Was kostet der Kurs?").',
          'Confirmar un curso ("Das interessiert mich").',
          'Agradecer y despedirte ("Danke, auf Wiedersehen").'
        ]
      },
      {
        id: 'a21-m3-l3',
        title: 'Un proyecto simple',
        level: 'A2.1',
        scenario: 'Estás en una reunión de equipo en Alemania y el profe hace de jefe. Él te pregunta en qué proyecto trabajás, qué hacés y en qué plazo. Vos tenés que explicar de forma simple y preguntar por el siguiente paso. Trato formal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Explicar en qué proyecto trabajás ("Ich arbeite an ...").',
          'Explicar qué hacés ("Ich bin zuständig für ...").',
          'Decir el plazo ("Bis Ende ...").',
          'Preguntar por el siguiente paso ("Wie geht es weiter?").',
          'Pedir una confirmación ("Ist das so richtig?").',
          'Usar un conector ("zuerst", "dann").',
          'Despedirte ("Danke, auf Wiedersehen").'
        ]
      },
      {
        id: 'a21-m3-l4',
        title: 'Correo formal y respuesta',
        level: 'A2.1',
        scenario: 'Estás escribiendo un correo a un colega alemán (el profe) para pedirle información. Tenés que saludar, explicar qué necesitás, pedir confirmación y despedirte. Él te responde y vos confirmás. Trato formal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Saludar formalmente ("Guten Tag ...").',
          'Explicar qué necesitás ("Ich benötige ...").',
          'Pedir información ("Könnten Sie mir ... schicken?").',
          'Pedir confirmación ("Bitte bestätigen Sie").',
          'Responder a un correo ("Danke für Ihre Nachricht").',
          'Confirmar recepción ("Ich habe ... erhalten").',
          'Despedirte ("Mit freundlichen Grüßen").'
        ]
      },
      {
        id: 'a21-m3-l5',
        title: 'Repaso: trabajo y estudios',
        level: 'A2.1',
        scenario: 'Estás en una reunión de networking en Alemania y el profe hace de colega. Tenés que presentar tu rol, hablar de un proyecto, coordinar una reunión y despedirte. Él te pregunta por tus estudios y tu empresa. Trato formal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Presentar tu rol y empresa.',
          'Hablar de un proyecto simple.',
          'Coordinar una reunión ("Haben Sie Zeit ...?").',
          'Preguntar por los estudios del otro.',
          'Usar un conector ("und", "aber").',
          'Mantener el intercambio al menos 5 turnos.',
          'Despedirte formalmente ("Auf Wiedersehen").'
        ]
      }
    ]
  },

  // ============================================================
  // A2.1 — M4: Salud y bienestar
  // ============================================================
  {
    id: 'a21-m4',
    icon: HeartPulse,
    title: 'A2.1 · Salud y bienestar',
    description: 'Médico, estilo de vida, emergencias, farmacia y repaso.',
    lessons: [
      {
        id: 'a21-m4-l1',
        title: 'En el médico: describir un problema',
        level: 'A2.1',
        scenario: 'Estás en la consulta de un médico en Alemania y el profe hace de doctor. Tenés que describir qué te duele, desde cuándo y qué síntomas tenés. El médico te hace preguntas de seguimiento. Trato formal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Describir qué te duele ("Ich habe ...schmerzen").',
          'Decir desde cuándo ("Seit ... Tagen").',
          'Describir un síntoma ("Ich fühle mich schwach").',
          'Responder a una pregunta de seguimiento.',
          'Preguntar qué podés hacer ("Was kann ich tun?").',
          'Entender una indicación ("Nehmen Sie ...").',
          'Agradecer y despedirte ("Danke, auf Wiedersehen").'
        ]
      },
      {
        id: 'a21-m4-l2',
        title: 'Estilo de vida',
        level: 'A2.1',
        scenario: 'Estás en una charla con un amigo alemán (el profe) sobre hábitos saludables. Él te pregunta qué comés, si hacés deporte y cómo dormís. Vos respondés y preguntás por sus hábitos. Trato informal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Decir qué comés ("Ich esse viel Obst / Gemüse").',
          'Decir si hacés deporte ("Ich mache ... Sport").',
          'Decir cómo dormís ("Ich schlafe ... Stunden").',
          'Preguntar por los hábitos del otro ("Und du? Was machst du für die Gesundheit?").',
          'Expresar un propósito ("Ich möchte mehr ... machen").',
          'Reaccionar a la respuesta del otro.',
          'Despedirte ("Bis bald").'
        ]
      },
      {
        id: 'a21-m4-l3',
        title: 'Emergencias y urgencias',
        level: 'A2.1',
        scenario: 'Estás en la calle en Alemania y alguien se siente mal (el profe). Tenés que preguntarle qué le pasa, ofrecer ayuda y llamar a emergencias si hace falta. Él te responde y vos confirmás los datos. Trato informal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Preguntar qué le pasa ("Was ist los?").',
          'Ofrecer ayuda ("Kann ich Ihnen helfen?").',
          'Decir que vas a llamar a emergencias ("Ich rufe den Notarzt").',
          'Dar la dirección ("Wir sind in der ...straße").',
          'Pedir que espere ("Bleiben Sie bitte ruhig").',
          'Confirmar que la ayuda viene ("Der Notarzt kommt gleich").',
          'Despedirte o quedarte ("Ich bleibe bei Ihnen").'
        ]
      },
      {
        id: 'a21-m4-l4',
        title: 'Farmacia y medicamentos',
        level: 'A2.1',
        scenario: 'Estás en una farmacia en Alemania y el profe hace de farmacéutico. Tenés que pedir un medicamento, preguntar si necesitás receta, cómo tomarlo y por cuánto tiempo. Él te ofrece una alternativa. Trato formal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Pedir un medicamento ("Ich brauche etwas gegen ...").',
          'Preguntar si necesitás receta ("Brauche ich ein Rezept?").',
          'Preguntar cómo tomarlo ("Wie nehme ich das?").',
          'Preguntar por cuánto tiempo ("Wie lange soll ich das nehmen?").',
          'Aceptar o rechazar una alternativa.',
          'Preguntar el precio ("Was kostet das?").',
          'Agradecer y despedirte ("Danke, auf Wiedersehen").'
        ]
      },
      {
        id: 'a21-m4-l5',
        title: 'Repaso: salud',
        level: 'A2.1',
        scenario: 'Estás en una consulta médica en Alemania y el profe hace de doctor. Tenés que describir un problema, responder preguntas de seguimiento, entender una indicación y preguntar por el siguiente paso. Trato formal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Describir un problema de salud.',
          'Responder a dos preguntas de seguimiento.',
          'Entender una indicación médica.',
          'Preguntar por el siguiente paso ("Was mache ich danach?").',
          'Pedir una receta ("Können Sie mir ein Rezept geben?").',
          'Agradecer ("Vielen Dank").',
          'Despedirte ("Auf Wiedersehen").'
        ]
      }
    ]
  },

  // ============================================================
  // A2.1 — M5: Pronunciación y fluidez A2.1
  // ============================================================
  {
    id: 'a21-m5',
    icon: Mic,
    title: 'A2.1 · Pronunciación y fluidez',
    description: 'Ritmo, sonidos difíciles en contexto, entonación y conectores.',
    lessons: [
      {
        id: 'a21-m5-l1',
        title: 'Ritmo y pausas',
        level: 'A2.1',
        scenario: 'Estás en una clase de pronunciación con un profesor alemán (el profe). Él te da frases más largas para leer en voz alta marcando pausas naturales. Te corrige el ritmo y te pide que repitas. Trato informal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Leer una frase larga con pausas naturales.',
          'Marcar la sílaba tónica en palabras clave.',
          'Repetir la frase corrigiendo el ritmo.',
          'Pedir que repitan si no entendés.',
          'Leer una segunda frase con pausas.',
          'Repetir la frase corregida.',
          'Agradecer y despedirte ("Danke, bis bald").'
        ]
      },
      {
        id: 'a21-m5-l2',
        title: 'Sonidos difíciles en contexto',
        level: 'A2.1',
        scenario: 'Estás en una clase de pronunciación y el profe te da frases con ch, sch, r y diéresis. Te pide que las repitas y que marques los sonidos difíciles. Después te pide que leas una frase completa. Trato informal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Repetir una frase con ch y sch.',
          'Repetir una frase con r inicial y final.',
          'Repetir una frase con diéresis.',
          'Marcar el sonido difícil en una palabra.',
          'Leer una frase completa con ritmo.',
          'Pedir que repitan si no entendés.',
          'Agradecer y despedirte.'
        ]
      },
      {
        id: 'a21-m5-l3',
        title: 'Entonación de preguntas largas',
        level: 'A2.1',
        scenario: 'Estás en una clase de pronunciación y el profe te enseña a entonar preguntas más largas y confirmaciones. Te da ejemplos y te pide que los repitas y que hagas tus propias preguntas. Trato informal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Repetir una pregunta larga de sí/no con entonación ascendente.',
          'Repetir una pregunta W larga con entonación descendente.',
          'Hacer una pregunta larga propia.',
          'Repetir una confirmación ("Also, ...?").',
          'Distinguir el tipo de pregunta por la entonación.',
          'Pedir que repitan si no entendés.',
          'Agradecer y despedirte.'
        ]
      },
      {
        id: 'a21-m5-l4',
        title: 'Enlace de palabras',
        level: 'A2.1',
        scenario: 'Estás en una clase de pronunciación y el profe te enseña cómo suenan las palabras enlazadas al hablar. Te da frases cortas para leer de corrido y te corrige la conexión entre palabras. Trato informal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Leer una frase enlazando palabras.',
          'Repetir una frase de corrido.',
          'Marcar dónde se enlazan dos palabras.',
          'Pedir que repitan si no entendés.',
          'Leer una segunda frase enlazada.',
          'Repetir la frase corregida.',
          'Agradecer y despedirte.'
        ]
      },
      {
        id: 'a21-m5-l5',
        title: 'Fluidez con conectores',
        level: 'A2.1',
        scenario: 'Estás en una clase de pronunciación y el profe te pide que digas frases con conectores ("und", "aber", "weil") con ritmo y sin pausas largas. Te corrige y te pide que repitas. Trato informal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Decir una frase con "und" con ritmo.',
          'Decir una frase con "aber" con ritmo.',
          'Decir una frase con "weil" con ritmo.',
          'Repetir una frase corrigiendo las pausas.',
          'Hacer una frase propia con un conector.',
          'Pedir que repitan si no entendés.',
          'Agradecer y despedirte.'
        ]
      }
    ]
  },

  // ============================================================
  // A2.1 — M6: Ciudad, trámites y servicios
  // ============================================================
  {
    id: 'a21-m6',
    icon: Building2,
    title: 'A2.1 · Ciudad, trámites y servicios',
    description: 'Municipalidad, alquiler, reparaciones, banco y repaso.',
    lessons: [
      {
        id: 'a21-m6-l1',
        title: 'En la municipalidad: trámite completo',
        level: 'A2.1',
        scenario: 'Estás en la municipalidad de una ciudad alemana y el profe hace de empleado. Tenés que hacer un trámite completo: pedir formulario, preguntar documentos, plazos y confirmar. Él te pide tu dirección y documento. Trato formal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Pedir un formulario ("Ich brauche ein Formular für ...").',
          'Preguntar qué documentos necesitás ("Welche Unterlagen brauche ich?").',
          'Dar tu dirección ("Ich wohne in der ...straße").',
          'Preguntar el plazo ("Wie lange dauert das?").',
          'Confirmar el trámite ("Also, ich muss ... ausfüllen").',
          'Agradecer ("Vielen Dank").',
          'Despedirte ("Auf Wiedersehen").'
        ]
      },
      {
        id: 'a21-m6-l2',
        title: 'Alquiler y contrato',
        level: 'A2.1',
        scenario: 'Estás buscando departamento en Alemania y el profe hace de dueño. Tenés que preguntar por el alquiler, servicios incluidos, plazo del contrato y condiciones. Él te pregunta por tu trabajo y garantías. Trato formal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Preguntar por el alquiler ("Wie hoch ist die Miete?").',
          'Preguntar si incluye servicios ("Sind die Nebenkosten inklusive?").',
          'Preguntar por el plazo del contrato ("Wie lange läuft der Vertrag?").',
          'Preguntar por condiciones ("Gibt es eine Kaution?").',
          'Responder sobre tu trabajo ("Ich arbeite als ...").',
          'Preguntar si podés visitar ("Kann ich die Wohnung sehen?").',
          'Agradecer y despedirte ("Danke, auf Wiedersehen").'
        ]
      },
      {
        id: 'a21-m6-l3',
        title: 'Servicios y reparaciones',
        level: 'A2.1',
        scenario: 'Estás en tu casa en Alemania y algo se rompió. El profe hace de técnico. Tenés que explicar qué no funciona, pedir turno, preguntar costos y confirmar. Él te pregunta cuándo estás en casa. Trato informal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Explicar qué no funciona ("Die Heizung funktioniert nicht").',
          'Pedir un turno ("Wann können Sie kommen?").',
          'Decir cuándo estás en casa ("Ich bin ab ... Uhr zu Hause").',
          'Preguntar cuánto cuesta ("Was kostet die Reparatur?").',
          'Preguntar si trae herramientas ("Bringen Sie Werkzeug mit?").',
          'Confirmar el turno ("Also, morgen um ... Uhr").',
          'Agradecer y despedirte ("Danke, bis morgen").'
        ]
      },
      {
        id: 'a21-m6-l4',
        title: 'Banco y pagos',
        level: 'A2.1',
        scenario: 'Estás en un banco en Alemania y el profe hace de empleado. Tenés que preguntar por una cuenta, una transferencia y un problema con una tarjeta. Él te pide tu documento y te explica. Trato formal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Preguntar por una cuenta ("Ich möchte ein Konto eröffnen").',
          'Preguntar por una transferencia ("Wie mache ich eine Überweisung?").',
          'Explicar un problema ("Meine Karte funktioniert nicht").',
          'Pedir una solución ("Was kann ich tun?").',
          'Entender una explicación simple.',
          'Agradecer ("Vielen Dank").',
          'Despedirte ("Auf Wiedersehen").'
        ]
      },
      {
        id: 'a21-m6-l5',
        title: 'Repaso: trámites',
        level: 'A2.1',
        scenario: 'Estás haciendo dos trámites en Alemania con un amigo (el profe) que te acompaña. Tenés que resolver una consulta en la municipalidad y otra en el banco, confirmando datos y plazos. Trato formal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Pedir información en un trámite.',
          'Dar tus datos personales.',
          'Preguntar por plazos y documentos.',
          'Confirmar lo que entendiste.',
          'Preguntar por el siguiente paso.',
          'Agradecer en cada trámite.',
          'Despedirte ("Auf Wiedersehen").'
        ]
      }
    ]
  },

  // ============================================================
  // A2.1 — M7: Viajes y repaso integrador A2.1
  // ============================================================
  {
    id: 'a21-m7',
    icon: Luggage,
    title: 'A2.1 · Viajes y repaso integrador',
    description: 'Planificar viaje, estación/aeropuerto, hotel, contar viaje y repaso.',
    lessons: [
      {
        id: 'a21-m7-l1',
        title: 'Planificar un viaje',
        level: 'A2.1',
        scenario: 'Estás planificando un viaje con un amigo alemán (el profe). Tenés que proponer destino, fechas, transporte y alojamiento. Él te hace preguntas y propone alternativas. Trato informal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Proponer un destino ("Wollen wir nach ... fahren?").',
          'Proponer fechas ("Im ... für ... Tage").',
          'Elegir transporte ("Mit dem Zug / Flugzeug").',
          'Preguntar por alojamiento ("Wo können wir übernachten?").',
          'Reaccionar a una alternativa ("Das klingt gut").',
          'Confirmar el plan ("Also, wir fahren nach ...").',
          'Despedirte ("Bis bald").'
        ]
      },
      {
        id: 'a21-m7-l2',
        title: 'En la estación y el aeropuerto',
        level: 'A2.1',
        scenario: 'Estás en una estación o aeropuerto en Alemania y el profe hace de empleado. Tenés que preguntar por un cambio de horario, un retraso y confirmar tu viaje. Él te explica y vos reaccionás. Trato formal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Preguntar por un retraso ("Hat der Zug Verspätung?").',
          'Preguntar por un cambio ("Gibt es eine Änderung?").',
          'Pedir información ("Von welchem Gleis?").',
          'Confirmar datos ("Also, um ... Uhr").',
          'Reaccionar a un problema ("Das ist ärgerlich").',
          'Preguntar por una alternativa ("Gibt es einen anderen Zug?").',
          'Agradecer y despedirte ("Danke, auf Wiedersehen").'
        ]
      },
      {
        id: 'a21-m7-l3',
        title: 'En el hotel: problemas',
        level: 'A2.1',
        scenario: 'Estás en la recepción de un hotel en Alemania y el profe hace de recepcionista. Tenés un problema con tu habitación (ruido, falta de toallas, reserva incorrecta) y tenés que pedir una solución. Él te responde y ofrece alternativas. Trato formal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Explicar el problema ("Mein Zimmer ist zu laut").',
          'Pedir una solución ("Können Sie das ändern?").',
          'Pedir otra habitación ("Gibt es ein anderes Zimmer?").',
          'Preguntar si hay costo adicional ("Kostet das extra?").',
          'Aceptar o rechazar la solución.',
          'Agradecer ("Danke für Ihre Hilfe").',
          'Despedirte ("Auf Wiedersehen").'
        ]
      },
      {
        id: 'a21-m7-l4',
        title: 'Contar un viaje',
        level: 'A2.1',
        scenario: 'Estás en una reunión con amigos alemanes (el profe) y te piden que cuentes tu último viaje. Tenés que contar adónde fuiste, qué hiciste, cómo fue y qué te gustó. Ellos te hacen preguntas. Trato informal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Contar adónde fuiste y cuándo.',
          'Contar dos actividades en Perfekt.',
          'Decir cómo fue ("Es war schön / anstrengend").',
          'Decir qué te gustó más ("Am besten war ...").',
          'Responder a una pregunta de seguimiento.',
          'Usar conectores ("zuerst", "dann").',
          'Despedirte ("Bis bald").'
        ]
      },
      {
        id: 'a21-m7-l5',
        title: 'Repaso integrador A2.1',
        level: 'A2.1',
        scenario: 'Estás en un viaje corto en Alemania con un amigo (el profe). Tenés que planificar una actividad, resolver un problema de transporte y contar lo que hiciste el día anterior. Trato informal, frases cortas, vocabulario de A2.1.',
        objectives: [
          'Proponer un plan ("Wollen wir ...?").',
          'Resolver un problema ("Der Zug hat Verspätung").',
          'Pedir una alternativa ("Gibt es eine andere Möglichkeit?").',
          'Contar una acción en Perfekt.',
          'Preguntar por la opinión del otro ("Was meinst du?").',
          'Mantener el intercambio al menos 5 turnos.',
          'Despedirte ("Danke, bis bald").'
        ]
      }
    ]
  },

  // ============================================================
  // A2.2 — M1: Opiniones y comparaciones
  // ============================================================
  {
    id: 'a22-m1',
    icon: ThumbsUp,
    title: 'A2.2 · Opiniones y comparaciones',
    description: 'Dar opinión, comparar, acuerdo/desacuerdo y justificar.',
    lessons: [
      {
        id: 'a22-m1-l1',
        title: 'Dar tu opinión',
        level: 'A2.2',
        scenario: 'Estás en una charla con un amigo alemán (el profe) sobre un tema cotidiano (por ejemplo, comida o transporte). Él te pide tu opinión y vos tenés que darla usando "Ich finde..." o "Meiner Meinung nach...". Después le preguntás la suya. Trato informal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Dar una opinión ("Ich finde, dass ...").',
          'Usar "Meiner Meinung nach ...".',
          'Preguntar la opinión del otro ("Was meinst du?").',
          'Responder a una opinión con otra.',
          'Usar un conector ("weil").',
          'Mantener el intercambio al menos 4 turnos.',
          'Despedirte ("Bis bald").'
        ]
      },
      {
        id: 'a22-m1-l2',
        title: 'Comparar opciones',
        level: 'A2.2',
        scenario: 'Estás decidiendo entre dos opciones con un amigo alemán (el profe): por ejemplo, dos restaurantes o dos destinos. Tenés que comparar usando "besser", "schlechter", "mehr/weniger" y justificar. Él compara también. Trato informal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Comparar dos opciones ("A ist besser als B").',
          'Usar "schlechter" o "weniger".',
          'Preguntar la opinión del otro ("Was denkst du?").',
          'Justificar una comparación ("weil ...").',
          'Reaccionar a la comparación del otro.',
          'Llegar a una conclusión ("Dann nehmen wir ...").',
          'Despedirte ("Bis bald").'
        ]
      },
      {
        id: 'a22-m1-l3',
        title: 'Acuerdo y desacuerdo',
        level: 'A2.2',
        scenario: 'Estás en una discusión amistosa con un amigo alemán (el profe) sobre un tema cotidiano. Tenés que expresar acuerdo o desacuerdo con cortesía y dar una razón. Él te responde y vos mantenés la conversación. Trato informal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Expresar acuerdo ("Da bin ich einverstanden").',
          'Expresar desacuerdo con cortesía ("Das sehe ich anders").',
          'Dar una razón ("weil ...").',
          'Preguntar por la razón del otro ("Warum meinst du das?").',
          'Reformular lo que dijo el otro ("Also, du meinst ...").',
          'Mantener el intercambio al menos 5 turnos.',
          'Despedirte ("Bis bald").'
        ]
      },
      {
        id: 'a22-m1-l4',
        title: 'Justificar una opinión',
        level: 'A2.2',
        scenario: 'Estás en una reunión de amigos en Alemania y el profe te pide que justifiques una opinión sobre un tema. Tenés que usar "weil", "denn" o "deshalb". Él te hace preguntas de seguimiento. Trato informal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Justificar con "weil".',
          'Justificar con "denn".',
          'Justificar con "deshalb".',
          'Responder a una pregunta de seguimiento.',
          'Reformular una idea ("Mit anderen Worten ...").',
          'Mantener el intercambio al menos 4 turnos.',
          'Despedirte ("Bis bald").'
        ]
      },
      {
        id: 'a22-m1-l5',
        title: 'Repaso: opiniones',
        level: 'A2.2',
        scenario: 'Estás en una charla con un amigo alemán (el profe) sobre un tema de actualidad simple. Tenés que dar tu opinión, comparar opciones, expresar acuerdo o desacuerdo y justificar. Él te responde y vos seguís. Trato informal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Dar una opinión clara.',
          'Comparar dos opciones.',
          'Expresar acuerdo o desacuerdo.',
          'Justificar con un conector.',
          'Preguntar la opinión del otro.',
          'Mantener el intercambio al menos 5 turnos.',
          'Despedirte ("Bis bald").'
        ]
      }
    ]
  },

  // ============================================================
  // A2.2 — M2: Viajes y problemas
  // ============================================================
  {
    id: 'a22-m2',
    icon: Plane,
    title: 'A2.2 · Viajes y problemas',
    description: 'Planificar viaje complejo, resolver problemas, anécdota y reclamo.',
    lessons: [
      {
        id: 'a22-m2-l1',
        title: 'Planificar un viaje complejo',
        level: 'A2.2',
        scenario: 'Estás planificando un viaje de varias etapas con un amigo alemán (el profe). Tenés que proponer destino, presupuesto, transporte y alternativas. Él te hace preguntas y propone cambios. Trato informal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Proponer un itinerario ("Zuerst ..., dann ...").',
          'Hablar de presupuesto ("Das kostet etwa ... Euro").',
          'Proponer alternativas ("Wir können auch ...").',
          'Reaccionar a un cambio ("Das ist okay").',
          'Justificar una elección ("weil ...").',
          'Confirmar el plan final.',
          'Despedirte ("Bis bald").'
        ]
      },
      {
        id: 'a22-m2-l2',
        title: 'Resolver problemas de viaje',
        level: 'A2.2',
        scenario: 'Estás en un viaje en Alemania y tenés un problema: pérdida de equipaje, retraso o cancelación. El profe hace de empleado. Tenés que explicar el problema, pedir una solución y confirmar. Él te ofrece alternativas. Trato formal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Explicar el problema ("Mein Koffer ist verloren").',
          'Pedir una solución ("Was können Sie tun?").',
          'Preguntar por una alternativa ("Gibt es einen anderen Flug?").',
          'Preguntar por compensación ("Bekomme ich eine Entschädigung?").',
          'Confirmar la solución ("Also, ich bekomme ...").',
          'Agradecer ("Vielen Dank").',
          'Despedirte ("Auf Wiedersehen").'
        ]
      },
      {
        id: 'a22-m2-l3',
        title: 'Contar una anécdota',
        level: 'A2.2',
        scenario: 'Estás en una reunión de amigos alemanes (el profe) y te piden que cuentes algo gracioso o extraño que te pasó en un viaje. Tenés que narrar con detalle usando Perfekt y conectores. Ellos te hacen preguntas. Trato informal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Empezar una anécdota ("Letztes Jahr ist mir etwas passiert").',
          'Narrar dos acciones en Perfekt.',
          'Usar conectores ("zuerst", "dann", "plötzlich").',
          'Decir cómo terminó ("Am Ende ...").',
          'Responder a una pregunta de seguimiento.',
          'Reaccionar a la reacción del otro.',
          'Despedirte ("Bis bald").'
        ]
      },
      {
        id: 'a22-m2-l4',
        title: 'Reclamos formales',
        level: 'A2.2',
        scenario: 'Estás en una oficina de atención al cliente en Alemania y el profe hace de empleado. Tenés que presentar un reclamo formal por un servicio defectuoso y pedir una solución. Él te pide detalles y te responde. Trato formal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Presentar un reclamo ("Ich möchte mich beschweren").',
          'Explicar qué pasó ("Das Problem ist ...").',
          'Pedir una solución ("Ich erwarte eine Lösung").',
          'Pedir confirmación por escrito ("Können Sie das schriftlich bestätigen?").',
          'Responder a preguntas de seguimiento.',
          'Agradecer ("Vielen Dank").',
          'Despedirte ("Auf Wiedersehen").'
        ]
      },
      {
        id: 'a22-m2-l5',
        title: 'Repaso: viajes y problemas',
        level: 'A2.2',
        scenario: 'Estás en un viaje con un amigo alemán (el profe). Tenés que planificar una etapa, resolver un problema y contar una anécdota. Él te acompaña y te hace preguntas. Trato informal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Planificar una etapa del viaje.',
          'Resolver un problema de transporte o alojamiento.',
          'Contar una anécdota breve.',
          'Pedir una alternativa.',
          'Justificar una decisión.',
          'Mantener el intercambio al menos 5 turnos.',
          'Despedirte ("Bis bald").'
        ]
      }
    ]
  },

  // ============================================================
  // A2.2 — M3: Trabajo complejo
  // ============================================================
  {
    id: 'a22-m3',
    icon: Presentation,
    title: 'A2.2 · Trabajo complejo',
    description: 'Explicar proceso, negociar, reunión con varios puntos y presentar resultados.',
    lessons: [
      {
        id: 'a22-m3-l1',
        title: 'Explicar un proceso de trabajo',
        level: 'A2.2',
        scenario: 'Estás en una oficina en Alemania y el profe hace de colega nuevo. Tenés que explicarle un proceso de trabajo paso a paso, con responsables y plazos. Él te hace preguntas. Trato formal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Explicar el primer paso ("Zuerst ...").',
          'Explicar el segundo paso ("Dann ...").',
          'Mencionar un responsable ("Das macht ...").',
          'Mencionar un plazo ("Bis ...").',
          'Responder a una pregunta de seguimiento.',
          'Confirmar que se entendió ("Ist das klar?").',
          'Despedirte ("Danke, auf Wiedersehen").'
        ]
      },
      {
        id: 'a22-m3-l2',
        title: 'Negociar o pedir formalmente',
        level: 'A2.2',
        scenario: 'Estás en una reunión con un proveedor alemán (el profe). Tenés que pedir una condición, negociar plazo o precio y justificar tu pedido. Él te responde y propone alternativas. Trato formal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Hacer un pedido formal ("Ich möchte ... bitten").',
          'Justificar el pedido ("weil ...").',
          'Proponer una alternativa ("Wir könnten ...").',
          'Responder a una objeción ("Das verstehe ich, aber ...").',
          'Llegar a un acuerdo ("Dann sind wir uns einig").',
          'Confirmar por escrito ("Bitte bestätigen Sie").',
          'Despedirte ("Auf Wiedersehen").'
        ]
      },
      {
        id: 'a22-m3-l3',
        title: 'Reunión con varios puntos',
        level: 'A2.2',
        scenario: 'Estás en una reunión de equipo en Alemania y el profe hace de moderador. Tenés que proponer un orden del día, opinar sobre dos puntos y confirmar acuerdos. Él te da la palabra y te hace preguntas. Trato formal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Proponer un punto del orden del día.',
          'Opinar sobre un punto ("Ich finde ...").',
          'Responder a una pregunta del moderador.',
          'Confirmar un acuerdo ("Einverstanden").',
          'Pedir una aclaración ("Können Sie das erklären?").',
          'Resumir un acuerdo ("Also, wir machen ...").',
          'Despedirte ("Danke, auf Wiedersehen").'
        ]
      },
      {
        id: 'a22-m3-l4',
        title: 'Presentar resultados',
        level: 'A2.2',
        scenario: 'Estás presentando resultados simples de un proyecto a un colega alemán (el profe). Tenés que dar un número, una conclusión y responder preguntas. Él te pregunta por detalles. Trato formal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Presentar un resultado ("Das Ergebnis ist ...").',
          'Mencionar un número ("Wir haben ... erreicht").',
          'Dar una conclusión ("Deshalb ...").',
          'Responder a una pregunta de seguimiento.',
          'Pedir opinión ("Was denken Sie?").',
          'Confirmar el siguiente paso.',
          'Despedirte ("Auf Wiedersehen").'
        ]
      },
      {
        id: 'a22-m3-l5',
        title: 'Repaso: trabajo complejo',
        level: 'A2.2',
        scenario: 'Estás en una reunión de trabajo en Alemania con un colega (el profe). Tenés que explicar un proceso, negociar un plazo, confirmar acuerdos y presentar un resultado simple. Él te hace preguntas. Trato formal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Explicar un proceso paso a paso.',
          'Negociar un plazo o condición.',
          'Confirmar un acuerdo.',
          'Presentar un resultado simple.',
          'Responder a una objeción.',
          'Mantener el intercambio al menos 5 turnos.',
          'Despedirte ("Auf Wiedersehen").'
        ]
      }
    ]
  },

  // ============================================================
  // A2.2 — M4: Salud y bienestar A2.2
  // ============================================================
  {
    id: 'a22-m4',
    icon: HeartPulse,
    title: 'A2.2 · Salud y bienestar',
    description: 'Seguimiento médico, hábitos, apoyo, seguro y repaso.',
    lessons: [
      {
        id: 'a22-m4-l1',
        title: 'Seguimiento médico',
        level: 'A2.2',
        scenario: 'Estás en una consulta de seguimiento en Alemania y el profe hace de doctor. Tenés que contar cómo seguís, responder sobre resultados y preguntar por el siguiente paso. Él te da indicaciones. Trato formal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Contar cómo seguís ("Mir geht es besser / schlechter").',
          'Responder sobre un resultado ("Die Werte sind ...").',
          'Preguntar por el siguiente paso ("Was mache ich jetzt?").',
          'Entender una indicación ("Nehmen Sie ... weiter").',
          'Preguntar por efectos secundarios ("Gibt es Nebenwirkungen?").',
          'Agradecer ("Vielen Dank").',
          'Despedirte ("Auf Wiedersehen").'
        ]
      },
      {
        id: 'a22-m4-l2',
        title: 'Hábitos y cambios',
        level: 'A2.2',
        scenario: 'Estás en una charla con un amigo alemán (el profe) sobre cambios de hábitos. Tenés que proponer un cambio, justificarlo y evaluar cómo va. Él te cuenta el suyo y vos reaccionás. Trato informal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Proponer un cambio ("Ich möchte ... ändern").',
          'Justificarlo ("weil ...").',
          'Contar cómo va ("Es klappt gut / nicht so gut").',
          'Preguntar por el cambio del otro ("Und du? Was machst du?").',
          'Dar un consejo simple ("Du könntest ...").',
          'Reaccionar a un consejo.',
          'Despedirte ("Bis bald").'
        ]
      },
      {
        id: 'a22-m4-l3',
        title: 'Apoyo a otra persona',
        level: 'A2.2',
        scenario: 'Estás con un amigo alemán (el profe) que no se siente bien. Tenés que preguntarle qué le pasa, ofrecer ayuda y acompañarlo. Él te responde y vos proponés algo. Trato informal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Preguntar qué le pasa ("Was ist los?").',
          'Ofrecer ayuda ("Kann ich dir helfen?").',
          'Proponer acompañarlo ("Soll ich mitkommen?").',
          'Escuchar y reformular ("Also, du fühlst dich ...").',
          'Dar ánimo ("Das wird wieder besser").',
          'Preguntar si necesita algo más.',
          'Despedirte ("Bis bald, gute Besserung").'
        ]
      },
      {
        id: 'a22-m4-l4',
        title: 'Seguro médico',
        level: 'A2.2',
        scenario: 'Estás llamando a una aseguradora médica en Alemania y el profe hace de empleado. Tenés que preguntar por cobertura, trámites y dudas simples. Él te explica y vos confirmás. Trato formal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Preguntar por cobertura ("Ist ... versichert?").',
          'Preguntar por un trámite ("Wie beantrage ich ...?").',
          'Explicar tu caso ("Ich hatte ...").',
          'Entender una explicación simple.',
          'Pedir confirmación ("Können Sie das bestätigen?").',
          'Agradecer ("Vielen Dank").',
          'Despedirte ("Auf Wiederhören").'
        ]
      },
      {
        id: 'a22-m4-l5',
        title: 'Repaso: salud A2.2',
        level: 'A2.2',
        scenario: 'Estás en una consulta médica en Alemania y el profe hace de doctor. Tenés que hacer seguimiento de un problema, preguntar por hábitos y resolver una duda de seguro. Trato formal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Contar cómo seguís.',
          'Preguntar por hábitos ("Was soll ich ändern?").',
          'Entender una recomendación.',
          'Preguntar por cobertura ("Ist das versichert?").',
          'Pedir confirmación.',
          'Agradecer.',
          'Despedirte ("Auf Wiedersehen").'
        ]
      }
    ]
  },

  // ============================================================
  // A2.2 — M5: Pronunciación y fluidez A2.2
  // ============================================================
  {
    id: 'a22-m5',
    icon: Mic,
    title: 'A2.2 · Pronunciación y fluidez',
    description: 'Discurso corto, matices de entonación, compuestos y conectores complejos.',
    lessons: [
      {
        id: 'a22-m5-l1',
        title: 'Discurso corto',
        level: 'A2.2',
        scenario: 'Estás en una clase de pronunciación con un profesor alemán (el profe). Él te pide que presentes una idea en 3-4 frases con ritmo y pausas. Te corrige y te pide que repitas. Trato informal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Presentar una idea en 3 frases.',
          'Usar pausas naturales entre frases.',
          'Marcar la sílaba tónica en palabras clave.',
          'Repetir el discurso corrigiendo el ritmo.',
          'Pedir que repitan si no entendés.',
          'Hacer una pregunta al final del discurso.',
          'Agradecer y despedirte ("Danke, bis bald").'
        ]
      },
      {
        id: 'a22-m5-l2',
        title: 'Matices de entonación',
        level: 'A2.2',
        scenario: 'Estás en una clase de pronunciación y el profe te enseña a expresar sorpresa, duda, acuerdo y cortesía con la entonación. Te da ejemplos y te pide que los repitas y que los uses en frases propias. Trato informal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Expresar sorpresa con entonación ("Wirklich?").',
          'Expresar duda con entonación ("Meinst du?").',
          'Expresar acuerdo con entonación ("Genau").',
          'Expresar cortesía con entonación ("Bitte").',
          'Usar una de estas en una frase propia.',
          'Pedir que repitan si no entendés.',
          'Agradecer y despedirte.'
        ]
      },
      {
        id: 'a22-m5-l3',
        title: 'Sonidos en palabras compuestas',
        level: 'A2.2',
        scenario: 'Estás en una clase de pronunciación y el profe te da palabras compuestas largas para pronunciar con ritmo. Te pide que las repitas y que leas una frase con ellas. Trato informal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Repetir una palabra compuesta larga.',
          'Marcar la sílaba tónica del compuesto.',
          'Leer una frase con dos compuestos.',
          'Repetir la frase corrigiendo el ritmo.',
          'Pedir que repitan si no entendés.',
          'Decir un compuesto nuevo.',
          'Agradecer y despedirte.'
        ]
      },
      {
        id: 'a22-m5-l4',
        title: 'Fluidez con conectores complejos',
        level: 'A2.2',
        scenario: 'Estás en una clase de pronunciación y el profe te pide que digas frases con conectores complejos ("obwohl", "trotzdem", "deshalb") con ritmo y sin pausas largas. Te corrige y te pide que repitas. Trato informal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Decir una frase con "obwohl".',
          'Decir una frase con "trotzdem".',
          'Decir una frase con "deshalb".',
          'Repetir una frase corrigiendo las pausas.',
          'Hacer una frase propia con un conector complejo.',
          'Pedir que repitan si no entendés.',
          'Agradecer y despedirte.'
        ]
      },
      {
        id: 'a22-m5-l5',
        title: 'Comprensión y repetición',
        level: 'A2.2',
        scenario: 'Estás en una clase de pronunciación y el profe te lee una frase, vos tenés que resumirla con tus palabras y repetirla. Después te pide que leas tú una frase y él la resume. Trato informal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Escuchar una frase y resumirla.',
          'Repetir la idea con tus palabras.',
          'Leer una frase en voz alta.',
          'Pedir que repitan si no entendés.',
          'Corregir tu propia repetición.',
          'Hacer una pregunta sobre la frase.',
          'Agradecer y despedirte.'
        ]
      }
    ]
  },

  // ============================================================
  // A2.2 — M6: Cultura y sociedad
  // ============================================================
  {
    id: 'a22-m6',
    icon: Landmark,
    title: 'A2.2 · Cultura y sociedad',
    description: 'Costumbres, comparar culturas, proponer, medios y repaso.',
    lessons: [
      {
        id: 'a22-m6-l1',
        title: 'Costumbres alemanas',
        level: 'A2.2',
        scenario: 'Estás en una charla con un amigo alemán (el profe) sobre costumbres alemanas. Él te cuenta una costumbre y vos tenés que preguntar, comparar con tu cultura y dar tu opinión. Trato informal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Preguntar por una costumbre ("Wie macht man das in Deutschland?").',
          'Comparar con tu cultura ("Bei uns ...").',
          'Dar tu opinión ("Ich finde das ...").',
          'Preguntar por otra costumbre.',
          'Reaccionar a la explicación del otro.',
          'Usar un conector ("aber", "weil").',
          'Despedirte ("Bis bald").'
        ]
      },
      {
        id: 'a22-m6-l2',
        title: 'Comparar culturas',
        level: 'A2.2',
        scenario: 'Estás en una charla con un amigo alemán (el profe) comparando costumbres de Alemania y tu país. Tenés que mencionar semejanzas y diferencias con ejemplos. Él te cuenta las suyas. Trato informal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Mencionar una semejanza ("Beide ...").',
          'Mencionar una diferencia ("In Deutschland ..., bei uns ...").',
          'Dar un ejemplo ("Zum Beispiel ...").',
          'Preguntar por otra diferencia.',
          'Reaccionar a la comparación del otro.',
          'Usar un conector ("während", "aber").',
          'Despedirte ("Bis bald").'
        ]
      },
      {
        id: 'a22-m6-l3',
        title: 'Proponer y justificar',
        level: 'A2.2',
        scenario: 'Estás en una reunión de vecinos en Alemania y el profe hace de moderador. Tenés que proponer una idea para el barrio y justificarla. Él te hace preguntas y propone alternativas. Trato formal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Proponer una idea ("Ich schlage vor, dass ...").',
          'Justificarla ("weil ...").',
          'Responder a una pregunta del moderador.',
          'Reaccionar a una alternativa ("Das könnte funktionieren").',
          'Pedir opinión ("Was denken Sie?").',
          'Confirmar un acuerdo ("Einverstanden").',
          'Despedirte ("Auf Wiedersehen").'
        ]
      },
      {
        id: 'a22-m6-l4',
        title: 'Medios y actualidad simple',
        level: 'A2.2',
        scenario: 'Estás en una charla con un amigo alemán (el profe) sobre una noticia cotidiana. Tenés que comentar qué pasó, dar tu opinión y preguntar la suya. Él te responde. Trato informal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Comentar una noticia ("Ich habe gelesen, dass ...").',
          'Dar tu opinión ("Ich finde das ...").',
          'Preguntar la opinión del otro ("Was meinst du?").',
          'Responder a una objeción.',
          'Usar un conector ("weil", "aber").',
          'Mantener el intercambio al menos 4 turnos.',
          'Despedirte ("Bis bald").'
        ]
      },
      {
        id: 'a22-m6-l5',
        title: 'Repaso: cultura y sociedad',
        level: 'A2.2',
        scenario: 'Estás en una charla con un amigo alemán (el profe) sobre cultura y sociedad. Tenés que comparar costumbres, proponer una idea y comentar una noticia simple. Él te hace preguntas. Trato informal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Comparar dos costumbres.',
          'Proponer una idea y justificarla.',
          'Comentar una noticia simple.',
          'Dar tu opinión.',
          'Preguntar la opinión del otro.',
          'Mantener el intercambio al menos 5 turnos.',
          'Despedirte ("Bis bald").'
        ]
      }
    ]
  },

  // ============================================================
  // A2.2 — M7: Repaso integrador A2.2
  // ============================================================
  {
    id: 'a22-m7',
    icon: Sparkles,
    title: 'A2.2 · Repaso integrador',
    description: 'Repaso de opiniones, viajes, trabajo, salud y repaso final A2.',
    lessons: [
      {
        id: 'a22-m7-l1',
        title: 'Repaso: opiniones y comparaciones',
        level: 'A2.2',
        scenario: 'Estás en una charla con un amigo alemán (el profe) sobre un tema cotidiano. Tenés que dar tu opinión, comparar opciones, expresar acuerdo o desacuerdo y justificar. Él te responde. Trato informal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Dar una opinión clara.',
          'Comparar dos opciones.',
          'Expresar acuerdo o desacuerdo.',
          'Justificar con un conector.',
          'Preguntar la opinión del otro.',
          'Mantener el intercambio al menos 5 turnos.',
          'Despedirte ("Bis bald").'
        ]
      },
      {
        id: 'a22-m7-l2',
        title: 'Repaso: viajes y problemas',
        level: 'A2.2',
        scenario: 'Estás en un viaje con un amigo alemán (el profe). Tenés que planificar una etapa, resolver un problema y contar una anécdota. Él te acompaña. Trato informal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Planificar una etapa del viaje.',
          'Resolver un problema de transporte o alojamiento.',
          'Contar una anécdota breve.',
          'Pedir una alternativa.',
          'Justificar una decisión.',
          'Mantener el intercambio al menos 5 turnos.',
          'Despedirte ("Bis bald").'
        ]
      },
      {
        id: 'a22-m7-l3',
        title: 'Repaso: trabajo complejo',
        level: 'A2.2',
        scenario: 'Estás en una reunión de trabajo en Alemania con un colega (el profe). Tenés que explicar un proceso, negociar un plazo, confirmar acuerdos y presentar un resultado simple. Él te hace preguntas. Trato formal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Explicar un proceso paso a paso.',
          'Negociar un plazo o condición.',
          'Confirmar un acuerdo.',
          'Presentar un resultado simple.',
          'Responder a una objeción.',
          'Mantener el intercambio al menos 5 turnos.',
          'Despedirte ("Auf Wiedersehen").'
        ]
      },
      {
        id: 'a22-m7-l4',
        title: 'Repaso: salud y bienestar',
        level: 'A2.2',
        scenario: 'Estás en una consulta médica en Alemania y el profe hace de doctor. Tenés que hacer seguimiento de un problema, preguntar por hábitos y resolver una duda de seguro. Trato formal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Contar cómo seguís.',
          'Preguntar por hábitos ("Was soll ich ändern?").',
          'Entender una recomendación.',
          'Preguntar por cobertura ("Ist das versichert?").',
          'Pedir confirmación.',
          'Agradecer.',
          'Despedirte ("Auf Wiedersehen").'
        ]
      },
      {
        id: 'a22-m7-l5',
        title: 'Repaso final A2',
        level: 'A2.2',
        scenario: 'Estás en una conversación integradora con un amigo alemán (el profe). Tenés que contar una experiencia, dar tu opinión, planificar algo y resolver un problema simple. Él te hace preguntas de seguimiento. Trato informal, frases cortas, vocabulario de A2.2.',
        objectives: [
          'Contar una experiencia reciente.',
          'Dar una opinión y justificarla.',
          'Proponer un plan.',
          'Resolver un problema simple.',
          'Preguntar por la opinión del otro.',
          'Mantener el intercambio al menos 6 turnos.',
          'Despedirte ("Danke, bis bald").'
        ]
      }
    ]
  }
];
