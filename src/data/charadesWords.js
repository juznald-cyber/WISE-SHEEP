// WISE SHEEP — Banco de Palabras y Acciones Cortas para "¡Adivina en Equipo!" (Mímica y Pistas)
// Módulo independiente por tiempo para jugar en grupos (2 a 7 equipos)
// 1044 tarjetas cortas y únicas en 17 categorías (incluye Navidad).
// Distribución: 536 Fáciles • 338 Intermedias • 170 Difíciles.

export const CHARADES_DIFFICULTIES = {
  EASY: {
    id: 'EASY',
    name: 'Fácil',
    icon: '🌱',
    shortDesc: '1-2 palabras súper visuales y rápidas',
    levels: ['EASY']
  },
  EASY_MEDIUM: {
    id: 'EASY_MEDIUM',
    name: 'Fácil + Medio',
    icon: '✨',
    shortDesc: 'Ideal para reuniones (sin muy difíciles)',
    levels: ['EASY', 'MEDIUM']
  },
  MEDIUM: {
    id: 'MEDIUM',
    name: 'Intermedio',
    icon: '🔥',
    shortDesc: 'Reto equilibrado de 2-3 palabras',
    levels: ['MEDIUM']
  },
  HARD: {
    id: 'HARD',
    name: 'Difícil',
    icon: '👑',
    shortDesc: 'Para expertos en mímica y pistas',
    levels: ['HARD']
  },
  ALL: {
    id: 'ALL',
    name: 'Todos',
    icon: '🎲',
    shortDesc: 'Mezcla Fácil, Medio y Difícil',
    levels: ['EASY', 'MEDIUM', 'HARD']
  }
};

export const CHARADES_STYLES = {
  MIME: {
    id: 'MIME',
    name: 'Solo Mímica',
    icon: '🎭',
    shortRule: '¡Solo gestos y actuación! Prohibido hablar o hacer sonidos.',
    badgeClass: 'bg-pink-600/25 border-pink-400/60 text-pink-200'
  },
  WORDS: {
    id: 'WORDS',
    name: 'Pistas con Palabras',
    icon: '💬',
    shortRule: 'Describe con pistas y sinónimos sin decir la palabra en pantalla.',
    badgeClass: 'bg-cyan-600/25 border-cyan-400/60 text-cyan-200'
  },
  FREE: {
    id: 'FREE',
    name: 'Libre / Mixto',
    icon: '⚡',
    shortRule: 'Mímica, sonidos o pistas (sin decir la palabra ni derivados).',
    badgeClass: 'bg-amber-500/25 border-amber-400/60 text-amber-200'
  },
  ROULETTE: {
    id: 'ROULETTE',
    name: 'Ruleta Sorpresa',
    icon: '🎲',
    shortRule: 'Cada turno sortea una regla distinta (Mímica, Pistas, Solo 3 Palabras o Sonidos).',
    badgeClass: 'bg-purple-600/25 border-purple-400/60 text-purple-200'
  }
};

export const CHARADES_ROULETTE_MODES = [
  {
    id: 'R_MIME',
    icon: '🎭',
    name: 'SOLO MÍMICA',
    shortRule: '¡Cero palabras y cero sonidos! Solo cuerpo, gestos y actuación.'
  },
  {
    id: 'R_WORDS',
    icon: '💬',
    name: 'PISTAS CON PALABRAS',
    shortRule: 'Habla y describe rápido, ¡pero sin decir la palabra en pantalla!'
  },
  {
    id: 'R_THREE_WORDS',
    icon: '3️⃣',
    name: 'MÁXIMO 3 PALABRAS',
    shortRule: 'Tu equipo solo puede decir 3 palabras pista por tarjeta (pueden combinar gestos).'
  },
  {
    id: 'R_SOUNDS',
    icon: '🔊',
    name: 'MÍMICA + SONIDOS',
    shortRule: '¡Gestos y efectos de sonido permitidos! Pero sin decir palabras reales.'
  }
];

export const CHARADES_CATEGORIES = [
  {
    "id": "NAVIDAD",
    "name": "Navidad y Año Nuevo",
    "icon": "🎄",
    "color": "from-red-600 via-emerald-700 to-green-600",
    "border": "border-red-400/70",
    "desc": "Santa, pesebre, hallacas, regalos y fiestas decembrinas",
    "count": 70,
    "counts": {
      "EASY": 36,
      "MEDIUM": 24,
      "HARD": 10
    }
  },
  {
    "id": "MUSICA",
    "name": "Música y Canciones",
    "icon": "🎵",
    "color": "from-pink-600 to-rose-600",
    "border": "border-pink-500/60",
    "desc": "Instrumentos, bailes, cantantes y conciertos",
    "count": 62,
    "counts": {
      "EASY": 32,
      "MEDIUM": 20,
      "HARD": 10
    }
  },
  {
    "id": "TRABAJO",
    "name": "Trabajos y Oficios",
    "icon": "💼",
    "color": "from-blue-600 to-indigo-600",
    "border": "border-blue-500/60",
    "desc": "Profesiones, oficios y labores cotidianas",
    "count": 62,
    "counts": {
      "EASY": 32,
      "MEDIUM": 20,
      "HARD": 10
    }
  },
  {
    "id": "DEPORTES",
    "name": "Deportes y Juegos",
    "icon": "⚽",
    "color": "from-emerald-600 to-green-600",
    "border": "border-emerald-500/60",
    "desc": "Deportes, jugadas épicas y juegos clásicos",
    "count": 62,
    "counts": {
      "EASY": 32,
      "MEDIUM": 20,
      "HARD": 10
    }
  },
  {
    "id": "CINE",
    "name": "Cine, Series y TV",
    "icon": "🎬",
    "color": "from-purple-600 to-violet-600",
    "border": "border-purple-500/60",
    "desc": "Películas famosas, personajes y escenas",
    "count": 62,
    "counts": {
      "EASY": 32,
      "MEDIUM": 20,
      "HARD": 10
    }
  },
  {
    "id": "ACCIONES",
    "name": "Acciones y Verbos",
    "icon": "🏃",
    "color": "from-orange-500 to-amber-600",
    "border": "border-orange-500/60",
    "desc": "Verbos y acciones cortas fáciles de actuar",
    "count": 62,
    "counts": {
      "EASY": 32,
      "MEDIUM": 20,
      "HARD": 10
    }
  },
  {
    "id": "ANIMALES",
    "name": "Animales y Naturaleza",
    "icon": "🐾",
    "color": "from-lime-600 to-emerald-600",
    "border": "border-lime-500/60",
    "desc": "Animales graciosos y fenómenos naturales",
    "count": 62,
    "counts": {
      "EASY": 32,
      "MEDIUM": 20,
      "HARD": 10
    }
  },
  {
    "id": "COMIDA",
    "name": "Comida y Cocina",
    "icon": "🍕",
    "color": "from-red-500 to-orange-600",
    "border": "border-red-500/60",
    "desc": "Platos, frutas, postres y acciones de cocina",
    "count": 62,
    "counts": {
      "EASY": 32,
      "MEDIUM": 20,
      "HARD": 10
    }
  },
  {
    "id": "BIBLIA",
    "name": "Biblia y Fe",
    "icon": "📖",
    "color": "from-amber-500 to-yellow-600",
    "border": "border-amber-400/60",
    "desc": "Personajes, milagros e historias bíblicas",
    "count": 62,
    "counts": {
      "EASY": 32,
      "MEDIUM": 20,
      "HARD": 10
    }
  },
  {
    "id": "VENEZUELA",
    "name": "Venezuela Criolla",
    "icon": "🇻🇪",
    "color": "from-yellow-500 via-blue-600 to-red-600",
    "border": "border-yellow-400/60",
    "desc": "Comida, lugares, juegos y costumbres criollas",
    "count": 62,
    "counts": {
      "EASY": 32,
      "MEDIUM": 20,
      "HARD": 10
    }
  },
  {
    "id": "CHILE",
    "name": "Chile Criollo",
    "icon": "🇨🇱",
    "color": "from-blue-600 via-sky-500 to-red-600",
    "border": "border-sky-400/60",
    "desc": "Modismos, comida típica, lugares y tradiciones chilenas",
    "count": 62,
    "counts": {
      "EASY": 32,
      "MEDIUM": 20,
      "HARD": 10
    }
  },
  {
    "id": "OBJETOS",
    "name": "Casa y Tecnología",
    "icon": "🏠",
    "color": "from-cyan-600 to-sky-600",
    "border": "border-cyan-500/60",
    "desc": "Aparatos, electrodomésticos y objetos diarios",
    "count": 62,
    "counts": {
      "EASY": 32,
      "MEDIUM": 20,
      "HARD": 10
    }
  },
  {
    "id": "LUGARES",
    "name": "Lugares y Viajes",
    "icon": "✈️",
    "color": "from-teal-600 to-cyan-600",
    "border": "border-teal-500/60",
    "desc": "Sitios famosos, viajes y lugares comunes",
    "count": 60,
    "counts": {
      "EASY": 30,
      "MEDIUM": 20,
      "HARD": 10
    }
  },
  {
    "id": "SITUACIONES",
    "name": "Momentos Graciosos",
    "icon": "😂",
    "color": "from-fuchsia-600 to-pink-600",
    "border": "border-fuchsia-500/60",
    "desc": "Situaciones cortas y cómicas del día a día",
    "count": 60,
    "counts": {
      "EASY": 30,
      "MEDIUM": 20,
      "HARD": 10
    }
  },
  {
    "id": "PERSONAJES",
    "name": "Personajes y Famosos",
    "icon": "🦸",
    "color": "from-indigo-600 to-blue-700",
    "border": "border-indigo-500/60",
    "desc": "Héroes, cuentos, figuras históricas e íconos",
    "count": 60,
    "counts": {
      "EASY": 30,
      "MEDIUM": 20,
      "HARD": 10
    }
  },
  {
    "id": "TRANSPORTES",
    "name": "Transportes y Vehículos",
    "icon": "🚗",
    "color": "from-slate-600 to-zinc-700",
    "border": "border-slate-400/60",
    "desc": "Por tierra, mar, aire y espacio",
    "count": 58,
    "counts": {
      "EASY": 30,
      "MEDIUM": 18,
      "HARD": 10
    }
  },
  {
    "id": "FIESTAS",
    "name": "Fiestas y Vida Diaria",
    "icon": "🎉",
    "color": "from-rose-500 to-amber-500",
    "border": "border-rose-400/60",
    "desc": "Celebraciones, escuela, familia y amigos",
    "count": 58,
    "counts": {
      "EASY": 30,
      "MEDIUM": 18,
      "HARD": 10
    }
  },
  {
    "id": "EMOCIONES",
    "name": "Ropa, Cuerpo y Emociones",
    "icon": "🎭",
    "color": "from-violet-600 to-fuchsia-600",
    "border": "border-violet-400/60",
    "desc": "Gestos, sentimientos, prendas y expresiones",
    "count": 58,
    "counts": {
      "EASY": 30,
      "MEDIUM": 18,
      "HARD": 10
    }
  }
];

