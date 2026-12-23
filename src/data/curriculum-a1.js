import {
  MessageCircle, Hash, Users, Coffee, Clock, MapPin, Volume2, RefreshCw,
  ShoppingBag, Sun, Briefcase, HeartPulse, Mic, Landmark, Plane
} from 'lucide-react';

// Currículum A1 (A1.1 + A1.2) — 75 lecciones
// A1.1: 8 módulos × 5 lecciones = 40
// A1.2: 7 módulos × 5 lecciones = 35

export const CURRICULUM_A1 = [
  // ============================================================
  // A1.1 — M1: Primeros contactos y presentación
  // ============================================================
  {
    id: 'a11-m1',
    icon: MessageCircle,
    title: 'A1.1 · Primeros contactos y presentación',
    description: 'Saludos, nombre, origen, cortesía, estados de ánimo y deletreo.',
    lessons: [
      {
        id: 'a11-m1-l1',
        title: 'Saludos según la hora',
        level: 'A1.1',
        scenario: 'Estás en la puerta de un edificio en Berlín y te cruzás con un vecino alemán (el profe) a distintas horas del día. Él te saluda primero y vos tenés que responder con el saludo correcto según la hora (mañana, tarde, noche). Después de dos o tres intercambios, el vecino te pregunta de dónde sos y se despide. Trato informal, frases muy cortas, vocabulario de A1.1.',
        objectives: [
          'Responder con "Guten Morgen" cuando el profe saluda a la mañana.',
          'Responder con "Guten Tag" cuando el profe saluda a la tarde.',
          'Responder con "Guten Abend" cuando el profe saluda a la noche.',
          'Usar "Hallo" en un saludo informal.',
          'Preguntar "Wie geht es Ihnen?" o "Wie geht\'s?" después del saludo.',
          'Responder a "Wie geht\'s?" con "Mir geht es gut" o "Gut, danke".',
          'Despedirte con "Auf Wiedersehen" o "Tschüss" según el registro.'
        ]
      },
      {
        id: 'a11-m1-l2',
        title: 'Me llamo... y soy de...',
        level: 'A1.1',
        scenario: 'Estás en una clase de bienvenida para nuevos vecinos en un centro comunitario de Berlín. El profe hace de coordinador y te presenta a otra persona. Tenés que decir tu nombre, de dónde sos y preguntarle lo mismo a la otra persona. Después de dos intercambios, el coordinador te pide que repitas tu presentación de forma más completa. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Decir tu nombre usando "Ich heiße..." o "Mein Name ist...".',
          'Decir de dónde sos usando "Ich komme aus...".',
          'Preguntar el nombre a la otra persona ("Wie heißt du?" o "Wie heißen Sie?").',
          'Preguntar de dónde es la otra persona ("Woher kommst du?" o "Woher kommen Sie?").',
          'Responder a "Woher kommst du?" con tu país o ciudad.',
          'Repetir tu presentación completa en una sola frase ("Ich heiße..., ich komme aus...").',
          'Despedirte de la persona que conociste ("Freut mich" o "Bis bald").'
        ]
      },
      {
        id: 'a11-m1-l3',
        title: 'Cortesía básica',
        level: 'A1.1',
        scenario: 'Estás en una oficina de correos en Alemania y el profe hace de empleado. Tenés que pedir un formulario, agradecer, disculparte si no entendés algo y despedirte con cortesía. El empleado puede pedirte que repitas o que esperes un momento. Trato formal, frases muy cortas, vocabulario de A1.1.',
        objectives: [
          'Pedir algo usando "Bitte" ("Einen Formular, bitte" o similar).',
          'Agradecer con "Danke" o "Danke schön".',
          'Disculparte con "Entschuldigung".',
          'Decir "Es tut mir leid" cuando no entendés algo.',
          'Pedir que repitan ("Können Sie das wiederholen?" o "Noch einmal, bitte").',
          'Responder a un agradecimiento con "Bitte schön" o "Gern geschehen".',
          'Despedirte con "Auf Wiedersehen" o "Einen schönen Tag noch".'
        ]
      },
      {
        id: 'a11-m1-l4',
        title: '¿Cómo estás?',
        level: 'A1.1',
        scenario: 'Estás en la sala de espera de un consultorio en Alemania y el profe hace de otro paciente. Él te saluda y te pregunta cómo estás. Tenés que responder, preguntarle lo mismo y reaccionar a su respuesta (bien, cansado, con dolor de cabeza). Después de dos intercambios, el paciente se despide porque lo llaman. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Responder a "Wie geht\'s?" con "Mir geht es gut" o "Gut, danke".',
          'Responder a "Wie geht\'s?" con una variante negativa ("Nicht so gut" o "Ich bin müde").',
          'Preguntar "Und dir?" o "Und Ihnen?" para devolver la pregunta.',
          'Reaccionar a una respuesta positiva ("Das freut mich" o "Schön").',
          'Reaccionar a una respuesta negativa ("Das tut mir leid" o "Oh, nein").',
          'Usar "Ich bin müde" o "Ich habe Kopfschmerzen" para describir un estado simple.',
          'Despedirte cuando el otro se va ("Bis bald" o "Auf Wiedersehen").'
        ]
      },
      {
        id: 'a11-m1-l5',
        title: 'Deletrear y pedir que deletreen',
        level: 'A1.1',
        scenario: 'Estás en la recepción de un hotel en Alemania y el profe hace de recepcionista. Tenés que dar tu nombre y apellido, pero el recepcionista no entiende bien y te pide que lo deletrees. Después él te deletrea el número de tu habitación y vos tenés que confirmarlo. Trato formal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Decir tu nombre y apellido ("Mein Name ist...").',
          'Deletrear tu nombre letra por letra en alemán.',
          'Pedir que deletreen algo ("Können Sie das buchstabieren?").',
          'Pedir que hablen más despacio ("Langsamer, bitte").',
          'Confirmar lo que entendiste ("Also, ...?" o "Verstehe").',
          'Repetir el número de habitación que te dieron.',
          'Agradecer y despedirte ("Danke, auf Wiedersehen").'
        ]
      }
    ]
  },

  // ============================================================
  // A1.1 — M2: Números, tiempo y fechas
  // ============================================================
  {
    id: 'a11-m2',
    icon: Hash,
    title: 'A1.1 · Números, tiempo y fechas',
    description: 'Números del 1 al 100, la hora, días, meses y cumpleaños.',
    lessons: [
      {
        id: 'a11-m2-l1',
        title: 'Números del 1 al 20',
        level: 'A1.1',
        scenario: 'Estás en una clase de alemán para principiantes y el profe hace de compañero de banco. Él te muestra tarjetas con números y te pide que los digas en voz alta. Después te dicta tres números para que los anotes y al final te pregunta tu edad. Trato informal, frases muy cortas, vocabulario de A1.1.',
        objectives: [
          'Decir los números del 1 al 5 en voz alta cuando el profe los muestra.',
          'Decir los números del 6 al 10 cuando el profe los muestra.',
          'Decir los números del 11 al 15 cuando el profe los muestra.',
          'Decir los números del 16 al 20 cuando el profe los muestra.',
          'Anotar o repetir tres números que el profe dicta.',
          'Decir tu edad usando "Ich bin ... Jahre alt".',
          'Preguntar la edad del profe ("Wie alt bist du?").'
        ]
      },
      {
        id: 'a11-m2-l2',
        title: 'Decenas y números hasta 100',
        level: 'A1.1',
        scenario: 'Estás en una tienda de electrodomésticos en Alemania y el profe hace de vendedor. Tenés que preguntar el precio de tres productos, entender los números que te dice y decir cuál te llevás. El vendedor puede ofrecerte un descuento o preguntarte cuánto querés gastar. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Preguntar el precio de un producto ("Was kostet das?").',
          'Entender y repetir precios entre 10 y 100.',
          'Decir una decena exacta ("zwanzig", "dreißig", "fünfzig").',
          'Preguntar por un número mayor ("Haben Sie das auch für ... Euro?").',
          'Decir cuánto querés gastar ("Ich möchte nicht mehr als ... Euro ausgeben").',
          'Elegir un producto ("Ich nehme das").',
          'Agradecer y despedirte ("Danke, auf Wiedersehen").'
        ]
      },
      {
        id: 'a11-m2-l3',
        title: 'La hora',
        level: 'A1.1',
        scenario: 'Estás en la calle en Alemania y el profe hace de transeúnte. Le preguntás la hora porque tenés una cita, él te la dice y vos tenés que confirmar si llegás o no. Después él te pregunta a qué hora tenés la cita y vos se lo decís. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Preguntar la hora ("Wie spät ist es?" o "Wie viel Uhr ist es?").',
          'Entender y repetir una hora exacta ("Es ist ... Uhr").',
          'Decir una hora con media ("Es ist halb ...").',
          'Preguntar a qué hora es algo ("Um wie viel Uhr ist das?").',
          'Decir a qué hora tenés una cita ("Um ... Uhr").',
          'Confirmar si llegás ("Das schaffe ich" o "Das ist zu spät").',
          'Agradecer y despedirte ("Danke, bis später").'
        ]
      },
      {
        id: 'a11-m2-l4',
        title: 'Días de la semana y meses',
        level: 'A1.1',
        scenario: 'Estás en una consulta médica en Alemania y el profe hace de recepcionista. Tenés que pedir un turno para la semana que viene, decir qué días te quedan bien y entender el día que te propone. Después él te pregunta en qué mes estás de vacaciones y vos se lo decís. Trato formal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Pedir un turno ("Ich möchte einen Termin").',
          'Decir un día de la semana ("Am Montag", "Am Mittwoch").',
          'Entender y repetir el día que te propone el recepcionista.',
          'Decir qué día te queda mejor ("Am Dienstag passt es gut").',
          'Nombrar un mes del año ("Im Januar", "Im Juli").',
          'Decir en qué mes tenés vacaciones ("Im ... habe ich Urlaub").',
          'Confirmar el turno y despedirte ("Danke, bis Montag").'
        ]
      },
      {
        id: 'a11-m2-l5',
        title: 'Fechas y cumpleaños',
        level: 'A1.1',
        scenario: 'Estás en una reunión de cumpleaños de un compañero de trabajo y el profe hace de otro invitado. Él te pregunta cuándo es tu cumpleaños y vos se lo decís. Después tenés que preguntarle el suyo, anotarlo y desearle feliz cumpleaños si corresponde. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Preguntar la fecha de cumpleaños ("Wann hast du Geburtstag?").',
          'Decir tu cumpleaños con día y mes ("Mein Geburtstag ist am ...").',
          'Entender y repetir la fecha que te dice el otro.',
          'Preguntar el año de nacimiento ("In welchem Jahr bist du geboren?").',
          'Decir tu año de nacimiento ("Ich bin ... geboren").',
          'Felicitar a alguien ("Alles Gute zum Geburtstag!").',
          'Despedirte de la reunión ("Danke für die Einladung, bis bald").'
        ]
      }
    ]
  },

  // ============================================================
  // A1.1 — M3: Familia, casa y personas
  // ============================================================
  {
    id: 'a11-m3',
    icon: Users,
    title: 'A1.1 · Familia, casa y personas',
    description: 'Familia, describir personas, casa, ubicación y mascotas.',
    lessons: [
      {
        id: 'a11-m3-l1',
        title: 'Mi familia',
        level: 'A1.1',
        scenario: 'Estás en una reunión familiar en Alemania y el profe hace de tu suegra. Ella te pregunta por tu familia: quiénes son, cómo se llaman y cuántos son. Vos tenés que responder y después preguntarle por su familia. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Decir cuántos hermanos tenés ("Ich habe ... Geschwister").',
          'Mencionar a tus padres ("Das sind meine Eltern").',
          'Decir el nombre de un familiar ("Meine Mutter heißt...").',
          'Preguntar por la familia del otro ("Und deine Familie?").',
          'Decir si tenés hijos o no ("Ich habe ... Kinder" / "Ich habe keine Kinder").',
          'Mencionar a tu pareja ("Das ist mein Mann / meine Frau").',
          'Despedirte de la reunión ("Danke, bis bald").'
        ]
      },
      {
        id: 'a11-m3-l2',
        title: 'Describir personas',
        level: 'A1.1',
        scenario: 'Estás en una fiesta de cumpleaños y el profe hace de amigo que no conoce a nadie. Él te pide que le describas a dos personas de la fiesta (edad aproximada, carácter, apariencia simple) y vos tenés que hacerlo. Después él te describe a alguien y vos tenés que adivinar quién es. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Decir la edad aproximada de una persona ("Er ist etwa 30 Jahre alt").',
          'Describir el carácter ("Er ist nett / freundlich / ruhig").',
          'Describir la apariencia ("Sie ist groß / klein / hat blonde Haare").',
          'Usar "Er ist..." o "Sie ist..." correctamente.',
          'Preguntar cómo es alguien ("Wie ist er?" / "Wie sieht sie aus?").',
          'Adivinar a quién describe el profe ("Ist das ...?").',
          'Despedirte de la fiesta ("Es war schön, bis bald").'
        ]
      },
      {
        id: 'a11-m3-l3',
        title: 'Mi casa',
        level: 'A1.1',
        scenario: 'Estás mostrándole tu departamento a un amigo alemán (el profe) que viene de visita. Él te pregunta cuántas habitaciones tiene, qué hay en cada una y dónde está la cocina. Vos tenés que responder y después preguntarle cómo es su casa. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Decir cuántas habitaciones tiene tu casa ("Meine Wohnung hat ... Zimmer").',
          'Nombrar habitaciones ("Das ist das Wohnzimmer / die Küche / das Schlafzimmer").',
          'Decir qué hay en una habitación ("Im Wohnzimmer ist ein Sofa").',
          'Preguntar cómo es la casa del otro ("Wie ist deine Wohnung?").',
          'Decir si te gusta tu casa ("Ich mag meine Wohnung").',
          'Mencionar un mueble u objeto ("Das ist ein Tisch / ein Bett").',
          'Despedirte del amigo ("Danke für den Besuch, bis bald").'
        ]
      },
      {
        id: 'a11-m3-l4',
        title: '¿Dónde está...?',
        level: 'A1.1',
        scenario: 'Estás en tu casa con un amigo alemán (el profe) y no encontrás tus llaves. Él te ayuda a buscarlas y te pregunta dónde están las cosas: en la mesa, en la cocina, cerca de la puerta. Vos tenés que responder usando preposiciones simples y después preguntarle dónde están otras cosas. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Preguntar dónde está algo ("Wo ist ...?").',
          'Decir que algo está en un lugar ("Die Schlüssel sind auf dem Tisch").',
          'Usar "in", "auf" y "neben" correctamente.',
          'Decir que algo no está ("Das ist nicht hier").',
          'Preguntar por otro objeto ("Und wo ist ...?").',
          'Confirmar la ubicación ("Ja, hier ist es").',
          'Agradecer y despedirte ("Danke für die Hilfe, bis bald").'
        ]
      },
      {
        id: 'a11-m3-l5',
        title: 'Mascotas y animales',
        level: 'A1.1',
        scenario: 'Estás en un parque en Alemania y el profe hace de dueño de un perro. Él te pregunta si tenés mascota, cómo se llama y qué tipo es. Vos tenés que responder y después preguntarle por su perro. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Decir si tenés mascota ("Ich habe einen Hund / eine Katze").',
          'Decir el nombre de tu mascota ("Mein Hund heißt...").',
          'Decir qué tipo de animal es ("Es ist ein Hund / eine Katze").',
          'Preguntar por la mascota del otro ("Hast du ein Haustier?").',
          'Preguntar cómo se llama su mascota ("Wie heißt dein Hund?").',
          'Decir algo sobre tu mascota ("Er ist klein / süß").',
          'Despedirte del dueño ("Bis bald, viel Spaß").'
        ]
      }
    ]
  },

  // ============================================================
  // A1.1 — M4: Panadería, café y compras simples
  // ============================================================
  {
    id: 'a11-m4',
    icon: Coffee,
    title: 'A1.1 · Panadería, café y compras simples',
    description: 'Pedir en panadería y cafetería, precios, pago y supermercado.',
    lessons: [
      {
        id: 'a11-m4-l1',
        title: 'En la panadería',
        level: 'A1.1',
        scenario: 'Estás en una panadería en Berlín a la mañana y el profe hace de panadero. Tenés que pedir un café y un pan usando "Ich möchte...", elegir qué tipo de pan querés y confirmar tu pedido. El panadero puede ofrecerte algo más o preguntarte si querés para llevar. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Saludar al panadero ("Guten Morgen").',
          'Pedir un café ("Ich möchte einen Kaffee, bitte").',
          'Pedir un pan ("Ich möchte ein Brot, bitte").',
          'Elegir un tipo de pan ("Ich nehme das / dieses").',
          'Decir si querés para llevar ("Zum Mitnehmen, bitte").',
          'Aceptar o rechazar una oferta ("Nein, danke" / "Ja, gerne").',
          'Agradecer y despedirte ("Danke, auf Wiedersehen").'
        ]
      },
      {
        id: 'a11-m4-l2',
        title: 'Precios y pago',
        level: 'A1.1',
        scenario: 'Estás en una panadería y el profe hace de panadero. Ya pediste lo tuyo, ahora tenés que preguntar el precio, entenderlo, pagar y recibir el vuelto. El panadero puede preguntarte si pagás en efectivo o con tarjeta. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Preguntar el precio ("Was kostet das?").',
          'Entender y repetir el precio ("Das kostet ... Euro").',
          'Decir cómo vas a pagar ("Ich zahle mit Karte / bar").',
          'Entregar el dinero ("Hier, bitte").',
          'Entender el vuelto ("Der Rest ist ... Euro").',
          'Agradecer ("Danke schön").',
          'Despedirte ("Einen schönen Tag noch").'
        ]
      },
      {
        id: 'a11-m4-l3',
        title: 'En la cafetería',
        level: 'A1.1',
        scenario: 'Estás en una cafetería en Alemania y el profe hace de barista. Tenés que pedir un café, elegir el tamaño, decir si querés leche o azúcar y confirmar si es para llevar. El barista puede preguntarte tu nombre para el pedido. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Pedir un café ("Ich möchte einen Kaffee").',
          'Elegir el tamaño ("Groß / klein, bitte").',
          'Decir si querés leche o azúcar ("Mit Milch / ohne Zucker").',
          'Decir si es para llevar o para tomar aquí ("Zum Mitnehmen / hier").',
          'Decir tu nombre cuando te lo piden ("Ich heiße...").',
          'Confirmar el pedido ("Ja, genau").',
          'Agradecer y despedirte ("Danke, bis bald").'
        ]
      },
      {
        id: 'a11-m4-l4',
        title: 'En el supermercado',
        level: 'A1.1',
        scenario: 'Estás en un supermercado en Alemania y el profe hace de empleado. Tenés que pedir frutas y verduras, decir cuánto querés y preguntar dónde está un producto. El empleado puede preguntarte si querés algo más. Trato formal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Pedir frutas o verduras ("Ich möchte Äpfel / Tomaten").',
          'Decir una cantidad ("Ein Kilo, bitte" / "Zwei Stück").',
          'Preguntar dónde está un producto ("Wo finde ich ...?").',
          'Entender la respuesta del empleado ("Im Regal dort").',
          'Decir si querés algo más ("Nein, das ist alles").',
          'Agradecer ("Danke schön").',
          'Despedirte ("Auf Wiedersehen").'
        ]
      },
      {
        id: 'a11-m4-l5',
        title: 'Preguntar por productos',
        level: 'A1.1',
        scenario: 'Estás en una tienda pequeña en Alemania y el profe hace de vendedor. Tenés que preguntar si tienen un producto, de qué marca, y si no lo tienen, preguntar por otro. El vendedor puede ofrecerte una alternativa. Trato formal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Preguntar si tienen algo ("Haben Sie ...?").',
          'Preguntar por una marca ("Haben Sie ... von ...?").',
          'Preguntar por otro producto si no hay ("Und ...?").',
          'Entender una alternativa ("Wir haben ...").',
          'Aceptar o rechazar la alternativa ("Ja, das nehme ich" / "Nein, danke").',
          'Preguntar el precio ("Was kostet das?").',
          'Agradecer y despedirte ("Danke, auf Wiedersehen").'
        ]
      }
    ]
  },

  // ============================================================
  // A1.1 — M5: Rutina diaria y verbos básicos
  // ============================================================
  {
    id: 'a11-m5',
    icon: Clock,
    title: 'A1.1 · Rutina diaria y verbos básicos',
    description: 'Rutina, querer/poder/tener, necesitar/pedir, gustos y preguntas básicas.',
    lessons: [
      {
        id: 'a11-m5-l1',
        title: 'Mi día',
        level: 'A1.1',
        scenario: 'Estás en una pausa de café en el trabajo y el profe hace de compañero. Él te pregunta cómo es tu día: a qué hora te levantás, qué desayunás, cuándo trabajás y cuándo dormís. Vos tenés que responder con frases simples y después preguntarle por su rutina. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Decir a qué hora te levantás ("Ich stehe um ... Uhr auf").',
          'Decir qué desayunás ("Ich frühstücke ...").',
          'Decir cuándo trabajás ("Ich arbeite von ... bis ...").',
          'Decir a qué hora dormís ("Ich schlafe um ... Uhr").',
          'Preguntar por la rutina del otro ("Und du? Wie ist dein Tag?").',
          'Usar "Ich" + verbo correctamente en presente.',
          'Despedirte de la pausa ("Bis später").'
        ]
      },
      {
        id: 'a11-m5-l2',
        title: 'Querer, poder, tener',
        level: 'A1.1',
        scenario: 'Estás en una tienda de muebles en Alemania y el profe hace de vendedor. Tenés que decir qué querés comprar, qué podés pagar y qué tenés en casa. El vendedor puede preguntarte si necesitás algo más. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Decir qué querés ("Ich möchte ...").',
          'Decir qué podés hacer ("Ich kann ...").',
          'Decir qué tenés ("Ich habe ...").',
          'Usar "Ich möchte" para pedir algo ("Ich möchte ein Sofa").',
          'Usar "Ich kann" para hablar de una posibilidad ("Ich kann das bezahlen").',
          'Usar "Ich habe" para hablar de lo que tenés ("Ich habe einen Tisch").',
          'Agradecer y despedirte ("Danke, auf Wiedersehen").'
        ]
      },
      {
        id: 'a11-m5-l3',
        title: 'Necesitar y pedir',
        level: 'A1.1',
        scenario: 'Estás en una farmacia en Alemania y el profe hace de farmacéutico. Tenés que decir qué necesitás, pedir un producto y preguntar si hay algo más barato. El farmacéutico puede preguntarte si tenés receta. Trato formal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Decir qué necesitás ("Ich brauche ...").',
          'Pedir un producto ("Ich möchte ...").',
          'Preguntar si hay algo más barato ("Haben Sie etwas Günstigeres?").',
          'Preguntar si necesitás receta ("Brauche ich ein Rezept?").',
          'Entender la respuesta ("Nein, das ist frei verkäuflich").',
          'Agradecer ("Danke schön").',
          'Despedirte ("Auf Wiedersehen").'
        ]
      },
      {
        id: 'a11-m5-l4',
        title: 'Gustos simples',
        level: 'A1.1',
        scenario: 'Estás en una cafetería con un amigo alemán (el profe) y él te pregunta qué te gusta comer y beber. Vos tenés que responder usando "Ich mag..." o "Ich mag... nicht", y después preguntarle lo mismo. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Decir qué te gusta ("Ich mag ...").',
          'Decir qué no te gusta ("Ich mag ... nicht").',
          'Preguntar qué le gusta al otro ("Was magst du?").',
          'Responder a una pregunta sobre gustos ("Ich mag Kaffee / Tee").',
          'Usar "gern" para expresar preferencia ("Ich trinke gern Kaffee").',
          'Preguntar por una preferencia ("Trinkst du gern Tee?").',
          'Despedirte del amigo ("Bis bald").'
        ]
      },
      {
        id: 'a11-m5-l5',
        title: 'Preguntas básicas',
        level: 'A1.1',
        scenario: 'Estás en una oficina de información turística en Alemania y el profe hace de informante. Tenés que hacer preguntas básicas (qué, dónde, cuándo, cómo, quién) para obtener información sobre un lugar. El informante te responde y vos tenés que confirmar lo que entendiste. Trato formal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Preguntar "¿Qué?" ("Was ist das?").',
          'Preguntar "¿Dónde?" ("Wo ist ...?").',
          'Preguntar "¿Cuándo?" ("Wann ist ...?").',
          'Preguntar "¿Cómo?" ("Wie komme ich ...?").',
          'Preguntar "¿Quién?" ("Wer ist ...?").',
          'Confirmar lo que entendiste ("Also, ...?").',
          'Agradecer y despedirte ("Danke, auf Wiedersehen").'
        ]
      }
    ]
  },

  // ============================================================
  // A1.1 — M6: Ciudad, transporte y direcciones
  // ============================================================
  {
    id: 'a11-m6',
    icon: MapPin,
    title: 'A1.1 · Ciudad, transporte y direcciones',
    description: 'Lugares de la ciudad, direcciones, transporte y llegada.',
    lessons: [
      {
        id: 'a11-m6-l1',
        title: 'En la ciudad',
        level: 'A1.1',
        scenario: 'Estás caminando por el centro de Berlín con un amigo alemán (el profe) que te va mostrando lugares. Él te nombra edificios y lugares (calle, plaza, estación, mercado) y te pregunta qué ves. Vos tenés que responder con frases simples y preguntarle qué es cada cosa. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Nombrar un lugar de la ciudad ("Das ist eine Straße / ein Platz").',
          'Decir qué hay en un lugar ("Hier ist ein Markt / ein Bahnhof").',
          'Preguntar qué es algo ("Was ist das?").',
          'Entender y repetir el nombre de un lugar.',
          'Decir si te gusta un lugar ("Das ist schön").',
          'Preguntar dónde está un lugar ("Wo ist der Bahnhof?").',
          'Despedirte del amigo ("Danke, bis bald").'
        ]
      },
      {
        id: 'a11-m6-l2',
        title: 'Preguntar direcciones',
        level: 'A1.1',
        scenario: 'Estás perdido en una ciudad alemana y el profe hace de transeúnte. Tenés que preguntarle cómo llegar a la estación de tren, entender sus indicaciones (a la derecha, a la izquierda, todo recto) y confirmar que entendiste. Después él te pregunta si necesitás algo más. Trato formal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Preguntar cómo llegar a un lugar ("Wie komme ich zum Bahnhof?").',
          'Preguntar dónde está un lugar ("Wo ist die Straße ...?").',
          'Entender "rechts", "links" y "geradeaus".',
          'Repetir la indicación para confirmar ("Also, rechts?").',
          'Preguntar si está lejos ("Ist das weit?").',
          'Agradecer ("Vielen Dank").',
          'Despedirte ("Auf Wiedersehen").'
        ]
      },
      {
        id: 'a11-m6-l3',
        title: 'Transporte básico',
        level: 'A1.1',
        scenario: 'Estás en una parada de autobús en Alemania y el profe hace de conductor. Tenés que preguntarle si el autobús va a tu destino, pedir un billete y preguntar cuánto cuesta. El conductor puede preguntarte si es ida o ida y vuelta. Trato formal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Preguntar si el autobús va a un lugar ("Fährt dieser Bus zum ...?").',
          'Pedir un billete ("Ich möchte eine Fahrkarte, bitte").',
          'Decir si es ida o ida y vuelta ("Einfach / hin und zurück").',
          'Preguntar el precio ("Was kostet das?").',
          'Entender y repetir el precio.',
          'Preguntar cuántas paradas hay ("Wie viele Haltestellen?").',
          'Agradecer y despedirte ("Danke, auf Wiedersehen").'
        ]
      },
      {
        id: 'a11-m6-l4',
        title: 'En la parada',
        level: 'A1.1',
        scenario: 'Estás en una parada de tren en Alemania y el profe hace de otro pasajero. Tenés que preguntarle qué línea va a tu destino, cuántas paradas faltan y si tenés que hacer transbordo. Él te responde y vos confirmás lo que entendiste. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Preguntar qué línea va a un lugar ("Welche Linie fährt zum ...?").',
          'Preguntar cuántas paradas faltan ("Wie viele Stationen noch?").',
          'Preguntar si hay que hacer transbordo ("Muss ich umsteigen?").',
          'Entender y repetir la respuesta ("Also, zwei Stationen?").',
          'Preguntar en qué andén sale ("Von welchem Gleis?").',
          'Agradecer ("Danke für die Hilfe").',
          'Despedirte ("Bis bald").'
        ]
      },
      {
        id: 'a11-m6-l5',
        title: 'Llegar y confirmar',
        level: 'A1.1',
        scenario: 'Estás llegando a tu destino en Alemania y el profe hace de amigo que te espera. Tenés que confirmar que llegaste, preguntar si es el lugar correcto y avisarle que estás ahí. Él te recibe y te pregunta cómo fue el viaje. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Decir que llegaste ("Ich bin da").',
          'Confirmar si es el lugar correcto ("Ist das hier ...?").',
          'Avisar que estás ahí ("Ich bin am Bahnhof").',
          'Responder cómo fue el viaje ("Der Zug war pünktlich").',
          'Preguntar dónde está el amigo ("Wo bist du?").',
          'Agradecer por esperar ("Danke, dass du wartest").',
          'Despedirte o continuar ("Lass uns gehen").'
        ]
      }
    ]
  },

  // ============================================================
  // A1.1 — M7: Sonidos y pronunciación clave
  // ============================================================
  {
    id: 'a11-m7',
    icon: Volume2,
    title: 'A1.1 · Sonidos y pronunciación clave',
    description: 'W/V, ß/ss, ch/sch, diéresis y ritmo.',
    lessons: [
      {
        id: 'a11-m7-l1',
        title: 'La W y la V',
        level: 'A1.1',
        scenario: 'Estás en una clase de pronunciación con un profesor alemán (el profe). Él te muestra palabras con W y con V (Wasser, Wein, Vater, vielleicht) y te pide que las repitas. Después te pide que leas una frase corta con esas palabras y te corrige la pronunciación. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Repetir correctamente palabras con W ("Wasser", "Wein").',
          'Repetir correctamente palabras con V ("Vater", "vielleicht").',
          'Distinguir el sonido de W y V al escuchar ("Ist das W oder V?").',
          'Leer una frase corta con W y V ("Wasser für den Vater").',
          'Pedir que repitan si no entendés ("Noch einmal, bitte").',
          'Repetir la frase corregida.',
          'Agradecer y despedirte ("Danke, bis bald").'
        ]
      },
      {
        id: 'a11-m7-l2',
        title: 'La ß y la ss',
        level: 'A1.1',
        scenario: 'Estás en una clase de pronunciación y el profe te muestra palabras con ß y con ss (Straße, groß, essen, Wasser). Te pide que las repitas y que leas una frase con ß. Después te explica cuándo se usa cada una y te pide que digas una palabra nueva con ß. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Repetir correctamente palabras con ß ("Straße", "groß").',
          'Repetir correctamente palabras con ss ("essen", "Wasser").',
          'Distinguir ß y ss al escuchar.',
          'Leer una frase corta con ß ("Die Straße ist groß").',
          'Decir una palabra nueva con ß.',
          'Pedir que repitan si no entendés.',
          'Agradecer y despedirte.'
        ]
      },
      {
        id: 'a11-m7-l3',
        title: 'La ch y la sch',
        level: 'A1.1',
        scenario: 'Estás en una clase de pronunciación y el profe te muestra palabras con ch (ich, Buch, machen) y con sch (Schule, schön, Tisch). Te pide que las repitas, que distingas los sonidos y que leas una frase con ambas. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Repetir correctamente palabras con ch ("ich", "Buch").',
          'Repetir correctamente palabras con sch ("Schule", "schön").',
          'Distinguir ch y sch al escuchar.',
          'Leer una frase corta con ch y sch ("Ich gehe zur Schule").',
          'Pedir que repitan si no entendés.',
          'Repetir la frase corregida.',
          'Agradecer y despedirte.'
        ]
      },
      {
        id: 'a11-m7-l4',
        title: 'Umlauts: ä, ö, ü',
        level: 'A1.1',
        scenario: 'Estás en una clase de pronunciación y el profe te muestra palabras con ä, ö y ü (Mädchen, schön, müde, fünf). Te pide que las repitas, que las distingas de las vocales sin diéresis y que leas una frase corta. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Repetir correctamente palabras con ä ("Mädchen", "spät").',
          'Repetir correctamente palabras con ö ("schön", "hören").',
          'Repetir correctamente palabras con ü ("müde", "fünf").',
          'Distinguir ä/ö/ü al escuchar.',
          'Leer una frase corta con diéresis ("Das Mädchen ist müde").',
          'Pedir que repitan si no entendés.',
          'Agradecer y despedirte.'
        ]
      },
      {
        id: 'a11-m7-l5',
        title: 'Acentos y ritmo',
        level: 'A1.1',
        scenario: 'Estás en una clase de pronunciación y el profe te muestra palabras compuestas y palabras con sílaba tónica (Bahnhof, Kaufhaus, Telefon). Te pide que las repitas marcando el acento y que leas una frase con ritmo. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Repetir palabras compuestas ("Bahnhof", "Kaufhaus").',
          'Marcar la sílaba tónica en palabras simples ("Telefon").',
          'Repetir una frase corta con ritmo ("Ich gehe zum Bahnhof").',
          'Pedir que repitan si no entendés.',
          'Repetir la frase corregida.',
          'Decir una palabra compuesta nueva.',
          'Agradecer y despedirte.'
        ]
      }
    ]
  },

  // ============================================================
  // A1.1 — M8: Repaso integrador A1.1
  // ============================================================
  {
    id: 'a11-m8',
    icon: RefreshCw,
    title: 'A1.1 · Repaso integrador',
    description: 'Repaso de presentación, números, familia, ciudad y rutina.',
    lessons: [
      {
        id: 'a11-m8-l1',
        title: 'Repaso: presentarse y saludar',
        level: 'A1.1',
        scenario: 'Estás en una fiesta de vecinos en Alemania y el profe hace de otro vecino. Tenés que saludar según la hora, presentarte con tu nombre y país, preguntar lo mismo y despedirte con cortesía. Él puede preguntarte cómo estás y de dónde sos. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Saludar según la hora ("Guten Tag / Abend").',
          'Presentarte con nombre y país ("Ich heiße..., ich komme aus...").',
          'Preguntar el nombre y el origen del otro.',
          'Responder a "Wie geht\'s?".',
          'Usar una fórmula de cortesía ("Freut mich").',
          'Despedirte ("Auf Wiedersehen / Tschüss").',
          'Mantener el intercambio al menos 4 turnos.'
        ]
      },
      {
        id: 'a11-m8-l2',
        title: 'Repaso: números y precios',
        level: 'A1.1',
        scenario: 'Estás en una panadería y el profe hace de panadero. Tenés que pedir dos productos, preguntar el precio, entenderlo, pagar y despedirte. El panadero puede ofrecerte algo más o preguntarte si es para llevar. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Pedir dos productos ("Ich möchte ... und ..., bitte").',
          'Preguntar el precio ("Was kostet das?").',
          'Entender y repetir el precio total.',
          'Decir si es para llevar ("Zum Mitnehmen, bitte").',
          'Pagar ("Ich zahle mit Karte / bar").',
          'Agradecer ("Danke schön").',
          'Despedirte ("Auf Wiedersehen").'
        ]
      },
      {
        id: 'a11-m8-l3',
        title: 'Repaso: familia y casa',
        level: 'A1.1',
        scenario: 'Estás en una videollamada con un amigo alemán (el profe) que te pregunta por tu familia y tu casa. Tenés que presentar a tu familia, decir cuántas habitaciones tiene tu casa y dónde está algo. Él te pregunta por su casa y vos le respondés. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Presentar a un familiar ("Das ist meine Mutter").',
          'Decir cuántas habitaciones tiene tu casa.',
          'Nombrar una habitación ("Das ist die Küche").',
          'Decir dónde está un objeto ("Die Schlüssel sind auf dem Tisch").',
          'Preguntar por la casa del otro ("Wie ist deine Wohnung?").',
          'Usar "in / auf / neben" correctamente.',
          'Despedirte de la llamada ("Bis bald").'
        ]
      },
      {
        id: 'a11-m8-l4',
        title: 'Repaso: ciudad y direcciones',
        level: 'A1.1',
        scenario: 'Estás en una ciudad alemana y el profe hace de transeúnte. Tenés que preguntar cómo llegar a la estación, entender las indicaciones y confirmar que entendiste. Después él te pregunta si necesitás algo más. Trato formal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Preguntar cómo llegar a un lugar ("Wie komme ich zum Bahnhof?").',
          'Entender "rechts", "links" y "geradeaus".',
          'Repetir la indicación para confirmar ("Also, rechts?").',
          'Preguntar si está lejos ("Ist das weit?").',
          'Preguntar por el transporte ("Welche Linie?").',
          'Agradecer ("Vielen Dank").',
          'Despedirte ("Auf Wiedersehen").'
        ]
      },
      {
        id: 'a11-m8-l5',
        title: 'Repaso: rutina y gustos',
        level: 'A1.1',
        scenario: 'Estás en una pausa de café con un amigo alemán (el profe) y él te pregunta cómo es tu día y qué te gusta hacer. Vos tenés que contar tu rutina, decir qué te gusta y preguntarle lo mismo. Trato informal, frases cortas, vocabulario de A1.1.',
        objectives: [
          'Decir a qué hora te levantás ("Ich stehe um ... Uhr auf").',
          'Decir qué desayunás ("Ich frühstücke ...").',
          'Decir qué te gusta ("Ich mag ...").',
          'Decir qué no te gusta ("Ich mag ... nicht").',
          'Preguntar por los gustos del otro ("Was magst du?").',
          'Usar "gern" para expresar preferencia ("Ich trinke gern Kaffee").',
          'Despedirte ("Bis bald").'
        ]
      }
    ]
  },

  // ============================================================
  // A1.2 — M1: Compras, ropa y restaurante
  // ============================================================
  {
    id: 'a12-m1',
    icon: ShoppingBag,
    title: 'A1.2 · Compras, ropa y restaurante',
    description: 'Ropa, cambios, restaurante y mercado.',
    lessons: [
      {
        id: 'a12-m1-l1',
        title: 'En la tienda de ropa',
        level: 'A1.2',
        scenario: 'Estás en una tienda de ropa en Alemania y el profe hace de vendedor. Tenés que pedir una prenda en tu talle, preguntar por un color y probártela. El vendedor puede preguntarte cómo te queda y ofrecerte otra opción. Trato formal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Pedir una prenda ("Ich möchte ein T-Shirt / eine Hose").',
          'Decir tu talle ("Ich habe Größe M / 38").',
          'Preguntar por un color ("Haben Sie das in Blau?").',
          'Pedir para probarte ("Kann ich das anprobieren?").',
          'Preguntar dónde está el probador ("Wo ist die Umkleidekabine?").',
          'Decir cómo te queda ("Das passt gut / Es ist zu groß").',
          'Agradecer y despedirte ("Danke, auf Wiedersehen").'
        ]
      },
      {
        id: 'a12-m1-l2',
        title: 'Cambiar o devolver',
        level: 'A1.2',
        scenario: 'Estás en una tienda de ropa en Alemania y el profe hace de vendedor. Volvés con una prenda que no te queda bien y tenés que pedir cambiarla por otro talle o color. El vendedor puede preguntarte si tenés el ticket y ofrecerte una alternativa. Trato formal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Decir que algo no te queda ("Das passt nicht").',
          'Pedir un cambio ("Kann ich das umtauschen?").',
          'Pedir otro talle ("Haben Sie das in Größe L?").',
          'Pedir otro color ("Haben Sie das in Schwarz?").',
          'Preguntar si necesitás el ticket ("Brauche ich den Kassenbon?").',
          'Aceptar o rechazar la alternativa ("Ja, das nehme ich" / "Nein, danke").',
          'Agradecer y despedirte ("Danke, auf Wiedersehen").'
        ]
      },
      {
        id: 'a12-m1-l3',
        title: 'En el restaurante: pedir',
        level: 'A1.2',
        scenario: 'Estás en un restaurante en Alemania y el profe hace de camarero. Tenés que pedir el menú, elegir un plato y una bebida, y preguntar qué recomienda. El camarero puede preguntarte si querés entrada o postre. Trato formal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Pedir el menú ("Die Speisekarte, bitte").',
          'Elegir un plato ("Ich möchte ...").',
          'Pedir una bebida ("Ich möchte ein Wasser / ein Bier").',
          'Preguntar qué recomienda ("Was empfehlen Sie?").',
          'Preguntar si hay entrada o postre ("Haben Sie eine Vorspeise / ein Dessert?").',
          'Confirmar el pedido ("Ja, das ist alles").',
          'Agradecer ("Danke schön").'
        ]
      },
      {
        id: 'a12-m1-l4',
        title: 'En el restaurante: pagar',
        level: 'A1.2',
        scenario: 'Estás terminando de comer en un restaurante en Alemania y el profe hace de camarero. Tenés que pedir la cuenta, preguntar si podés pagar con tarjeta, dividir la cuenta si hace falta y dejar propina. El camarero puede preguntarte si todo estuvo bien. Trato formal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Pedir la cuenta ("Die Rechnung, bitte").',
          'Preguntar si podés pagar con tarjeta ("Kann ich mit Karte zahlen?").',
          'Pedir dividir la cuenta ("Getrennt, bitte").',
          'Entender el total ("Das macht ... Euro").',
          'Dejar propina ("Stimmt so").',
          'Decir que todo estuvo bien ("Es war sehr gut").',
          'Agradecer y despedirte ("Danke, auf Wiedersehen").'
        ]
      },
      {
        id: 'a12-m1-l5',
        title: 'En el mercado',
        level: 'A1.2',
        scenario: 'Estás en un mercado de agricultores en Alemania y el profe hace de vendedor. Tenés que pedir frutas y verduras, preguntar por el origen, pedir una cantidad y pagar. El vendedor puede ofrecerte una degustación o preguntarte si querés algo más. Trato informal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Pedir frutas o verduras ("Ich möchte Tomaten / Äpfel").',
          'Preguntar por el origen ("Woher kommen die Tomaten?").',
          'Pedir una cantidad ("Ein halbes Kilo, bitte").',
          'Preguntar el precio ("Was kostet das?").',
          'Aceptar o rechazar una degustación ("Ja, gerne" / "Nein, danke").',
          'Pagar ("Hier, bitte").',
          'Agradecer y despedirte ("Danke, bis bald").'
        ]
      }
    ]
  },

  // ============================================================
  // A1.2 — M2: Tiempo libre, clima y planes
  // ============================================================
  {
    id: 'a12-m2',
    icon: Sun,
    title: 'A1.2 · Tiempo libre, clima y planes',
    description: 'Fin de semana, clima, hobbies, planes e invitaciones.',
    lessons: [
      {
        id: 'a12-m2-l1',
        title: 'Fin de semana',
        level: 'A1.2',
        scenario: 'Estás en una pausa de café en el trabajo y el profe hace de compañero. Él te pregunta qué hacés normalmente el fin de semana y vos tenés que contar dos o tres actividades. Después le preguntás qué hace él y reaccionás a su respuesta. Trato informal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Decir qué hacés el fin de semana ("Am Wochenende ...").',
          'Usar "gern" para expresar preferencia ("Ich gehe gern spazieren").',
          'Mencionar dos actividades distintas.',
          'Preguntar qué hace el otro ("Und du? Was machst du am Wochenende?").',
          'Reaccionar a la respuesta del otro ("Das klingt gut").',
          'Decir si salís o te quedás en casa ("Ich bleibe zu Hause" / "Ich gehe aus").',
          'Despedirte de la pausa ("Bis später").'
        ]
      },
      {
        id: 'a12-m2-l2',
        title: 'El clima',
        level: 'A1.2',
        scenario: 'Estás en la calle en Alemania y el profe hace de vecino. Él te habla del clima de hoy y de mañana: sol, frío, lluvia. Vos tenés que entender, responder y preguntarle qué tiempo va a hacer el fin de semana. Trato informal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Preguntar por el clima ("Wie ist das Wetter heute?").',
          'Decir cómo está el clima ("Es ist sonnig / kalt / regnerisch").',
          'Entender el pronóstico simple ("Morgen regnet es").',
          'Preguntar por el fin de semana ("Wie wird das Wetter am Wochenende?").',
          'Reaccionar al clima ("Oh, das ist schön / nicht so gut").',
          'Decir qué te gusta del clima ("Ich mag Sonne").',
          'Despedirte del vecino ("Bis bald").'
        ]
      },
      {
        id: 'a12-m2-l3',
        title: 'Hobbies y deportes',
        level: 'A1.2',
        scenario: 'Estás en un club deportivo en Alemania y el profe hace de otro socio. Él te pregunta qué deportes te gustan, con qué frecuencia los practicás y si querés probar algo nuevo. Vos tenés que responder y preguntarle lo mismo. Trato informal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Decir qué deporte te gusta ("Ich mag Fußball / Schwimmen").',
          'Decir con qué frecuencia lo practicás ("Ich spiele zweimal pro Woche").',
          'Preguntar qué deporte le gusta al otro ("Welchen Sport magst du?").',
          'Preguntar con qué frecuencia ("Wie oft spielst du?").',
          'Expresar interés en probar algo nuevo ("Ich möchte ... ausprobieren").',
          'Reaccionar a la respuesta del otro ("Interessant!").',
          'Despedirte del socio ("Bis bald").'
        ]
      },
      {
        id: 'a12-m2-l4',
        title: 'Hacer planes',
        level: 'A1.2',
        scenario: 'Estás en una cafetería con un amigo alemán (el profe) y quieren hacer algo el sábado. Tenés que proponer un plan, preguntar si tiene tiempo y coordinar hora y lugar. Él puede proponer otra cosa o decir que no puede. Trato informal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Proponer un plan ("Wollen wir ...?").',
          'Preguntar si tiene tiempo ("Hast du Zeit am Samstag?").',
          'Proponer una hora ("Um ... Uhr?").',
          'Proponer un lugar ("Im Café / im Park?").',
          'Reaccionar a una contrapropuesta ("Das passt gut").',
          'Confirmar el plan ("Also, Samstag um ... Uhr").',
          'Despedirte ("Bis Samstag!").'
        ]
      },
      {
        id: 'a12-m2-l5',
        title: 'Invitaciones y respuestas',
        level: 'A1.2',
        scenario: 'Estás en una reunión de amigos en Alemania y el profe hace de anfitrión. Él te invita a una fiesta el viernes y vos tenés que aceptar o rechazar con cortesía, preguntar qué llevar y confirmar. Él puede preguntarte si querés llevar a alguien. Trato informal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Aceptar una invitación ("Ja, gerne! Danke für die Einladung").',
          'Rechazar con cortesía ("Leider kann ich nicht, danke trotzdem").',
          'Preguntar qué llevar ("Was soll ich mitbringen?").',
          'Preguntar a qué hora ("Um wie viel Uhr?").',
          'Preguntar si podés llevar a alguien ("Kann ich jemanden mitbringen?").',
          'Confirmar asistencia ("Ich komme gerne").',
          'Despedirte ("Bis Freitag!").'
        ]
      }
    ]
  },

  // ============================================================
  // A1.2 — M3: Trabajo básico y estudios
  // ============================================================
  {
    id: 'a12-m3',
    icon: Briefcase,
    title: 'A1.2 · Trabajo básico y estudios',
    description: 'Rol profesional, oficina, teléfono, correo y estudios.',
    lessons: [
      {
        id: 'a12-m3-l1',
        title: 'Presentar tu rol',
        level: 'A1.2',
        scenario: 'Estás en una reunión de networking en Alemania y el profe hace de colega. Él te pregunta a qué te dedicás, en qué empresa trabajás y de dónde sos. Vos tenés que responder y después preguntarle lo mismo. Trato formal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Decir tu profesión ("Ich arbeite als ...").',
          'Decir en qué empresa trabajás ("Ich arbeite bei ...").',
          'Decir de dónde sos ("Ich komme aus ...").',
          'Preguntar a qué se dedica el otro ("Was machen Sie beruflich?").',
          'Preguntar en qué empresa trabaja ("Wo arbeiten Sie?").',
          'Describir tu área ("Ich arbeite im Bereich ...").',
          'Despedirte formalmente ("Auf Wiedersehen").'
        ]
      },
      {
        id: 'a12-m3-l2',
        title: 'En la oficina',
        level: 'A1.2',
        scenario: 'Estás en una oficina en Alemania y el profe hace de colega. Él te pide ayuda con la impresora, te pregunta dónde está un documento y te pide que le mandes un correo. Vos tenés que responder y pedir lo que necesitás. Trato informal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Pedir ayuda ("Kannst du mir helfen?").',
          'Preguntar dónde está algo ("Wo ist der Drucker?").',
          'Decir que algo no funciona ("Der Drucker funktioniert nicht").',
          'Pedir que manden un correo ("Schick mir eine E-Mail").',
          'Ofrecer ayuda ("Ich kann dir helfen").',
          'Confirmar una tarea ("Ich mache das").',
          'Despedirte de la oficina ("Bis später").'
        ]
      },
      {
        id: 'a12-m3-l3',
        title: 'Hablar por teléfono',
        level: 'A1.2',
        scenario: 'Estás llamando a una oficina en Alemania y el profe hace de recepcionista. Tenés que presentarte, pedir hablar con una persona, dejar un mensaje si no está y confirmar. El recepcionista puede preguntarte de parte de quién llamás. Trato formal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Presentarte por teléfono ("Hier ist ...").',
          'Pedir hablar con alguien ("Kann ich mit ... sprechen?").',
          'Preguntar si está disponible ("Ist ... da?").',
          'Dejar un mensaje ("Können Sie ... ausrichten?").',
          'Confirmar un mensaje ("Also, ...?").',
          'Agradecer ("Vielen Dank").',
          'Despedirte ("Auf Wiederhören").'
        ]
      },
      {
        id: 'a12-m3-l4',
        title: 'Correo simple',
        level: 'A1.2',
        scenario: 'Estás escribiendo un correo a un colega alemán (el profe) para pedirle un documento. Tenés que saludar, explicar qué necesitás, pedir confirmación y despedirte. Él te responde y vos confirmás. Trato formal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Saludar en un correo ("Guten Tag ...").',
          'Explicar qué necesitás ("Ich brauche ...").',
          'Pedir un documento ("Können Sie mir ... schicken?").',
          'Pedir confirmación ("Bitte bestätigen Sie").',
          'Responder a un correo ("Danke für Ihre Nachricht").',
          'Confirmar recepción ("Ich habe das erhalten").',
          'Despedirte ("Mit freundlichen Grüßen").'
        ]
      },
      {
        id: 'a12-m3-l5',
        title: 'Estudios y cursos',
        level: 'A1.2',
        scenario: 'Estás en una escuela de idiomas en Alemania y el profe hace de coordinador. Él te pregunta qué estudiás, qué curso hacés y desde cuándo. Vos tenés que responder y preguntarle por los cursos que ofrece. Trato formal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Decir qué estudiás ("Ich lerne Deutsch").',
          'Decir qué curso hacés ("Ich mache einen Kurs").',
          'Decir desde cuándo ("Seit ... Monaten").',
          'Preguntar por un curso ("Haben Sie einen Kurs für ...?").',
          'Preguntar por el horario ("Wann ist der Kurs?").',
          'Preguntar por el precio ("Was kostet der Kurs?").',
          'Agradecer y despedirte ("Danke, auf Wiedersehen").'
        ]
      }
    ]
  },

  // ============================================================
  // A1.2 — M4: Salud, cuerpo y emergencias simples
  // ============================================================
  {
    id: 'a12-m4',
    icon: HeartPulse,
    title: 'A1.2 · Salud, cuerpo y emergencias simples',
    description: 'Médico, farmacia, cuerpo, emergencias y turnos.',
    lessons: [
      {
        id: 'a12-m4-l1',
        title: 'En el médico: síntomas',
        level: 'A1.2',
        scenario: 'Estás en la consulta de un médico en Alemania y el profe hace de doctor. Tenés que decir qué te duele, desde cuándo y qué síntomas tenés. El médico puede preguntarte si tenés fiebre o si tomás medicación. Trato formal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Decir qué te duele ("Ich habe Kopfschmerzen / Bauchschmerzen").',
          'Decir desde cuándo ("Seit gestern / seit zwei Tagen").',
          'Decir si tenés fiebre ("Ich habe Fieber").',
          'Responder si tomás medicación ("Nein, ich nehme keine Medikamente").',
          'Preguntar qué podés hacer ("Was kann ich tun?").',
          'Entender una indicación simple ("Nehmen Sie ...").',
          'Agradecer y despedirte ("Danke, auf Wiedersehen").'
        ]
      },
      {
        id: 'a12-m4-l2',
        title: 'En la farmacia',
        level: 'A1.2',
        scenario: 'Estás en una farmacia en Alemania y el profe hace de farmacéutico. Tenés que pedir un medicamento para el dolor de cabeza, preguntar si necesitás receta y cómo tomarlo. El farmacéutico puede ofrecerte una alternativa. Trato formal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Pedir un medicamento ("Ich brauche etwas gegen Kopfschmerzen").',
          'Preguntar si necesitás receta ("Brauche ich ein Rezept?").',
          'Preguntar cómo tomarlo ("Wie nehme ich das?").',
          'Entender la dosis ("Zweimal täglich").',
          'Aceptar o rechazar una alternativa ("Ja, das nehme ich" / "Nein, danke").',
          'Preguntar el precio ("Was kostet das?").',
          'Agradecer y despedirte ("Danke, auf Wiedersehen").'
        ]
      },
      {
        id: 'a12-m4-l3',
        title: 'Cuerpo humano',
        level: 'A1.2',
        scenario: 'Estás en una clase de alemán y el profe hace de profesor. Él te señala partes del cuerpo y te pide que las nombres. Después te pide que digas qué te duele usando esas partes. Trato informal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Nombrar la cabeza y el abdomen ("Kopf", "Bauch").',
          'Nombrar brazos y piernas ("Arm", "Bein").',
          'Nombrar ojos, oídos, boca ("Auge", "Ohr", "Mund").',
          'Decir qué te duele ("Mir tut der Kopf weh").',
          'Preguntar qué le duele al otro ("Was tut dir weh?").',
          'Repetir una palabra corregida.',
          'Agradecer y despedirte ("Danke, bis bald").'
        ]
      },
      {
        id: 'a12-m4-l4',
        title: 'Emergencias simples',
        level: 'A1.2',
        scenario: 'Estás en la calle en Alemania y ves a alguien que se siente mal (el profe). Tenés que preguntarle qué le pasa, ofrecer ayuda y llamar a un médico si hace falta. Él te responde y vos confirmás qué hacer. Trato informal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Preguntar qué le pasa ("Was ist los?").',
          'Ofrecer ayuda ("Kann ich Ihnen helfen?").',
          'Decir que hay que llamar a un médico ("Wir rufen einen Arzt").',
          'Pedir que espere ("Warten Sie bitte").',
          'Preguntar si necesita algo ("Brauchen Sie etwas?").',
          'Confirmar que la ayuda viene ("Der Arzt kommt gleich").',
          'Despedirte o quedarte ("Ich bleibe bei Ihnen").'
        ]
      },
      {
        id: 'a12-m4-l5',
        title: 'Turnos y horarios médicos',
        level: 'A1.2',
        scenario: 'Estás llamando a un consultorio en Alemania y el profe hace de recepcionista. Tenés que pedir un turno, decir qué día te queda bien, preguntar por el horario y confirmar. El recepcionista puede preguntarte si es urgente. Trato formal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Pedir un turno ("Ich möchte einen Termin").',
          'Decir qué día te queda bien ("Am Dienstag passt es gut").',
          'Preguntar por el horario ("Um wie viel Uhr?").',
          'Decir si es urgente ("Es ist dringend").',
          'Confirmar el turno ("Also, Dienstag um ... Uhr").',
          'Preguntar qué llevar ("Was soll ich mitbringen?").',
          'Agradecer y despedirte ("Danke, auf Wiederhören").'
        ]
      }
    ]
  },

  // ============================================================
  // A1.2 — M5: Pronunciación y fluidez A1.2
  // ============================================================
  {
    id: 'a12-m5',
    icon: Mic,
    title: 'A1.2 · Pronunciación y fluidez',
    description: 'Vocales largas/cortas, diptongos, r alemana, entonación y fluidez.',
    lessons: [
      {
        id: 'a12-m5-l1',
        title: 'Vocales largas y cortas',
        level: 'A1.2',
        scenario: 'Estás en una clase de pronunciación con un profesor alemán (el profe). Él te muestra pares de palabras con vocal larga y corta (Staat/Stadt, Uhr/Null, Boot/Bett) y te pide que las repitas marcando la diferencia. Después te pide que leas una frase corta con esas palabras. Trato informal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Repetir palabras con vocal larga ("Staat", "Uhr", "Boot").',
          'Repetir palabras con vocal corta ("Stadt", "Null", "Bett").',
          'Distinguir vocal larga y corta al escuchar.',
          'Leer una frase corta con ambas ("Der Staat ist eine Stadt").',
          'Pedir que repitan si no entendés ("Noch einmal, bitte").',
          'Repetir la frase corregida.',
          'Agradecer y despedirte ("Danke, bis bald").'
        ]
      },
      {
        id: 'a12-m5-l2',
        title: 'Diptongos: ei, au, eu/äu',
        level: 'A1.2',
        scenario: 'Estás en una clase de pronunciación y el profe te muestra palabras con diptongos (Wein, Haus, Leute, Häuser). Te pide que las repitas, que distingas los sonidos y que leas una frase con cada uno. Trato informal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Repetir palabras con "ei" ("Wein", "eins").',
          'Repetir palabras con "au" ("Haus", "auch").',
          'Repetir palabras con "eu/äu" ("Leute", "Häuser").',
          'Distinguir los diptongos al escuchar.',
          'Leer una frase corta con diptongos ("Die Leute im Haus trinken Wein").',
          'Pedir que repitan si no entendés.',
          'Agradecer y despedirte.'
        ]
      },
      {
        id: 'a12-m5-l3',
        title: 'La r alemana y la r final',
        level: 'A1.2',
        scenario: 'Estás en una clase de pronunciación y el profe te muestra palabras con r al inicio y al final (rot, Straße, Vater, Bier). Te pide que las repitas y que notes cómo la r final suena más suave. Después te pide que leas una frase corta. Trato informal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Repetir palabras con r inicial ("rot", "Straße").',
          'Repetir palabras con r final ("Vater", "Bier").',
          'Notar la diferencia de la r final.',
          'Leer una frase corta con ambas ("Der Vater trinkt Bier").',
          'Pedir que repitan si no entendés.',
          'Repetir la frase corregida.',
          'Agradecer y despedirte.'
        ]
      },
      {
        id: 'a12-m5-l4',
        title: 'Entonación de preguntas',
        level: 'A1.2',
        scenario: 'Estás en una clase de pronunciación y el profe te enseña cómo entonar preguntas: las de sí/no suben al final, las de W bajan. Te da ejemplos y te pide que los repitas y que hagas tus propias preguntas. Trato informal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Repetir una pregunta de sí/no con entonación ascendente ("Kommst du?").',
          'Repetir una pregunta W con entonación descendente ("Wo bist du?").',
          'Hacer una pregunta de sí/no propia.',
          'Hacer una pregunta W propia.',
          'Distinguir el tipo de pregunta por la entonación.',
          'Pedir que repitan si no entendés.',
          'Agradecer y despedirte.'
        ]
      },
      {
        id: 'a12-m5-l5',
        title: 'Fluidez en frases cortas',
        level: 'A1.2',
        scenario: 'Estás en una clase de pronunciación y el profe te pide que leas en voz alta tres frases cortas de la vida cotidiana, con ritmo y sin pausas largas. Después te pide que repitas una de ellas de memoria. Trato informal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Leer en voz alta una frase cotidiana con ritmo.',
          'Leer una segunda frase sin pausas largas.',
          'Leer una tercera frase con entonación adecuada.',
          'Repetir de memoria una de las frases.',
          'Pedir que repitan si no entendés.',
          'Repetir la frase corregida.',
          'Agradecer y despedirte.'
        ]
      }
    ]
  },

  // ============================================================
  // A1.2 — M6: Trámites y servicios
  // ============================================================
  {
    id: 'a12-m6',
    icon: Landmark,
    title: 'A1.2 · Trámites y servicios',
    description: 'Banco, correo, municipalidad, alquiler y reparaciones.',
    lessons: [
      {
        id: 'a12-m6-l1',
        title: 'En el banco',
        level: 'A1.2',
        scenario: 'Estás en un banco en Alemania y el profe hace de empleado. Tenés que preguntar por una cuenta, pedir información sobre una tarjeta y preguntar cómo sacar dinero. El empleado puede pedirte tu documento. Trato formal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Preguntar por una cuenta ("Ich möchte ein Konto eröffnen").',
          'Pedir información sobre una tarjeta ("Wie funktioniert die Karte?").',
          'Preguntar cómo sacar dinero ("Wie kann ich Geld abheben?").',
          'Entender una explicación simple ("Am Automaten").',
          'Preguntar por comisiones ("Gibt es Gebühren?").',
          'Agradecer ("Vielen Dank").',
          'Despedirte ("Auf Wiedersehen").'
        ]
      },
      {
        id: 'a12-m6-l2',
        title: 'En el correo',
        level: 'A1.2',
        scenario: 'Estás en una oficina de correos en Alemania y el profe hace de empleado. Tenés que enviar una carta o un paquete, preguntar el precio y el tiempo de envío. El empleado puede preguntarte si es urgente. Trato formal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Pedir enviar una carta o paquete ("Ich möchte einen Brief / ein Paket schicken").',
          'Preguntar el precio ("Was kostet das?").',
          'Preguntar el tiempo de envío ("Wie lange dauert das?").',
          'Decir si es urgente ("Es ist nicht dringend").',
          'Preguntar por un sello ("Haben Sie Briefmarken?").',
          'Agradecer ("Danke schön").',
          'Despedirte ("Auf Wiedersehen").'
        ]
      },
      {
        id: 'a12-m6-l3',
        title: 'En la municipalidad',
        level: 'A1.2',
        scenario: 'Estás en la municipalidad de una ciudad alemana y el profe hace de empleado. Tenés que pedir un formulario de registro, preguntar qué documentos necesitás y confirmar el trámite. El empleado puede preguntarte por tu dirección. Trato formal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Pedir un formulario ("Ich brauche ein Formular").',
          'Preguntar qué documentos necesitás ("Welche Dokumente brauche ich?").',
          'Decir tu dirección ("Ich wohne in der ...straße").',
          'Preguntar cuánto tarda el trámite ("Wie lange dauert das?").',
          'Confirmar el trámite ("Also, ich muss ... ausfüllen").',
          'Agradecer ("Vielen Dank").',
          'Despedirte ("Auf Wiedersehen").'
        ]
      },
      {
        id: 'a12-m6-l4',
        title: 'Alquiler y vivienda',
        level: 'A1.2',
        scenario: 'Estás buscando departamento en Alemania y el profe hace de dueño. Tenés que preguntar por el alquiler, la cantidad de habitaciones y si incluye servicios. El dueño puede preguntarte por tu trabajo. Trato formal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Preguntar por el alquiler ("Wie hoch ist die Miete?").',
          'Preguntar cuántas habitaciones tiene ("Wie viele Zimmer hat die Wohnung?").',
          'Preguntar si incluye servicios ("Sind die Nebenkosten inklusive?").',
          'Preguntar desde cuándo está disponible ("Ab wann ist die Wohnung frei?").',
          'Responder sobre tu trabajo ("Ich arbeite als ...").',
          'Preguntar si podés visitar el departamento ("Kann ich die Wohnung sehen?").',
          'Agradecer y despedirte ("Danke, auf Wiedersehen").'
        ]
      },
      {
        id: 'a12-m6-l5',
        title: 'Servicios y reparaciones',
        level: 'A1.2',
        scenario: 'Estás en tu casa en Alemania y algo se rompió. El profe hace de técnico. Tenés que explicar qué no funciona, pedir un turno y preguntar cuánto cuesta la reparación. El técnico puede preguntarte cuándo estás en casa. Trato informal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Explicar qué no funciona ("Die Heizung funktioniert nicht").',
          'Pedir un turno ("Wann können Sie kommen?").',
          'Decir cuándo estás en casa ("Ich bin ab ... Uhr zu Hause").',
          'Preguntar cuánto cuesta ("Was kostet die Reparatur?").',
          'Preguntar si trae herramientas ("Bringen Sie Werkzeug mit?").',
          'Confirmar el turno ("Also, morgen um ... Uhr").',
          'Agradecer y despedirte ("Danke, bis morgen").'
        ]
      }
    ]
  },

  // ============================================================
  // A1.2 — M7: Viajes y repaso integrador A1.2
  // ============================================================
  {
    id: 'a12-m7',
    icon: Plane,
    title: 'A1.2 · Viajes y repaso integrador',
    description: 'Tren, aeropuerto, hotel, equipaje y repaso final.',
    lessons: [
      {
        id: 'a12-m7-l1',
        title: 'En la estación de tren',
        level: 'A1.2',
        scenario: 'Estás en una estación de tren en Alemania y el profe hace de empleado. Tenés que comprar un billete, preguntar por el andén y la hora de salida, y confirmar el viaje. El empleado puede preguntarte si es ida y vuelta. Trato formal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Pedir un billete ("Ich möchte eine Fahrkarte nach ...").',
          'Decir si es ida y vuelta ("Hin und zurück, bitte").',
          'Preguntar por el andén ("Von welchem Gleis fährt der Zug?").',
          'Preguntar la hora de salida ("Wann fährt der Zug ab?").',
          'Preguntar la duración del viaje ("Wie lange dauert die Fahrt?").',
          'Confirmar el billete ("Also, um ... Uhr, Gleis ...").',
          'Agradecer y despedirte ("Danke, auf Wiedersehen").'
        ]
      },
      {
        id: 'a12-m7-l2',
        title: 'En el aeropuerto',
        level: 'A1.2',
        scenario: 'Estás en un aeropuerto en Alemania y el profe hace de empleado de check-in. Tenés que presentar tu pasaporte, facturar una valija y preguntar por la puerta de embarque. El empleado puede preguntarte si preferís ventana o pasillo. Trato formal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Presentar tu pasaporte ("Hier ist mein Pass").',
          'Facturar una valija ("Ich möchte einen Koffer aufgeben").',
          'Pedir ventana o pasillo ("Fenster / Gang, bitte").',
          'Preguntar por la puerta de embarque ("Wo ist das Gate?").',
          'Preguntar la hora de embarque ("Wann ist das Boarding?").',
          'Confirmar la información ("Also, Gate ... um ... Uhr").',
          'Agradecer y despedirte ("Danke, auf Wiedersehen").'
        ]
      },
      {
        id: 'a12-m7-l3',
        title: 'En el hotel',
        level: 'A1.2',
        scenario: 'Estás en la recepción de un hotel en Alemania y el profe hace de recepcionista. Tenés una reserva a tu nombre y tenés que confirmarla, preguntar por el desayuno y pedir la llave. El recepcionista puede preguntarte cuántas noches te quedás. Trato formal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Confirmar una reserva ("Ich habe eine Reservierung auf den Namen ...").',
          'Preguntar por el desayuno ("Ist das Frühstück inklusive?").',
          'Preguntar a qué hora es ("Ab wann gibt es Frühstück?").',
          'Pedir la llave ("Kann ich den Schlüssel haben?").',
          'Decir cuántas noches te quedás ("Ich bleibe zwei Nächte").',
          'Preguntar por el wifi ("Wie heißt das WLAN?").',
          'Agradecer y despedirte ("Danke, auf Wiedersehen").'
        ]
      },
      {
        id: 'a12-m7-l4',
        title: 'Equipaje y objetos de viaje',
        level: 'A1.2',
        scenario: 'Estás haciendo la valija para un viaje y el profe hace de amigo que te ayuda. Él te pregunta qué llevás, si tenés pasaporte y si llevás mucho equipaje. Vos tenés que responder y preguntarle qué lleva él. Trato informal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Nombrar objetos de viaje ("Koffer", "Rucksack", "Pass").',
          'Decir qué llevás ("Ich nehme ... mit").',
          'Preguntar qué lleva el otro ("Was nimmst du mit?").',
          'Preguntar si tiene pasaporte ("Hast du deinen Pass?").',
          'Decir si llevás mucho equipaje ("Ich habe viel / wenig Gepäck").',
          'Preguntar si falta algo ("Fehlt etwas?").',
          'Despedirte ("Bis bald, gute Reise!").'
        ]
      },
      {
        id: 'a12-m7-l5',
        title: 'Repaso integrador A1.2',
        level: 'A1.2',
        scenario: 'Estás en un viaje corto en Alemania y el profe hace de amigo que te acompaña. Durante la conversación tenés que comprar un billete, preguntar por el hotel, pedir algo en un restaurante y resolver un problema simple (por ejemplo, un retraso). Trato informal, frases cortas, vocabulario de A1.2.',
        objectives: [
          'Comprar un billete ("Ich möchte eine Fahrkarte nach ...").',
          'Preguntar por el hotel ("Wo ist das Hotel?").',
          'Pedir en un restaurante ("Ich möchte ...").',
          'Preguntar el precio ("Was kostet das?").',
          'Resolver un problema ("Der Zug hat Verspätung").',
          'Pedir ayuda ("Kannst du mir helfen?").',
          'Despedirte del viaje ("Danke, bis bald").'
        ]
      }
    ]
  }
];
