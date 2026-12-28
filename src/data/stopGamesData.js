// WISE SHEEP - Datos de Juegos Estilo StopotS
// Incluye categorías para 🛑 ¡STOP! (Tutti Frutti / Basta en Vivo)
// y retos creativos para ⚡ ¡Basta Relámpago! (Palabra Única Express)

export const STOP_STANDARD_LETTERS = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J',
  'L', 'M', 'N', 'O', 'P', 'R', 'S', 'T', 'U', 'V'
];

export const STOP_HARD_LETTERS = ['K', 'Ñ', 'Q', 'W', 'X', 'Y', 'Z'];

export const STOP_ALL_LETTERS = [...STOP_STANDARD_LETTERS, ...STOP_HARD_LETTERS];

export const STOP_CATEGORIES = [
  {
    id: 'NOMBRE',
    name: 'Nombre',
    icon: '👤',
    placeholder: 'Ej. María, Marcos...',
    color: 'from-rose-500 to-pink-600',
    badgeBg: 'bg-rose-500/20 text-rose-100 border-rose-300/60',
    packs: ['CLASSIC', 'CLASSIC_PLUS', 'LATINO']
  },
  {
    id: 'APELLIDO',
    name: 'Apellido',
    icon: '🪪',
    placeholder: 'Ej. Morales, Mendoza...',
    color: 'from-orange-500 to-amber-500',
    badgeBg: 'bg-orange-500/20 text-orange-100 border-orange-300/60',
    packs: ['CLASSIC_PLUS']
  },
  {
    id: 'ANIMAL',
    name: 'Animal',
    icon: '🐾',
    placeholder: 'Ej. Mono, Mariposa...',
    color: 'from-emerald-500 to-teal-600',
    badgeBg: 'bg-emerald-500/20 text-emerald-100 border-emerald-300/60',
    packs: ['CLASSIC', 'CLASSIC_PLUS', 'LATINO', 'BIBLE']
  },
  {
    id: 'FRUTA_COMIDA',
    name: 'Fruta o Comida',
    icon: '🍉',
    placeholder: 'Ej. Mango, Manzana...',
    color: 'from-lime-500 to-emerald-600',
    badgeBg: 'bg-lime-500/20 text-lime-100 border-lime-300/60',
    packs: ['CLASSIC', 'CLASSIC_PLUS']
  },
  {
    id: 'PAIS_CIUDAD',
    name: 'País o Ciudad',
    icon: '🌎',
    placeholder: 'Ej. México, Madrid...',
    color: 'from-sky-500 to-blue-600',
    badgeBg: 'bg-sky-500/20 text-sky-100 border-sky-300/60',
    packs: ['CLASSIC', 'CLASSIC_PLUS', 'LATINO']
  },
  {
    id: 'COLOR',
    name: 'Color',
    icon: '🎨',
    placeholder: 'Ej. Morado, Marrón...',
    color: 'from-fuchsia-500 to-purple-600',
    badgeBg: 'bg-fuchsia-500/20 text-fuchsia-100 border-fuchsia-300/60',
    packs: ['CLASSIC', 'CLASSIC_PLUS']
  },
  {
    id: 'OBJETO',
    name: 'Objeto o Cosa',
    icon: '🎒',
    placeholder: 'Ej. Mesa, Mochila...',
    color: 'from-cyan-500 to-indigo-600',
    badgeBg: 'bg-cyan-500/20 text-cyan-100 border-cyan-300/60',
    packs: ['CLASSIC', 'CLASSIC_PLUS']
  },
  {
    id: 'PROFESION',
    name: 'Profesión',
    icon: '👩‍⚕️',
    placeholder: 'Ej. Médico, Maestro...',
    color: 'from-violet-500 to-indigo-600',
    badgeBg: 'bg-violet-500/20 text-violet-100 border-violet-300/60',
    packs: ['CLASSIC_PLUS']
  },
  {
    id: 'PELICULA_SERIE',
    name: 'Película o Serie',
    icon: '🎬',
    placeholder: 'Ej. Madagascar, Matrix...',
    color: 'from-red-500 to-rose-600',
    badgeBg: 'bg-red-500/20 text-red-100 border-red-300/60',
    packs: ['CLASSIC_PLUS']
  },
  {
    id: 'MARCA',
    name: 'Marca',
    icon: '🏷️',
    placeholder: 'Ej. Motorola, Mazda...',
    color: 'from-amber-500 to-orange-600',
    badgeBg: 'bg-amber-500/20 text-amber-100 border-amber-300/60',
    packs: []
  },
  {
    id: 'DEPORTE',
    name: 'Deporte o Juego',
    icon: '⚽',
    placeholder: 'Ej. Maratón, Motocross...',
    color: 'from-teal-500 to-cyan-600',
    badgeBg: 'bg-teal-500/20 text-teal-100 border-teal-300/60',
    packs: []
  },
  {
    id: 'PARTE_CUERPO',
    name: 'Parte del Cuerpo',
    icon: '🫀',
    placeholder: 'Ej. Mano, Muñeca...',
    color: 'from-pink-500 to-rose-600',
    badgeBg: 'bg-pink-500/20 text-pink-100 border-pink-300/60',
    packs: []
  },
  {
    id: 'VERBO',
    name: 'Verbo / Acción',
    icon: '🏃',
    placeholder: 'Ej. Mirar, Meditar...',
    color: 'from-blue-500 to-cyan-600',
    badgeBg: 'bg-blue-500/20 text-blue-100 border-blue-300/60',
    packs: []
  },
  {
    id: 'PERSONAJE_BIBLICO',
    name: 'Personaje Bíblico',
    icon: '🧔',
    placeholder: 'Ej. Moisés, María...',
    color: 'from-amber-400 to-yellow-600',
    badgeBg: 'bg-amber-500/25 text-amber-100 border-amber-300/70',
    packs: ['BIBLE']
  },
  {
    id: 'LIBRO_BIBLIA',
    name: 'Libro de la Biblia',
    icon: '📖',
    placeholder: 'Ej. Mateo, Marcos...',
    color: 'from-indigo-500 to-purple-600',
    badgeBg: 'bg-indigo-500/25 text-indigo-100 border-indigo-300/70',
    packs: ['BIBLE']
  },
  {
    id: 'LUGAR_BIBLICO',
    name: 'Lugar Bíblico',
    icon: '⛰️',
    placeholder: 'Ej. Mar Rojo, Madián...',
    color: 'from-teal-500 to-emerald-600',
    badgeBg: 'bg-teal-500/25 text-teal-100 border-teal-300/70',
    packs: ['BIBLE']
  },
  {
    id: 'VALOR_CRISTIANO',
    name: 'Valor o Virtud',
    icon: '🕊️',
    placeholder: 'Ej. Misericordia, Mansedumbre...',
    color: 'from-sky-400 to-indigo-500',
    badgeBg: 'bg-sky-500/25 text-sky-100 border-sky-300/70',
    packs: ['BIBLE']
  },
  {
    id: 'OBJETO_BIBLICO',
    name: 'Palabra o Símbolo Bíblico',
    icon: '🪔',
    placeholder: 'Ej. Maná, Milagro...',
    color: 'from-yellow-500 to-orange-500',
    badgeBg: 'bg-yellow-500/25 text-yellow-100 border-yellow-300/70',
    packs: ['BIBLE']
  },
  {
    id: 'COMIDA_TIPICA',
    name: 'Comida Típica Latina',
    icon: '🫓',
    placeholder: 'Ej. Mandoca, Mote con huesillo...',
    color: 'from-yellow-500 to-red-500',
    badgeBg: 'bg-yellow-500/25 text-yellow-100 border-yellow-300/70',
    packs: ['LATINO']
  },
  {
    id: 'MODISMO_LATINO',
    name: 'Modismo o Expresión',
    icon: '🗣️',
    placeholder: 'Ej. Macanudo, Mano...',
    color: 'from-blue-500 to-red-500',
    badgeBg: 'bg-blue-500/25 text-blue-100 border-blue-300/70',
    packs: ['LATINO']
  },
  {
    id: 'ARTISTA_CANCION',
    name: 'Artista o Canción',
    icon: '🎵',
    placeholder: 'Ej. Marcos Witt, Miel San Marcos...',
    color: 'from-purple-500 to-pink-600',
    badgeBg: 'bg-purple-500/25 text-purple-100 border-purple-300/70',
    packs: ['LATINO']
  }
];