export const CHARADES_CARDS = [
  {
    "id": "ch_navidad_1",
    "category": "NAVIDAD",
    "word": "Santa Claus",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_2",
    "category": "NAVIDAD",
    "word": "Árbol de Navidad",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_3",
    "category": "NAVIDAD",
    "word": "Regalo",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_4",
    "category": "NAVIDAD",
    "word": "Nieve",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_5",
    "category": "NAVIDAD",
    "word": "Muñeco de nieve",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_6",
    "category": "NAVIDAD",
    "word": "Estrella",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_7",
    "category": "NAVIDAD",
    "word": "Campana",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_8",
    "category": "NAVIDAD",
    "word": "Vela",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_9",
    "category": "NAVIDAD",
    "word": "Ángel",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_10",
    "category": "NAVIDAD",
    "word": "Reno",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_11",
    "category": "NAVIDAD",
    "word": "Trineo",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_12",
    "category": "NAVIDAD",
    "word": "Chimenea",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_13",
    "category": "NAVIDAD",
    "word": "Pesebre",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_14",
    "category": "NAVIDAD",
    "word": "Reyes Magos",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_15",
    "category": "NAVIDAD",
    "word": "Niño Jesús",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_16",
    "category": "NAVIDAD",
    "word": "Luces navideñas",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_17",
    "category": "NAVIDAD",
    "word": "Bota navideña",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_18",
    "category": "NAVIDAD",
    "word": "Gorro de Santa",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_19",
    "category": "NAVIDAD",
    "word": "Barba blanca",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_20",
    "category": "NAVIDAD",
    "word": "Duende",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_21",
    "category": "NAVIDAD",
    "word": "Hallaca",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_22",
    "category": "NAVIDAD",
    "word": "Pan de jamón",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_23",
    "category": "NAVIDAD",
    "word": "Gaita",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_24",
    "category": "NAVIDAD",
    "word": "Villancico",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_25",
    "category": "NAVIDAD",
    "word": "Brindis",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_26",
    "category": "NAVIDAD",
    "word": "Abrazo",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_27",
    "category": "NAVIDAD",
    "word": "Abrir regalos",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_28",
    "category": "NAVIDAD",
    "word": "Envolver regalo",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_29",
    "category": "NAVIDAD",
    "word": "Nochebuena",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_30",
    "category": "NAVIDAD",
    "word": "Año Nuevo",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_31",
    "category": "NAVIDAD",
    "word": "Fuegos artificiales",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_32",
    "category": "NAVIDAD",
    "word": "Burrito sabanero",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_33",
    "category": "NAVIDAD",
    "word": "Chocolate caliente",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_34",
    "category": "NAVIDAD",
    "word": "Galleta",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_35",
    "category": "NAVIDAD",
    "word": "Bola de nieve",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_36",
    "category": "NAVIDAD",
    "word": "Frío",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_navidad_37",
    "category": "NAVIDAD",
    "word": "Armar el árbol",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_38",
    "category": "NAVIDAD",
    "word": "Poner la estrella",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_39",
    "category": "NAVIDAD",
    "word": "Guerra de nieve",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_40",
    "category": "NAVIDAD",
    "word": "Bajar por chimenea",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_41",
    "category": "NAVIDAD",
    "word": "Carta a Santa",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_42",
    "category": "NAVIDAD",
    "word": "Amigo secreto",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_43",
    "category": "NAVIDAD",
    "word": "Cena navideña",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_44",
    "category": "NAVIDAD",
    "word": "Comer 12 uvas",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_45",
    "category": "NAVIDAD",
    "word": "Cuenta regresiva",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_46",
    "category": "NAVIDAD",
    "word": "Estrella de Belén",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_47",
    "category": "NAVIDAD",
    "word": "José y María",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_48",
    "category": "NAVIDAD",
    "word": "Pastores",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_49",
    "category": "NAVIDAD",
    "word": "Corona navideña",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_50",
    "category": "NAVIDAD",
    "word": "Bastón de caramelo",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_51",
    "category": "NAVIDAD",
    "word": "Galleta de jengibre",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_52",
    "category": "NAVIDAD",
    "word": "Ponche crema",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_53",
    "category": "NAVIDAD",
    "word": "Parranda navideña",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_54",
    "category": "NAVIDAD",
    "word": "Cantar aguinaldos",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_55",
    "category": "NAVIDAD",
    "word": "Tocar furruco",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_56",
    "category": "NAVIDAD",
    "word": "Pavo horneado",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_57",
    "category": "NAVIDAD",
    "word": "Estrenar ropa",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_58",
    "category": "NAVIDAD",
    "word": "Foto familiar",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_59",
    "category": "NAVIDAD",
    "word": "Lazo de regalo",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_60",
    "category": "NAVIDAD",
    "word": "Hacer hallacas",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_navidad_61",
    "category": "NAVIDAD",
    "word": "Incienso y mirra",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_navidad_62",
    "category": "NAVIDAD",
    "word": "Polo Norte",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_navidad_63",
    "category": "NAVIDAD",
    "word": "Muérdago",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_navidad_64",
    "category": "NAVIDAD",
    "word": "El Grinch",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_navidad_65",
    "category": "NAVIDAD",
    "word": "Cascanueces",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_navidad_66",
    "category": "NAVIDAD",
    "word": "Reno Rodolfo",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_navidad_67",
    "category": "NAVIDAD",
    "word": "Misa de Gallo",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_navidad_68",
    "category": "NAVIDAD",
    "word": "Turrón",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_navidad_69",
    "category": "NAVIDAD",
    "word": "Trineo volador",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_navidad_70",
    "category": "NAVIDAD",
    "word": "Espíritu navideño",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_musica_1",
    "category": "MUSICA",
    "word": "Guitarra",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_2",
    "category": "MUSICA",
    "word": "Piano",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_3",
    "category": "MUSICA",
    "word": "Batería",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_4",
    "category": "MUSICA",
    "word": "Violín",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_5",
    "category": "MUSICA",
    "word": "Trompeta",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_6",
    "category": "MUSICA",
    "word": "Flauta",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_7",
    "category": "MUSICA",
    "word": "Tambor",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_8",
    "category": "MUSICA",
    "word": "Maracas",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_9",
    "category": "MUSICA",
    "word": "Micrófono",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_10",
    "category": "MUSICA",
    "word": "Audífonos",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_11",
    "category": "MUSICA",
    "word": "Cantar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_12",
    "category": "MUSICA",
    "word": "Bailar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_13",
    "category": "MUSICA",
    "word": "Silbar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_14",
    "category": "MUSICA",
    "word": "Aplaudir",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_15",
    "category": "MUSICA",
    "word": "Arpa",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_16",
    "category": "MUSICA",
    "word": "Saxofón",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_17",
    "category": "MUSICA",
    "word": "Acordeón",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_18",
    "category": "MUSICA",
    "word": "Pandereta",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_19",
    "category": "MUSICA",
    "word": "Karaoke",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_20",
    "category": "MUSICA",
    "word": "DJ",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_21",
    "category": "MUSICA",
    "word": "Coro",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_22",
    "category": "MUSICA",
    "word": "Salsa",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_23",
    "category": "MUSICA",
    "word": "Ballet",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_24",
    "category": "MUSICA",
    "word": "Rock",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_25",
    "category": "MUSICA",
    "word": "Mariachi",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_26",
    "category": "MUSICA",
    "word": "Platillos",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_27",
    "category": "MUSICA",
    "word": "Cantante",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_28",
    "category": "MUSICA",
    "word": "Concierto",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_29",
    "category": "MUSICA",
    "word": "Radio",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_30",
    "category": "MUSICA",
    "word": "Parlante",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_31",
    "category": "MUSICA",
    "word": "Teclado",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_32",
    "category": "MUSICA",
    "word": "Merengue",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_musica_33",
    "category": "MUSICA",
    "word": "Cantar en ducha",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_musica_34",
    "category": "MUSICA",
    "word": "Director de orquesta",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_musica_35",
    "category": "MUSICA",
    "word": "Guitarra eléctrica",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_musica_36",
    "category": "MUSICA",
    "word": "Cantar ópera",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_musica_37",
    "category": "MUSICA",
    "word": "Bailar tango",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_musica_38",
    "category": "MUSICA",
    "word": "Bailar vals",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_musica_39",
    "category": "MUSICA",
    "word": "Bailar reggaetón",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_musica_40",
    "category": "MUSICA",
    "word": "Breakdance",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_musica_41",
    "category": "MUSICA",
    "word": "Serenata",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_musica_42",
    "category": "MUSICA",
    "word": "Afinar guitarra",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_musica_43",
    "category": "MUSICA",
    "word": "Tocar congas",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_musica_44",
    "category": "MUSICA",
    "word": "Tocar ukelele",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_musica_45",
    "category": "MUSICA",
    "word": "Tocar trombón",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_musica_46",
    "category": "MUSICA",
    "word": "Armónica",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_musica_47",
    "category": "MUSICA",
    "word": "Xilófono",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_musica_48",
    "category": "MUSICA",
    "word": "Triángulo musical",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_musica_49",
    "category": "MUSICA",
    "word": "Baile de robot",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_musica_50",
    "category": "MUSICA",
    "word": "Banda de marcha",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_musica_51",
    "category": "MUSICA",
    "word": "Rapear",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_musica_52",
    "category": "MUSICA",
    "word": "Cantar alabanzas",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_musica_53",
    "category": "MUSICA",
    "word": "Beatbox",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_musica_54",
    "category": "MUSICA",
    "word": "Gaita escocesa",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_musica_55",
    "category": "MUSICA",
    "word": "Disco de vinilo",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_musica_56",
    "category": "MUSICA",
    "word": "Zapateo flamenco",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_musica_57",
    "category": "MUSICA",
    "word": "Paso lunar",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_musica_58",
    "category": "MUSICA",
    "word": "Canción de cuna",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_musica_59",
    "category": "MUSICA",
    "word": "Himno nacional",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_musica_60",
    "category": "MUSICA",
    "word": "Sinfonía",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_musica_61",
    "category": "MUSICA",
    "word": "Pedir autógrafo",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_musica_62",
    "category": "MUSICA",
    "word": "Olvidar la letra",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_trabajo_1",
    "category": "TRABAJO",
    "word": "Bombero",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_2",
    "category": "TRABAJO",
    "word": "Policía",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_3",
    "category": "TRABAJO",
    "word": "Doctor",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_4",
    "category": "TRABAJO",
    "word": "Dentista",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_5",
    "category": "TRABAJO",
    "word": "Chef",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_6",
    "category": "TRABAJO",
    "word": "Maestro",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_7",
    "category": "TRABAJO",
    "word": "Piloto",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_8",
    "category": "TRABAJO",
    "word": "Barbero",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_9",
    "category": "TRABAJO",
    "word": "Peluquero",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_10",
    "category": "TRABAJO",
    "word": "Pintor",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_11",
    "category": "TRABAJO",
    "word": "Mecánico",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_12",
    "category": "TRABAJO",
    "word": "Fotógrafo",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_13",
    "category": "TRABAJO",
    "word": "Mesero",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_14",
    "category": "TRABAJO",
    "word": "Panadero",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_15",
    "category": "TRABAJO",
    "word": "Carpintero",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_16",
    "category": "TRABAJO",
    "word": "Jardinero",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_17",
    "category": "TRABAJO",
    "word": "Payaso",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_18",
    "category": "TRABAJO",
    "word": "Mago",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_19",
    "category": "TRABAJO",
    "word": "Taxista",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_20",
    "category": "TRABAJO",
    "word": "Astronauta",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_21",
    "category": "TRABAJO",
    "word": "Pescador",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_22",
    "category": "TRABAJO",
    "word": "Enfermero",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_23",
    "category": "TRABAJO",
    "word": "Veterinario",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_24",
    "category": "TRABAJO",
    "word": "Cajero",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_25",
    "category": "TRABAJO",
    "word": "Cartero",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_26",
    "category": "TRABAJO",
    "word": "Granjero",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_27",
    "category": "TRABAJO",
    "word": "Albañil",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_28",
    "category": "TRABAJO",
    "word": "Leñador",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_29",
    "category": "TRABAJO",
    "word": "Pastor",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_30",
    "category": "TRABAJO",
    "word": "Buzo",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_31",
    "category": "TRABAJO",
    "word": "Juez",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_32",
    "category": "TRABAJO",
    "word": "Reportero",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_trabajo_33",
    "category": "TRABAJO",
    "word": "Cirujano",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_trabajo_34",
    "category": "TRABAJO",
    "word": "Electricista",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_trabajo_35",
    "category": "TRABAJO",
    "word": "Plomero",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_trabajo_36",
    "category": "TRABAJO",
    "word": "Salvavidas",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_trabajo_37",
    "category": "TRABAJO",
    "word": "Arquitecto",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_trabajo_38",
    "category": "TRABAJO",
    "word": "Abogado",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_trabajo_39",
    "category": "TRABAJO",
    "word": "Científico",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_trabajo_40",
    "category": "TRABAJO",
    "word": "Programador",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_trabajo_41",
    "category": "TRABAJO",
    "word": "Sastre",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_trabajo_42",
    "category": "TRABAJO",
    "word": "Zapatero",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_trabajo_43",
    "category": "TRABAJO",
    "word": "Soldador",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_trabajo_44",
    "category": "TRABAJO",
    "word": "Minero",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_trabajo_45",
    "category": "TRABAJO",
    "word": "Azafata",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_trabajo_46",
    "category": "TRABAJO",
    "word": "Bibliotecario",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_trabajo_47",
    "category": "TRABAJO",
    "word": "Camarógrafo",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_trabajo_48",
    "category": "TRABAJO",
    "word": "Maquillador",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_trabajo_49",
    "category": "TRABAJO",
    "word": "Entrenador",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_trabajo_50",
    "category": "TRABAJO",
    "word": "Repartidor",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_trabajo_51",
    "category": "TRABAJO",
    "word": "Guardia",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_trabajo_52",
    "category": "TRABAJO",
    "word": "Escultor",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_trabajo_53",
    "category": "TRABAJO",
    "word": "Arqueólogo",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_trabajo_54",
    "category": "TRABAJO",
    "word": "Joyero",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_trabajo_55",
    "category": "TRABAJO",
    "word": "Contador",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_trabajo_56",
    "category": "TRABAJO",
    "word": "Psicólogo",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_trabajo_57",
    "category": "TRABAJO",
    "word": "Oftalmólogo",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_trabajo_58",
    "category": "TRABAJO",
    "word": "Recepcionista",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_trabajo_59",
    "category": "TRABAJO",
    "word": "Florista",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_trabajo_60",
    "category": "TRABAJO",
    "word": "Acróbata",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_trabajo_61",
    "category": "TRABAJO",
    "word": "Ventrílocuo",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_trabajo_62",
    "category": "TRABAJO",
    "word": "Entrevista laboral",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_deportes_1",
    "category": "DEPORTES",
    "word": "Fútbol",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_2",
    "category": "DEPORTES",
    "word": "Béisbol",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_3",
    "category": "DEPORTES",
    "word": "Baloncesto",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_4",
    "category": "DEPORTES",
    "word": "Natación",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_5",
    "category": "DEPORTES",
    "word": "Boxeo",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_6",
    "category": "DEPORTES",
    "word": "Tenis",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_7",
    "category": "DEPORTES",
    "word": "Voleibol",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_8",
    "category": "DEPORTES",
    "word": "Golf",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_9",
    "category": "DEPORTES",
    "word": "Karate",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_10",
    "category": "DEPORTES",
    "word": "Ciclismo",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_11",
    "category": "DEPORTES",
    "word": "Correr",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_12",
    "category": "DEPORTES",
    "word": "Nadar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_13",
    "category": "DEPORTES",
    "word": "Patinar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_14",
    "category": "DEPORTES",
    "word": "Pesas",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_15",
    "category": "DEPORTES",
    "word": "Surf",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_16",
    "category": "DEPORTES",
    "word": "Esquí",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_17",
    "category": "DEPORTES",
    "word": "Boliche",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_18",
    "category": "DEPORTES",
    "word": "Saltar cuerda",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_19",
    "category": "DEPORTES",
    "word": "Hula-hula",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_20",
    "category": "DEPORTES",
    "word": "Dominó",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_21",
    "category": "DEPORTES",
    "word": "Ajedrez",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_22",
    "category": "DEPORTES",
    "word": "Dardos",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_23",
    "category": "DEPORTES",
    "word": "Portero",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_24",
    "category": "DEPORTES",
    "word": "Gol",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_25",
    "category": "DEPORTES",
    "word": "Penalti",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_26",
    "category": "DEPORTES",
    "word": "Jonrón",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_27",
    "category": "DEPORTES",
    "word": "Medalla",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_28",
    "category": "DEPORTES",
    "word": "Árbitro",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_29",
    "category": "DEPORTES",
    "word": "Gimnasio",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_30",
    "category": "DEPORTES",
    "word": "Abdominales",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_31",
    "category": "DEPORTES",
    "word": "Flexiones",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_32",
    "category": "DEPORTES",
    "word": "Billar",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_deportes_33",
    "category": "DEPORTES",
    "word": "Tiro con arco",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_deportes_34",
    "category": "DEPORTES",
    "word": "Esgrima",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_deportes_35",
    "category": "DEPORTES",
    "word": "Patinaje en hielo",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_deportes_36",
    "category": "DEPORTES",
    "word": "Gimnasia",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_deportes_37",
    "category": "DEPORTES",
    "word": "Paracaidismo",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_deportes_38",
    "category": "DEPORTES",
    "word": "Lucha libre",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_deportes_39",
    "category": "DEPORTES",
    "word": "Ping-pong",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_deportes_40",
    "category": "DEPORTES",
    "word": "Fútbol americano",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_deportes_41",
    "category": "DEPORTES",
    "word": "Hockey",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_deportes_42",
    "category": "DEPORTES",
    "word": "Remo",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_deportes_43",
    "category": "DEPORTES",
    "word": "Escalada",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_deportes_44",
    "category": "DEPORTES",
    "word": "Clavado",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_deportes_45",
    "category": "DEPORTES",
    "word": "Fórmula 1",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_deportes_46",
    "category": "DEPORTES",
    "word": "Equitación",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_deportes_47",
    "category": "DEPORTES",
    "word": "Tarjeta roja",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_deportes_48",
    "category": "DEPORTES",
    "word": "Frisbee",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_deportes_49",
    "category": "DEPORTES",
    "word": "Maratón",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_deportes_50",
    "category": "DEPORTES",
    "word": "Pulso de brazo",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_deportes_51",
    "category": "DEPORTES",
    "word": "Tira y afloja",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_deportes_52",
    "category": "DEPORTES",
    "word": "Clavada",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_deportes_53",
    "category": "DEPORTES",
    "word": "Salto con garrocha",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_deportes_54",
    "category": "DEPORTES",
    "word": "Lanzar jabalina",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_deportes_55",
    "category": "DEPORTES",
    "word": "Lanzar bala",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_deportes_56",
    "category": "DEPORTES",
    "word": "Carrera de relevos",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_deportes_57",
    "category": "DEPORTES",
    "word": "Bádminton",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_deportes_58",
    "category": "DEPORTES",
    "word": "Rugby",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_deportes_59",
    "category": "DEPORTES",
    "word": "Taekwondo",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_deportes_60",
    "category": "DEPORTES",
    "word": "Búmeran",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_deportes_61",
    "category": "DEPORTES",
    "word": "Pádel",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_deportes_62",
    "category": "DEPORTES",
    "word": "Rayuela",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_cine_1",
    "category": "CINE",
    "word": "Titanic",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_2",
    "category": "CINE",
    "word": "Spider-Man",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_3",
    "category": "CINE",
    "word": "Batman",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_4",
    "category": "CINE",
    "word": "El Rey León",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_5",
    "category": "CINE",
    "word": "Toy Story",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_6",
    "category": "CINE",
    "word": "Frozen",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_7",
    "category": "CINE",
    "word": "Shrek",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_8",
    "category": "CINE",
    "word": "Harry Potter",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_9",
    "category": "CINE",
    "word": "Jurassic Park",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_10",
    "category": "CINE",
    "word": "King Kong",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_11",
    "category": "CINE",
    "word": "Bob Esponja",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_12",
    "category": "CINE",
    "word": "El Chavo",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_13",
    "category": "CINE",
    "word": "Chapulín Colorado",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_14",
    "category": "CINE",
    "word": "Cars",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_15",
    "category": "CINE",
    "word": "Minions",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_16",
    "category": "CINE",
    "word": "Tarzán",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_17",
    "category": "CINE",
    "word": "Rocky",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_18",
    "category": "CINE",
    "word": "Buscando a Nemo",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_19",
    "category": "CINE",
    "word": "Coco",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_20",
    "category": "CINE",
    "word": "Encanto",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_21",
    "category": "CINE",
    "word": "Aladdín",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_22",
    "category": "CINE",
    "word": "Tom y Jerry",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_23",
    "category": "CINE",
    "word": "Scooby-Doo",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_24",
    "category": "CINE",
    "word": "Super Mario",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_25",
    "category": "CINE",
    "word": "Sonic",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_26",
    "category": "CINE",
    "word": "Dragon Ball",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_27",
    "category": "CINE",
    "word": "Star Wars",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_28",
    "category": "CINE",
    "word": "Los Vengadores",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_29",
    "category": "CINE",
    "word": "Kung Fu Panda",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_30",
    "category": "CINE",
    "word": "Godzilla",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_31",
    "category": "CINE",
    "word": "Cámara lenta",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_32",
    "category": "CINE",
    "word": "Película de terror",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_cine_33",
    "category": "CINE",
    "word": "Mi Pobre Angelito",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_cine_34",
    "category": "CINE",
    "word": "Ratatouille",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_cine_35",
    "category": "CINE",
    "word": "Intensamente",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_cine_36",
    "category": "CINE",
    "word": "La Bella y Bestia",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_cine_37",
    "category": "CINE",
    "word": "Mulan",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_cine_38",
    "category": "CINE",
    "word": "Los Increíbles",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_cine_39",
    "category": "CINE",
    "word": "Monsters, Inc.",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_cine_40",
    "category": "CINE",
    "word": "Up",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_cine_41",
    "category": "CINE",
    "word": "Madagascar",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_cine_42",
    "category": "CINE",
    "word": "La Era de Hielo",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_cine_43",
    "category": "CINE",
    "word": "Piratas del Caribe",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_cine_44",
    "category": "CINE",
    "word": "Rápidos y Furiosos",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_cine_45",
    "category": "CINE",
    "word": "Karate Kid",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_cine_46",
    "category": "CINE",
    "word": "E.T.",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_cine_47",
    "category": "CINE",
    "word": "Indiana Jones",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_cine_48",
    "category": "CINE",
    "word": "Los Picapiedra",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_cine_49",
    "category": "CINE",
    "word": "Alfombra roja",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_cine_50",
    "category": "CINE",
    "word": "Premio Óscar",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_cine_51",
    "category": "CINE",
    "word": "Telenovela",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_cine_52",
    "category": "CINE",
    "word": "Charlie Chaplin",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_cine_53",
    "category": "CINE",
    "word": "Volver al Futuro",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_cine_54",
    "category": "CINE",
    "word": "Misión Imposible",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_cine_55",
    "category": "CINE",
    "word": "Señor de los Anillos",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_cine_56",
    "category": "CINE",
    "word": "Narnia",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_cine_57",
    "category": "CINE",
    "word": "Príncipe de Egipto",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_cine_58",
    "category": "CINE",
    "word": "Pasión de Cristo",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_cine_59",
    "category": "CINE",
    "word": "Cine mudo",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_cine_60",
    "category": "CINE",
    "word": "Doble de acción",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_cine_61",
    "category": "CINE",
    "word": "Director gritando corte",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_cine_62",
    "category": "CINE",
    "word": "Noticiero en vivo",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_acciones_1",
    "category": "ACCIONES",
    "word": "Dormir",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_2",
    "category": "ACCIONES",
    "word": "Comer",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_3",
    "category": "ACCIONES",
    "word": "Barrer",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_4",
    "category": "ACCIONES",
    "word": "Planchar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_5",
    "category": "ACCIONES",
    "word": "Cocinar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_6",
    "category": "ACCIONES",
    "word": "Lavar platos",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_7",
    "category": "ACCIONES",
    "word": "Cepillarse dientes",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_8",
    "category": "ACCIONES",
    "word": "Peinarse",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_9",
    "category": "ACCIONES",
    "word": "Manejar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_10",
    "category": "ACCIONES",
    "word": "Leer",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_11",
    "category": "ACCIONES",
    "word": "Escribir",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_12",
    "category": "ACCIONES",
    "word": "Pintar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_13",
    "category": "ACCIONES",
    "word": "Regar plantas",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_14",
    "category": "ACCIONES",
    "word": "Tomar selfie",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_15",
    "category": "ACCIONES",
    "word": "Inflar globo",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_16",
    "category": "ACCIONES",
    "word": "Soplar velas",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_17",
    "category": "ACCIONES",
    "word": "Remar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_18",
    "category": "ACCIONES",
    "word": "Escalar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_19",
    "category": "ACCIONES",
    "word": "Pescar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_20",
    "category": "ACCIONES",
    "word": "Martillar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_21",
    "category": "ACCIONES",
    "word": "Trapear",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_22",
    "category": "ACCIONES",
    "word": "Saltar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_23",
    "category": "ACCIONES",
    "word": "Gatear",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_24",
    "category": "ACCIONES",
    "word": "Rezar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_25",
    "category": "ACCIONES",
    "word": "Llamar por teléfono",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_26",
    "category": "ACCIONES",
    "word": "Sacar foto",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_27",
    "category": "ACCIONES",
    "word": "Atarse cordones",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_28",
    "category": "ACCIONES",
    "word": "Lavarse manos",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_29",
    "category": "ACCIONES",
    "word": "Bañarse",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_30",
    "category": "ACCIONES",
    "word": "Beber agua",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_31",
    "category": "ACCIONES",
    "word": "Caminar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_32",
    "category": "ACCIONES",
    "word": "Toser",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_acciones_33",
    "category": "ACCIONES",
    "word": "Cortar cebolla",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_acciones_34",
    "category": "ACCIONES",
    "word": "Hacer malabares",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_acciones_35",
    "category": "ACCIONES",
    "word": "Colgar ropa",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_acciones_36",
    "category": "ACCIONES",
    "word": "Tender la cama",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_acciones_37",
    "category": "ACCIONES",
    "word": "Pasear un perro",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_acciones_38",
    "category": "ACCIONES",
    "word": "Cambiar pañal",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_acciones_39",
    "category": "ACCIONES",
    "word": "Cargar cajas",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_acciones_40",
    "category": "ACCIONES",
    "word": "Empujar un carro",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_acciones_41",
    "category": "ACCIONES",
    "word": "Hacer dedo",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_acciones_42",
    "category": "ACCIONES",
    "word": "Exprimir limones",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_acciones_43",
    "category": "ACCIONES",
    "word": "Rallar queso",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_acciones_44",
    "category": "ACCIONES",
    "word": "Pelar naranja",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_acciones_45",
    "category": "ACCIONES",
    "word": "Poner gasolina",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_acciones_46",
    "category": "ACCIONES",
    "word": "Limpiar lentes",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_acciones_47",
    "category": "ACCIONES",
    "word": "Nudo de corbata",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_acciones_48",
    "category": "ACCIONES",
    "word": "Contar billetes",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_acciones_49",
    "category": "ACCIONES",
    "word": "Buscar llaves",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_acciones_50",
    "category": "ACCIONES",
    "word": "Apagar alarma",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_acciones_51",
    "category": "ACCIONES",
    "word": "Afilar cuchillo",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_acciones_52",
    "category": "ACCIONES",
    "word": "Avioncito de papel",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_acciones_53",
    "category": "ACCIONES",
    "word": "Estacionar en reversa",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_acciones_54",
    "category": "ACCIONES",
    "word": "Cambiar un caucho",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_acciones_55",
    "category": "ACCIONES",
    "word": "Enhebrar aguja",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_acciones_56",
    "category": "ACCIONES",
    "word": "Cuerda floja",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_acciones_57",
    "category": "ACCIONES",
    "word": "Detector de metales",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_acciones_58",
    "category": "ACCIONES",
    "word": "Abrir frasco apretado",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_acciones_59",
    "category": "ACCIONES",
    "word": "Doblar sábana",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_acciones_60",
    "category": "ACCIONES",
    "word": "Armar rompecabezas",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_acciones_61",
    "category": "ACCIONES",
    "word": "Medir con cinta",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_acciones_62",
    "category": "ACCIONES",
    "word": "Sacar de cajero",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_animales_1",
    "category": "ANIMALES",
    "word": "Perro",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_2",
    "category": "ANIMALES",
    "word": "Gato",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_3",
    "category": "ANIMALES",
    "word": "León",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_4",
    "category": "ANIMALES",
    "word": "Elefante",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_5",
    "category": "ANIMALES",
    "word": "Mono",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_6",
    "category": "ANIMALES",
    "word": "Jirafa",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_7",
    "category": "ANIMALES",
    "word": "Pingüino",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_8",
    "category": "ANIMALES",
    "word": "Canguro",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_9",
    "category": "ANIMALES",
    "word": "Cocodrilo",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_10",
    "category": "ANIMALES",
    "word": "Serpiente",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_11",
    "category": "ANIMALES",
    "word": "Rana",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_12",
    "category": "ANIMALES",
    "word": "Conejo",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_13",
    "category": "ANIMALES",
    "word": "Caballo",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_14",
    "category": "ANIMALES",
    "word": "Vaca",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_15",
    "category": "ANIMALES",
    "word": "Cerdo",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_16",
    "category": "ANIMALES",
    "word": "Oveja",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_17",
    "category": "ANIMALES",
    "word": "Gallina",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_18",
    "category": "ANIMALES",
    "word": "Gallo",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_19",
    "category": "ANIMALES",
    "word": "Pato",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_20",
    "category": "ANIMALES",
    "word": "Águila",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_21",
    "category": "ANIMALES",
    "word": "Tortuga",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_22",
    "category": "ANIMALES",
    "word": "Tiburón",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_23",
    "category": "ANIMALES",
    "word": "Delfín",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_24",
    "category": "ANIMALES",
    "word": "Ballena",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_25",
    "category": "ANIMALES",
    "word": "Pulpo",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_26",
    "category": "ANIMALES",
    "word": "Abeja",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_27",
    "category": "ANIMALES",
    "word": "Mariposa",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_28",
    "category": "ANIMALES",
    "word": "Araña",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_29",
    "category": "ANIMALES",
    "word": "Oso",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_30",
    "category": "ANIMALES",
    "word": "Lobo",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_31",
    "category": "ANIMALES",
    "word": "Gorila",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_32",
    "category": "ANIMALES",
    "word": "Dinosaurio",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_animales_33",
    "category": "ANIMALES",
    "word": "Flamenco",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_animales_34",
    "category": "ANIMALES",
    "word": "Murciélago",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_animales_35",
    "category": "ANIMALES",
    "word": "Loro",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_animales_36",
    "category": "ANIMALES",
    "word": "Búho",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_animales_37",
    "category": "ANIMALES",
    "word": "Pavo real",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_animales_38",
    "category": "ANIMALES",
    "word": "Avestruz",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_animales_39",
    "category": "ANIMALES",
    "word": "Cangrejo",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_animales_40",
    "category": "ANIMALES",
    "word": "Foca",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_animales_41",
    "category": "ANIMALES",
    "word": "Camello",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_animales_42",
    "category": "ANIMALES",
    "word": "Rinoceronte",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_animales_43",
    "category": "ANIMALES",
    "word": "Hipopótamo",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_animales_44",
    "category": "ANIMALES",
    "word": "Koala",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_animales_45",
    "category": "ANIMALES",
    "word": "Ardilla",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_animales_46",
    "category": "ANIMALES",
    "word": "Caracol",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_animales_47",
    "category": "ANIMALES",
    "word": "Hormiga",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_animales_48",
    "category": "ANIMALES",
    "word": "Oso perezoso",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_animales_49",
    "category": "ANIMALES",
    "word": "Volcán",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_animales_50",
    "category": "ANIMALES",
    "word": "Arcoíris",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_animales_51",
    "category": "ANIMALES",
    "word": "Tornado",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_animales_52",
    "category": "ANIMALES",
    "word": "Terremoto",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_animales_53",
    "category": "ANIMALES",
    "word": "Camaleón",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_animales_54",
    "category": "ANIMALES",
    "word": "Colibrí",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_animales_55",
    "category": "ANIMALES",
    "word": "Medusa",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_animales_56",
    "category": "ANIMALES",
    "word": "Caballito de mar",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_animales_57",
    "category": "ANIMALES",
    "word": "Estrella de mar",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_animales_58",
    "category": "ANIMALES",
    "word": "Erizo",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_animales_59",
    "category": "ANIMALES",
    "word": "Zorrillo",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_animales_60",
    "category": "ANIMALES",
    "word": "Castor",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_animales_61",
    "category": "ANIMALES",
    "word": "Tucán",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_animales_62",
    "category": "ANIMALES",
    "word": "Chigüire",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_comida_1",
    "category": "COMIDA",
    "word": "Pizza",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_2",
    "category": "COMIDA",
    "word": "Hamburguesa",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_3",
    "category": "COMIDA",
    "word": "Helado",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_4",
    "category": "COMIDA",
    "word": "Espagueti",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_5",
    "category": "COMIDA",
    "word": "Limón",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_6",
    "category": "COMIDA",
    "word": "Picante",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_7",
    "category": "COMIDA",
    "word": "Café",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_8",
    "category": "COMIDA",
    "word": "Torta",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_9",
    "category": "COMIDA",
    "word": "Manzana",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_10",
    "category": "COMIDA",
    "word": "Cambur",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_11",
    "category": "COMIDA",
    "word": "Sandía",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_12",
    "category": "COMIDA",
    "word": "Uvas",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_13",
    "category": "COMIDA",
    "word": "Piña",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_14",
    "category": "COMIDA",
    "word": "Mango",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_15",
    "category": "COMIDA",
    "word": "Huevo frito",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_16",
    "category": "COMIDA",
    "word": "Sopa",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_17",
    "category": "COMIDA",
    "word": "Papas fritas",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_18",
    "category": "COMIDA",
    "word": "Pollo frito",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_19",
    "category": "COMIDA",
    "word": "Hot dog",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_20",
    "category": "COMIDA",
    "word": "Tacos",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_21",
    "category": "COMIDA",
    "word": "Cotufas",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_22",
    "category": "COMIDA",
    "word": "Empanada",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_23",
    "category": "COMIDA",
    "word": "Chicle",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_24",
    "category": "COMIDA",
    "word": "Chupeta",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_25",
    "category": "COMIDA",
    "word": "Pan",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_26",
    "category": "COMIDA",
    "word": "Queso",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_27",
    "category": "COMIDA",
    "word": "Zanahoria",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_28",
    "category": "COMIDA",
    "word": "Maíz",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_29",
    "category": "COMIDA",
    "word": "Donas",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_30",
    "category": "COMIDA",
    "word": "Sándwich",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_31",
    "category": "COMIDA",
    "word": "Agua de coco",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_32",
    "category": "COMIDA",
    "word": "Limonada",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_comida_33",
    "category": "COMIDA",
    "word": "Sushi",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_comida_34",
    "category": "COMIDA",
    "word": "Algodón de azúcar",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_comida_35",
    "category": "COMIDA",
    "word": "Batir huevos",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_comida_36",
    "category": "COMIDA",
    "word": "Amasar pan",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_comida_37",
    "category": "COMIDA",
    "word": "Parrilla",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_comida_38",
    "category": "COMIDA",
    "word": "Ensalada",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_comida_39",
    "category": "COMIDA",
    "word": "Churros",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_comida_40",
    "category": "COMIDA",
    "word": "Panqueques",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_comida_41",
    "category": "COMIDA",
    "word": "Cereal con leche",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_comida_42",
    "category": "COMIDA",
    "word": "Aguacate",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_comida_43",
    "category": "COMIDA",
    "word": "Brócoli",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_comida_44",
    "category": "COMIDA",
    "word": "Ajo",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_comida_45",
    "category": "COMIDA",
    "word": "Gelatina",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_comida_46",
    "category": "COMIDA",
    "word": "Miel",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_comida_47",
    "category": "COMIDA",
    "word": "Kétchup",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_comida_48",
    "category": "COMIDA",
    "word": "Lasaña",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_comida_49",
    "category": "COMIDA",
    "word": "Arroz chino",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_comida_50",
    "category": "COMIDA",
    "word": "Alitas de pollo",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_comida_51",
    "category": "COMIDA",
    "word": "Abrir lata",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_comida_52",
    "category": "COMIDA",
    "word": "Cortar pastel",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_comida_53",
    "category": "COMIDA",
    "word": "Paella",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_comida_54",
    "category": "COMIDA",
    "word": "Ceviche",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_comida_55",
    "category": "COMIDA",
    "word": "Quesillo",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_comida_56",
    "category": "COMIDA",
    "word": "Salero tapado",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_comida_57",
    "category": "COMIDA",
    "word": "Batido de fresa",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_comida_58",
    "category": "COMIDA",
    "word": "Tostada",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_comida_59",
    "category": "COMIDA",
    "word": "Oler pan caliente",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_comida_60",
    "category": "COMIDA",
    "word": "Probar la sopa",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_comida_61",
    "category": "COMIDA",
    "word": "Masticar hielo",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_comida_62",
    "category": "COMIDA",
    "word": "Hervir agua",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_biblia_1",
    "category": "BIBLIA",
    "word": "David y Goliat",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_2",
    "category": "BIBLIA",
    "word": "Arca de Noé",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_3",
    "category": "BIBLIA",
    "word": "Mar Rojo",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_4",
    "category": "BIBLIA",
    "word": "Jonás y el pez",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_5",
    "category": "BIBLIA",
    "word": "Foso de leones",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_6",
    "category": "BIBLIA",
    "word": "Sansón",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_7",
    "category": "BIBLIA",
    "word": "Adán y Eva",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_8",
    "category": "BIBLIA",
    "word": "Panes y peces",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_9",
    "category": "BIBLIA",
    "word": "Zaqueo en árbol",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_10",
    "category": "BIBLIA",
    "word": "Muros de Jericó",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_11",
    "category": "BIBLIA",
    "word": "Zarza ardiente",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_12",
    "category": "BIBLIA",
    "word": "Diez Mandamientos",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_13",
    "category": "BIBLIA",
    "word": "Torre de Babel",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_14",
    "category": "BIBLIA",
    "word": "Paloma de Noé",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_15",
    "category": "BIBLIA",
    "word": "Bautismo",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_16",
    "category": "BIBLIA",
    "word": "Caminar sobre agua",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_17",
    "category": "BIBLIA",
    "word": "Última Cena",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_18",
    "category": "BIBLIA",
    "word": "Lavado de pies",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_19",
    "category": "BIBLIA",
    "word": "Oveja perdida",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_20",
    "category": "BIBLIA",
    "word": "Leer la Biblia",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_21",
    "category": "BIBLIA",
    "word": "Orar de rodillas",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_22",
    "category": "BIBLIA",
    "word": "Adorar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_23",
    "category": "BIBLIA",
    "word": "Ofrenda",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_24",
    "category": "BIBLIA",
    "word": "Buen Pastor",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_25",
    "category": "BIBLIA",
    "word": "Cruz",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_26",
    "category": "BIBLIA",
    "word": "Becerro de oro",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_27",
    "category": "BIBLIA",
    "word": "Túnica de José",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_28",
    "category": "BIBLIA",
    "word": "Calmar la tormenta",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_29",
    "category": "BIBLIA",
    "word": "Lázaro resucita",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_30",
    "category": "BIBLIA",
    "word": "Entrada en burro",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_31",
    "category": "BIBLIA",
    "word": "Pedro pescando",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_32",
    "category": "BIBLIA",
    "word": "Sembrador",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_biblia_33",
    "category": "BIBLIA",
    "word": "Buen Samaritano",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_biblia_34",
    "category": "BIBLIA",
    "word": "Bodas de Caná",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_biblia_35",
    "category": "BIBLIA",
    "word": "Hijo pródigo",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_biblia_36",
    "category": "BIBLIA",
    "word": "Casa sobre roca",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_biblia_37",
    "category": "BIBLIA",
    "word": "Carro de fuego",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_biblia_38",
    "category": "BIBLIA",
    "word": "Reina Ester",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_biblia_39",
    "category": "BIBLIA",
    "word": "Salomón",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_biblia_40",
    "category": "BIBLIA",
    "word": "David con arpa",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_biblia_41",
    "category": "BIBLIA",
    "word": "Escalera de Jacob",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_biblia_42",
    "category": "BIBLIA",
    "word": "Horno de fuego",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_biblia_43",
    "category": "BIBLIA",
    "word": "Juan el Bautista",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_biblia_44",
    "category": "BIBLIA",
    "word": "Armadura de Dios",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_biblia_45",
    "category": "BIBLIA",
    "word": "Pesca milagrosa",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_biblia_46",
    "category": "BIBLIA",
    "word": "Tocar shofar",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_biblia_47",
    "category": "BIBLIA",
    "word": "Ungir con aceite",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_biblia_48",
    "category": "BIBLIA",
    "word": "Pentecostés",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_biblia_49",
    "category": "BIBLIA",
    "word": "Contar estrellas",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_biblia_50",
    "category": "BIBLIA",
    "word": "Gallo de Pedro",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_biblia_51",
    "category": "BIBLIA",
    "word": "Piedra removida",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_biblia_52",
    "category": "BIBLIA",
    "word": "Pablo y Silas",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_biblia_53",
    "category": "BIBLIA",
    "word": "Camino a Damasco",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_biblia_54",
    "category": "BIBLIA",
    "word": "Rut espigando",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_biblia_55",
    "category": "BIBLIA",
    "word": "Antorchas de Gedeón",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_biblia_56",
    "category": "BIBLIA",
    "word": "Detener el sol",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_biblia_57",
    "category": "BIBLIA",
    "word": "Burra de Balaam",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_biblia_58",
    "category": "BIBLIA",
    "word": "Aceite de viuda",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_biblia_59",
    "category": "BIBLIA",
    "word": "Naamán en el río",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_biblia_60",
    "category": "BIBLIA",
    "word": "Escritura en pared",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_biblia_61",
    "category": "BIBLIA",
    "word": "Fruto del Espíritu",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_biblia_62",
    "category": "BIBLIA",
    "word": "Tomás dudando",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_venezuela_1",
    "category": "VENEZUELA",
    "word": "Arepa",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_2",
    "category": "VENEZUELA",
    "word": "Tequeño",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_3",
    "category": "VENEZUELA",
    "word": "Cachapa",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_4",
    "category": "VENEZUELA",
    "word": "Pabellón",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_5",
    "category": "VENEZUELA",
    "word": "Cuatro venezolano",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_6",
    "category": "VENEZUELA",
    "word": "Joropo",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_7",
    "category": "VENEZUELA",
    "word": "Metras",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_8",
    "category": "VENEZUELA",
    "word": "Papagayo",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_9",
    "category": "VENEZUELA",
    "word": "Trompo",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_10",
    "category": "VENEZUELA",
    "word": "Perinola",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_11",
    "category": "VENEZUELA",
    "word": "Salto Ángel",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_12",
    "category": "VENEZUELA",
    "word": "Ávila",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_13",
    "category": "VENEZUELA",
    "word": "Margarita",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_14",
    "category": "VENEZUELA",
    "word": "Malta",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_15",
    "category": "VENEZUELA",
    "word": "Chicha",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_16",
    "category": "VENEZUELA",
    "word": "Patacón",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_17",
    "category": "VENEZUELA",
    "word": "Raspao",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_18",
    "category": "VENEZUELA",
    "word": "Chinchorro",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_19",
    "category": "VENEZUELA",
    "word": "Turpial",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_20",
    "category": "VENEZUELA",
    "word": "Orquídea",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_21",
    "category": "VENEZUELA",
    "word": "Araguaney",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_22",
    "category": "VENEZUELA",
    "word": "Vinotinto",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_23",
    "category": "VENEZUELA",
    "word": "Sancocho",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_24",
    "category": "VENEZUELA",
    "word": "Guasacaca",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_25",
    "category": "VENEZUELA",
    "word": "Golfeado",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_26",
    "category": "VENEZUELA",
    "word": "Cocada",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_27",
    "category": "VENEZUELA",
    "word": "Chapita",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_28",
    "category": "VENEZUELA",
    "word": "Tostones",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_29",
    "category": "VENEZUELA",
    "word": "Tizana",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_30",
    "category": "VENEZUELA",
    "word": "Café negrito",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_31",
    "category": "VENEZUELA",
    "word": "Mango con sal",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_32",
    "category": "VENEZUELA",
    "word": "Tambor playero",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_venezuela_33",
    "category": "VENEZUELA",
    "word": "Reina Pepiada",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_venezuela_34",
    "category": "VENEZUELA",
    "word": "Hacer arepas",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_venezuela_35",
    "category": "VENEZUELA",
    "word": "Teleférico de Mérida",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_venezuela_36",
    "category": "VENEZUELA",
    "word": "Lago de Maracaibo",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_venezuela_37",
    "category": "VENEZUELA",
    "word": "Médanos de Coro",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_venezuela_38",
    "category": "VENEZUELA",
    "word": "Monte Roraima",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_venezuela_39",
    "category": "VENEZUELA",
    "word": "Papelón con limón",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_venezuela_40",
    "category": "VENEZUELA",
    "word": "Asado negro",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_venezuela_41",
    "category": "VENEZUELA",
    "word": "Pastelito andino",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_venezuela_42",
    "category": "VENEZUELA",
    "word": "Arepa pelúa",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_venezuela_43",
    "category": "VENEZUELA",
    "word": "Alma Llanera",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_venezuela_44",
    "category": "VENEZUELA",
    "word": "Caballo Viejo",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_venezuela_45",
    "category": "VENEZUELA",
    "word": "Yulimar Rojas",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_venezuela_46",
    "category": "VENEZUELA",
    "word": "Miguel Cabrera",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_venezuela_47",
    "category": "VENEZUELA",
    "word": "Simón Díaz",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_venezuela_48",
    "category": "VENEZUELA",
    "word": "Gurrufío",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_venezuela_49",
    "category": "VENEZUELA",
    "word": "Dulce de lechosa",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_venezuela_50",
    "category": "VENEZUELA",
    "word": "Charrasca",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_venezuela_51",
    "category": "VENEZUELA",
    "word": "Camionetica",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_venezuela_52",
    "category": "VENEZUELA",
    "word": "Parrilla llanera",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_venezuela_53",
    "category": "VENEZUELA",
    "word": "Catatumbo",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_venezuela_54",
    "category": "VENEZUELA",
    "word": "Diablos de Yare",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_venezuela_55",
    "category": "VENEZUELA",
    "word": "Caracas vs Magallanes",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_venezuela_56",
    "category": "VENEZUELA",
    "word": "Pedir la ñapa",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_venezuela_57",
    "category": "VENEZUELA",
    "word": "Hacer una vaca",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_venezuela_58",
    "category": "VENEZUELA",
    "word": "Echar un camarón",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_venezuela_59",
    "category": "VENEZUELA",
    "word": "Pelar bola",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_venezuela_60",
    "category": "VENEZUELA",
    "word": "Bienmesabe",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_venezuela_61",
    "category": "VENEZUELA",
    "word": "Hablar maracucho",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_venezuela_62",
    "category": "VENEZUELA",
    "word": "Bola criolla",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_objetos_1",
    "category": "OBJETOS",
    "word": "Celular",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_2",
    "category": "OBJETOS",
    "word": "Paraguas",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_3",
    "category": "OBJETOS",
    "word": "Cepillo dental",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_4",
    "category": "OBJETOS",
    "word": "Espejo",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_5",
    "category": "OBJETOS",
    "word": "Tijeras",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_6",
    "category": "OBJETOS",
    "word": "Escoba",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_7",
    "category": "OBJETOS",
    "word": "Plancha",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_8",
    "category": "OBJETOS",
    "word": "Ventilador",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_9",
    "category": "OBJETOS",
    "word": "Reloj",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_10",
    "category": "OBJETOS",
    "word": "Linterna",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_11",
    "category": "OBJETOS",
    "word": "Cámara",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_12",
    "category": "OBJETOS",
    "word": "Licuadora",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_13",
    "category": "OBJETOS",
    "word": "Aspiradora",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_14",
    "category": "OBJETOS",
    "word": "Microondas",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_15",
    "category": "OBJETOS",
    "word": "Nevera",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_16",
    "category": "OBJETOS",
    "word": "Lavadora",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_17",
    "category": "OBJETOS",
    "word": "Secador de pelo",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_18",
    "category": "OBJETOS",
    "word": "Almohada",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_19",
    "category": "OBJETOS",
    "word": "Cobija",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_20",
    "category": "OBJETOS",
    "word": "Hamaca",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_21",
    "category": "OBJETOS",
    "word": "Maleta",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_22",
    "category": "OBJETOS",
    "word": "Candado",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_23",
    "category": "OBJETOS",
    "word": "Televisor",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_24",
    "category": "OBJETOS",
    "word": "Laptop",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_25",
    "category": "OBJETOS",
    "word": "Control remoto",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_26",
    "category": "OBJETOS",
    "word": "Cuchara",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_27",
    "category": "OBJETOS",
    "word": "Tenedor",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_28",
    "category": "OBJETOS",
    "word": "Sartén",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_29",
    "category": "OBJETOS",
    "word": "Manguera",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_30",
    "category": "OBJETOS",
    "word": "Taladro",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_31",
    "category": "OBJETOS",
    "word": "Serrucho",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_32",
    "category": "OBJETOS",
    "word": "Peluche",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_objetos_33",
    "category": "OBJETOS",
    "word": "Despertador",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_objetos_34",
    "category": "OBJETOS",
    "word": "Cargador",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_objetos_35",
    "category": "OBJETOS",
    "word": "Silla mecedora",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_objetos_36",
    "category": "OBJETOS",
    "word": "Tostadora",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_objetos_37",
    "category": "OBJETOS",
    "word": "Cafetera",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_objetos_38",
    "category": "OBJETOS",
    "word": "Olla de presión",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_objetos_39",
    "category": "OBJETOS",
    "word": "Sacacorchos",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_objetos_40",
    "category": "OBJETOS",
    "word": "Abrelatas",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_objetos_41",
    "category": "OBJETOS",
    "word": "Colador",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_objetos_42",
    "category": "OBJETOS",
    "word": "Llave inglesa",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_objetos_43",
    "category": "OBJETOS",
    "word": "Destornillador",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_objetos_44",
    "category": "OBJETOS",
    "word": "Grapadora",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_objetos_45",
    "category": "OBJETOS",
    "word": "Calculadora",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_objetos_46",
    "category": "OBJETOS",
    "word": "Videojuegos",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_objetos_47",
    "category": "OBJETOS",
    "word": "Dron",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_objetos_48",
    "category": "OBJETOS",
    "word": "Termómetro",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_objetos_49",
    "category": "OBJETOS",
    "word": "Binoculares",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_objetos_50",
    "category": "OBJETOS",
    "word": "Telescopio",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_objetos_51",
    "category": "OBJETOS",
    "word": "Abanico",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_objetos_52",
    "category": "OBJETOS",
    "word": "Extintor",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_objetos_53",
    "category": "OBJETOS",
    "word": "Impresora",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_objetos_54",
    "category": "OBJETOS",
    "word": "Realidad virtual",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_objetos_55",
    "category": "OBJETOS",
    "word": "Reloj inteligente",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_objetos_56",
    "category": "OBJETOS",
    "word": "Colchón inflable",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_objetos_57",
    "category": "OBJETOS",
    "word": "Balanza de baño",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_objetos_58",
    "category": "OBJETOS",
    "word": "Brújula",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_objetos_59",
    "category": "OBJETOS",
    "word": "Alcancía",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_objetos_60",
    "category": "OBJETOS",
    "word": "Reloj de arena",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_objetos_61",
    "category": "OBJETOS",
    "word": "Cortadora de césped",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_objetos_62",
    "category": "OBJETOS",
    "word": "Cinta adhesiva",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_lugares_1",
    "category": "LUGARES",
    "word": "Playa",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_2",
    "category": "LUGARES",
    "word": "Hospital",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_3",
    "category": "LUGARES",
    "word": "Cine",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_4",
    "category": "LUGARES",
    "word": "Iglesia",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_5",
    "category": "LUGARES",
    "word": "Colegio",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_6",
    "category": "LUGARES",
    "word": "Aeropuerto",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_7",
    "category": "LUGARES",
    "word": "Supermercado",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_8",
    "category": "LUGARES",
    "word": "Zoológico",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_9",
    "category": "LUGARES",
    "word": "Peluquería",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_10",
    "category": "LUGARES",
    "word": "Piscina",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_11",
    "category": "LUGARES",
    "word": "Circo",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_12",
    "category": "LUGARES",
    "word": "Estadio",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_13",
    "category": "LUGARES",
    "word": "Desierto",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_14",
    "category": "LUGARES",
    "word": "Selva",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_15",
    "category": "LUGARES",
    "word": "Restaurante",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_16",
    "category": "LUGARES",
    "word": "Panadería",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_17",
    "category": "LUGARES",
    "word": "Heladería",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_18",
    "category": "LUGARES",
    "word": "Farmacia",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_19",
    "category": "LUGARES",
    "word": "Oficina",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_20",
    "category": "LUGARES",
    "word": "Banco",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_21",
    "category": "LUGARES",
    "word": "Granja",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_22",
    "category": "LUGARES",
    "word": "Castillo",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_23",
    "category": "LUGARES",
    "word": "Biblioteca",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_24",
    "category": "LUGARES",
    "word": "Museo",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_25",
    "category": "LUGARES",
    "word": "Teatro",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_26",
    "category": "LUGARES",
    "word": "Campamento",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_27",
    "category": "LUGARES",
    "word": "Metro",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_28",
    "category": "LUGARES",
    "word": "Montaña",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_29",
    "category": "LUGARES",
    "word": "Isla",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_30",
    "category": "LUGARES",
    "word": "Espacio",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_lugares_31",
    "category": "LUGARES",
    "word": "Montaña rusa",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_lugares_32",
    "category": "LUGARES",
    "word": "Ascensor lleno",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_lugares_33",
    "category": "LUGARES",
    "word": "Centro comercial",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_lugares_34",
    "category": "LUGARES",
    "word": "Gasolinera",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_lugares_35",
    "category": "LUGARES",
    "word": "Taller mecánico",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_lugares_36",
    "category": "LUGARES",
    "word": "Parque acuático",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_lugares_37",
    "category": "LUGARES",
    "word": "Acuario",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_lugares_38",
    "category": "LUGARES",
    "word": "Pirámides",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_lugares_39",
    "category": "LUGARES",
    "word": "Torre Eiffel",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_lugares_40",
    "category": "LUGARES",
    "word": "Muralla China",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_lugares_41",
    "category": "LUGARES",
    "word": "Casa embrujada",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_lugares_42",
    "category": "LUGARES",
    "word": "Spa",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_lugares_43",
    "category": "LUGARES",
    "word": "Lavandería",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_lugares_44",
    "category": "LUGARES",
    "word": "Puerto",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_lugares_45",
    "category": "LUGARES",
    "word": "Sauna",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_lugares_46",
    "category": "LUGARES",
    "word": "Cueva oscura",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_lugares_47",
    "category": "LUGARES",
    "word": "Puente colgante",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_lugares_48",
    "category": "LUGARES",
    "word": "Faro",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_lugares_49",
    "category": "LUGARES",
    "word": "Mercado",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_lugares_50",
    "category": "LUGARES",
    "word": "Universidad",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_lugares_51",
    "category": "LUGARES",
    "word": "Estatua Libertad",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_lugares_52",
    "category": "LUGARES",
    "word": "Estudio de música",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_lugares_53",
    "category": "LUGARES",
    "word": "Fondo del mar",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_lugares_54",
    "category": "LUGARES",
    "word": "Estacionamiento",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_lugares_55",
    "category": "LUGARES",
    "word": "Sala de espera",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_lugares_56",
    "category": "LUGARES",
    "word": "Mirador",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_lugares_57",
    "category": "LUGARES",
    "word": "Estación bomberos",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_lugares_58",
    "category": "LUGARES",
    "word": "Consultorio",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_lugares_59",
    "category": "LUGARES",
    "word": "Parque diversiones",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_lugares_60",
    "category": "LUGARES",
    "word": "Fila en el banco",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_situaciones_1",
    "category": "SITUACIONES",
    "word": "Sin batería",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_2",
    "category": "SITUACIONES",
    "word": "Se fue la luz",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_3",
    "category": "SITUACIONES",
    "word": "Sin señal",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_4",
    "category": "SITUACIONES",
    "word": "Llegar tarde",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_5",
    "category": "SITUACIONES",
    "word": "Agua helada",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_6",
    "category": "SITUACIONES",
    "word": "Mosquito",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_7",
    "category": "SITUACIONES",
    "word": "Cucaracha",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_8",
    "category": "SITUACIONES",
    "word": "Tropezar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_9",
    "category": "SITUACIONES",
    "word": "Resbalar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_10",
    "category": "SITUACIONES",
    "word": "Sopa hirviendo",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_11",
    "category": "SITUACIONES",
    "word": "Bostezar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_12",
    "category": "SITUACIONES",
    "word": "Estornudar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_13",
    "category": "SITUACIONES",
    "word": "Mal olor",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_14",
    "category": "SITUACIONES",
    "word": "Sin llaves",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_15",
    "category": "SITUACIONES",
    "word": "Perseguir autobús",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_16",
    "category": "SITUACIONES",
    "word": "Lluvia sin paraguas",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_17",
    "category": "SITUACIONES",
    "word": "Comer a escondidas",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_18",
    "category": "SITUACIONES",
    "word": "Fingir dormir",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_19",
    "category": "SITUACIONES",
    "word": "Espiar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_20",
    "category": "SITUACIONES",
    "word": "Chisme",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_21",
    "category": "SITUACIONES",
    "word": "Calambre",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_22",
    "category": "SITUACIONES",
    "word": "Cosquillas",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_23",
    "category": "SITUACIONES",
    "word": "Sin papel",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_24",
    "category": "SITUACIONES",
    "word": "Hipo",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_25",
    "category": "SITUACIONES",
    "word": "Golpe en el pie",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_26",
    "category": "SITUACIONES",
    "word": "Pisar un charco",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_27",
    "category": "SITUACIONES",
    "word": "Arena caliente",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_28",
    "category": "SITUACIONES",
    "word": "Dormirse viendo TV",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_29",
    "category": "SITUACIONES",
    "word": "Silla floja",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_30",
    "category": "SITUACIONES",
    "word": "Perderse",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_situaciones_31",
    "category": "SITUACIONES",
    "word": "Pisar un Lego",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_situaciones_32",
    "category": "SITUACIONES",
    "word": "Puerta de vidrio",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_situaciones_33",
    "category": "SITUACIONES",
    "word": "Chicle en zapato",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_situaciones_34",
    "category": "SITUACIONES",
    "word": "Aguantar la risa",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_situaciones_35",
    "category": "SITUACIONES",
    "word": "Micrófono apagado",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_situaciones_36",
    "category": "SITUACIONES",
    "word": "Lentes en cabeza",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_situaciones_37",
    "category": "SITUACIONES",
    "word": "Camisa al revés",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_situaciones_38",
    "category": "SITUACIONES",
    "word": "Medias distintas",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_situaciones_39",
    "category": "SITUACIONES",
    "word": "Matar araña",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_situaciones_40",
    "category": "SITUACIONES",
    "word": "Audífonos enredados",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_situaciones_41",
    "category": "SITUACIONES",
    "word": "Olvidar la clave",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_situaciones_42",
    "category": "SITUACIONES",
    "word": "Olvidar un nombre",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_situaciones_43",
    "category": "SITUACIONES",
    "word": "Regalo feo",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_situaciones_44",
    "category": "SITUACIONES",
    "word": "Cargar muchas bolsas",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_situaciones_45",
    "category": "SITUACIONES",
    "word": "Dieta vs torta",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_situaciones_46",
    "category": "SITUACIONES",
    "word": "Piedra en zapato",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_situaciones_47",
    "category": "SITUACIONES",
    "word": "Pelo en la sopa",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_situaciones_48",
    "category": "SITUACIONES",
    "word": "Leer sin lentes",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_situaciones_49",
    "category": "SITUACIONES",
    "word": "Ver precio caro",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_situaciones_50",
    "category": "SITUACIONES",
    "word": "Saludar al otro",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_situaciones_51",
    "category": "SITUACIONES",
    "word": "Chat equivocado",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_situaciones_52",
    "category": "SITUACIONES",
    "word": "Sobran tornillos",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_situaciones_53",
    "category": "SITUACIONES",
    "word": "Cierre atascado",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_situaciones_54",
    "category": "SITUACIONES",
    "word": "Fingir no ver",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_situaciones_55",
    "category": "SITUACIONES",
    "word": "Olvidar dónde estacioné",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_situaciones_56",
    "category": "SITUACIONES",
    "word": "Piscina muy fría",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_situaciones_57",
    "category": "SITUACIONES",
    "word": "Carro sincrónico",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_situaciones_58",
    "category": "SITUACIONES",
    "word": "Última gota salsa",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_situaciones_59",
    "category": "SITUACIONES",
    "word": "Abrir snack sin ruido",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_situaciones_60",
    "category": "SITUACIONES",
    "word": "Cantar en semáforo",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_personajes_1",
    "category": "PERSONAJES",
    "word": "Superman",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_2",
    "category": "PERSONAJES",
    "word": "Pinocho",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_3",
    "category": "PERSONAJES",
    "word": "Pirata",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_4",
    "category": "PERSONAJES",
    "word": "Ninja",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_5",
    "category": "PERSONAJES",
    "word": "Robot",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_6",
    "category": "PERSONAJES",
    "word": "Vaquero",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_7",
    "category": "PERSONAJES",
    "word": "Fantasma",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_8",
    "category": "PERSONAJES",
    "word": "Momia",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_9",
    "category": "PERSONAJES",
    "word": "Vampiro",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_10",
    "category": "PERSONAJES",
    "word": "Zombi",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_11",
    "category": "PERSONAJES",
    "word": "Extraterrestre",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_12",
    "category": "PERSONAJES",
    "word": "Sirena",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_13",
    "category": "PERSONAJES",
    "word": "Hada",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_14",
    "category": "PERSONAJES",
    "word": "Rey",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_15",
    "category": "PERSONAJES",
    "word": "Reina",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_16",
    "category": "PERSONAJES",
    "word": "Princesa",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_17",
    "category": "PERSONAJES",
    "word": "Hulk",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_18",
    "category": "PERSONAJES",
    "word": "Thor",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_19",
    "category": "PERSONAJES",
    "word": "Iron Man",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_20",
    "category": "PERSONAJES",
    "word": "Mickey Mouse",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_21",
    "category": "PERSONAJES",
    "word": "Pikachu",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_22",
    "category": "PERSONAJES",
    "word": "Popeye",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_23",
    "category": "PERSONAJES",
    "word": "Messi",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_24",
    "category": "PERSONAJES",
    "word": "Cristiano Ronaldo",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_25",
    "category": "PERSONAJES",
    "word": "Michael Jackson",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_26",
    "category": "PERSONAJES",
    "word": "Mimo",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_27",
    "category": "PERSONAJES",
    "word": "Bebé",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_28",
    "category": "PERSONAJES",
    "word": "Superhéroe",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_29",
    "category": "PERSONAJES",
    "word": "Detective",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_30",
    "category": "PERSONAJES",
    "word": "Espía",
    "kind": "PERSONAJE",
    "difficulty": "EASY"
  },
  {
    "id": "ch_personajes_31",
    "category": "PERSONAJES",
    "word": "Cenicienta",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_personajes_32",
    "category": "PERSONAJES",
    "word": "Caperucita Roja",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_personajes_33",
    "category": "PERSONAJES",
    "word": "Blancanieves",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_personajes_34",
    "category": "PERSONAJES",
    "word": "Rapunzel",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_personajes_35",
    "category": "PERSONAJES",
    "word": "Peter Pan",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_personajes_36",
    "category": "PERSONAJES",
    "word": "Capitán Garfio",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_personajes_37",
    "category": "PERSONAJES",
    "word": "Robin Hood",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_personajes_38",
    "category": "PERSONAJES",
    "word": "Caballero",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_personajes_39",
    "category": "PERSONAJES",
    "word": "Genio de lámpara",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_personajes_40",
    "category": "PERSONAJES",
    "word": "Mujer Maravilla",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_personajes_41",
    "category": "PERSONAJES",
    "word": "Capitán América",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_personajes_42",
    "category": "PERSONAJES",
    "word": "Pato Donald",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_personajes_43",
    "category": "PERSONAJES",
    "word": "Winnie Pooh",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_personajes_44",
    "category": "PERSONAJES",
    "word": "Garfield",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_personajes_45",
    "category": "PERSONAJES",
    "word": "Pantera Rosa",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_personajes_46",
    "category": "PERSONAJES",
    "word": "Simón Bolívar",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_personajes_47",
    "category": "PERSONAJES",
    "word": "Albert Einstein",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_personajes_48",
    "category": "PERSONAJES",
    "word": "Vikingo",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_personajes_49",
    "category": "PERSONAJES",
    "word": "Samurái",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_personajes_50",
    "category": "PERSONAJES",
    "word": "Gladiador",
    "kind": "PERSONAJE",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_personajes_51",
    "category": "PERSONAJES",
    "word": "Don Quijote",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_personajes_52",
    "category": "PERSONAJES",
    "word": "Sherlock Holmes",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_personajes_53",
    "category": "PERSONAJES",
    "word": "Cantinflas",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_personajes_54",
    "category": "PERSONAJES",
    "word": "Leonardo da Vinci",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_personajes_55",
    "category": "PERSONAJES",
    "word": "Cristóbal Colón",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_personajes_56",
    "category": "PERSONAJES",
    "word": "Napoleón",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_personajes_57",
    "category": "PERSONAJES",
    "word": "Cleopatra",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_personajes_58",
    "category": "PERSONAJES",
    "word": "Estatua viviente",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_personajes_59",
    "category": "PERSONAJES",
    "word": "Sonámbulo",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_personajes_60",
    "category": "PERSONAJES",
    "word": "Faraón",
    "kind": "PERSONAJE",
    "difficulty": "HARD"
  },
  {
    "id": "ch_transportes_1",
    "category": "TRANSPORTES",
    "word": "Bicicleta",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_2",
    "category": "TRANSPORTES",
    "word": "Moto",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_3",
    "category": "TRANSPORTES",
    "word": "Avión",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_4",
    "category": "TRANSPORTES",
    "word": "Helicóptero",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_5",
    "category": "TRANSPORTES",
    "word": "Barco",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_6",
    "category": "TRANSPORTES",
    "word": "Tren",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_7",
    "category": "TRANSPORTES",
    "word": "Autobús",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_8",
    "category": "TRANSPORTES",
    "word": "Taxi",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_9",
    "category": "TRANSPORTES",
    "word": "Ambulancia",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_10",
    "category": "TRANSPORTES",
    "word": "Patrulla",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_11",
    "category": "TRANSPORTES",
    "word": "Patineta",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_12",
    "category": "TRANSPORTES",
    "word": "Patines",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_13",
    "category": "TRANSPORTES",
    "word": "Cohete",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_14",
    "category": "TRANSPORTES",
    "word": "Submarino",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_15",
    "category": "TRANSPORTES",
    "word": "Tractor",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_16",
    "category": "TRANSPORTES",
    "word": "Camión bomberos",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_17",
    "category": "TRANSPORTES",
    "word": "Globo aerostático",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_18",
    "category": "TRANSPORTES",
    "word": "Triciclo",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_19",
    "category": "TRANSPORTES",
    "word": "Canoa",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_20",
    "category": "TRANSPORTES",
    "word": "Lancha",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_21",
    "category": "TRANSPORTES",
    "word": "Crucero",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_22",
    "category": "TRANSPORTES",
    "word": "Grúa",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_23",
    "category": "TRANSPORTES",
    "word": "Silla de ruedas",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_24",
    "category": "TRANSPORTES",
    "word": "Coche de bebé",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_25",
    "category": "TRANSPORTES",
    "word": "Carrito de súper",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_26",
    "category": "TRANSPORTES",
    "word": "OVNI",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_27",
    "category": "TRANSPORTES",
    "word": "Carro de carreras",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_28",
    "category": "TRANSPORTES",
    "word": "Carruaje",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_29",
    "category": "TRANSPORTES",
    "word": "Monopatín",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_30",
    "category": "TRANSPORTES",
    "word": "Velero",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_transportes_31",
    "category": "TRANSPORTES",
    "word": "Barco pirata",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_transportes_32",
    "category": "TRANSPORTES",
    "word": "Moto de agua",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_transportes_33",
    "category": "TRANSPORTES",
    "word": "Limusina",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_transportes_34",
    "category": "TRANSPORTES",
    "word": "Convertible",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_transportes_35",
    "category": "TRANSPORTES",
    "word": "Camión de basura",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_transportes_36",
    "category": "TRANSPORTES",
    "word": "Excavadora",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_transportes_37",
    "category": "TRANSPORTES",
    "word": "Camioneta 4x4",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_transportes_38",
    "category": "TRANSPORTES",
    "word": "Monociclo",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_transportes_39",
    "category": "TRANSPORTES",
    "word": "Kayak",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_transportes_40",
    "category": "TRANSPORTES",
    "word": "Balsa",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_transportes_41",
    "category": "TRANSPORTES",
    "word": "Tren bala",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_transportes_42",
    "category": "TRANSPORTES",
    "word": "Carretilla",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_transportes_43",
    "category": "TRANSPORTES",
    "word": "Carritos chocones",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_transportes_44",
    "category": "TRANSPORTES",
    "word": "Camión helados",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_transportes_45",
    "category": "TRANSPORTES",
    "word": "Alfombra mágica",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_transportes_46",
    "category": "TRANSPORTES",
    "word": "Parapente",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_transportes_47",
    "category": "TRANSPORTES",
    "word": "Moto de nieve",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_transportes_48",
    "category": "TRANSPORTES",
    "word": "Ferry",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_transportes_49",
    "category": "TRANSPORTES",
    "word": "Góndola",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_transportes_50",
    "category": "TRANSPORTES",
    "word": "Tranvía",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_transportes_51",
    "category": "TRANSPORTES",
    "word": "Locomotora",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_transportes_52",
    "category": "TRANSPORTES",
    "word": "Ala delta",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_transportes_53",
    "category": "TRANSPORTES",
    "word": "Dirigible",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_transportes_54",
    "category": "TRANSPORTES",
    "word": "Carrito de golf",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_transportes_55",
    "category": "TRANSPORTES",
    "word": "Avioneta",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_transportes_56",
    "category": "TRANSPORTES",
    "word": "Buque de carga",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_transportes_57",
    "category": "TRANSPORTES",
    "word": "Teleférico",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_transportes_58",
    "category": "TRANSPORTES",
    "word": "Trineo con perros",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_fiestas_1",
    "category": "FIESTAS",
    "word": "Piñata",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_2",
    "category": "FIESTAS",
    "word": "Cumpleaños",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_3",
    "category": "FIESTAS",
    "word": "Boda",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_4",
    "category": "FIESTAS",
    "word": "Graduación",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_5",
    "category": "FIESTAS",
    "word": "Confeti",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_6",
    "category": "FIESTAS",
    "word": "Picnic",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_7",
    "category": "FIESTAS",
    "word": "Fogata",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_8",
    "category": "FIESTAS",
    "word": "Carnaval",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_9",
    "category": "FIESTAS",
    "word": "Sorpresa",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_10",
    "category": "FIESTAS",
    "word": "Bingo",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_11",
    "category": "FIESTAS",
    "word": "Castillo de arena",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_12",
    "category": "FIESTAS",
    "word": "Globos de agua",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_13",
    "category": "FIESTAS",
    "word": "Pelea almohadas",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_14",
    "category": "FIESTAS",
    "word": "Examen",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_15",
    "category": "FIESTAS",
    "word": "Recreo",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_16",
    "category": "FIESTAS",
    "word": "Mudanza",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_17",
    "category": "FIESTAS",
    "word": "Videollamada",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_18",
    "category": "FIESTAS",
    "word": "Ir de compras",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_19",
    "category": "FIESTAS",
    "word": "Ganar lotería",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_20",
    "category": "FIESTAS",
    "word": "Pedir matrimonio",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_21",
    "category": "FIESTAS",
    "word": "Estrella fugaz",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_22",
    "category": "FIESTAS",
    "word": "Carta de amor",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_23",
    "category": "FIESTAS",
    "word": "Día de la Madre",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_24",
    "category": "FIESTAS",
    "word": "Día del Padre",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_25",
    "category": "FIESTAS",
    "word": "Desfile",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_26",
    "category": "FIESTAS",
    "word": "Quince años",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_27",
    "category": "FIESTAS",
    "word": "Baby shower",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_28",
    "category": "FIESTAS",
    "word": "Aplauso de pie",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_29",
    "category": "FIESTAS",
    "word": "Silla musical",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_30",
    "category": "FIESTAS",
    "word": "Escondidas",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_fiestas_31",
    "category": "FIESTAS",
    "word": "Huevos de Pascua",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_fiestas_32",
    "category": "FIESTAS",
    "word": "Retiro espiritual",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_fiestas_33",
    "category": "FIESTAS",
    "word": "Exposición oral",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_fiestas_34",
    "category": "FIESTAS",
    "word": "Copiar en examen",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_fiestas_35",
    "category": "FIESTAS",
    "word": "Tarea a última hora",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_fiestas_36",
    "category": "FIESTAS",
    "word": "Pagar la cuenta",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_fiestas_37",
    "category": "FIESTAS",
    "word": "Despedida",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_fiestas_38",
    "category": "FIESTAS",
    "word": "Reencuentro",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_fiestas_39",
    "category": "FIESTAS",
    "word": "Ver estrellas",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_fiestas_40",
    "category": "FIESTAS",
    "word": "Jugar estatuas",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_fiestas_41",
    "category": "FIESTAS",
    "word": "Enterrar en arena",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_fiestas_42",
    "category": "FIESTAS",
    "word": "Limpieza general",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_fiestas_43",
    "category": "FIESTAS",
    "word": "Noche de juegos",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_fiestas_44",
    "category": "FIESTAS",
    "word": "Cocinar en familia",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_fiestas_45",
    "category": "FIESTAS",
    "word": "Cortar cinta",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_fiestas_46",
    "category": "FIESTAS",
    "word": "Tocar timbre y correr",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_fiestas_47",
    "category": "FIESTAS",
    "word": "Primer día clases",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_fiestas_48",
    "category": "FIESTAS",
    "word": "Parrillada",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_fiestas_49",
    "category": "FIESTAS",
    "word": "Teléfono descompuesto",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_fiestas_50",
    "category": "FIESTAS",
    "word": "Pasar la noche en vela",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_fiestas_51",
    "category": "FIESTAS",
    "word": "Almuerzo con abuela",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_fiestas_52",
    "category": "FIESTAS",
    "word": "Celebrar victoria",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_fiestas_53",
    "category": "FIESTAS",
    "word": "Ver partido gritando",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_fiestas_54",
    "category": "FIESTAS",
    "word": "Foto con la torta",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_fiestas_55",
    "category": "FIESTAS",
    "word": "Campamento juvenil",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_fiestas_56",
    "category": "FIESTAS",
    "word": "Ir al cine en grupo",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_fiestas_57",
    "category": "FIESTAS",
    "word": "Cantar en grupo",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_fiestas_58",
    "category": "FIESTAS",
    "word": "Pedir un deseo",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_emociones_1",
    "category": "EMOCIONES",
    "word": "Risa",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_2",
    "category": "EMOCIONES",
    "word": "Llorar",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_3",
    "category": "EMOCIONES",
    "word": "Enojo",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_4",
    "category": "EMOCIONES",
    "word": "Susto",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_5",
    "category": "EMOCIONES",
    "word": "Sueño",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_6",
    "category": "EMOCIONES",
    "word": "Calor",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_7",
    "category": "EMOCIONES",
    "word": "Alegría",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_8",
    "category": "EMOCIONES",
    "word": "Tristeza",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_9",
    "category": "EMOCIONES",
    "word": "Enamorado",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_10",
    "category": "EMOCIONES",
    "word": "Asco",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_11",
    "category": "EMOCIONES",
    "word": "Mareo",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_12",
    "category": "EMOCIONES",
    "word": "Dolor de muela",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_13",
    "category": "EMOCIONES",
    "word": "Dolor de cabeza",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_14",
    "category": "EMOCIONES",
    "word": "Dolor de barriga",
    "kind": "ESCENA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_15",
    "category": "EMOCIONES",
    "word": "Corbata",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_16",
    "category": "EMOCIONES",
    "word": "Tacones",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_17",
    "category": "EMOCIONES",
    "word": "Lentes de sol",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_18",
    "category": "EMOCIONES",
    "word": "Sombrero",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_19",
    "category": "EMOCIONES",
    "word": "Guantes",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_20",
    "category": "EMOCIONES",
    "word": "Mochila",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_21",
    "category": "EMOCIONES",
    "word": "Bufanda",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_22",
    "category": "EMOCIONES",
    "word": "Abrigo",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_23",
    "category": "EMOCIONES",
    "word": "Chancletas",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_24",
    "category": "EMOCIONES",
    "word": "Pijama",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_25",
    "category": "EMOCIONES",
    "word": "Casco",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_26",
    "category": "EMOCIONES",
    "word": "Corona",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_27",
    "category": "EMOCIONES",
    "word": "Bigote",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_28",
    "category": "EMOCIONES",
    "word": "Guiñar el ojo",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_29",
    "category": "EMOCIONES",
    "word": "Chocar cinco",
    "kind": "ACCIÓN",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_30",
    "category": "EMOCIONES",
    "word": "Aburrimiento",
    "kind": "PALABRA",
    "difficulty": "EASY"
  },
  {
    "id": "ch_emociones_31",
    "category": "EMOCIONES",
    "word": "Vergüenza",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_emociones_32",
    "category": "EMOCIONES",
    "word": "Nervios",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_emociones_33",
    "category": "EMOCIONES",
    "word": "Confusión",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_emociones_34",
    "category": "EMOCIONES",
    "word": "Orgullo",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_emociones_35",
    "category": "EMOCIONES",
    "word": "Alivio",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_emociones_36",
    "category": "EMOCIONES",
    "word": "Cansancio",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_emociones_37",
    "category": "EMOCIONES",
    "word": "Curiosidad",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_emociones_38",
    "category": "EMOCIONES",
    "word": "Picazón",
    "kind": "ESCENA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_emociones_39",
    "category": "EMOCIONES",
    "word": "Temblar de frío",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_emociones_40",
    "category": "EMOCIONES",
    "word": "Botas de lluvia",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_emociones_41",
    "category": "EMOCIONES",
    "word": "Traje de baño",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_emociones_42",
    "category": "EMOCIONES",
    "word": "Delantal",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_emociones_43",
    "category": "EMOCIONES",
    "word": "Barba larga",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_emociones_44",
    "category": "EMOCIONES",
    "word": "Trenzas",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_emociones_45",
    "category": "EMOCIONES",
    "word": "Cruzar brazos",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_emociones_46",
    "category": "EMOCIONES",
    "word": "Encoger hombros",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_emociones_47",
    "category": "EMOCIONES",
    "word": "Abrazo de oso",
    "kind": "ACCIÓN",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_emociones_48",
    "category": "EMOCIONES",
    "word": "Valiente",
    "kind": "PALABRA",
    "difficulty": "MEDIUM"
  },
  {
    "id": "ch_emociones_49",
    "category": "EMOCIONES",
    "word": "Cara de póker",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_emociones_50",
    "category": "EMOCIONES",
    "word": "Pestañear",
    "kind": "ACCIÓN",
    "difficulty": "HARD"
  },
  {
    "id": "ch_emociones_51",
    "category": "EMOCIONES",
    "word": "Sarcasmo",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_emociones_52",
    "category": "EMOCIONES",
    "word": "Nostalgia",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_emociones_53",
    "category": "EMOCIONES",
    "word": "Impaciencia",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_emociones_54",
    "category": "EMOCIONES",
    "word": "Timidez",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_emociones_55",
    "category": "EMOCIONES",
    "word": "Asombro",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_emociones_56",
    "category": "EMOCIONES",
    "word": "Sospecha",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_emociones_57",
    "category": "EMOCIONES",
    "word": "Alergia",
    "kind": "ESCENA",
    "difficulty": "HARD"
  },
  {
    "id": "ch_emociones_58",
    "category": "EMOCIONES",
    "word": "Escalofrío",
    "kind": "PALABRA",
    "difficulty": "HARD"
  },
  { "id": "ch_chile_1", "category": "CHILE", "word": "Empanada de pino", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_2", "category": "CHILE", "word": "Completo italiano", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_3", "category": "CHILE", "word": "Sopaipilla", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_4", "category": "CHILE", "word": "Mote con huesillo", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_5", "category": "CHILE", "word": "Bailar cueca", "kind": "ACCION", "difficulty": "EASY" },
  { "id": "ch_chile_6", "category": "CHILE", "word": "Elevar volantín", "kind": "ACCION", "difficulty": "EASY" },
  { "id": "ch_chile_7", "category": "CHILE", "word": "Cóndor", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_8", "category": "CHILE", "word": "Condorito", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_9", "category": "CHILE", "word": "31 Minutos", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_10", "category": "CHILE", "word": "Moái", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_11", "category": "CHILE", "word": "Palta", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_12", "category": "CHILE", "word": "Marraqueta", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_13", "category": "CHILE", "word": "Pastel de choclo", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_14", "category": "CHILE", "word": "Cazuela", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_15", "category": "CHILE", "word": "Tomar once", "kind": "ACCION", "difficulty": "EASY" },
  { "id": "ch_chile_16", "category": "CHILE", "word": "Super 8", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_17", "category": "CHILE", "word": "Copihue", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_18", "category": "CHILE", "word": "Cordillera de los Andes", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_19", "category": "CHILE", "word": "Desierto de Atacama", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_20", "category": "CHILE", "word": "Valparaíso", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_21", "category": "CHILE", "word": "Festival de Viña", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_22", "category": "CHILE", "word": "Gaviota de Plata", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_23", "category": "CHILE", "word": "Temblor", "kind": "ESCENA", "difficulty": "EASY" },
  { "id": "ch_chile_24", "category": "CHILE", "word": "Asado dieciochero", "kind": "ESCENA", "difficulty": "EASY" },
  { "id": "ch_chile_25", "category": "CHILE", "word": "Jugar emboque", "kind": "ACCION", "difficulty": "EASY" },
  { "id": "ch_chile_26", "category": "CHILE", "word": "Pebre", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_27", "category": "CHILE", "word": "Cabritas", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_28", "category": "CHILE", "word": "La Roja", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_29", "category": "CHILE", "word": "Viejito Pascuero", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_30", "category": "CHILE", "word": "Pan de Pascua", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_31", "category": "CHILE", "word": "Huaso", "kind": "PALABRA", "difficulty": "EASY" },
  { "id": "ch_chile_32", "category": "CHILE", "word": "Subir en micro", "kind": "ACCION", "difficulty": "EASY" },
  { "id": "ch_chile_33", "category": "CHILE", "word": "Chinchinero", "kind": "PALABRA", "difficulty": "MEDIUM" },
  { "id": "ch_chile_34", "category": "CHILE", "word": "Torres del Paine", "kind": "PALABRA", "difficulty": "MEDIUM" },
  { "id": "ch_chile_35", "category": "CHILE", "word": "Chorrillana", "kind": "PALABRA", "difficulty": "MEDIUM" },
  { "id": "ch_chile_36", "category": "CHILE", "word": "Calzones rotos", "kind": "PALABRA", "difficulty": "MEDIUM" },
  { "id": "ch_chile_37", "category": "CHILE", "word": "Pudú", "kind": "PALABRA", "difficulty": "MEDIUM" },
  { "id": "ch_chile_38", "category": "CHILE", "word": "Palafitos de Chiloé", "kind": "PALABRA", "difficulty": "MEDIUM" },
  { "id": "ch_chile_39", "category": "CHILE", "word": "Curanto en hoyo", "kind": "ESCENA", "difficulty": "MEDIUM" },
  { "id": "ch_chile_40", "category": "CHILE", "word": "Juan Carlos Bodoque", "kind": "PALABRA", "difficulty": "MEDIUM" },
  { "id": "ch_chile_41", "category": "CHILE", "word": "Jugar cachipún", "kind": "ACCION", "difficulty": "MEDIUM" },
  { "id": "ch_chile_42", "category": "CHILE", "word": "Jugar al luche", "kind": "ACCION", "difficulty": "MEDIUM" },
  { "id": "ch_chile_43", "category": "CHILE", "word": "Hacer la cimarra", "kind": "ACCION", "difficulty": "MEDIUM" },
  { "id": "ch_chile_44", "category": "CHILE", "word": "Quedar en un taco", "kind": "ESCENA", "difficulty": "MEDIUM" },
  { "id": "ch_chile_45", "category": "CHILE", "word": "Estar pato", "kind": "ESCENA", "difficulty": "MEDIUM" },
  { "id": "ch_chile_46", "category": "CHILE", "word": "Mano del Desierto", "kind": "PALABRA", "difficulty": "MEDIUM" },
  { "id": "ch_chile_47", "category": "CHILE", "word": "Desierto Florido", "kind": "PALABRA", "difficulty": "MEDIUM" },
  { "id": "ch_chile_48", "category": "CHILE", "word": "Sopaipillas pasadas", "kind": "PALABRA", "difficulty": "MEDIUM" },
  { "id": "ch_chile_49", "category": "CHILE", "word": "Bilz y Pap", "kind": "PALABRA", "difficulty": "MEDIUM" },
  { "id": "ch_chile_50", "category": "CHILE", "word": "Gran Torre Costanera", "kind": "PALABRA", "difficulty": "MEDIUM" },
  { "id": "ch_chile_51", "category": "CHILE", "word": "Cola de Mono", "kind": "PALABRA", "difficulty": "MEDIUM" },
  { "id": "ch_chile_52", "category": "CHILE", "word": "Papelucho", "kind": "PALABRA", "difficulty": "MEDIUM" },
  { "id": "ch_chile_53", "category": "CHILE", "word": "El Caleuche", "kind": "PALABRA", "difficulty": "HARD" },
  { "id": "ch_chile_54", "category": "CHILE", "word": "La Minga de Chiloé", "kind": "ESCENA", "difficulty": "HARD" },
  { "id": "ch_chile_55", "category": "CHILE", "word": "Capillas de Mármol", "kind": "PALABRA", "difficulty": "HARD" },
  { "id": "ch_chile_56", "category": "CHILE", "word": "Pegarse el alcachofazo", "kind": "ESCENA", "difficulty": "HARD" },
  { "id": "ch_chile_57", "category": "CHILE", "word": "Quedar marcando ocupado", "kind": "ESCENA", "difficulty": "HARD" },
  { "id": "ch_chile_58", "category": "CHILE", "word": "Radiotelescopio ALMA", "kind": "PALABRA", "difficulty": "HARD" },
  { "id": "ch_chile_59", "category": "CHILE", "word": "Fiesta de La Tirana", "kind": "ESCENA", "difficulty": "HARD" },
  { "id": "ch_chile_60", "category": "CHILE", "word": "Calcetín con Rombos Man", "kind": "PALABRA", "difficulty": "HARD" },
  { "id": "ch_chile_61", "category": "CHILE", "word": "Momias Chinchorro", "kind": "PALABRA", "difficulty": "HARD" },
  { "id": "ch_chile_62", "category": "CHILE", "word": "Caldillo de congrio", "kind": "PALABRA", "difficulty": "HARD" }
];
