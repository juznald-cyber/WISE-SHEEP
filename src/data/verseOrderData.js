// WISE SHEEP - Banco de Versículos Bíblicos (Reina-Valera 1960) para "¡Ordena el Versículo!"
// 120 versículos verificados en 3 niveles: Semilla (Fácil, 5-6 piezas), Discípulo (Medio, 7-8 piezas), Maestro (Difícil, 9-11 piezas).

export const VERSE_ORDER_LEVELS = {
  EASY: { id: 'EASY', name: 'Semilla (Fácil)', color: 'from-emerald-500 to-teal-600', badge: '🌱' },
  MEDIUM: { id: 'MEDIUM', name: 'Discípulo (Medio)', color: 'from-amber-500 to-orange-600', badge: '📜' },
  HARD: { id: 'HARD', name: 'Maestro (Difícil)', color: 'from-purple-600 to-indigo-700', badge: '👑' }
};

/**
 * Normaliza texto bíblico para comparar la frase armada por el jugador contra el versículo real,
 * tolerando diferencias de puntuación, mayúsculas y fragmentos repetidos equivalentes.
 */
export function normalizeVerseText(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Desordena los fragmentos de un versículo garantizando que el resultado
 * NUNCA coincida con el orden correcto ni con su texto normalizado.
 */
export function scrambleVerseChunks(chunks = []) {
  const list = Array.isArray(chunks) ? [...chunks] : [];
  if (list.length <= 1) return list;

  const expectedNorm = normalizeVerseText(list.join(' '));
  let candidate = [...list];

  for (let attempt = 0; attempt < 25; attempt++) {
    candidate = [...list];
    for (let i = candidate.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [candidate[i], candidate[j]] = [candidate[j], candidate[i]];
    }
    if (normalizeVerseText(candidate.join(' ')) !== expectedNorm) {
      return candidate;
    }
  }

  // Respaldo determinístico (rotación) si el azar repitió el orden original
  candidate = [...list.slice(1), list[0]];
  if (normalizeVerseText(candidate.join(' ')) === expectedNorm && candidate.length >= 2) {
    [candidate[0], candidate[candidate.length - 1]] = [candidate[candidate.length - 1], candidate[0]];
  }
  return candidate;
}

/**
 * Verifica si los índices seleccionados por el jugador forman el versículo correcto.
 */
export function isVerseOrderCorrect(orderedIndices, shuffledChunks, expectedChunks) {
  if (!Array.isArray(orderedIndices) || !Array.isArray(shuffledChunks) || !Array.isArray(expectedChunks)) {
    return false;
  }
  if (orderedIndices.length !== shuffledChunks.length || shuffledChunks.length !== expectedChunks.length) {
    return false;
  }

  const seen = new Set();
  const assembled = [];
  for (const rawIdx of orderedIndices) {
    const idx = Number(rawIdx);
    if (!Number.isInteger(idx) || idx < 0 || idx >= shuffledChunks.length || seen.has(idx)) {
      return false;
    }
    seen.add(idx);
    assembled.push(shuffledChunks[idx]);
  }

  return normalizeVerseText(assembled.join(' ')) === normalizeVerseText(expectedChunks.join(' '));
}

export const VERSE_ORDER_DATABASE = [
  // =========================================================================
  // NIVEL FÁCIL: SEMILLA (40 versículos icónicos y cortos, 5 a 6 piezas)
  // =========================================================================
  {
    id: 'vo_e1',
    level: 'EASY',
    category: 'Fe y Fortaleza',
    verse: 'Filipenses 4:13',
    fullText: 'Todo lo puedo en Cristo que me fortalece.',
    chunks: ['todo', 'lo puedo', 'en Cristo', 'que me', 'fortalece'],
    explanation: 'Pablo enseña que la verdadera fuerza para superar cualquier circunstancia viene de Cristo.'
  },
  {
    id: 'vo_e2',
    level: 'EASY',
    category: 'Salmos',
    verse: 'Salmos 23:1',
    fullText: 'Jehová es mi pastor; nada me faltará.',
    chunks: ['Jehová', 'es mi', 'pastor', 'nada me', 'faltará'],
    explanation: 'Uno de los salmos más amados de David, declarando el cuidado completo de Dios.'
  },
  {
    id: 'vo_e3',
    level: 'EASY',
    category: 'Antiguo Testamento',
    verse: 'Génesis 1:1',
    fullText: 'En el principio creó Dios los cielos y la tierra.',
    chunks: ['en el principio', 'creó Dios', 'los cielos', 'y la', 'tierra'],
    explanation: 'El primer versículo de toda la Biblia presenta a Dios como Creador soberano.'
  },
  {
    id: 'vo_e4',
    level: 'EASY',
    category: 'Salmos',
    verse: 'Salmos 119:105',
    fullText: 'Lámpara es a mis pies tu palabra, y lumbrera a mi camino.',
    chunks: ['lámpara es', 'a mis pies', 'tu palabra', 'y lumbrera', 'a mi camino'],
    explanation: 'La Palabra de Dios ilumina cada paso y nos guía por senda segura.'
  },
  {
    id: 'vo_e5',
    level: 'EASY',
    category: 'Evangelios',
    verse: 'Juan 14:6',
    fullText: 'Jesús le dijo: Yo soy el camino, y la verdad, y la vida.',
    chunks: ['Jesús le dijo', 'yo soy', 'el camino', 'y la verdad', 'y la vida'],
    explanation: 'Jesús respondió a Tomás revelando que Él es el único acceso al Padre.'
  },
  {
    id: 'vo_e6',
    level: 'EASY',
    category: 'Amor y Vida',
    verse: '1 Juan 4:8',
    fullText: 'El que no ama, no ha conocido a Dios; porque Dios es amor.',
    chunks: ['el que no ama', 'no ha conocido', 'a Dios', 'porque Dios', 'es amor'],
    explanation: 'El apóstol Juan resume la esencia misma del carácter divino: Dios es amor.'
  },
  {
    id: 'vo_e7',
    level: 'EASY',
    category: 'Salmos',
    verse: 'Salmos 46:1',
    fullText: 'Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones.',
    chunks: ['Dios es', 'nuestro amparo', 'y fortaleza', 'nuestro pronto auxilio', 'en las tribulaciones'],
    explanation: 'Un canto de confianza inquebrantable en la protección de Dios en tiempos difíciles.'
  },
  {
    id: 'vo_e8',
    level: 'EASY',
    category: 'Sabiduría',
    verse: 'Proverbios 3:5',
    fullText: 'Fíate de Jehová de todo tu corazón, y no te apoyes en tu propia prudencia.',
    chunks: ['fíate de Jehová', 'de todo', 'tu corazón', 'y no te apoyes', 'en tu propia prudencia'],
    explanation: 'Salomón nos llama a confiar plenamente en Dios más allá de nuestro propio entendimiento.'
  },
  {
    id: 'vo_e9',
    level: 'EASY',
    category: 'Salmos',
    verse: 'Salmos 118:24',
    fullText: 'Este es el día que hizo Jehová; nos gozaremos y alegraremos en él.',
    chunks: ['este es el día', 'que hizo Jehová', 'nos gozaremos', 'y alegraremos', 'en él'],
    explanation: 'Cada nuevo día es un regalo de Dios que merece ser recibido con gratitud y gozo.'
  },
  {
    id: 'vo_e10',
    level: 'EASY',
    category: 'Salmos',
    verse: 'Salmos 150:6',
    fullText: 'Todo lo que respira alabe a JAH. Aleluya.',
    chunks: ['todo', 'lo que respira', 'alabe', 'a JAH', 'aleluya'],
    explanation: 'El cierre majestuoso del libro de los Salmos invitando a toda la creación a alabar a Dios.'
  },
  {
    id: 'vo_e11',
    level: 'EASY',
    category: 'Salmos',
    verse: 'Salmos 37:4',
    fullText: 'Deléitate asimismo en Jehová, y él te concederá las peticiones de tu corazón.',
    chunks: ['deléitate asimismo', 'en Jehová', 'y él te concederá', 'las peticiones', 'de tu corazón'],
    explanation: 'Cuando nuestro gozo está en Dios, nuestros deseos se alinean con Su buena voluntad.'
  },
  {
    id: 'vo_e12',
    level: 'EASY',
    category: 'Evangelios',
    verse: 'Juan 8:32',
    fullText: 'Y conoceréis la verdad, y la verdad os hará libres.',
    chunks: ['y conoceréis', 'la verdad', 'y la verdad', 'os hará', 'libres'],
    explanation: 'Jesús promete verdadera libertad espiritual a quienes permanecen en Su palabra.'
  },
  {
    id: 'vo_e13',
    level: 'EASY',
    category: 'Cartas de Pablo',
    verse: '2 Corintios 5:7',
    fullText: 'Porque por fe andamos, no por vista.',
    chunks: ['porque', 'por fe', 'andamos', 'no por', 'vista'],
    explanation: 'La vida cristiana confía en las promesas de Dios incluso cuando no vemos todo el panorama.'
  },
  {
    id: 'vo_e14',
    level: 'EASY',
    category: 'Cartas de Pablo',
    verse: '1 Tesalonicenses 5:16-18',
    fullText: 'Estad siempre gozosos. Orad sin cesar. Dad gracias en todo.',
    chunks: ['estad siempre', 'gozosos', 'orad sin cesar', 'dad gracias', 'en todo'],
    explanation: 'Tres pilares prácticos de la voluntad de Dios para cada creyente: gozo, oración y gratitud.'
  },
  {
    id: 'vo_e15',
    level: 'EASY',
    category: 'Promesas',
    verse: 'Jeremías 33:3',
    fullText: 'Clama a mí, y yo te responderé, y te enseñaré cosas grandes y ocultas que tú no conoces.',
    chunks: ['clama a mí', 'y yo te responderé', 'y te enseñaré', 'cosas grandes y ocultas', 'que tú no conoces'],
    explanation: 'Una invitación directa de Dios a buscarlo en oración con fe expectante.'
  },
  {
    id: 'vo_e16',
    level: 'EASY',
    category: 'Evangelios',
    verse: 'Mateo 5:14',
    fullText: 'Vosotros sois la luz del mundo; una ciudad asentada sobre un monte no se puede esconder.',
    chunks: ['vosotros sois', 'la luz del mundo', 'una ciudad asentada', 'sobre un monte', 'no se puede esconder'],
    explanation: 'En el Sermón del Monte, Jesús llama a sus seguidores a reflejar Su luz ante todos.'
  },
  {
    id: 'vo_e17',
    level: 'EASY',
    category: 'Salmos',
    verse: 'Salmos 27:1',
    fullText: 'Jehová es mi luz y mi salvación; ¿de quién temeré?',
    chunks: ['Jehová es', 'mi luz', 'y mi salvación', 'de quién', 'temeré'],
    explanation: 'Cuando Dios ilumina y guarda nuestra vida, el temor pierde su poder sobre nosotros.'
  },
  {
    id: 'vo_e18',
    level: 'EASY',
    category: 'Sabiduría',
    verse: 'Proverbios 1:7',
    fullText: 'El principio de la sabiduría es el temor de Jehová.',
    chunks: ['el principio', 'de la sabiduría', 'es el temor', 'de', 'Jehová'],
    explanation: 'La verdadera sabiduría comienza con una reverencia profunda y respeto hacia Dios.'
  },
  {
    id: 'vo_e19',
    level: 'EASY',
    category: 'Cartas de Pablo',
    verse: 'Romanos 8:31',
    fullText: 'Si Dios es por nosotros, ¿quién contra nosotros?',
    chunks: ['si Dios', 'es por', 'nosotros', 'quién contra', 'nosotros'],
    explanation: 'Declaración triunfal de seguridad espiritual en el amor protector de Dios.'
  },
  {
    id: 'vo_e20',
    level: 'EASY',
    category: 'Fe y Fortaleza',
    verse: 'Santiago 4:7',
    fullText: 'Someteos, pues, a Dios; resistid al diablo, y huirá de vosotros.',
    chunks: ['someteos pues', 'a Dios', 'resistid al diablo', 'y huirá', 'de vosotros'],
    explanation: 'La victoria espiritual nace primero de rendirnos a Dios y mantenernos firmes en Él.'
  },
  {
    id: 'vo_e21',
    level: 'EASY',
    category: 'Salmos',
    verse: 'Salmos 56:3',
    fullText: 'En el día que temo, yo en ti confío.',
    chunks: ['en el día', 'que temo', 'yo', 'en ti', 'confío'],
    explanation: 'David nos muestra que la fe no es ausencia de pruebas, sino decidir confiar en Dios en medio de ellas.'
  },
  {
    id: 'vo_e22',
    level: 'EASY',
    category: 'Evangelios',
    verse: 'Mateo 11:28',
    fullText: 'Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar.',
    chunks: ['venid a mí', 'todos los que estáis', 'trabajados y cargados', 'y yo os haré', 'descansar'],
    explanation: 'La tierna invitación de Jesús a entregarle nuestras cargas y encontrar paz real.'
  },
  {
    id: 'vo_e23',
    level: 'EASY',
    category: 'Salmos',
    verse: 'Salmos 100:5',
    fullText: 'Porque Jehová es bueno; para siempre es su misericordia.',
    chunks: ['porque Jehová', 'es bueno', 'para siempre', 'es su', 'misericordia'],
    explanation: 'La bondad y misericordia de Dios no cambian con el tiempo; permanecen para siempre.'
  },
  {
    id: 'vo_e24',
    level: 'EASY',
    category: 'Amor y Vida',
    verse: '1 Corintios 16:14',
    fullText: 'Todas vuestras cosas sean hechas con amor.',
    chunks: ['todas', 'vuestras cosas', 'sean hechas', 'con', 'amor'],
    explanation: 'Una regla breve y poderosa de Pablo: que el amor sea el sello de cada acción.'
  },
  {
    id: 'vo_e25',
    level: 'EASY',
    category: 'Promesas',
    verse: 'Salmos 34:8',
    fullText: 'Gustad, y ved que es bueno Jehová; dichoso el hombre que confía en él.',
    chunks: ['gustad y ved', 'que es bueno Jehová', 'dichoso el hombre', 'que confía', 'en él'],
    explanation: 'David invita a experimentar personalmente la fidelidad y bondad del Señor.'
  },
  {
    id: 'vo_e26',
    level: 'EASY',
    category: 'Sabiduría',
    verse: 'Proverbios 17:17',
    fullText: 'En todo tiempo ama el amigo, y es como un hermano en tiempo de angustia.',
    chunks: ['en todo tiempo', 'ama el amigo', 'y es como un hermano', 'en tiempo', 'de angustia'],
    explanation: 'La amistad verdadera permanece leal tanto en la alegría como en las dificultades.'
  },
  {
    id: 'vo_e27',
    level: 'EASY',
    category: 'Evangelios',
    verse: 'Marcos 9:23',
    fullText: 'Si puedes creer, al que cree todo le es posible.',
    chunks: ['si puedes', 'creer', 'al que cree', 'todo le es', 'posible'],
    explanation: 'Jesús animó al padre de un joven enfermo a poner su confianza plena en el poder de Dios.'
  },
  {
    id: 'vo_e28',
    level: 'EASY',
    category: 'Salmos',
    verse: 'Salmos 19:1',
    fullText: 'Los cielos cuentan la gloria de Dios, y el firmamento anuncia la obra de sus manos.',
    chunks: ['los cielos cuentan', 'la gloria de Dios', 'y el firmamento', 'anuncia la obra', 'de sus manos'],
    explanation: 'Toda la naturaleza da testimonio visible de la grandeza del Creador.'
  },
  {
    id: 'vo_e29',
    level: 'EASY',
    category: 'Fe y Fortaleza',
    verse: 'Hebreos 13:8',
    fullText: 'Jesucristo es el mismo ayer, y hoy, y por los siglos.',
    chunks: ['Jesucristo es', 'el mismo', 'ayer y hoy', 'y por', 'los siglos'],
    explanation: 'La fidelidad, el amor y el poder de Jesús jamás cambian.'
  },
  {
    id: 'vo_e30',
    level: 'EASY',
    category: 'Salmos',
    verse: 'Salmos 136:1',
    fullText: 'Alabad a Jehová, porque él es bueno, porque para siempre es su misericordia.',
    chunks: ['alabad a Jehová', 'porque él es bueno', 'porque para siempre', 'es su', 'misericordia'],
    explanation: 'El estribillo que recorre todo el Salmo 136 celebrando la misericordia eterna de Dios.'
  },
  {
    id: 'vo_e31',
    level: 'EASY',
    category: 'Evangelios',
    verse: 'Lucas 1:37',
    fullText: 'Porque nada hay imposible para Dios.',
    chunks: ['porque', 'nada hay', 'imposible', 'para', 'Dios'],
    explanation: 'Las palabras del ángel Gabriel a María recordándole que el poder de Dios no tiene límites.'
  },
  {
    id: 'vo_e32',
    level: 'EASY',
    category: 'Sabiduría',
    verse: 'Proverbios 15:1',
    fullText: 'La blanda respuesta quita la ira; mas la palabra áspera hace subir el furor.',
    chunks: ['la blanda respuesta', 'quita la ira', 'mas la palabra áspera', 'hace subir', 'el furor'],
    explanation: 'Responder con mansedumbre y paz desactiva los conflictos en vez de encenderlos.'
  },
  {
    id: 'vo_e33',
    level: 'EASY',
    category: 'Promesas',
    verse: '1 Pedro 5:7',
    fullText: 'Echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros.',
    chunks: ['echando toda', 'vuestra ansiedad', 'sobre él', 'porque él tiene', 'cuidado de vosotros'],
    explanation: 'Pedro nos recuerda que podemos soltar nuestras preocupaciones en las manos de Dios.'
  },
  {
    id: 'vo_e34',
    level: 'EASY',
    category: 'Salmos',
    verse: 'Salmos 51:10',
    fullText: 'Crea en mí, oh Dios, un corazón limpio, y renueva un espíritu recto dentro de mí.',
    chunks: ['crea en mí oh Dios', 'un corazón limpio', 'y renueva', 'un espíritu recto', 'dentro de mí'],
    explanation: 'La oración sincera de arrepentimiento y restauración escrita por el rey David.'
  },
  {
    id: 'vo_e35',
    level: 'EASY',
    category: 'Evangelios',
    verse: 'Mateo 7:7',
    fullText: 'Pedid, y se os dará; buscad, y hallaréis; llamad, y se os abrirá.',
    chunks: ['pedid', 'y se os dará', 'buscad y hallaréis', 'llamad', 'y se os abrirá'],
    explanation: 'Jesús anima a perseverar en la oración con plena confianza en la bondad del Padre.'
  },
  {
    id: 'vo_e36',
    level: 'EASY',
    category: 'Amor y Vida',
    verse: '1 Juan 4:19',
    fullText: 'Nosotros le amamos a él, porque él nos amó primero.',
    chunks: ['nosotros', 'le amamos a él', 'porque él', 'nos amó', 'primero'],
    explanation: 'Nuestro amor hacia Dios es una respuesta al amor eterno que Él nos mostró primero.'
  },
  {
    id: 'vo_e37',
    level: 'EASY',
    category: 'Salmos',
    verse: 'Salmos 121:2',
    fullText: 'Mi socorro viene de Jehová, que hizo los cielos y la tierra.',
    chunks: ['mi socorro', 'viene de Jehová', 'que hizo', 'los cielos', 'y la tierra'],
    explanation: 'El salmista alza sus ojos sabiendo que su ayuda proviene del Creador del universo.'
  },
  {
    id: 'vo_e38',
    level: 'EASY',
    category: 'Cartas de Pablo',
    verse: 'Filipenses 4:4',
    fullText: 'Regocijaos en el Señor siempre. Otra vez digo: ¡Regocijaos!',
    chunks: ['regocijaos', 'en el Señor', 'siempre', 'otra vez digo', 'regocijaos'],
    explanation: 'Aun estando en prisión, Pablo nos enseña que el gozo verdadero nace en el Señor.'
  },
  {
    id: 'vo_e39',
    level: 'EASY',
    category: 'Sabiduría',
    verse: 'Proverbios 16:3',
    fullText: 'Encomienda a Jehová tus obras, y tus pensamientos serán afirmados.',
    chunks: ['encomienda', 'a Jehová', 'tus obras', 'y tus pensamientos', 'serán afirmados'],
    explanation: 'Cuando entregamos nuestros planes al Señor, Él trae dirección y firmeza.'
  },
  {
    id: 'vo_e40',
    level: 'EASY',
    category: 'Evangelios',
    verse: 'Mateo 18:20',
    fullText: 'Porque donde están dos o tres congregados en mi nombre, allí estoy yo en medio de ellos.',
    chunks: ['porque donde están', 'dos o tres', 'congregados en mi nombre', 'allí estoy yo', 'en medio de ellos'],
    explanation: 'Promesa de la presencia cercana de Jesús cuando nos reunimos para buscarle.'
  },

  // =========================================================================
  // NIVEL MEDIO: DISCÍPULO (40 versículos memorables, 7 a 8 piezas)
  // =========================================================================
  {
    id: 'vo_m1',
    level: 'MEDIUM',
    category: 'Salvación',
    verse: 'Juan 3:16',
    fullText: 'Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.',
    chunks: ['porque de tal manera', 'amó Dios al mundo', 'que ha dado', 'a su Hijo unigénito', 'para que todo aquel', 'que en él cree', 'no se pierda', 'mas tenga vida eterna'],
    explanation: 'El versículo central del Evangelio que resume el inmenso amor redentor de Dios.'
  },
  {
    id: 'vo_m2',
    level: 'MEDIUM',
    category: 'Promesas',
    verse: 'Romanos 8:28',
    fullText: 'Y sabemos que a los que aman a Dios, todas las cosas les ayudan a bien, esto es, a los que conforme a su propósito son llamados.',
    chunks: ['y sabemos que', 'a los que aman a Dios', 'todas las cosas', 'les ayudan a bien', 'esto es', 'a los que conforme', 'a su propósito', 'son llamados'],
    explanation: 'Dios tiene el poder de transformar aun las pruebas en bendición para quienes le aman.'
  },
  {
    id: 'vo_m3',
    level: 'MEDIUM',
    category: 'Promesas',
    verse: 'Jeremías 29:11',
    fullText: 'Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis.',
    chunks: ['porque yo sé', 'los pensamientos', 'que tengo acerca de vosotros', 'dice Jehová', 'pensamientos de paz', 'y no de mal', 'para daros el fin', 'que esperáis'],
    explanation: 'Palabra de esperanza dada al pueblo en el exilio: Dios diseña un futuro lleno de paz.'
  },
  {
    id: 'vo_m4',
    level: 'MEDIUM',
    category: 'Fe y Fortaleza',
    verse: 'Josué 1:9',
    fullText: 'Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo en dondequiera que vayas.',
    chunks: ['mira que te mando', 'que te esfuerces', 'y seas valiente', 'no temas ni desmayes', 'porque Jehová tu Dios', 'estará contigo', 'en dondequiera', 'que vayas'],
    explanation: 'Dios animó a Josué al asumir el liderazgo de Israel asegurándole Su compañía constante.'
  },
  {
    id: 'vo_m5',
    level: 'MEDIUM',
    category: 'Fe y Fortaleza',
    verse: 'Isaías 41:10',
    fullText: 'No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo; siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia.',
    chunks: ['no temas', 'porque yo estoy contigo', 'no desmayes', 'porque yo soy tu Dios', 'que te esfuerzo', 'siempre te ayudaré', 'siempre te sustentaré', 'con la diestra de mi justicia'],
    explanation: 'Una de las promesas más poderosas de respaldo, fuerza y sostén en toda la Escritura.'
  },
  {
    id: 'vo_m6',
    level: 'MEDIUM',
    category: 'Evangelios',
    verse: 'Mateo 6:33',
    fullText: 'Mas buscad primeramente el reino de Dios y su justicia, y todas estas cosas os serán añadidas.',
    chunks: ['mas buscad', 'primeramente', 'el reino de Dios', 'y su justicia', 'y todas estas cosas', 'os serán', 'añadidas'],
    explanation: 'Cuando ponemos a Dios en primer lugar, Él se encarga de suplir nuestras necesidades.'
  },
  {
    id: 'vo_m7',
    level: 'MEDIUM',
    category: 'Salvación',
    verse: 'Efesios 2:8-9',
    fullText: 'Porque por gracia sois salvos por medio de la fe; y esto no de vosotros, pues es don de Dios; no por obras, para que nadie se gloríe.',
    chunks: ['porque por gracia', 'sois salvos', 'por medio de la fe', 'y esto no de vosotros', 'pues es don de Dios', 'no por obras', 'para que nadie', 'se gloríe'],
    explanation: 'La salvación no se compra con méritos humanos: es un regalo inmerecido de la gracia de Dios.'
  },
  {
    id: 'vo_m8',
    level: 'MEDIUM',
    category: 'Salvación',
    verse: 'Romanos 6:23',
    fullText: 'Porque la paga del pecado es muerte, mas la dádiva de Dios es vida eterna en Cristo Jesús Señor nuestro.',
    chunks: ['porque la paga', 'del pecado', 'es muerte', 'mas la dádiva de Dios', 'es vida eterna', 'en Cristo Jesús', 'Señor nuestro'],
    explanation: 'Contraste claro entre la consecuencia del pecado y el regalo de vida eterna en Jesús.'
  },
  {
    id: 'vo_m9',
    level: 'MEDIUM',
    category: 'Fe y Fortaleza',
    verse: '2 Timoteo 1:7',
    fullText: 'Porque no nos ha dado Dios espíritu de cobardía, sino de poder, de amor y de dominio propio.',
    chunks: ['porque no nos ha dado', 'Dios espíritu', 'de cobardía', 'sino de poder', 'de amor', 'y de', 'dominio propio'],
    explanation: 'Pablo recuerda a Timoteo que el Espíritu Santo nos equipa con valentía, amor y templanza.'
  },
  {
    id: 'vo_m10',
    level: 'MEDIUM',
    category: 'Fe y Fortaleza',
    verse: 'Hebreos 11:1',
    fullText: 'Es, pues, la fe la certeza de lo que se espera, la convicción de lo que no se ve.',
    chunks: ['es pues', 'la fe', 'la certeza', 'de lo que se espera', 'la convicción', 'de lo que', 'no se ve'],
    explanation: 'La definición clásica de la fe que abre la galería de los héroes bíblicos en Hebreos 11.'
  },
  {
    id: 'vo_m11',
    level: 'MEDIUM',
    category: 'Salmos',
    verse: 'Salmos 91:1-2',
    fullText: 'El que habita al abrigo del Altísimo morará bajo la sombra del Omnipotente. Diré yo a Jehová: Esperanza mía, y castillo mío.',
    chunks: ['el que habita', 'al abrigo del Altísimo', 'morará bajo la sombra', 'del Omnipotente', 'diré yo a Jehová', 'esperanza mía', 'y castillo mío'],
    explanation: 'El refugio más seguro del creyente es vivir cerca de la presencia de Dios.'
  },
  {
    id: 'vo_m12',
    level: 'MEDIUM',
    category: 'Profetas',
    verse: 'Isaías 40:31',
    fullText: 'Pero los que esperan a Jehová tendrán nuevas fuerzas; levantarán alas como las águilas; correrán, y no se cansarán; caminarán, y no se fatigarán.',
    chunks: ['pero los que esperan', 'a Jehová', 'tendrán nuevas fuerzas', 'levantarán alas', 'como las águilas', 'correrán y no se cansarán', 'caminarán y no', 'se fatigarán'],
    explanation: 'Quienes confían y esperan en el Señor reciben renovación sobrenatural en medio del cansancio.'
  },
  {
    id: 'vo_m13',
    level: 'MEDIUM',
    category: 'Cartas de Pablo',
    verse: 'Romanos 12:2',
    fullText: 'No os conforméis a este siglo, sino transformaos por medio de la renovación de vuestro entendimiento, para que comprobéis cuál sea la buena voluntad de Dios.',
    chunks: ['no os conforméis', 'a este siglo', 'sino transformaos', 'por medio de la renovación', 'de vuestro entendimiento', 'para que comprobéis', 'cuál sea la buena', 'voluntad de Dios'],
    explanation: 'Una mente renovada por la Palabra nos permite discernir y vivir la voluntad de Dios.'
  },
  {
    id: 'vo_m14',
    level: 'MEDIUM',
    category: 'Evangelios',
    verse: 'Juan 16:33',
    fullText: 'Estas cosas os he hablado para que en mí tengáis paz. En el mundo tendréis aflicción; pero confiad, yo he vencido al mundo.',
    chunks: ['estas cosas os he hablado', 'para que en mí', 'tengáis paz', 'en el mundo', 'tendréis aflicción', 'pero confiad', 'yo he vencido', 'al mundo'],
    explanation: 'Jesús no oculta que habrá pruebas, pero garantiza Su paz porque Él ya venció.'
  },
  {
    id: 'vo_m15',
    level: 'MEDIUM',
    category: 'Sabiduría',
    verse: 'Proverbios 4:23',
    fullText: 'Sobre toda cosa guardada, guarda tu corazón; porque de él mana la vida.',
    chunks: ['sobre toda', 'cosa guardada', 'guarda', 'tu corazón', 'porque de él', 'mana', 'la vida'],
    explanation: 'Cuidar lo que entra en nuestro corazón y mente protege el rumbo de toda nuestra vida.'
  },
  {
    id: 'vo_m16',
    level: 'MEDIUM',
    category: 'Cartas de Pablo',
    verse: 'Filipenses 4:6',
    fullText: 'Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias.',
    chunks: ['por nada', 'estéis afanosos', 'sino sean conocidas', 'vuestras peticiones', 'delante de Dios', 'en toda oración y ruego', 'con acción', 'de gracias'],
    explanation: 'El antídoto bíblico contra la preocupación es llevar cada inquietud a Dios con oración y gratitud.'
  },
  {
    id: 'vo_m17',
    level: 'MEDIUM',
    category: 'Amor y Vida',
    verse: '1 Corintios 13:4',
    fullText: 'El amor es sufrido, es benigno; el amor no tiene envidia, el amor no es jactancioso, no se envanece.',
    chunks: ['el amor es sufrido', 'es benigno', 'el amor no tiene', 'envidia', 'el amor no es', 'jactancioso', 'no se envanece'],
    explanation: 'El célebre capítulo del amor describe cómo el amor verdadero se demuestra con paciencia y humildad.'
  },
  {
    id: 'vo_m18',
    level: 'MEDIUM',
    category: 'Evangelios',
    verse: 'Mateo 28:19',
    fullText: 'Por tanto, id, y haced discípulos a todas las naciones, bautizándolos en el nombre del Padre, y del Hijo, y del Espíritu Santo.',
    chunks: ['por tanto id', 'y haced discípulos', 'a todas las naciones', 'bautizándolos', 'en el nombre del Padre', 'y del Hijo', 'y del Espíritu Santo'],
    explanation: 'La Gran Comisión entregada por Jesús resucitado a toda la iglesia.'
  },
  {
    id: 'vo_m19',
    level: 'MEDIUM',
    category: 'Cartas de Pablo',
    verse: '2 Corintios 5:17',
    fullText: 'De modo que si alguno está en Cristo, nueva criatura es; las cosas viejas pasaron; he aquí todas son hechas nuevas.',
    chunks: ['de modo que', 'si alguno está en Cristo', 'nueva criatura es', 'las cosas viejas', 'pasaron', 'he aquí todas', 'son hechas nuevas'],
    explanation: 'En Cristo no recibimos un simple remiendo, sino un comienzo completamente nuevo.'
  },
  {
    id: 'vo_m20',
    level: 'MEDIUM',
    category: 'Salmos',
    verse: 'Salmos 23:4',
    fullText: 'Aunque ande en valle de sombra de muerte, no temeré mal alguno, porque tú estarás conmigo; tu vara y tu cayado me infundirán aliento.',
    chunks: ['aunque ande en valle', 'de sombra de muerte', 'no temeré mal alguno', 'porque tú estarás', 'conmigo', 'tu vara y tu cayado', 'me infundirán aliento'],
    explanation: 'Aun en los momentos más oscuros, el Buen Pastor camina a nuestro lado.'
  },
  {
    id: 'vo_m21',
    level: 'MEDIUM',
    category: 'Profetas',
    verse: 'Isaías 53:5',
    fullText: 'Mas él herido fue por nuestras rebeliones, molido por nuestros pecados; el castigo de nuestra paz fue sobre él, y por su llaga fuimos nosotros curados.',
    chunks: ['mas él herido fue', 'por nuestras rebeliones', 'molido por', 'nuestros pecados', 'el castigo de nuestra paz', 'fue sobre él', 'y por su llaga', 'fuimos nosotros curados'],
    explanation: 'Profecía mesiánica escrita siglos antes anunciando el sacrificio redentor de Jesús.'
  },
  {
    id: 'vo_m22',
    level: 'MEDIUM',
    category: 'Sabiduría',
    verse: 'Proverbios 3:6',
    fullText: 'Reconócelo en todos tus caminos, y él enderezará tus veredas.',
    chunks: ['reconócelo', 'en todos', 'tus caminos', 'y él', 'enderezará', 'tus', 'veredas'],
    explanation: 'Incluir a Dios en cada decisión nos asegura dirección clara en la vida.'
  },
  {
    id: 'vo_m23',
    level: 'MEDIUM',
    category: 'Cartas de Pablo',
    verse: 'Gálatas 5:22',
    fullText: 'Mas el fruto del Espíritu es amor, gozo, paz, paciencia, benignidad, bondad, fe.',
    chunks: ['mas el fruto', 'del Espíritu es', 'amor gozo', 'paz', 'paciencia', 'benignidad', 'bondad fe'],
    explanation: 'Las virtudes que el Espíritu Santo produce en el carácter de quien camina con Cristo.'
  },
  {
    id: 'vo_m24',
    level: 'MEDIUM',
    category: 'Evangelios',
    verse: 'Juan 15:5',
    fullText: 'Yo soy la vid, vosotros los pámpanos; el que permanece en mí, y yo en él, éste lleva mucho fruto; porque separados de mí nada podéis hacer.',
    chunks: ['yo soy la vid', 'vosotros los pámpanos', 'el que permanece en mí', 'y yo en él', 'éste lleva mucho fruto', 'porque separados de mí', 'nada podéis hacer'],
    explanation: 'La fecundidad espiritual depende de permanecer unidos a Jesús cada día.'
  },
  {
    id: 'vo_m25',
    level: 'MEDIUM',
    category: 'Salmos',
    verse: 'Salmos 37:5',
    fullText: 'Encomienda a Jehová tu camino, y confía en él; y él hará.',
    chunks: ['encomienda', 'a Jehová', 'tu camino', 'y confía', 'en él', 'y él', 'hará'],
    explanation: 'Una promesa breve y contundente: pon tu ruta en Sus manos y Él obrará.'
  },
  {
    id: 'vo_m26',
    level: 'MEDIUM',
    category: 'Fe y Fortaleza',
    verse: '1 Timoteo 4:12',
    fullText: 'Ninguno tenga en poco tu juventud, sino sé ejemplo de los creyentes en palabra, conducta, amor, espíritu, fe y pureza.',
    chunks: ['ninguno tenga en poco', 'tu juventud', 'sino sé ejemplo', 'de los creyentes', 'en palabra conducta', 'amor espíritu', 'fe y pureza'],
    explanation: 'Un llamado inspirador a los jóvenes para liderar con integridad y buen testimonio.'
  },
  {
    id: 'vo_m27',
    level: 'MEDIUM',
    category: 'Cartas de Pablo',
    verse: 'Colosenses 3:23',
    fullText: 'Y todo lo que hagáis, hacedlo de corazón, como para el Señor y no para los hombres.',
    chunks: ['y todo', 'lo que hagáis', 'hacedlo de corazón', 'como para el Señor', 'y no', 'para los', 'hombres'],
    explanation: 'Hacer nuestro trabajo y servicio con excelencia honra directamente a Dios.'
  },
  {
    id: 'vo_m28',
    level: 'MEDIUM',
    category: 'Salvación',
    verse: 'Romanos 10:9',
    fullText: 'Que si confesares con tu boca que Jesús es el Señor, y creyeres en tu corazón que Dios le levantó de los muertos, serás salvo.',
    chunks: ['que si confesares', 'con tu boca', 'que Jesús es el Señor', 'y creyeres en tu corazón', 'que Dios le levantó', 'de los muertos', 'serás salvo'],
    explanation: 'La confesión de fe y la creencia sincera en la resurrección de Cristo nos dan salvación.'
  },
  {
    id: 'vo_m29',
    level: 'MEDIUM',
    category: 'Salmos',
    verse: 'Salmos 139:14',
    fullText: 'Te alabaré; porque formidables, maravillosas son tus obras; estoy maravillado, y mi alma lo sabe muy bien.',
    chunks: ['te alabaré', 'porque formidables', 'maravillosas son', 'tus obras', 'estoy maravillado', 'y mi alma', 'lo sabe muy bien'],
    explanation: 'David celebra el diseño único y cuidadoso de Dios en cada ser humano.'
  },
  {
    id: 'vo_m30',
    level: 'MEDIUM',
    category: 'Evangelios',
    verse: 'Juan 10:10',
    fullText: 'El ladrón no viene sino para hurtar y matar y destruir; yo he venido para que tengan vida, y para que la tengan en abundancia.',
    chunks: ['el ladrón no viene', 'sino para hurtar', 'y matar y destruir', 'yo he venido', 'para que tengan vida', 'y para que la tengan', 'en abundancia'],
    explanation: 'Jesús contrasta el propósito destructivo del enemigo con la vida plena que Él ofrece.'
  },
  {
    id: 'vo_m31',
    level: 'MEDIUM',
    category: 'Promesas',
    verse: 'Mateo 5:16',
    fullText: 'Así alumbre vuestra luz delante de los hombres, para que vean vuestras buenas obras, y glorifiquen a vuestro Padre que está en los cielos.',
    chunks: ['así alumbre vuestra luz', 'delante de los hombres', 'para que vean', 'vuestras buenas obras', 'y glorifiquen', 'a vuestro Padre', 'que está en los cielos'],
    explanation: 'Nuestras acciones de bondad apuntan a la gloria de Dios y bendicen a quienes nos rodean.'
  },
  {
    id: 'vo_m32',
    level: 'MEDIUM',
    category: 'Salmos',
    verse: 'Salmos 46:10',
    fullText: 'Estad quietos, y conoced que yo soy Dios; seré exaltado entre las naciones; enaltecido seré en la tierra.',
    chunks: ['estad quietos', 'y conoced que', 'yo soy Dios', 'seré exaltado', 'entre las naciones', 'enaltecido seré', 'en la tierra'],
    explanation: 'En medio del ruido y la prisa, Dios nos llama a aquietarnos y recordar Su soberanía.'
  },
  {
    id: 'vo_m33',
    level: 'MEDIUM',
    category: 'Sabiduría',
    verse: 'Santiago 1:5',
    fullText: 'Y si alguno de vosotros tiene falta de sabiduría, pídala a Dios, el cual da a todos abundantemente y sin reproche, y le será dada.',
    chunks: ['y si alguno de vosotros', 'tiene falta de sabiduría', 'pídala a Dios', 'el cual da a todos', 'abundantemente', 'y sin reproche', 'y le será dada'],
    explanation: 'Dios se complace en conceder sabiduría generosa a todo el que la busca con humildad.'
  },
  {
    id: 'vo_m34',
    level: 'MEDIUM',
    category: 'Amor y Vida',
    verse: '1 Juan 1:9',
    fullText: 'Si confesamos nuestros pecados, él es fiel y justo para perdonar nuestros pecados, y limpiarnos de toda maldad.',
    chunks: ['si confesamos', 'nuestros pecados', 'él es fiel y justo', 'para perdonar', 'nuestros pecados', 'y limpiarnos', 'de toda maldad'],
    explanation: 'La gracia de Dios ofrece perdón genuino y limpieza completa al corazón arrepentido.'
  },
  {
    id: 'vo_m35',
    level: 'MEDIUM',
    category: 'Promesas',
    verse: 'Romanos 15:13',
    fullText: 'Y el Dios de esperanza os llene de todo gozo y paz en el creer, para que abundéis en esperanza por el poder del Espíritu Santo.',
    chunks: ['y el Dios de esperanza', 'os llene de todo', 'gozo y paz', 'en el creer', 'para que abundéis', 'en esperanza', 'por el poder del Espíritu Santo'],
    explanation: 'Una bendición apostólica que une fe, gozo, paz y esperanza rebosante.'
  },
  {
    id: 'vo_m36',
    level: 'MEDIUM',
    category: 'Antiguo Testamento',
    verse: 'Nehemías 8:10',
    fullText: 'No os entristezcáis, porque el gozo de Jehová es vuestra fuerza.',
    chunks: ['no os', 'entristezcáis', 'porque', 'el gozo', 'de Jehová', 'es vuestra', 'fuerza'],
    explanation: 'La alegría que proviene de Dios renueva nuestro ánimo cuando enfrentamos grandes tareas.'
  },
  {
    id: 'vo_m37',
    level: 'MEDIUM',
    category: 'Salmos',
    verse: 'Salmos 103:2',
    fullText: 'Bendice, alma mía, a Jehová, y no olvides ninguno de sus beneficios.',
    chunks: ['bendice', 'alma mía', 'a Jehová', 'y no olvides', 'ninguno', 'de sus', 'beneficios'],
    explanation: 'Recordar las fidelidades pasadas de Dios fortalece nuestra alabanza en el presente.'
  },
  {
    id: 'vo_m38',
    level: 'MEDIUM',
    category: 'Evangelios',
    verse: 'Juan 1:1',
    fullText: 'En el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios.',
    chunks: ['en el principio', 'era el Verbo', 'y el Verbo', 'era con Dios', 'y el Verbo', 'era', 'Dios'],
    explanation: 'El majestuoso prólogo del Evangelio de Juan afirmando la divinidad eterna de Cristo.'
  },
  {
    id: 'vo_m39',
    level: 'MEDIUM',
    category: 'Promesas',
    verse: 'Apocalipsis 3:20',
    fullText: 'He aquí, yo estoy a la puerta y llamo; si alguno oye mi voz y abre la puerta, entraré a él, y cenaré con él, y él conmigo.',
    chunks: ['he aquí yo estoy', 'a la puerta y llamo', 'si alguno oye mi voz', 'y abre la puerta', 'entraré a él', 'y cenaré con él', 'y él conmigo'],
    explanation: 'Jesús busca una comunión cercana, personal y diaria con cada persona que le abre su corazón.'
  },
  {
    id: 'vo_m40',
    level: 'MEDIUM',
    category: 'Cartas de Pablo',
    verse: 'Gálatas 6:9',
    fullText: 'No nos cansemos, pues, de hacer bien; porque a su tiempo segaremos, si no desmayamos.',
    chunks: ['no nos cansemos', 'pues', 'de hacer bien', 'porque a su tiempo', 'segaremos', 'si no', 'desmayamos'],
    explanation: 'Todo bien sembrado con constancia producirá cosecha en el tiempo perfecto de Dios.'
  },

  // =========================================================================
  // NIVEL DIFÍCIL: MAESTRO (40 pasajes profundos y extensos, 9 a 11 piezas)
  // =========================================================================
  {
    id: 'vo_h1',
    level: 'HARD',
    category: 'Antiguo Testamento',
    verse: '2 Crónicas 7:14',
    fullText: 'Si se humillare mi pueblo, sobre el cual mi nombre es invocado, y oraren, y buscaren mi rostro, y se convirtieren de sus malos caminos; entonces yo oiré desde los cielos, y perdonaré sus pecados, y sanaré su tierra.',
    chunks: ['si se humillare mi pueblo', 'sobre el cual mi nombre', 'es invocado', 'y oraren', 'y buscaren mi rostro', 'y se convirtieren', 'de sus malos caminos', 'entonces yo oiré desde los cielos', 'y perdonaré sus pecados', 'y sanaré su tierra'],
    explanation: 'Promesa solemne de avivamiento y sanidad cuando el pueblo se vuelve a Dios con humildad.'
  },
  {
    id: 'vo_h2',
    level: 'HARD',
    category: 'Cartas de Pablo',
    verse: 'Filipenses 4:7',
    fullText: 'Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y vuestros pensamientos en Cristo Jesús.',
    chunks: ['y la paz', 'de Dios', 'que sobrepasa', 'todo entendimiento', 'guardará', 'vuestros corazones', 'y vuestros pensamientos', 'en Cristo', 'Jesús'],
    explanation: 'La paz divina actúa como un centinela sobre nuestra mente y nuestras emociones.'
  },
  {
    id: 'vo_h3',
    level: 'HARD',
    category: 'Cartas de Pablo',
    verse: 'Filipenses 4:8',
    fullText: 'Por lo demás, hermanos, todo lo que es verdadero, todo lo honesto, todo lo justo, todo lo puro, todo lo amable, todo lo que es de buen nombre; si hay virtud alguna, si algo digno de alabanza, en esto pensad.',
    chunks: ['por lo demás hermanos', 'todo lo que es verdadero', 'todo lo honesto', 'todo lo justo', 'todo lo puro', 'todo lo amable', 'todo lo que es de buen nombre', 'si hay virtud alguna', 'si algo digno de alabanza', 'en esto pensad'],
    explanation: 'Un filtro práctico de Pablo para enfocar nuestros pensamientos en lo noble y edificante.'
  },
  {
    id: 'vo_h4',
    level: 'HARD',
    category: 'Cartas de Pablo',
    verse: 'Gálatas 2:20',
    fullText: 'Con Cristo estoy juntamente crucificado, y ya no vivo yo, mas vive Cristo en mí; y lo que ahora vivo en la carne, lo vivo en la fe del Hijo de Dios, el cual me amó y se entregó a sí mismo por mí.',
    chunks: ['con Cristo estoy', 'juntamente crucificado', 'y ya no vivo yo', 'mas vive Cristo en mí', 'y lo que ahora vivo', 'en la carne', 'lo vivo en la fe', 'del Hijo de Dios', 'el cual me amó', 'y se entregó a sí mismo por mí'],
    explanation: 'Declaración profunda de identidad cristiana: una vida rendida y vivida por la fe en Cristo.'
  },
  {
    id: 'vo_h5',
    level: 'HARD',
    category: 'Fe y Fortaleza',
    verse: 'Romanos 8:38-39',
    fullText: 'Por lo cual estoy seguro de que ni la muerte, ni la vida, ni ángeles, ni principados, ni potestades, ni lo presente, ni lo por venir, ni lo alto, ni lo profundo, nos podrá separar del amor de Dios.',
    chunks: ['por lo cual estoy seguro', 'de que ni la muerte', 'ni la vida', 'ni ángeles ni principados', 'ni potestades', 'ni lo presente', 'ni lo por venir', 'ni lo alto ni lo profundo', 'nos podrá separar', 'del amor de Dios'],
    explanation: 'El clímax de Romanos 8: absolutamente nada puede romper el amor de Dios en Cristo Jesús.'
  },
  {
    id: 'vo_h6',
    level: 'HARD',
    category: 'Fe y Fortaleza',
    verse: '1 Corintios 10:13',
    fullText: 'No os ha sobrevenido ninguna tentación que no sea humana; pero fiel es Dios, que no os dejará ser tentados más de lo que podéis resistir, sino que dará también juntamente con la tentación la salida.',
    chunks: ['no os ha sobrevenido', 'ninguna tentación', 'que no sea humana', 'pero fiel es Dios', 'que no os dejará', 'ser tentados', 'más de lo que podéis resistir', 'sino que dará también', 'juntamente con la tentación', 'la salida'],
    explanation: 'Dios conoce nuestros límites y siempre provee una vía de escape ante la tentación.'
  },
  {
    id: 'vo_h7',
    level: 'HARD',
    category: 'Profetas',
    verse: 'Isaías 43:2',
    fullText: 'Cuando pases por las aguas, yo estaré contigo; y si por los ríos, no te anegarán. Cuando pases por el fuego, no te quemarás, ni la llama arderá en ti.',
    chunks: ['cuando pases', 'por las aguas', 'yo estaré contigo', 'y si por los ríos', 'no te anegarán', 'cuando pases', 'por el fuego', 'no te quemarás', 'ni la llama', 'arderá en ti'],
    explanation: 'Dios promete caminar con nosotros en las pruebas más intensas para que no seamos destruidos.'
  },
  {
    id: 'vo_h8',
    level: 'HARD',
    category: 'Fe y Fortaleza',
    verse: 'Efesios 6:10-11',
    fullText: 'Por lo demás, hermanos míos, fortaleceos en el Señor, y en el poder de su fuerza. Vestíos de toda la armadura de Dios, para que podáis estar firmes contra las asechanzas del diablo.',
    chunks: ['por lo demás', 'hermanos míos', 'fortaleceos en el Señor', 'y en el poder', 'de su fuerza', 'vestíos de toda', 'la armadura de Dios', 'para que podáis estar firmes', 'contra las asechanzas', 'del diablo'],
    explanation: 'Introducción a la armadura espiritual del creyente para mantenerse firme en la batalla.'
  },
  {
    id: 'vo_h9',
    level: 'HARD',
    category: 'Salmos',
    verse: 'Salmos 1:1-2',
    fullText: 'Bienaventurado el varón que no anduvo en consejo de malos, ni estuvo en camino de pecadores, ni en silla de escarnecedores se ha sentado; sino que en la ley de Jehová está su delicia.',
    chunks: ['bienaventurado el varón', 'que no anduvo', 'en consejo de malos', 'ni estuvo', 'en camino de pecadores', 'ni en silla', 'de escarnecedores', 'se ha sentado', 'sino que en la ley de Jehová', 'está su delicia'],
    explanation: 'El pórtico del libro de los Salmos describe la dicha de quien medita y se deleita en la Palabra.'
  },
  {
    id: 'vo_h10',
    level: 'HARD',
    category: 'Sabiduría',
    verse: 'Hebreos 4:12',
    fullText: 'Porque la palabra de Dios es viva y eficaz, y más cortante que toda espada de dos filos; y penetra hasta partir el alma y el espíritu, y discierne los pensamientos y las intenciones del corazón.',
    chunks: ['porque la palabra de Dios', 'es viva y eficaz', 'y más cortante', 'que toda espada', 'de dos filos', 'y penetra hasta partir', 'el alma y el espíritu', 'y discierne los pensamientos', 'y las intenciones', 'del corazón'],
    explanation: 'La Escritura no es letra muerta: está viva y transforma lo más profundo del corazón.'
  },
  {
    id: 'vo_h11',
    level: 'HARD',
    category: 'Evangelios',
    verse: 'Juan 14:27',
    fullText: 'La paz os dejo, mi paz os doy; yo no os la doy como el mundo la da. No se turbe vuestro corazón, ni tenga miedo.',
    chunks: ['la paz os dejo', 'mi paz os doy', 'yo no os la doy', 'como el mundo', 'la da', 'no se turbe', 'vuestro corazón', 'ni tenga', 'miedo'],
    explanation: 'La paz de Cristo es profunda y permanente, muy distinta a la calma pasajera del mundo.'
  },
  {
    id: 'vo_h12',
    level: 'HARD',
    category: 'Antiguo Testamento',
    verse: 'Deuteronomio 6:5',
    fullText: 'Y amarás a Jehová tu Dios de todo tu corazón, y de toda tu alma, y con todas tus fuerzas.',
    chunks: ['y amarás', 'a Jehová', 'tu Dios', 'de todo', 'tu corazón', 'y de toda', 'tu alma', 'y con todas', 'tus fuerzas'],
    explanation: 'El gran mandamiento citado por Jesús como el primero y más importante de toda la Ley.'
  },
  {
    id: 'vo_h13',
    level: 'HARD',
    category: 'Cartas de Pablo',
    verse: '2 Timoteo 3:16',
    fullText: 'Toda la Escritura es inspirada por Dios, y útil para enseñar, para redargüir, para corregir, para instruir en justicia.',
    chunks: ['toda la Escritura', 'es inspirada', 'por Dios', 'y útil', 'para enseñar', 'para redargüir', 'para corregir', 'para instruir', 'en justicia'],
    explanation: 'La Biblia entera es soplo de Dios y herramienta completa para formar nuestra vida espiritual.'
  },
  {
    id: 'vo_h14',
    level: 'HARD',
    category: 'Salmos',
    verse: 'Salmos 103:12-13',
    fullText: 'Cuanto está lejos el oriente del occidente, hizo alejar de nosotros nuestras rebeliones. Como el padre se compadece de los hijos, se compadece Jehová de los que le temen.',
    chunks: ['cuanto está lejos', 'el oriente del occidente', 'hizo alejar de nosotros', 'nuestras rebeliones', 'como el padre', 'se compadece', 'de los hijos', 'se compadece Jehová', 'de los que le temen'],
    explanation: 'Imagen poética del perdón absoluto y la ternura paternal de Dios.'
  },
  {
    id: 'vo_h15',
    level: 'HARD',
    category: 'Evangelios',
    verse: 'Mateo 22:37-39',
    fullText: 'Amarás al Señor tu Dios con todo tu corazón, y con toda tu alma, y con toda tu mente. Este es el primero y grande mandamiento. Y el segundo es semejante: Amarás a tu prójimo como a ti mismo.',
    chunks: ['amarás al Señor tu Dios', 'con todo tu corazón', 'y con toda tu alma', 'y con toda tu mente', 'este es el primero', 'y grande mandamiento', 'y el segundo es semejante', 'amarás a tu prójimo', 'como a ti mismo'],
    explanation: 'Jesús resume toda la ley y los profetas en dos amores inseparables: a Dios y al prójimo.'
  },
  {
    id: 'vo_h16',
    level: 'HARD',
    category: 'Profetas',
    verse: 'Miqueas 6:8',
    fullText: 'Oh hombre, él te ha declarado lo que es bueno, y qué pide Jehová de ti: solamente hacer justicia, y amar misericordia, y humillarte ante tu Dios.',
    chunks: ['oh hombre', 'él te ha declarado', 'lo que es bueno', 'y qué pide Jehová', 'de ti', 'solamente hacer justicia', 'y amar misericordia', 'y humillarte', 'ante tu Dios'],
    explanation: 'El profeta Miqueas sintetiza la vida que agrada a Dios: justicia, misericordia y humildad.'
  },
  {
    id: 'vo_h17',
    level: 'HARD',
    category: 'Cartas de Pablo',
    verse: 'Efesios 3:20',
    fullText: 'Y a Aquel que es poderoso para hacer todas las cosas mucho más abundantemente de lo que pedimos o entendemos, según el poder que actúa en nosotros.',
    chunks: ['y a Aquel', 'que es poderoso', 'para hacer', 'todas las cosas', 'mucho más abundantemente', 'de lo que pedimos', 'o entendemos', 'según el poder', 'que actúa en nosotros'],
    explanation: 'La capacidad de Dios siempre supera por mucho el alcance de nuestra imaginación.'
  },
  {
    id: 'vo_h18',
    level: 'HARD',
    category: 'Salmos',
    verse: 'Salmos 121:7-8',
    fullText: 'Jehová te guardará de todo mal; él guardará tu alma. Jehová guardará tu salida y tu entrada desde ahora y para siempre.',
    chunks: ['Jehová te guardará', 'de todo mal', 'él guardará', 'tu alma', 'Jehová guardará', 'tu salida', 'y tu entrada', 'desde ahora', 'y para siempre'],
    explanation: 'Cántico de protección continua para el viajero y para toda etapa de la vida.'
  },
  {
    id: 'vo_h19',
    level: 'HARD',
    category: 'Amor y Vida',
    verse: '1 Corintios 13:7-8',
    fullText: 'Todo lo sufre, todo lo cree, todo lo espera, todo lo soporta. El amor nunca deja de ser.',
    chunks: ['todo lo sufre', 'todo', 'lo cree', 'todo lo espera', 'todo', 'lo soporta', 'el amor', 'nunca deja', 'de ser'],
    explanation: 'El amor cristiano persevera firme y permanece por toda la eternidad.'
  },
  {
    id: 'vo_h20',
    level: 'HARD',
    category: 'Fe y Fortaleza',
    verse: 'Hebreos 12:1-2',
    fullText: 'Corramos con paciencia la carrera que tenemos por delante, puestos los ojos en Jesús, el autor y consumador de la fe.',
    chunks: ['corramos', 'con paciencia', 'la carrera', 'que tenemos', 'por delante', 'puestos los ojos', 'en Jesús', 'el autor y consumador', 'de la fe'],
    explanation: 'Mantener la mirada fija en Jesús nos da perseverancia hasta llegar a la meta.'
  },
  {
    id: 'vo_h21',
    level: 'HARD',
    category: 'Antiguo Testamento',
    verse: 'Números 6:24-26',
    fullText: 'Jehová te bendiga, y te guarde; Jehová haga resplandecer su rostro sobre ti, y tenga de ti misericordia; Jehová alce sobre ti su rostro, y ponga en ti paz.',
    chunks: ['Jehová te bendiga', 'y te guarde', 'Jehová haga resplandecer', 'su rostro sobre ti', 'y tenga de ti', 'misericordia', 'Jehová alce sobre ti', 'su rostro', 'y ponga en ti paz'],
    explanation: 'La bendición sacerdotal que Dios enseñó a Moisés y Aarón para bendecir al pueblo.'
  },
  {
    id: 'vo_h22',
    level: 'HARD',
    category: 'Profetas',
    verse: 'Lamentaciones 3:22-23',
    fullText: 'Por la misericordia de Jehová no hemos sido consumidos, porque nunca decayeron sus misericordias. Nuevas son cada mañana; grande es tu fidelidad.',
    chunks: ['por la misericordia', 'de Jehová', 'no hemos sido consumidos', 'porque nunca decayeron', 'sus misericordias', 'nuevas son', 'cada mañana', 'grande es', 'tu fidelidad'],
    explanation: 'Cada amanecer trae misericordia renovada que confirma la fidelidad inagotable de Dios.'
  },
  {
    id: 'vo_h23',
    level: 'HARD',
    category: 'Evangelios',
    verse: 'Juan 13:34-35',
    fullText: 'Un mandamiento nuevo os doy: Que os améis unos a otros; como yo os he amado, que también os améis unos a otros. En esto conocerán todos que sois mis discípulos.',
    chunks: ['un mandamiento nuevo', 'os doy', 'que os améis', 'unos a otros', 'como yo os he amado', 'que también os améis', 'unos a otros', 'en esto conocerán todos', 'que sois mis discípulos'],
    explanation: 'La marca distintiva de los verdaderos discípulos de Jesús es el amor mutuo.'
  },
  {
    id: 'vo_h24',
    level: 'HARD',
    category: 'Cartas de Pablo',
    verse: 'Romanos 5:8',
    fullText: 'Mas Dios muestra su amor para con nosotros, en que siendo aún pecadores, Cristo murió por nosotros.',
    chunks: ['mas Dios', 'muestra su amor', 'para con', 'nosotros', 'en que siendo', 'aún pecadores', 'Cristo murió', 'por', 'nosotros'],
    explanation: 'El amor de Dios no esperó a que fuéramos perfectos: se manifestó en la cruz por nosotros.'
  },
  {
    id: 'vo_h25',
    level: 'HARD',
    category: 'Salmos',
    verse: 'Salmos 119:11',
    fullText: 'En mi corazón he guardado tus dichos, para no pecar contra ti.',
    chunks: ['en mi', 'corazón', 'he guardado', 'tus', 'dichos', 'para no', 'pecar', 'contra', 'ti'],
    explanation: 'Atesorar la Palabra de Dios en la memoria y el corazón nos fortalece para vivir en santidad.'
  },
  {
    id: 'vo_h26',
    level: 'HARD',
    category: 'Evangelios',
    verse: 'Mateo 11:29-30',
    fullText: 'Llevad mi yugo sobre vosotros, y aprended de mí, que soy manso y humilde de corazón; y hallaréis descanso para vuestras almas; porque mi yugo es fácil, y ligera mi carga.',
    chunks: ['llevad mi yugo', 'sobre vosotros', 'y aprended de mí', 'que soy manso', 'y humilde de corazón', 'y hallaréis descanso', 'para vuestras almas', 'porque mi yugo es fácil', 'y ligera mi carga'],
    explanation: 'Caminar al ritmo de Jesús transforma el cansancio del alma en verdadero reposo.'
  },
  {
    id: 'vo_h27',
    level: 'HARD',
    category: 'Promesas',
    verse: 'Isaías 26:3',
    fullText: 'Tú guardarás en completa paz a aquel cuyo pensamiento en ti persevera; porque en ti ha confiado.',
    chunks: ['tú guardarás', 'en completa paz', 'a aquel', 'cuyo pensamiento', 'en ti', 'persevera', 'porque en ti', 'ha', 'confiado'],
    explanation: 'La paz completa (shalom) florece cuando mantenemos la mente anclada en la confianza en Dios.'
  },
  {
    id: 'vo_h28',
    level: 'HARD',
    category: 'Cartas de Pablo',
    verse: 'Romanos 12:12',
    fullText: 'Gozosos en la esperanza; sufridos en la tribulación; constantes en la oración.',
    chunks: ['gozosos', 'en la', 'esperanza', 'sufridos', 'en la', 'tribulación', 'constantes', 'en la', 'oración'],
    explanation: 'Tres actitudes firmes para la vida diaria del creyente en cualquier circunstancia.'
  },
  {
    id: 'vo_h29',
    level: 'HARD',
    category: 'Sabiduría',
    verse: 'Proverbios 22:6',
    fullText: 'Instruye al niño en su camino, y aun cuando fuere viejo no se apartará de él.',
    chunks: ['instruye', 'al niño', 'en su', 'camino', 'y aun cuando', 'fuere viejo', 'no se apartará', 'de', 'él'],
    explanation: 'Sembrar la fe y los valores bíblicos desde la niñez deja una huella para toda la vida.'
  },
  {
    id: 'vo_h30',
    level: 'HARD',
    category: 'Fe y Fortaleza',
    verse: '1 Corintios 15:58',
    fullText: 'Así que, hermanos míos amados, estad firmes y constantes, creciendo en la obra del Señor siempre, sabiendo que vuestro trabajo en el Señor no es en vano.',
    chunks: ['así que', 'hermanos míos amados', 'estad firmes', 'y constantes', 'creciendo en la obra', 'del Señor siempre', 'sabiendo que vuestro trabajo', 'en el Señor', 'no es en vano'],
    explanation: 'Ningún esfuerzo hecho por amor al Señor se pierde; todo tiene fruto eterno.'
  },
  {
    id: 'vo_h31',
    level: 'HARD',
    category: 'Salmos',
    verse: 'Salmos 34:18',
    fullText: 'Cercano está Jehová a los quebrantados de corazón; y salva a los contritos de espíritu.',
    chunks: ['cercano está', 'Jehová', 'a los quebrantados', 'de corazón', 'y salva', 'a los', 'contritos', 'de', 'espíritu'],
    explanation: 'Dios no se aleja de quien sufre; al contrario, se acerca con consuelo y salvación.'
  },
  {
    id: 'vo_h32',
    level: 'HARD',
    category: 'Evangelios',
    verse: 'Hechos 1:8',
    fullText: 'Pero recibiréis poder, cuando haya venido sobre vosotros el Espíritu Santo, y me seréis testigos en Jerusalén, en toda Judea, en Samaria, y hasta lo último de la tierra.',
    chunks: ['pero recibiréis poder', 'cuando haya venido', 'sobre vosotros', 'el Espíritu Santo', 'y me seréis testigos', 'en Jerusalén', 'en toda Judea', 'en Samaria', 'y hasta lo último de la tierra'],
    explanation: 'Antes de ascender al cielo, Jesús prometió el poder del Espíritu Santo para llevar el Evangelio al mundo.'
  },
  {
    id: 'vo_h33',
    level: 'HARD',
    category: 'Promesas',
    verse: 'Apocalipsis 21:4',
    fullText: 'Enjugará Dios toda lágrima de los ojos de ellos; y ya no habrá muerte, ni habrá más llanto, ni clamor, ni dolor; porque las primeras cosas pasaron.',
    chunks: ['enjugará Dios', 'toda lágrima', 'de los ojos de ellos', 'y ya no habrá muerte', 'ni habrá más llanto', 'ni clamor', 'ni dolor', 'porque las primeras cosas', 'pasaron'],
    explanation: 'La esperanza gloriosa de la eternidad junto a Dios, donde todo sufrimiento termina para siempre.'
  },
  {
    id: 'vo_h34',
    level: 'HARD',
    category: 'Antiguo Testamento',
    verse: 'Éxodo 14:14',
    fullText: 'Jehová peleará por vosotros, y vosotros estaréis tranquilos.',
    chunks: ['Jehová', 'peleará', 'por', 'vosotros', 'y', 'vosotros', 'estaréis', 'tranquilos'],
    explanation: 'Palabra de fe de Moisés frente al Mar Rojo antes del gran milagro de liberación.'
  },
  {
    id: 'vo_h35',
    level: 'HARD',
    category: 'Salmos',
    verse: 'Salmos 91:11',
    fullText: 'Pues a sus ángeles mandará acerca de ti, que te guarden en todos tus caminos.',
    chunks: ['pues', 'a sus ángeles', 'mandará', 'acerca', 'de ti', 'que te guarden', 'en todos', 'tus', 'caminos'],
    explanation: 'Promesa de cuidado providencial de Dios sobre la vida de quienes confían en Él.'
  },
  {
    id: 'vo_h36',
    level: 'HARD',
    category: 'Cartas de Pablo',
    verse: '2 Corintios 12:9',
    fullText: 'Y me ha dicho: Bástate mi gracia; porque mi poder se perfecciona en la debilidad.',
    chunks: ['y me ha dicho', 'bástate', 'mi gracia', 'porque', 'mi poder', 'se perfecciona', 'en la', 'debilidad'],
    explanation: 'Cuando reconocemos nuestra fragilidad, el poder y la gracia de Cristo resplandecen aún más.'
  },
  {
    id: 'vo_h37',
    level: 'HARD',
    category: 'Evangelios',
    verse: 'Mateo 5:9',
    fullText: 'Bienaventurados los pacificadores, porque ellos serán llamados hijos de Dios.',
    chunks: ['bienaventurados', 'los', 'pacificadores', 'porque', 'ellos', 'serán llamados', 'hijos', 'de Dios'],
    explanation: 'Quienes construyen paz y reconciliación reflejan el corazón mismo de nuestro Padre celestial.'
  },
  {
    id: 'vo_h38',
    level: 'HARD',
    category: 'Amor y Vida',
    verse: 'Efesios 4:32',
    fullText: 'Antes sed benignos unos con otros, misericordiosos, perdonándoos unos a otros, como Dios también os perdonó a vosotros en Cristo.',
    chunks: ['antes sed benignos', 'unos con otros', 'misericordiosos', 'perdonándoos', 'unos a otros', 'como Dios también', 'os perdonó', 'a vosotros', 'en Cristo'],
    explanation: 'El perdón que recibimos de Dios en Cristo es la medida y motivación para perdonar a los demás.'
  },
  {
    id: 'vo_h39',
    level: 'HARD',
    category: 'Profetas',
    verse: 'Isaías 55:8-9',
    fullText: 'Porque mis pensamientos no son vuestros pensamientos, ni vuestros caminos mis caminos, dijo Jehová. Como son más altos los cielos que la tierra, así son mis caminos más altos que vuestros caminos.',
    chunks: ['porque mis pensamientos', 'no son vuestros pensamientos', 'ni vuestros caminos', 'mis caminos', 'dijo Jehová', 'como son más altos', 'los cielos que la tierra', 'así son mis caminos', 'más altos que vuestros caminos'],
    explanation: 'La sabiduría y perspectiva de Dios superan infinitamente los planes humanos.'
  },
  {
    id: 'vo_h40',
    level: 'HARD',
    category: 'Salmos',
    verse: 'Salmos 23:6',
    fullText: 'Ciertamente el bien y la misericordia me seguirán todos los días de mi vida, y en la casa de Jehová moraré por largos días.',
    chunks: ['ciertamente el bien', 'y la misericordia', 'me seguirán', 'todos los días', 'de mi vida', 'y en la casa', 'de Jehová', 'moraré', 'por largos días'],
    explanation: 'El final glorioso del Salmo 23 proclamando la bondad diaria de Dios y nuestra morada eterna con Él.'
  }
];