export const STOP_PRESETS = {
  CLASSIC: {
    id: 'CLASSIC',
    label: 'Clásico StopotS (6)',
    icon: '🛑',
    description: 'Nombre, Animal, Fruta/Comida, País/Ciudad, Color y Objeto',
    categoryIds: ['NOMBRE', 'ANIMAL', 'FRUTA_COMIDA', 'PAIS_CIUDAD', 'COLOR', 'OBJETO']
  },
  CLASSIC_PLUS: {
    id: 'CLASSIC_PLUS',
    label: 'Fiesta Pro (8)',
    icon: '🎉',
    description: 'Las 6 clásicas más Apellido y Profesión',
    categoryIds: ['NOMBRE', 'APELLIDO', 'ANIMAL', 'FRUTA_COMIDA', 'PAIS_CIUDAD', 'COLOR', 'OBJETO', 'PROFESION']
  },
  BIBLE: {
    id: 'BIBLE',
    label: 'Edición Bíblica (6)',
    icon: '📖',
    description: 'Personaje, Libro, Lugar, Valor, Símbolo Bíblico y Animal',
    categoryIds: ['PERSONAJE_BIBLICO', 'LIBRO_BIBLIA', 'LUGAR_BIBLICO', 'VALOR_CRISTIANO', 'OBJETO_BIBLICO', 'ANIMAL']
  },
  LATINO: {
    id: 'LATINO',
    label: 'Sabor Latino (6)',
    icon: '🌎',
    description: 'Comida Típica, Modismo, País/Ciudad, Artista/Canción, Nombre y Animal',
    categoryIds: ['COMIDA_TIPICA', 'MODISMO_LATINO', 'PAIS_CIUDAD', 'ARTISTA_CANCION', 'NOMBRE', 'ANIMAL']
  }
};

// =========================================================================
// ⚡ ¡BASTA RELÁMPAGO! — Retos rápidos de 1 palabra única por ronda
// =========================================================================

export const WORD_BLITZ_THEMES = {
  MIXED: {
    id: 'MIXED',
    name: 'Fiesta Mixta',
    icon: '🎲',
    description: 'Mezcla divertida de retos clásicos, bíblicos y latinos'
  },
  CLASSIC: {
    id: 'CLASSIC',
    name: 'Clásico Fiesta',
    icon: '⚡',
    description: 'Categorías creativas estilo StopotS / Scattergories'
  },
  BIBLE: {
    id: 'BIBLE',
    name: 'Edición Bíblica',
    icon: '📖',
    description: 'Personajes, libros, lugares, valores y relatos bíblicos'
  },
  LATINO: {
    id: 'LATINO',
    name: 'Latino (VZLA + CHILE)',
    icon: '🌎',
    description: 'Comidas, modismos, lugares, música y cultura latina'
  }
};

export const WORD_BLITZ_PROMPTS = [
  // ---- CLÁSICO FIESTA (45 retos) ----
  { id: 'wb_c01', theme: 'CLASSIC', icon: '🏖️', prompt: 'Algo que llevas a la playa' },
  { id: 'wb_c02', theme: 'CLASSIC', icon: '🍳', prompt: 'Algo que encuentras en una cocina' },
  { id: 'wb_c03', theme: 'CLASSIC', icon: '🐾', prompt: 'Un animal que nadie querría tener en su cama' },
  { id: 'wb_c04', theme: 'CLASSIC', icon: '🍕', prompt: 'Algo delicioso para comer en una fiesta' },
  { id: 'wb_c05', theme: 'CLASSIC', icon: '🎒', prompt: 'Algo que siempre está dentro de una mochila' },
  { id: 'wb_c06', theme: 'CLASSIC', icon: '⏰', prompt: 'Una palabra relacionada con llegar tarde' },
  { id: 'wb_c07', theme: 'CLASSIC', icon: '❄️', prompt: 'Algo que siempre está frío' },
  { id: 'wb_c08', theme: 'CLASSIC', icon: '🔥', prompt: 'Algo caliente o que da calor' },
  { id: 'wb_c09', theme: 'CLASSIC', icon: '⭕', prompt: 'Un objeto o alimento que sea redondo' },
  { id: 'wb_c10', theme: 'CLASSIC', icon: '✈️', prompt: 'Algo que metes en la maleta de viaje' },
  { id: 'wb_c11', theme: 'CLASSIC', icon: '🎁', prompt: 'Un buen regalo de cumpleaños' },
  { id: 'wb_c12', theme: 'CLASSIC', icon: '🏫', prompt: 'Algo que ves en un salón de clases' },
  { id: 'wb_c13', theme: 'CLASSIC', icon: '🌧️', prompt: 'Algo que usas o haces un día de lluvia' },
  { id: 'wb_c14', theme: 'CLASSIC', icon: '🛒', prompt: 'Algo que compras en el supermercado' },
  { id: 'wb_c15', theme: 'CLASSIC', icon: '🎶', prompt: 'Un instrumento musical o género de música' },
  { id: 'wb_c16', theme: 'CLASSIC', icon: '🚗', prompt: 'Un medio de transporte o parte de un auto' },
  { id: 'wb_c17', theme: 'CLASSIC', icon: '👕', prompt: 'Una prenda de vestir o accesorio' },
  { id: 'wb_c18', theme: 'CLASSIC', icon: '🌿', prompt: 'Algo que ves en un parque o bosque' },
  { id: 'wb_c19', theme: 'CLASSIC', icon: '🎬', prompt: 'Una película, serie o personaje animado' },
  { id: 'wb_c20', theme: 'CLASSIC', icon: '⚽', prompt: 'Un deporte o actividad física' },
  { id: 'wb_c21', theme: 'CLASSIC', icon: '💼', prompt: 'Una profesión u oficio' },
  { id: 'wb_c22', theme: 'CLASSIC', icon: '🌎', prompt: 'Un país, capital o ciudad famosa' },
  { id: 'wb_c23', theme: 'CLASSIC', icon: '🍓', prompt: 'Una fruta, verdura o postre' },
  { id: 'wb_c24', theme: 'CLASSIC', icon: '📱', prompt: 'Algo tecnológico o que usa electricidad' },
  { id: 'wb_c25', theme: 'CLASSIC', icon: '🏠', prompt: 'Algo que tienes en tu dormitorio' },
  { id: 'wb_c26', theme: 'CLASSIC', icon: '🦋', prompt: 'Un insecto, ave o criatura que vuela' },
  { id: 'wb_c27', theme: 'CLASSIC', icon: '🌊', prompt: 'Algo que vive o está en el mar' },
  { id: 'wb_c28', theme: 'CLASSIC', icon: '📚', prompt: 'Un tema escolar o materia de estudio' },
  { id: 'wb_c29', theme: 'CLASSIC', icon: '🎨', prompt: 'Un color, forma o material de arte' },
  { id: 'wb_c30', theme: 'CLASSIC', icon: '☕', prompt: 'Una bebida fría o caliente' },
  { id: 'wb_c31', theme: 'CLASSIC', icon: '😊', prompt: 'Un adjetivo positivo para describir a un amigo' },
  { id: 'wb_c32', theme: 'CLASSIC', icon: '🏕️', prompt: 'Algo indispensable para ir de campamento' },
  { id: 'wb_c33', theme: 'CLASSIC', icon: '🛠️', prompt: 'Una herramienta o cosa de ferretería' },
  { id: 'wb_c34', theme: 'CLASSIC', icon: '🎉', prompt: 'Algo que nunca falta en una celebración' },
  { id: 'wb_c35', theme: 'CLASSIC', icon: '🌙', prompt: 'Algo que haces o ves de noche' },
  { id: 'wb_c36', theme: 'CLASSIC', icon: '☀️', prompt: 'Algo que haces por la mañana' },
  { id: 'wb_c37', theme: 'CLASSIC', icon: '🧼', prompt: 'Algo que hay en el baño' },
  { id: 'wb_c38', theme: 'CLASSIC', icon: '💍', prompt: 'Algo pequeño que cabe en tu bolsillo' },
  { id: 'wb_c39', theme: 'CLASSIC', icon: '🏔️', prompt: 'Algo gigante o muy pesado' },
  { id: 'wb_c40', theme: 'CLASSIC', icon: '⚡', prompt: 'Algo muy rápido' },
  { id: 'wb_c41', theme: 'CLASSIC', icon: '🐢', prompt: 'Algo lento o muy tranquilo' },
  { id: 'wb_c42', theme: 'CLASSIC', icon: '🎵', prompt: 'Una acción que puedes hacer en equipo' },
  { id: 'wb_c43', theme: 'CLASSIC', icon: '🧩', prompt: 'Un juego de mesa, juguete o pasatiempo' },
  { id: 'wb_c44', theme: 'CLASSIC', icon: '🩺', prompt: 'Algo relacionado con la salud o un hospital' },
  { id: 'wb_c45', theme: 'CLASSIC', icon: '✨', prompt: 'Algo que brilla o produce luz' },

  // ---- EDICIÓN BÍBLICA (30 retos) ----
  { id: 'wb_b01', theme: 'BIBLE', icon: '🧔', prompt: 'Un personaje del Antiguo Testamento' },
  { id: 'wb_b02', theme: 'BIBLE', icon: '✝️', prompt: 'Un personaje del Nuevo Testamento' },
  { id: 'wb_b03', theme: 'BIBLE', icon: '📖', prompt: 'Un libro de la Biblia' },
  { id: 'wb_b04', theme: 'BIBLE', icon: '🕊️', prompt: 'Un valor cristiano o fruto del Espíritu' },
  { id: 'wb_b05', theme: 'BIBLE', icon: '⛰️', prompt: 'Una ciudad, río o monte mencionado en la Biblia' },
  { id: 'wb_b06', theme: 'BIBLE', icon: '🐑', prompt: 'Un animal mencionado en la Biblia' },
  { id: 'wb_b07', theme: 'BIBLE', icon: '👑', prompt: 'Un rey, profeta o líder bíblico' },
  { id: 'wb_b08', theme: 'BIBLE', icon: '🌺', prompt: 'Una mujer valiente o destacada de la Biblia' },
  { id: 'wb_b09', theme: 'BIBLE', icon: '✨', prompt: 'Un atributo o nombre de Dios' },
  { id: 'wb_b10', theme: 'BIBLE', icon: '🙏', prompt: 'Algo que hacemos en la iglesia o reunión' },
  { id: 'wb_b11', theme: 'BIBLE', icon: '🪔', prompt: 'Un objeto mencionado en la Biblia (arca, arpa, lámpara...)' },
  { id: 'wb_b12', theme: 'BIBLE', icon: '🍞', prompt: 'Un alimento o planta mencionado en la Biblia' },
  { id: 'wb_b13', theme: 'BIBLE', icon: '🎶', prompt: 'Una palabra de alabanza o adoración' },
  { id: 'wb_b14', theme: 'BIBLE', icon: '🛡️', prompt: 'Una pieza de la armadura de Dios o virtud espiritual' },
  { id: 'wb_b15', theme: 'BIBLE', icon: '⛵', prompt: 'Un discípulo, apóstol o misionero bíblico' },
  { id: 'wb_b16', theme: 'BIBLE', icon: '🌊', prompt: 'Una palabra relacionada con un milagro de la Biblia' },
  { id: 'wb_b17', theme: 'BIBLE', icon: '📜', prompt: 'Una enseñanza o tema de las parábolas de Jesús' },
  { id: 'wb_b18', theme: 'BIBLE', icon: '❤️', prompt: 'Una forma práctica de mostrar amor al prójimo' },
  { id: 'wb_b19', theme: 'BIBLE', icon: '🌟', prompt: 'Algo creado por Dios en Génesis' },
  { id: 'wb_b20', theme: 'BIBLE', icon: '🏛️', prompt: 'Un pueblo, tribu o nación de los tiempos bíblicos' },
  { id: 'wb_b21', theme: 'BIBLE', icon: '🎵', prompt: 'Un cantante o banda de música cristiana' },
  { id: 'wb_b22', theme: 'BIBLE', icon: '🕯️', prompt: 'Una promesa o bendición que Dios nos da' },
  { id: 'wb_b23', theme: 'BIBLE', icon: '🕊️', prompt: 'Algo por lo cual dar gracias a Dios hoy' },
  { id: 'wb_b24', theme: 'BIBLE', icon: '👣', prompt: 'Un oficio o profesión en tiempos bíblicos (pastor, pescador...)' },
  { id: 'wb_b25', theme: 'BIBLE', icon: '🎄', prompt: 'Algo relacionado con el nacimiento de Jesús' },
  { id: 'wb_b26', theme: 'BIBLE', icon: '🌿', prompt: 'Una palabra frecuente en el libro de Salmos' },
  { id: 'wb_b27', theme: 'BIBLE', icon: '💎', prompt: 'Un consejo sabio de Proverbios (una palabra clave)' },
  { id: 'wb_b28', theme: 'BIBLE', icon: '🔥', prompt: 'Un personaje que vio un milagro extraordinario' },
  { id: 'wb_b29', theme: 'BIBLE', icon: '🤝', prompt: 'Una cualidad de un buen líder o servidor' },
  { id: 'wb_b30', theme: 'BIBLE', icon: '📖', prompt: 'Una palabra importante que aparece en la Biblia' },

  // ---- LATINO (VENEZUELA, CHILE Y LATINOAMÉRICA — 30 retos) ----
  { id: 'wb_l01', theme: 'LATINO', icon: '🫓', prompt: 'Una comida típica venezolana, chilena o latina' },
  { id: 'wb_l02', theme: 'LATINO', icon: '🗣️', prompt: 'Un modismo venezolano o chileno (chévere, bacán...)' },
  { id: 'wb_l03', theme: 'LATINO', icon: '🌎', prompt: 'Una ciudad o región de Latinoamérica' },
  { id: 'wb_l04', theme: 'LATINO', icon: '🥑', prompt: 'Un ingrediente que va en una arepa o un completo' },
  { id: 'wb_l05', theme: 'LATINO', icon: '🍰', prompt: 'Un dulce, postre o merienda latina' },
  { id: 'wb_l06', theme: 'LATINO', icon: '🥭', prompt: 'Una fruta tropical o de Sudamérica' },
  { id: 'wb_l07', theme: 'LATINO', icon: '🎶', prompt: 'Un ritmo musical o baile latinoamericano' },
  { id: 'wb_l08', theme: 'LATINO', icon: '🥤', prompt: 'Una bebida o jugo tradicional latino' },
  { id: 'wb_l09', theme: 'LATINO', icon: '🏔️', prompt: 'Un lugar turístico famoso de América Latina' },
  { id: 'wb_l10', theme: 'LATINO', icon: '🎉', prompt: 'Algo que nunca falta en una reunión o asado familiar' },
  { id: 'wb_l11', theme: 'LATINO', icon: '🇨🇱', prompt: 'Algo típico de Chile (comida, lugar o expresión)' },
  { id: 'wb_l12', theme: 'LATINO', icon: '🇻🇪', prompt: 'Algo típico de Venezuela (comida, lugar o expresión)' },
  { id: 'wb_l13', theme: 'LATINO', icon: '🎤', prompt: 'Un cantante, grupo o personaje famoso latino' },
  { id: 'wb_l14', theme: 'LATINO', icon: '🥟', prompt: 'Algo que se come al desayuno o a la once' },
  { id: 'wb_l15', theme: 'LATINO', icon: '🐾', prompt: 'Un animal típico de Sudamérica (cóndor, chigüire, llama...)' },
  { id: 'wb_l16', theme: 'LATINO', icon: '🎄', prompt: 'Algo típico de Navidad o Año Nuevo en tu país' },
  { id: 'wb_l17', theme: 'LATINO', icon: '⚽', prompt: 'Un futbolista o deportista latinoamericano' },
  { id: 'wb_l18', theme: 'LATINO', icon: '🏖️', prompt: 'Una playa, isla o cordillera de Latinoamérica' },
  { id: 'wb_l19', theme: 'LATINO', icon: '🍲', prompt: 'Una sopa, guiso o plato caliente casero' },
  { id: 'wb_l20', theme: 'LATINO', icon: '🧀', prompt: 'Un tipo de pan, queso o acompañante típico' },
  { id: 'wb_l21', theme: 'LATINO', icon: '🚌', prompt: 'Algo que ves todos los días en la calle en tu ciudad' },
  { id: 'wb_l22', theme: 'LATINO', icon: '🏠', prompt: 'Una palabra cariñosa para amigos o familia (pana, cabro...)' },
  { id: 'wb_l23', theme: 'LATINO', icon: '🎈', prompt: 'Un juego tradicional de infancia (trompo, escondite...)' },
  { id: 'wb_l24', theme: 'LATINO', icon: '🌮', prompt: 'Una comida callejera sabrosa' },
  { id: 'wb_l25', theme: 'LATINO', icon: '📻', prompt: 'Una canción que todo el grupo conoce' },
  { id: 'wb_l26', theme: 'LATINO', icon: '🌿', prompt: 'Una flor, árbol o planta de América Latina' },
  { id: 'wb_l27', theme: 'LATINO', icon: '🛍️', prompt: 'Algo que compras en la feria o el mercado' },
  { id: 'wb_l28', theme: 'LATINO', icon: '🔥', prompt: 'Algo indispensable para hacer una parrilla o asado' },
  { id: 'wb_l29', theme: 'LATINO', icon: '🍫', prompt: 'Una golosina, chocolate o snack famoso' },
  { id: 'wb_l30', theme: 'LATINO', icon: '🏆', prompt: 'Algo que te da orgullo de tu país' }
];
