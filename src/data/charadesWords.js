// WISE SHEEP — Banco de Palabras y Acciones para "¡Adivina en Equipo!" (Mímica y Pistas)
// Módulo independiente por tiempo para jugar en grupos (2 a 7 equipos)
// 1005 tarjetas únicas distribuidas en 16 categorías temáticas.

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
    "id": "MUSICA",
    "name": "Música y Canciones",
    "icon": "🎵",
    "color": "from-pink-600 to-rose-600",
    "border": "border-pink-500/60",
    "desc": "Instrumentos, bailes, cantantes y conciertos",
    "count": 65
  },
  {
    "id": "TRABAJO",
    "name": "Trabajos y Oficios",
    "icon": "💼",
    "color": "from-blue-600 to-indigo-600",
    "border": "border-blue-500/60",
    "desc": "Profesiones, oficios y labores cotidianas",
    "count": 65
  },
  {
    "id": "DEPORTES",
    "name": "Deportes y Juegos",
    "icon": "⚽",
    "color": "from-emerald-600 to-green-600",
    "border": "border-emerald-500/60",
    "desc": "Deportes, jugadas épicas y juegos clásicos",
    "count": 65
  },
  {
    "id": "CINE",
    "name": "Cine, Series y TV",
    "icon": "🎬",
    "color": "from-purple-600 to-violet-600",
    "border": "border-purple-500/60",
    "desc": "Películas famosas, personajes y escenas",
    "count": 65
  },
  {
    "id": "ACCIONES",
    "name": "Acciones y Verbos",
    "icon": "🏃",
    "color": "from-orange-500 to-amber-600",
    "border": "border-orange-500/60",
    "desc": "Acciones diarias súper divertidas de actuar",
    "count": 65
  },
  {
    "id": "ANIMALES",
    "name": "Animales y Naturaleza",
    "icon": "🐾",
    "color": "from-lime-600 to-emerald-600",
    "border": "border-lime-500/60",
    "desc": "Animales graciosos y fenómenos naturales",
    "count": 65
  },
  {
    "id": "COMIDA",
    "name": "Comida y Cocina",
    "icon": "🍕",
    "color": "from-red-500 to-orange-600",
    "border": "border-red-500/60",
    "desc": "Platos, frutas, postres y acciones de cocina",
    "count": 65
  },
  {
    "id": "BIBLIA",
    "name": "Biblia y Fe",
    "icon": "📖",
    "color": "from-amber-500 to-yellow-600",
    "border": "border-amber-400/60",
    "desc": "Personajes, milagros e historias bíblicas",
    "count": 65
  },
  {
    "id": "VENEZUELA",
    "name": "Venezuela Criolla",
    "icon": "🇻🇪",
    "color": "from-yellow-500 via-blue-600 to-red-600",
    "border": "border-yellow-400/60",
    "desc": "Comida, lugares, juegos y costumbres criollas",
    "count": 65
  },
  {
    "id": "OBJETOS",
    "name": "Casa y Tecnología",
    "icon": "🏠",
    "color": "from-cyan-600 to-sky-600",
    "border": "border-cyan-500/60",
    "desc": "Aparatos, electrodomésticos y objetos diarios",
    "count": 65
  },
  {
    "id": "LUGARES",
    "name": "Lugares y Viajes",
    "icon": "✈️",
    "color": "from-teal-600 to-cyan-600",
    "border": "border-teal-500/60",
    "desc": "Sitios famosos, viajes y lugares comunes",
    "count": 60
  },
  {
    "id": "SITUACIONES",
    "name": "Situaciones Graciosas",
    "icon": "😂",
    "color": "from-fuchsia-600 to-pink-600",
    "border": "border-fuchsia-500/60",
    "desc": "Momentos cómicos que a todos nos pasan",
    "count": 65
  },
  {
    "id": "PERSONAJES",
    "name": "Personajes y Famosos",
    "icon": "🦸",
    "color": "from-indigo-600 to-blue-700",
    "border": "border-indigo-500/60",
    "desc": "Héroes, cuentos, figuras históricas e íconos",
    "count": 60
  },
  {
    "id": "TRANSPORTES",
    "name": "Transportes y Vehículos",
    "icon": "🚗",
    "color": "from-slate-600 to-zinc-700",
    "border": "border-slate-400/60",
    "desc": "Por tierra, mar, aire y espacio",
    "count": 55
  },
  {
    "id": "FIESTAS",
    "name": "Fiestas y Vida Diaria",
    "icon": "🎉",
    "color": "from-rose-500 to-amber-500",
    "border": "border-rose-400/60",
    "desc": "Celebraciones, escuela, familia y amigos",
    "count": 60
  },
  {
    "id": "EMOCIONES",
    "name": "Ropa, Cuerpo y Emociones",
    "icon": "🎭",
    "color": "from-violet-600 to-fuchsia-600",
    "border": "border-violet-400/60",
    "desc": "Gestos, sentimientos, prendas y expresiones",
    "count": 55
  }
];

export const CHARADES_CARDS = [
  {
    "id": "ch_musica_1",
    "category": "MUSICA",
    "word": "Tocar la batería",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_2",
    "category": "MUSICA",
    "word": "Guitarra eléctrica",
    "kind": "PALABRA"
  },
  {
    "id": "ch_musica_3",
    "category": "MUSICA",
    "word": "Cantar en la ducha",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_4",
    "category": "MUSICA",
    "word": "Director de orquesta",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_musica_5",
    "category": "MUSICA",
    "word": "Piano de cola",
    "kind": "PALABRA"
  },
  {
    "id": "ch_musica_6",
    "category": "MUSICA",
    "word": "Tocar el violín",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_7",
    "category": "MUSICA",
    "word": "Cantar ópera",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_8",
    "category": "MUSICA",
    "word": "Serenata con mariachi",
    "kind": "ESCENA"
  },
  {
    "id": "ch_musica_9",
    "category": "MUSICA",
    "word": "Karaoke desafinado",
    "kind": "ESCENA"
  },
  {
    "id": "ch_musica_10",
    "category": "MUSICA",
    "word": "Bailar salsa",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_11",
    "category": "MUSICA",
    "word": "Tocar la trompeta",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_12",
    "category": "MUSICA",
    "word": "DJ en una fiesta",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_musica_13",
    "category": "MUSICA",
    "word": "Coro de iglesia",
    "kind": "ESCENA"
  },
  {
    "id": "ch_musica_14",
    "category": "MUSICA",
    "word": "Saxofón",
    "kind": "PALABRA"
  },
  {
    "id": "ch_musica_15",
    "category": "MUSICA",
    "word": "Bailar merengue",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_16",
    "category": "MUSICA",
    "word": "Tocar las maracas",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_17",
    "category": "MUSICA",
    "word": "Micrófono con eco",
    "kind": "PALABRA"
  },
  {
    "id": "ch_musica_18",
    "category": "MUSICA",
    "word": "Concierto de rock",
    "kind": "ESCENA"
  },
  {
    "id": "ch_musica_19",
    "category": "MUSICA",
    "word": "Tocar el arpa",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_20",
    "category": "MUSICA",
    "word": "Acordeón vallenato",
    "kind": "PALABRA"
  },
  {
    "id": "ch_musica_21",
    "category": "MUSICA",
    "word": "Tocar la flauta",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_22",
    "category": "MUSICA",
    "word": "Pandereta",
    "kind": "PALABRA"
  },
  {
    "id": "ch_musica_23",
    "category": "MUSICA",
    "word": "Banda de marcha",
    "kind": "ESCENA"
  },
  {
    "id": "ch_musica_24",
    "category": "MUSICA",
    "word": "Reggaetón",
    "kind": "PALABRA"
  },
  {
    "id": "ch_musica_25",
    "category": "MUSICA",
    "word": "Bailar ballet",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_26",
    "category": "MUSICA",
    "word": "Breakdance",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_27",
    "category": "MUSICA",
    "word": "Bailar tango",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_28",
    "category": "MUSICA",
    "word": "Silbar una canción",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_29",
    "category": "MUSICA",
    "word": "Chasquear los dedos al ritmo",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_30",
    "category": "MUSICA",
    "word": "Audífonos a todo volumen",
    "kind": "ESCENA"
  },
  {
    "id": "ch_musica_31",
    "category": "MUSICA",
    "word": "Tocar el bajo",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_32",
    "category": "MUSICA",
    "word": "Cantar alabanzas",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_33",
    "category": "MUSICA",
    "word": "Tambor de cuero",
    "kind": "PALABRA"
  },
  {
    "id": "ch_musica_34",
    "category": "MUSICA",
    "word": "Triángulo musical",
    "kind": "PALABRA"
  },
  {
    "id": "ch_musica_35",
    "category": "MUSICA",
    "word": "Xilófono",
    "kind": "PALABRA"
  },
  {
    "id": "ch_musica_36",
    "category": "MUSICA",
    "word": "Gaita escocesa",
    "kind": "PALABRA"
  },
  {
    "id": "ch_musica_37",
    "category": "MUSICA",
    "word": "Armónica",
    "kind": "PALABRA"
  },
  {
    "id": "ch_musica_38",
    "category": "MUSICA",
    "word": "Platillos de batería",
    "kind": "PALABRA"
  },
  {
    "id": "ch_musica_39",
    "category": "MUSICA",
    "word": "Bailar vals",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_40",
    "category": "MUSICA",
    "word": "Zapateo flamenco",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_41",
    "category": "MUSICA",
    "word": "Hacer beatbox",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_42",
    "category": "MUSICA",
    "word": "Rapear improvisando",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_43",
    "category": "MUSICA",
    "word": "Bajar el volumen rápido",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_44",
    "category": "MUSICA",
    "word": "Afinar una guitarra",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_45",
    "category": "MUSICA",
    "word": "Disco de vinilo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_musica_46",
    "category": "MUSICA",
    "word": "Cantar cumpleaños feliz",
    "kind": "ESCENA"
  },
  {
    "id": "ch_musica_47",
    "category": "MUSICA",
    "word": "Canción de cuna",
    "kind": "ESCENA"
  },
  {
    "id": "ch_musica_48",
    "category": "MUSICA",
    "word": "Cantar en un estadio lleno",
    "kind": "ESCENA"
  },
  {
    "id": "ch_musica_49",
    "category": "MUSICA",
    "word": "Bailar bachata",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_50",
    "category": "MUSICA",
    "word": "Bailar cumbia",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_51",
    "category": "MUSICA",
    "word": "Tocar el ukelele",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_52",
    "category": "MUSICA",
    "word": "Tocar las congas",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_53",
    "category": "MUSICA",
    "word": "Tocar el teclado",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_54",
    "category": "MUSICA",
    "word": "Cantar a dúo",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_55",
    "category": "MUSICA",
    "word": "Pedir autógrafo a un cantante",
    "kind": "ESCENA"
  },
  {
    "id": "ch_musica_56",
    "category": "MUSICA",
    "word": "Baile de robot",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_57",
    "category": "MUSICA",
    "word": "Paso lunar de Michael Jackson",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_58",
    "category": "MUSICA",
    "word": "Aplaudir al ritmo de la música",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_59",
    "category": "MUSICA",
    "word": "Olvidar la letra cantando",
    "kind": "ESCENA"
  },
  {
    "id": "ch_musica_60",
    "category": "MUSICA",
    "word": "Tocar la campana",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_61",
    "category": "MUSICA",
    "word": "Himno nacional",
    "kind": "PALABRA"
  },
  {
    "id": "ch_musica_62",
    "category": "MUSICA",
    "word": "Sinfonía clásica",
    "kind": "PALABRA"
  },
  {
    "id": "ch_musica_63",
    "category": "MUSICA",
    "word": "Sonido de guitarra acústica",
    "kind": "PALABRA"
  },
  {
    "id": "ch_musica_64",
    "category": "MUSICA",
    "word": "Tocar el trombón",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_musica_65",
    "category": "MUSICA",
    "word": "Bailar con escoba",
    "kind": "ESCENA"
  },
  {
    "id": "ch_trabajo_1",
    "category": "TRABAJO",
    "word": "Bombero apagando un incendio",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_2",
    "category": "TRABAJO",
    "word": "Dentista revisando muelas",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_3",
    "category": "TRABAJO",
    "word": "Cirujano en quirófano",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_4",
    "category": "TRABAJO",
    "word": "Chef cocinando",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_5",
    "category": "TRABAJO",
    "word": "Piloto de avión",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_6",
    "category": "TRABAJO",
    "word": "Barbero afeitando",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_7",
    "category": "TRABAJO",
    "word": "Peluquero cortando cabello",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_8",
    "category": "TRABAJO",
    "word": "Mecánico debajo del carro",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_9",
    "category": "TRABAJO",
    "word": "Fotógrafo profesional",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_10",
    "category": "TRABAJO",
    "word": "Electricista revisando cables",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_11",
    "category": "TRABAJO",
    "word": "Veterinario curando un perro",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_12",
    "category": "TRABAJO",
    "word": "Carpintero serruchando madera",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_13",
    "category": "TRABAJO",
    "word": "Mesero cargando bandeja",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_14",
    "category": "TRABAJO",
    "word": "Policía de tránsito",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_15",
    "category": "TRABAJO",
    "word": "Panadero amasando",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_16",
    "category": "TRABAJO",
    "word": "Arquitecto viendo planos",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_17",
    "category": "TRABAJO",
    "word": "Pintor de paredes",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_18",
    "category": "TRABAJO",
    "word": "Cajero de supermercado",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_19",
    "category": "TRABAJO",
    "word": "Reportero de noticias",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_20",
    "category": "TRABAJO",
    "word": "Cartero entregando cartas",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_21",
    "category": "TRABAJO",
    "word": "Maestro escribiendo en pizarra",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_22",
    "category": "TRABAJO",
    "word": "Juez golpeando el mazo",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_23",
    "category": "TRABAJO",
    "word": "Abogado defendiendo un caso",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_24",
    "category": "TRABAJO",
    "word": "Astronauta flotando",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_25",
    "category": "TRABAJO",
    "word": "Buzo bajo el mar",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_26",
    "category": "TRABAJO",
    "word": "Salvavidas en la playa",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_27",
    "category": "TRABAJO",
    "word": "Granjero ordeñando vacas",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_28",
    "category": "TRABAJO",
    "word": "Jardinero podando árboles",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_29",
    "category": "TRABAJO",
    "word": "Plomero destapando tubería",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_30",
    "category": "TRABAJO",
    "word": "Albañil poniendo ladrillos",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_31",
    "category": "TRABAJO",
    "word": "Programador en la computadora",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_32",
    "category": "TRABAJO",
    "word": "Enfermero poniendo inyección",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_33",
    "category": "TRABAJO",
    "word": "Repartidor en moto",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_34",
    "category": "TRABAJO",
    "word": "Taxista manejando",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_35",
    "category": "TRABAJO",
    "word": "Chofer de autobús",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_36",
    "category": "TRABAJO",
    "word": "Entrenador de gimnasio",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_37",
    "category": "TRABAJO",
    "word": "Científico en laboratorio",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_38",
    "category": "TRABAJO",
    "word": "Arqueólogo excavando fósiles",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_39",
    "category": "TRABAJO",
    "word": "Escultor tallando piedra",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_40",
    "category": "TRABAJO",
    "word": "Sastre tomando medidas",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_41",
    "category": "TRABAJO",
    "word": "Zapatero arreglando zapatos",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_42",
    "category": "TRABAJO",
    "word": "Joyero con lupa",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_43",
    "category": "TRABAJO",
    "word": "Guardia de seguridad",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_44",
    "category": "TRABAJO",
    "word": "Recepcionista de hotel",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_45",
    "category": "TRABAJO",
    "word": "Azafata dando instrucciones",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_46",
    "category": "TRABAJO",
    "word": "Bibliotecario pidiendo silencio",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_47",
    "category": "TRABAJO",
    "word": "Vendedor de helados",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_48",
    "category": "TRABAJO",
    "word": "Vendedor de globos",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_49",
    "category": "TRABAJO",
    "word": "Mago haciendo trucos",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_50",
    "category": "TRABAJO",
    "word": "Payaso haciendo reír",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_51",
    "category": "TRABAJO",
    "word": "Acróbata de circo",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_52",
    "category": "TRABAJO",
    "word": "Pescador lanzando la caña",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_53",
    "category": "TRABAJO",
    "word": "Minero con casco y pico",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_54",
    "category": "TRABAJO",
    "word": "Leñador cortando un árbol",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_55",
    "category": "TRABAJO",
    "word": "Soldador con máscara",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_56",
    "category": "TRABAJO",
    "word": "Contador sacando cuentas",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_57",
    "category": "TRABAJO",
    "word": "Psicólogo tomando notas",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_58",
    "category": "TRABAJO",
    "word": "Oftalmólogo revisando la vista",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_59",
    "category": "TRABAJO",
    "word": "Pastor predicando",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_60",
    "category": "TRABAJO",
    "word": "Presentador de televisión",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_61",
    "category": "TRABAJO",
    "word": "Camarógrafo grabando",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_62",
    "category": "TRABAJO",
    "word": "Maquillador profesional",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_63",
    "category": "TRABAJO",
    "word": "Florista armando un ramo",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_64",
    "category": "TRABAJO",
    "word": "Limpiador de ventanas en edificio",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_trabajo_65",
    "category": "TRABAJO",
    "word": "Entrevista de trabajo",
    "kind": "ESCENA"
  },
  {
    "id": "ch_deportes_1",
    "category": "DEPORTES",
    "word": "Fútbol",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_2",
    "category": "DEPORTES",
    "word": "Béisbol",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_3",
    "category": "DEPORTES",
    "word": "Baloncesto",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_4",
    "category": "DEPORTES",
    "word": "Natación",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_5",
    "category": "DEPORTES",
    "word": "Boxeo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_6",
    "category": "DEPORTES",
    "word": "Tenis",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_7",
    "category": "DEPORTES",
    "word": "Voleibol",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_8",
    "category": "DEPORTES",
    "word": "Golf",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_9",
    "category": "DEPORTES",
    "word": "Surfear una ola",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_10",
    "category": "DEPORTES",
    "word": "Esquiar en la nieve",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_11",
    "category": "DEPORTES",
    "word": "Karate",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_12",
    "category": "DEPORTES",
    "word": "Patinaje sobre hielo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_13",
    "category": "DEPORTES",
    "word": "Gimnasia olímpica",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_14",
    "category": "DEPORTES",
    "word": "Tiro con arco",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_15",
    "category": "DEPORTES",
    "word": "Levantamiento de pesas",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_16",
    "category": "DEPORTES",
    "word": "Boliche / Bowling",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_17",
    "category": "DEPORTES",
    "word": "Esgrima",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_18",
    "category": "DEPORTES",
    "word": "Paracaidismo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_19",
    "category": "DEPORTES",
    "word": "Patear un penalti",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_20",
    "category": "DEPORTES",
    "word": "Batear un jonrón",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_21",
    "category": "DEPORTES",
    "word": "Clavada en baloncesto",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_22",
    "category": "DEPORTES",
    "word": "Ciclismo de montaña",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_23",
    "category": "DEPORTES",
    "word": "Carrera de relevos",
    "kind": "ESCENA"
  },
  {
    "id": "ch_deportes_24",
    "category": "DEPORTES",
    "word": "Salto con garrocha",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_25",
    "category": "DEPORTES",
    "word": "Salto largo",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_26",
    "category": "DEPORTES",
    "word": "Lanzamiento de jabalina",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_27",
    "category": "DEPORTES",
    "word": "Lanzamiento de bala",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_28",
    "category": "DEPORTES",
    "word": "Lucha libre",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_29",
    "category": "DEPORTES",
    "word": "Judo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_30",
    "category": "DEPORTES",
    "word": "Taekwondo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_31",
    "category": "DEPORTES",
    "word": "Ping-pong / Tenis de mesa",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_32",
    "category": "DEPORTES",
    "word": "Bádminton",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_33",
    "category": "DEPORTES",
    "word": "Fútbol americano",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_34",
    "category": "DEPORTES",
    "word": "Rugby",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_35",
    "category": "DEPORTES",
    "word": "Hockey sobre hielo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_36",
    "category": "DEPORTES",
    "word": "Remo en equipo",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_37",
    "category": "DEPORTES",
    "word": "Escalada en roca",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_38",
    "category": "DEPORTES",
    "word": "Buceo con tanque",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_39",
    "category": "DEPORTES",
    "word": "Clavado desde trampolín",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_40",
    "category": "DEPORTES",
    "word": "Carrera de Fórmula 1",
    "kind": "ESCENA"
  },
  {
    "id": "ch_deportes_41",
    "category": "DEPORTES",
    "word": "Equitación / Montar caballo",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_42",
    "category": "DEPORTES",
    "word": "Billar / Pool",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_43",
    "category": "DEPORTES",
    "word": "Ajedrez",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_44",
    "category": "DEPORTES",
    "word": "Dominó",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_45",
    "category": "DEPORTES",
    "word": "Jugar a las escondidas",
    "kind": "ESCENA"
  },
  {
    "id": "ch_deportes_46",
    "category": "DEPORTES",
    "word": "Saltar la cuerda",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_47",
    "category": "DEPORTES",
    "word": "Hula-hula",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_48",
    "category": "DEPORTES",
    "word": "Lanzar frisbee",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_49",
    "category": "DEPORTES",
    "word": "Jugar a los dardos",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_50",
    "category": "DEPORTES",
    "word": "Portero atajando un gol",
    "kind": "ESCENA"
  },
  {
    "id": "ch_deportes_51",
    "category": "DEPORTES",
    "word": "Árbitro sacando tarjeta roja",
    "kind": "ESCENA"
  },
  {
    "id": "ch_deportes_52",
    "category": "DEPORTES",
    "word": "Celebrar un gol",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_53",
    "category": "DEPORTES",
    "word": "Maratón agotador",
    "kind": "ESCENA"
  },
  {
    "id": "ch_deportes_54",
    "category": "DEPORTES",
    "word": "Hacer abdominales",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_55",
    "category": "DEPORTES",
    "word": "Hacer flexiones de pecho",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_56",
    "category": "DEPORTES",
    "word": "Estirar antes de correr",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_57",
    "category": "DEPORTES",
    "word": "Subir al podio con medalla",
    "kind": "ESCENA"
  },
  {
    "id": "ch_deportes_58",
    "category": "DEPORTES",
    "word": "Patinar en patineta",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_59",
    "category": "DEPORTES",
    "word": "Jugar a la rayuela / Avioncito",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_60",
    "category": "DEPORTES",
    "word": "Tiro libre con barrera",
    "kind": "ESCENA"
  },
  {
    "id": "ch_deportes_61",
    "category": "DEPORTES",
    "word": "Cancha de pádel",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_62",
    "category": "DEPORTES",
    "word": "Pesca deportiva",
    "kind": "PALABRA"
  },
  {
    "id": "ch_deportes_63",
    "category": "DEPORTES",
    "word": "Lanzar un búmeran",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_64",
    "category": "DEPORTES",
    "word": "Pulso / Vencidas de brazo",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_deportes_65",
    "category": "DEPORTES",
    "word": "Tira y afloja con cuerda",
    "kind": "ESCENA"
  },
  {
    "id": "ch_cine_1",
    "category": "CINE",
    "word": "Titanic",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_2",
    "category": "CINE",
    "word": "El Rey León",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_3",
    "category": "CINE",
    "word": "Toy Story",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_4",
    "category": "CINE",
    "word": "Spider-Man",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_cine_5",
    "category": "CINE",
    "word": "Batman",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_cine_6",
    "category": "CINE",
    "word": "Frozen",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_7",
    "category": "CINE",
    "word": "Jurassic Park",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_8",
    "category": "CINE",
    "word": "Shrek",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_cine_9",
    "category": "CINE",
    "word": "Buscando a Nemo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_10",
    "category": "CINE",
    "word": "Mi Pobre Angelito",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_11",
    "category": "CINE",
    "word": "Rocky Balboa",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_cine_12",
    "category": "CINE",
    "word": "Harry Potter",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_cine_13",
    "category": "CINE",
    "word": "Star Wars",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_14",
    "category": "CINE",
    "word": "Los Vengadores",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_15",
    "category": "CINE",
    "word": "Ratatouille",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_16",
    "category": "CINE",
    "word": "Intensamente",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_17",
    "category": "CINE",
    "word": "Coco",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_18",
    "category": "CINE",
    "word": "Encanto",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_19",
    "category": "CINE",
    "word": "El Chavo del 8",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_cine_20",
    "category": "CINE",
    "word": "Chapulín Colorado",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_cine_21",
    "category": "CINE",
    "word": "La Bella y la Bestia",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_22",
    "category": "CINE",
    "word": "Aladdín y la lámpara",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_23",
    "category": "CINE",
    "word": "Mulan",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_cine_24",
    "category": "CINE",
    "word": "Los Increíbles",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_25",
    "category": "CINE",
    "word": "Monsters, Inc.",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_26",
    "category": "CINE",
    "word": "Cars",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_27",
    "category": "CINE",
    "word": "Up: una aventura de altura",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_28",
    "category": "CINE",
    "word": "Kung Fu Panda",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_cine_29",
    "category": "CINE",
    "word": "Madagascar",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_30",
    "category": "CINE",
    "word": "La Era de Hielo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_31",
    "category": "CINE",
    "word": "Mi Villano Favorito / Minions",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_32",
    "category": "CINE",
    "word": "Piratas del Caribe",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_33",
    "category": "CINE",
    "word": "Rápidos y Furiosos",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_34",
    "category": "CINE",
    "word": "Misión Imposible",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_35",
    "category": "CINE",
    "word": "Karate Kid",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_36",
    "category": "CINE",
    "word": "Volver al Futuro",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_37",
    "category": "CINE",
    "word": "E.T. el extraterrestre",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_cine_38",
    "category": "CINE",
    "word": "King Kong",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_cine_39",
    "category": "CINE",
    "word": "Godzilla",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_cine_40",
    "category": "CINE",
    "word": "Indiana Jones",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_cine_41",
    "category": "CINE",
    "word": "El Señor de los Anillos",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_42",
    "category": "CINE",
    "word": "Las Crónicas de Narnia",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_43",
    "category": "CINE",
    "word": "El Príncipe de Egipto",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_44",
    "category": "CINE",
    "word": "La Pasión de Cristo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_45",
    "category": "CINE",
    "word": "Alfombra roja",
    "kind": "ESCENA"
  },
  {
    "id": "ch_cine_46",
    "category": "CINE",
    "word": "Película de terror",
    "kind": "ESCENA"
  },
  {
    "id": "ch_cine_47",
    "category": "CINE",
    "word": "Cámara lenta",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_cine_48",
    "category": "CINE",
    "word": "Ganar un Premio Óscar",
    "kind": "ESCENA"
  },
  {
    "id": "ch_cine_49",
    "category": "CINE",
    "word": "Comer cotufas en el cine",
    "kind": "ESCENA"
  },
  {
    "id": "ch_cine_50",
    "category": "CINE",
    "word": "Director gritando ¡Corte!",
    "kind": "ESCENA"
  },
  {
    "id": "ch_cine_51",
    "category": "CINE",
    "word": "Doble de acción",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_cine_52",
    "category": "CINE",
    "word": "Telenovela dramática",
    "kind": "ESCENA"
  },
  {
    "id": "ch_cine_53",
    "category": "CINE",
    "word": "Noticiero en vivo",
    "kind": "ESCENA"
  },
  {
    "id": "ch_cine_54",
    "category": "CINE",
    "word": "Concurso de preguntas en TV",
    "kind": "ESCENA"
  },
  {
    "id": "ch_cine_55",
    "category": "CINE",
    "word": "Comercial de champú",
    "kind": "ESCENA"
  },
  {
    "id": "ch_cine_56",
    "category": "CINE",
    "word": "Película muda en blanco y negro",
    "kind": "ESCENA"
  },
  {
    "id": "ch_cine_57",
    "category": "CINE",
    "word": "Bob Esponja",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_cine_58",
    "category": "CINE",
    "word": "Tom y Jerry",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_cine_59",
    "category": "CINE",
    "word": "Scooby-Doo",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_cine_60",
    "category": "CINE",
    "word": "Los Picapiedra",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_61",
    "category": "CINE",
    "word": "Dragon Ball",
    "kind": "PALABRA"
  },
  {
    "id": "ch_cine_62",
    "category": "CINE",
    "word": "Super Mario Bros",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_cine_63",
    "category": "CINE",
    "word": "Sonic el erizo",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_cine_64",
    "category": "CINE",
    "word": "Tarzán en la selva",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_cine_65",
    "category": "CINE",
    "word": "Charlie Chaplin",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_acciones_1",
    "category": "ACCIONES",
    "word": "Planchar una camisa",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_2",
    "category": "ACCIONES",
    "word": "Estacionar en reversa",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_3",
    "category": "ACCIONES",
    "word": "Pisar un Lego descalzo",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_4",
    "category": "ACCIONES",
    "word": "Abrir un frasco muy apretado",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_5",
    "category": "ACCIONES",
    "word": "Cambiar una llanta / caucho",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_6",
    "category": "ACCIONES",
    "word": "Tomarse una selfie",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_7",
    "category": "ACCIONES",
    "word": "Colgar ropa en el tendedero",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_8",
    "category": "ACCIONES",
    "word": "Soplar velas de cumpleaños",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_9",
    "category": "ACCIONES",
    "word": "Remar en canoa",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_10",
    "category": "ACCIONES",
    "word": "Escalar una montaña",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_11",
    "category": "ACCIONES",
    "word": "Hacer malabares",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_12",
    "category": "ACCIONES",
    "word": "Cortar cebolla llorando",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_13",
    "category": "ACCIONES",
    "word": "Pasar por detector de metales",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_14",
    "category": "ACCIONES",
    "word": "Cepillarse los dientes",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_15",
    "category": "ACCIONES",
    "word": "Atarse los cordones",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_16",
    "category": "ACCIONES",
    "word": "Barrer la casa",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_17",
    "category": "ACCIONES",
    "word": "Trapear el piso",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_18",
    "category": "ACCIONES",
    "word": "Lavar los platos",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_19",
    "category": "ACCIONES",
    "word": "Doblar una sábana grande",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_20",
    "category": "ACCIONES",
    "word": "Tender la cama",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_21",
    "category": "ACCIONES",
    "word": "Inflar un globo",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_22",
    "category": "ACCIONES",
    "word": "Enhebrar una aguja",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_23",
    "category": "ACCIONES",
    "word": "Clavar un clavo con martillo",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_24",
    "category": "ACCIONES",
    "word": "Pintar un cuadro",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_25",
    "category": "ACCIONES",
    "word": "Regar las plantas",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_26",
    "category": "ACCIONES",
    "word": "Pasear un perro inquieto",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_27",
    "category": "ACCIONES",
    "word": "Darle biberón a un bebé",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_28",
    "category": "ACCIONES",
    "word": "Cambiar un pañal",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_29",
    "category": "ACCIONES",
    "word": "Leer el periódico",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_30",
    "category": "ACCIONES",
    "word": "Escribir a máquina rápido",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_31",
    "category": "ACCIONES",
    "word": "Enviar un mensaje de voz",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_32",
    "category": "ACCIONES",
    "word": "Cargar cajas pesadas",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_33",
    "category": "ACCIONES",
    "word": "Empujar un carro varado",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_34",
    "category": "ACCIONES",
    "word": "Hacer dedo en la carretera",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_35",
    "category": "ACCIONES",
    "word": "Cruzar una cuerda floja",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_36",
    "category": "ACCIONES",
    "word": "Caminar sobre hielo resbaloso",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_37",
    "category": "ACCIONES",
    "word": "Caminar contra el viento fuerte",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_38",
    "category": "ACCIONES",
    "word": "Abrir un paraguas con viento",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_39",
    "category": "ACCIONES",
    "word": "Sacudir una alfombra",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_40",
    "category": "ACCIONES",
    "word": "Destapar un refresco agitado",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_41",
    "category": "ACCIONES",
    "word": "Pelar una naranja",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_42",
    "category": "ACCIONES",
    "word": "Rallar queso",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_43",
    "category": "ACCIONES",
    "word": "Exprimir limones",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_44",
    "category": "ACCIONES",
    "word": "Amasar pizza en el aire",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_45",
    "category": "ACCIONES",
    "word": "Poner gasolina al carro",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_46",
    "category": "ACCIONES",
    "word": "Limpiar los lentes",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_47",
    "category": "ACCIONES",
    "word": "Ponerse crema bloqueadora",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_48",
    "category": "ACCIONES",
    "word": "Peinarse frente al espejo",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_49",
    "category": "ACCIONES",
    "word": "Hacer un nudo de corbata",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_50",
    "category": "ACCIONES",
    "word": "Ponerse unos jeans apretados",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_51",
    "category": "ACCIONES",
    "word": "Quitarse un chicle del zapato",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_52",
    "category": "ACCIONES",
    "word": "Espantar una mosca molesta",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_53",
    "category": "ACCIONES",
    "word": "Atrapar una mariposa",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_54",
    "category": "ACCIONES",
    "word": "Buscar las llaves perdidas",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_55",
    "category": "ACCIONES",
    "word": "Apagar el despertador",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_56",
    "category": "ACCIONES",
    "word": "Bajar unas escaleras a oscuras",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_57",
    "category": "ACCIONES",
    "word": "Subir un cierre atascado",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_58",
    "category": "ACCIONES",
    "word": "Envolver un regalo",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_59",
    "category": "ACCIONES",
    "word": "Sacar dinero de un cajero",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_60",
    "category": "ACCIONES",
    "word": "Pagar con tarjeta sin contacto",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_61",
    "category": "ACCIONES",
    "word": "Contar billetes",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_62",
    "category": "ACCIONES",
    "word": "Hacer un avioncito de papel",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_63",
    "category": "ACCIONES",
    "word": "Armar un rompecabezas",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_64",
    "category": "ACCIONES",
    "word": "Medir con cinta métrica",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_acciones_65",
    "category": "ACCIONES",
    "word": "Afilar un cuchillo",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_animales_1",
    "category": "ANIMALES",
    "word": "Pingüino",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_2",
    "category": "ANIMALES",
    "word": "Canguro",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_3",
    "category": "ANIMALES",
    "word": "Jirafa",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_4",
    "category": "ANIMALES",
    "word": "Elefante",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_5",
    "category": "ANIMALES",
    "word": "Mono comiendo cambur",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_6",
    "category": "ANIMALES",
    "word": "Pulpo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_7",
    "category": "ANIMALES",
    "word": "Cocodrilo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_8",
    "category": "ANIMALES",
    "word": "Águila volando",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_9",
    "category": "ANIMALES",
    "word": "Tortuga lenta",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_10",
    "category": "ANIMALES",
    "word": "Flamenco en una pata",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_11",
    "category": "ANIMALES",
    "word": "Camaleón",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_12",
    "category": "ANIMALES",
    "word": "Oso perezoso",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_13",
    "category": "ANIMALES",
    "word": "Tiburón",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_14",
    "category": "ANIMALES",
    "word": "Abeja zumbando",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_15",
    "category": "ANIMALES",
    "word": "Gallo cantando al amanecer",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_16",
    "category": "ANIMALES",
    "word": "Gato acicalándose",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_17",
    "category": "ANIMALES",
    "word": "Perro persiguiendo su cola",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_18",
    "category": "ANIMALES",
    "word": "Delfín saltando",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_19",
    "category": "ANIMALES",
    "word": "Murciélago",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_20",
    "category": "ANIMALES",
    "word": "León rugiendo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_21",
    "category": "ANIMALES",
    "word": "Serpiente arrastrándose",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_22",
    "category": "ANIMALES",
    "word": "Rana saltando",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_23",
    "category": "ANIMALES",
    "word": "Conejo saltando",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_24",
    "category": "ANIMALES",
    "word": "Caballo galopando",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_25",
    "category": "ANIMALES",
    "word": "Vaca pastando",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_26",
    "category": "ANIMALES",
    "word": "Cerdo en el lodo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_27",
    "category": "ANIMALES",
    "word": "Oveja lanuda",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_28",
    "category": "ANIMALES",
    "word": "Gallina poniendo huevo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_29",
    "category": "ANIMALES",
    "word": "Pato nadando",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_30",
    "category": "ANIMALES",
    "word": "Pavo real abriendo su cola",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_31",
    "category": "ANIMALES",
    "word": "Loro repitiendo palabras",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_32",
    "category": "ANIMALES",
    "word": "Colibrí",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_33",
    "category": "ANIMALES",
    "word": "Búho nocturno",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_34",
    "category": "ANIMALES",
    "word": "Avestruz escondiendo la cabeza",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_35",
    "category": "ANIMALES",
    "word": "Cangrejo caminando de lado",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_36",
    "category": "ANIMALES",
    "word": "Ballena lanzando agua",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_37",
    "category": "ANIMALES",
    "word": "Foca aplaudiendo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_38",
    "category": "ANIMALES",
    "word": "Medusa flotando",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_39",
    "category": "ANIMALES",
    "word": "Estrella de mar",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_40",
    "category": "ANIMALES",
    "word": "Caballito de mar",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_41",
    "category": "ANIMALES",
    "word": "Araña tejiendo su tela",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_42",
    "category": "ANIMALES",
    "word": "Hormiga cargando una hoja",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_43",
    "category": "ANIMALES",
    "word": "Mariposa saliendo del capullo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_44",
    "category": "ANIMALES",
    "word": "Caracol",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_45",
    "category": "ANIMALES",
    "word": "Erizo enrollado",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_46",
    "category": "ANIMALES",
    "word": "Zorrillo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_47",
    "category": "ANIMALES",
    "word": "Ardilla comiendo nueces",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_48",
    "category": "ANIMALES",
    "word": "Castor construyendo represa",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_49",
    "category": "ANIMALES",
    "word": "Oso pescando salmón",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_50",
    "category": "ANIMALES",
    "word": "Lobo aullando a la luna",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_51",
    "category": "ANIMALES",
    "word": "Camello en el desierto",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_52",
    "category": "ANIMALES",
    "word": "Rinoceronte",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_53",
    "category": "ANIMALES",
    "word": "Hipopótamo bostezando",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_54",
    "category": "ANIMALES",
    "word": "Gorila golpeándose el pecho",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_55",
    "category": "ANIMALES",
    "word": "Koala abrazando un árbol",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_56",
    "category": "ANIMALES",
    "word": "Chigüire / Capibara",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_57",
    "category": "ANIMALES",
    "word": "Tucán",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_58",
    "category": "ANIMALES",
    "word": "Dinosaurio T-Rex",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_59",
    "category": "ANIMALES",
    "word": "Volcán en erupción",
    "kind": "ESCENA"
  },
  {
    "id": "ch_animales_60",
    "category": "ANIMALES",
    "word": "Arcoíris después de la lluvia",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_61",
    "category": "ANIMALES",
    "word": "Tormenta con truenos",
    "kind": "ESCENA"
  },
  {
    "id": "ch_animales_62",
    "category": "ANIMALES",
    "word": "Tornado",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_63",
    "category": "ANIMALES",
    "word": "Terremoto",
    "kind": "ESCENA"
  },
  {
    "id": "ch_animales_64",
    "category": "ANIMALES",
    "word": "Catarata gigante",
    "kind": "PALABRA"
  },
  {
    "id": "ch_animales_65",
    "category": "ANIMALES",
    "word": "Árbol creciendo desde semilla",
    "kind": "ESCENA"
  },
  {
    "id": "ch_comida_1",
    "category": "COMIDA",
    "word": "Pizza con queso derretido",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_2",
    "category": "COMIDA",
    "word": "Hamburguesa gigante",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_3",
    "category": "COMIDA",
    "word": "Comer espagueti largo",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_comida_4",
    "category": "COMIDA",
    "word": "Helado derritiéndose",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_5",
    "category": "COMIDA",
    "word": "Morder un limón ácido",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_comida_6",
    "category": "COMIDA",
    "word": "Comer algo muy picante",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_comida_7",
    "category": "COMIDA",
    "word": "Sushi con palillos chinos",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_8",
    "category": "COMIDA",
    "word": "Palomitas de maíz",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_9",
    "category": "COMIDA",
    "word": "Algodón de azúcar",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_10",
    "category": "COMIDA",
    "word": "Sandía con semillas",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_11",
    "category": "COMIDA",
    "word": "Taza de café hirviendo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_12",
    "category": "COMIDA",
    "word": "Batir huevos",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_comida_13",
    "category": "COMIDA",
    "word": "Amasar pan",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_comida_14",
    "category": "COMIDA",
    "word": "Asar carne en parrilla",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_comida_15",
    "category": "COMIDA",
    "word": "Tacos mexicanos",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_16",
    "category": "COMIDA",
    "word": "Perro caliente / Hot dog",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_17",
    "category": "COMIDA",
    "word": "Papas fritas crujientes",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_18",
    "category": "COMIDA",
    "word": "Pollo frito",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_19",
    "category": "COMIDA",
    "word": "Sopa muy caliente",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_20",
    "category": "COMIDA",
    "word": "Ensalada César",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_21",
    "category": "COMIDA",
    "word": "Torta de cumpleaños",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_22",
    "category": "COMIDA",
    "word": "Churros con chocolate",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_23",
    "category": "COMIDA",
    "word": "Donas glaseadas",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_24",
    "category": "COMIDA",
    "word": "Panqueques con miel",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_25",
    "category": "COMIDA",
    "word": "Huevo frito",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_26",
    "category": "COMIDA",
    "word": "Tostada con mantequilla",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_27",
    "category": "COMIDA",
    "word": "Cereal con leche",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_28",
    "category": "COMIDA",
    "word": "Chocolate caliente con malvaviscos",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_29",
    "category": "COMIDA",
    "word": "Limonada bien fría",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_30",
    "category": "COMIDA",
    "word": "Batido de fresa",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_31",
    "category": "COMIDA",
    "word": "Coco con pitillo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_32",
    "category": "COMIDA",
    "word": "Mango maduro jugoso",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_33",
    "category": "COMIDA",
    "word": "Piña con corona",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_34",
    "category": "COMIDA",
    "word": "Uvas",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_35",
    "category": "COMIDA",
    "word": "Manzana crujiente",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_36",
    "category": "COMIDA",
    "word": "Banana / Cambur",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_37",
    "category": "COMIDA",
    "word": "Aguacate / Palta",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_38",
    "category": "COMIDA",
    "word": "Maíz en mazorca",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_39",
    "category": "COMIDA",
    "word": "Brócoli",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_40",
    "category": "COMIDA",
    "word": "Zanahoria",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_41",
    "category": "COMIDA",
    "word": "Ajo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_42",
    "category": "COMIDA",
    "word": "Queso rallado",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_43",
    "category": "COMIDA",
    "word": "Lasaña al horno",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_44",
    "category": "COMIDA",
    "word": "Arroz chino",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_45",
    "category": "COMIDA",
    "word": "Paella de mariscos",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_46",
    "category": "COMIDA",
    "word": "Ceviche",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_47",
    "category": "COMIDA",
    "word": "Empanada recién frita",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_48",
    "category": "COMIDA",
    "word": "Chicle inflando bomba",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_comida_49",
    "category": "COMIDA",
    "word": "Chupeta / Paleta de caramelo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_50",
    "category": "COMIDA",
    "word": "Galletas con chispas de chocolate",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_51",
    "category": "COMIDA",
    "word": "Flan / Quesillo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_52",
    "category": "COMIDA",
    "word": "Gelatina temblorosa",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_53",
    "category": "COMIDA",
    "word": "Miel de abeja pegajosa",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_54",
    "category": "COMIDA",
    "word": "Salsa de tomate / Kétchup",
    "kind": "PALABRA"
  },
  {
    "id": "ch_comida_55",
    "category": "COMIDA",
    "word": "Salero tapado",
    "kind": "ESCENA"
  },
  {
    "id": "ch_comida_56",
    "category": "COMIDA",
    "word": "Freír sin salpicarse",
    "kind": "ESCENA"
  },
  {
    "id": "ch_comida_57",
    "category": "COMIDA",
    "word": "Probar la comida del caldero",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_comida_58",
    "category": "COMIDA",
    "word": "Hervir agua para pasta",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_comida_59",
    "category": "COMIDA",
    "word": "Abrir una lata de atún",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_comida_60",
    "category": "COMIDA",
    "word": "Cortar un pastel en porciones",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_comida_61",
    "category": "COMIDA",
    "word": "Brindar con copas",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_comida_62",
    "category": "COMIDA",
    "word": "Hacer un sándwich triple",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_comida_63",
    "category": "COMIDA",
    "word": "Comer alitas de pollo",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_comida_64",
    "category": "COMIDA",
    "word": "Masticar hielo",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_comida_65",
    "category": "COMIDA",
    "word": "Oler pan recién horneado",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_biblia_1",
    "category": "BIBLIA",
    "word": "David y Goliat",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_2",
    "category": "BIBLIA",
    "word": "El Arca de Noé",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_3",
    "category": "BIBLIA",
    "word": "Moisés abriendo el Mar Rojo",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_4",
    "category": "BIBLIA",
    "word": "Jonás y el gran pez",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_5",
    "category": "BIBLIA",
    "word": "Daniel en el foso de los leones",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_6",
    "category": "BIBLIA",
    "word": "Sansón derribando las columnas",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_7",
    "category": "BIBLIA",
    "word": "Jesús caminando sobre el agua",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_8",
    "category": "BIBLIA",
    "word": "Multiplicación de panes y peces",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_9",
    "category": "BIBLIA",
    "word": "Zaqueo subido al árbol",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_10",
    "category": "BIBLIA",
    "word": "El Buen Samaritano",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_11",
    "category": "BIBLIA",
    "word": "Los muros de Jericó cayendo",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_12",
    "category": "BIBLIA",
    "word": "Adán y Eva en el Edén",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_13",
    "category": "BIBLIA",
    "word": "La zarza ardiente",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_14",
    "category": "BIBLIA",
    "word": "Las tablas de los Diez Mandamientos",
    "kind": "PALABRA"
  },
  {
    "id": "ch_biblia_15",
    "category": "BIBLIA",
    "word": "La túnica de colores de José",
    "kind": "PALABRA"
  },
  {
    "id": "ch_biblia_16",
    "category": "BIBLIA",
    "word": "El becerro de oro",
    "kind": "PALABRA"
  },
  {
    "id": "ch_biblia_17",
    "category": "BIBLIA",
    "word": "La torre de Babel",
    "kind": "PALABRA"
  },
  {
    "id": "ch_biblia_18",
    "category": "BIBLIA",
    "word": "La paloma con rama de olivo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_biblia_19",
    "category": "BIBLIA",
    "word": "El nacimiento en el pesebre",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_20",
    "category": "BIBLIA",
    "word": "Los Reyes Magos siguiendo la estrella",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_21",
    "category": "BIBLIA",
    "word": "El bautismo en el río Jordán",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_22",
    "category": "BIBLIA",
    "word": "Las bodas de Caná",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_23",
    "category": "BIBLIA",
    "word": "Jesús calmando la tormenta",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_24",
    "category": "BIBLIA",
    "word": "Lázaro saliendo de la tumba",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_25",
    "category": "BIBLIA",
    "word": "La última cena",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_26",
    "category": "BIBLIA",
    "word": "Pedro negando a Jesús al cantar el gallo",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_27",
    "category": "BIBLIA",
    "word": "El lavado de pies",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_28",
    "category": "BIBLIA",
    "word": "La entrada triunfal en burro",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_29",
    "category": "BIBLIA",
    "word": "La resurrección y la piedra removida",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_30",
    "category": "BIBLIA",
    "word": "Pentecostés con lenguas de fuego",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_31",
    "category": "BIBLIA",
    "word": "La conversión de Pablo camino a Damasco",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_32",
    "category": "BIBLIA",
    "word": "Pablo y Silas cantando en la cárcel",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_33",
    "category": "BIBLIA",
    "word": "El hijo pródigo regresando a casa",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_34",
    "category": "BIBLIA",
    "word": "La oveja perdida",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_35",
    "category": "BIBLIA",
    "word": "El sembrador echando semillas",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_36",
    "category": "BIBLIA",
    "word": "La casa sobre la roca",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_37",
    "category": "BIBLIA",
    "word": "Elías y el carro de fuego",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_38",
    "category": "BIBLIA",
    "word": "Eliseo y el aceite de la viuda",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_39",
    "category": "BIBLIA",
    "word": "La reina Ester ante el rey",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_40",
    "category": "BIBLIA",
    "word": "Rut espigando en el campo",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_41",
    "category": "BIBLIA",
    "word": "Gedeón con antorchas y cántaros",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_42",
    "category": "BIBLIA",
    "word": "Josué deteniendo el sol",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_43",
    "category": "BIBLIA",
    "word": "Balaam y la burra que habló",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_44",
    "category": "BIBLIA",
    "word": "Salomón pidiendo sabiduría",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_45",
    "category": "BIBLIA",
    "word": "David tocando el arpa para Saúl",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_46",
    "category": "BIBLIA",
    "word": "Abraham contando las estrellas",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_47",
    "category": "BIBLIA",
    "word": "La escalera de Jacob",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_48",
    "category": "BIBLIA",
    "word": "Naamán sumergiéndose siete veces",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_49",
    "category": "BIBLIA",
    "word": "Los tres jóvenes en el horno de fuego",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_50",
    "category": "BIBLIA",
    "word": "La escritura en la pared",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_51",
    "category": "BIBLIA",
    "word": "Juan el Bautista en el desierto",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_biblia_52",
    "category": "BIBLIA",
    "word": "María Magdalena",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_biblia_53",
    "category": "BIBLIA",
    "word": "El apóstol Pedro pescando",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_54",
    "category": "BIBLIA",
    "word": "Tomás queriendo ver las marcas",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_55",
    "category": "BIBLIA",
    "word": "La armadura de Dios",
    "kind": "PALABRA"
  },
  {
    "id": "ch_biblia_56",
    "category": "BIBLIA",
    "word": "El fruto del Espíritu",
    "kind": "PALABRA"
  },
  {
    "id": "ch_biblia_57",
    "category": "BIBLIA",
    "word": "La gran comisión",
    "kind": "ESCENA"
  },
  {
    "id": "ch_biblia_58",
    "category": "BIBLIA",
    "word": "Leer la Biblia",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_biblia_59",
    "category": "BIBLIA",
    "word": "Orar de rodillas",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_biblia_60",
    "category": "BIBLIA",
    "word": "Levantar las manos en adoración",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_biblia_61",
    "category": "BIBLIA",
    "word": "Dar el diezmo / ofrenda",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_biblia_62",
    "category": "BIBLIA",
    "word": "Tocar el shofar / trompeta",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_biblia_63",
    "category": "BIBLIA",
    "word": "Ungir con aceite",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_biblia_64",
    "category": "BIBLIA",
    "word": "El buen pastor con su cayado",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_biblia_65",
    "category": "BIBLIA",
    "word": "Pesca milagrosa rompiendo redes",
    "kind": "ESCENA"
  },
  {
    "id": "ch_venezuela_1",
    "category": "VENEZUELA",
    "word": "Salto Ángel",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_2",
    "category": "VENEZUELA",
    "word": "Hacer arepas a mano",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_venezuela_3",
    "category": "VENEZUELA",
    "word": "Arepa Reina Pepiada",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_4",
    "category": "VENEZUELA",
    "word": "Comer hallaca en Navidad",
    "kind": "ESCENA"
  },
  {
    "id": "ch_venezuela_5",
    "category": "VENEZUELA",
    "word": "Tequeños en una fiesta",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_6",
    "category": "VENEZUELA",
    "word": "Cachapa con queso de mano",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_7",
    "category": "VENEZUELA",
    "word": "Pabellón criollo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_8",
    "category": "VENEZUELA",
    "word": "Tocar el cuatro venezolano",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_venezuela_9",
    "category": "VENEZUELA",
    "word": "Bailar joropo",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_venezuela_10",
    "category": "VENEZUELA",
    "word": "Bailar tambor en la playa",
    "kind": "ESCENA"
  },
  {
    "id": "ch_venezuela_11",
    "category": "VENEZUELA",
    "word": "Jugar metras",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_venezuela_12",
    "category": "VENEZUELA",
    "word": "Volar papagayo",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_venezuela_13",
    "category": "VENEZUELA",
    "word": "Bailar un trompo",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_venezuela_14",
    "category": "VENEZUELA",
    "word": "Jugar perinola",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_venezuela_15",
    "category": "VENEZUELA",
    "word": "Jugar chapita en la calle",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_venezuela_16",
    "category": "VENEZUELA",
    "word": "Comer cepillado / raspao",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_venezuela_17",
    "category": "VENEZUELA",
    "word": "Teleférico de Mérida",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_18",
    "category": "VENEZUELA",
    "word": "Subir al Ávila",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_venezuela_19",
    "category": "VENEZUELA",
    "word": "Puente sobre el Lago de Maracaibo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_20",
    "category": "VENEZUELA",
    "word": "Médanos de Coro",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_21",
    "category": "VENEZUELA",
    "word": "Isla de Margarita",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_22",
    "category": "VENEZUELA",
    "word": "Monte Roraima",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_23",
    "category": "VENEZUELA",
    "word": "Relámpago del Catatumbo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_24",
    "category": "VENEZUELA",
    "word": "Gaita zuliana en diciembre",
    "kind": "ESCENA"
  },
  {
    "id": "ch_venezuela_25",
    "category": "VENEZUELA",
    "word": "Tocar el furruco",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_venezuela_26",
    "category": "VENEZUELA",
    "word": "Patacón maracucho gigante",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_27",
    "category": "VENEZUELA",
    "word": "Pan de jamón navideño",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_28",
    "category": "VENEZUELA",
    "word": "Chicha venezolana con canela",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_29",
    "category": "VENEZUELA",
    "word": "Malta bien fría con empanada",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_30",
    "category": "VENEZUELA",
    "word": "Papelón con limón",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_31",
    "category": "VENEZUELA",
    "word": "Cocada en la playa",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_32",
    "category": "VENEZUELA",
    "word": "Golfeado con queso",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_33",
    "category": "VENEZUELA",
    "word": "Sancocho de domingo en el río",
    "kind": "ESCENA"
  },
  {
    "id": "ch_venezuela_34",
    "category": "VENEZUELA",
    "word": "Asado negro",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_35",
    "category": "VENEZUELA",
    "word": "Pastelitos andinos",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_36",
    "category": "VENEZUELA",
    "word": "Arepas pelúas",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_37",
    "category": "VENEZUELA",
    "word": "Salsa guasacaca",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_38",
    "category": "VENEZUELA",
    "word": "Parrilla llanera con yuca",
    "kind": "ESCENA"
  },
  {
    "id": "ch_venezuela_39",
    "category": "VENEZUELA",
    "word": "Cantar Alma Llanera",
    "kind": "ESCENA"
  },
  {
    "id": "ch_venezuela_40",
    "category": "VENEZUELA",
    "word": "Cantar Caballo Viejo",
    "kind": "ESCENA"
  },
  {
    "id": "ch_venezuela_41",
    "category": "VENEZUELA",
    "word": "Diablos Danzantes de Yare",
    "kind": "ESCENA"
  },
  {
    "id": "ch_venezuela_42",
    "category": "VENEZUELA",
    "word": "Orquídea venezolana",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_43",
    "category": "VENEZUELA",
    "word": "Turpial cantando",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_44",
    "category": "VENEZUELA",
    "word": "Araguaney amarillo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_45",
    "category": "VENEZUELA",
    "word": "Juego Caracas vs Magallanes",
    "kind": "ESCENA"
  },
  {
    "id": "ch_venezuela_46",
    "category": "VENEZUELA",
    "word": "La Vinotinto celebrando",
    "kind": "ESCENA"
  },
  {
    "id": "ch_venezuela_47",
    "category": "VENEZUELA",
    "word": "Yulimar Rojas saltando",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_venezuela_48",
    "category": "VENEZUELA",
    "word": "Miguel Cabrera bateando",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_venezuela_49",
    "category": "VENEZUELA",
    "word": "Simón Díaz cantando",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_venezuela_50",
    "category": "VENEZUELA",
    "word": "Dormir en un chinchorro",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_venezuela_51",
    "category": "VENEZUELA",
    "word": "Tomar café negrito en la mañana",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_venezuela_52",
    "category": "VENEZUELA",
    "word": "Pedir la ñapa en el mercado",
    "kind": "ESCENA"
  },
  {
    "id": "ch_venezuela_53",
    "category": "VENEZUELA",
    "word": "Hacer una vaca entre panas",
    "kind": "ESCENA"
  },
  {
    "id": "ch_venezuela_54",
    "category": "VENEZUELA",
    "word": "Echar un camarón en el sofá",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_venezuela_55",
    "category": "VENEZUELA",
    "word": "Estar pelando bola",
    "kind": "ESCENA"
  },
  {
    "id": "ch_venezuela_56",
    "category": "VENEZUELA",
    "word": "Hablar maracucho emocionado",
    "kind": "ESCENA"
  },
  {
    "id": "ch_venezuela_57",
    "category": "VENEZUELA",
    "word": "Jugar gurrufío",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_venezuela_58",
    "category": "VENEZUELA",
    "word": "Comer mango con sal y adobo",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_venezuela_59",
    "category": "VENEZUELA",
    "word": "Tostones con ensalada rallada",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_60",
    "category": "VENEZUELA",
    "word": "Tizana bien fría",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_61",
    "category": "VENEZUELA",
    "word": "Bienmesabe",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_62",
    "category": "VENEZUELA",
    "word": "Dulce de lechosa",
    "kind": "PALABRA"
  },
  {
    "id": "ch_venezuela_63",
    "category": "VENEZUELA",
    "word": "Tocar la charrasca",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_venezuela_64",
    "category": "VENEZUELA",
    "word": "Ir en por puesto / camionetica",
    "kind": "ESCENA"
  },
  {
    "id": "ch_venezuela_65",
    "category": "VENEZUELA",
    "word": "Poner música a todo volumen el domingo",
    "kind": "ESCENA"
  },
  {
    "id": "ch_objetos_1",
    "category": "OBJETOS",
    "word": "Licuadora",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_2",
    "category": "OBJETOS",
    "word": "Aspiradora",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_3",
    "category": "OBJETOS",
    "word": "Horno microondas",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_4",
    "category": "OBJETOS",
    "word": "Teléfono celular",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_5",
    "category": "OBJETOS",
    "word": "Reloj despertador",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_6",
    "category": "OBJETOS",
    "word": "Paraguas",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_7",
    "category": "OBJETOS",
    "word": "Cepillo de dientes",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_8",
    "category": "OBJETOS",
    "word": "Secador de pelo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_9",
    "category": "OBJETOS",
    "word": "Plancha de ropa",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_10",
    "category": "OBJETOS",
    "word": "Ventilador giratorio",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_11",
    "category": "OBJETOS",
    "word": "Control remoto sin pilas",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_12",
    "category": "OBJETOS",
    "word": "Silla mecedora",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_13",
    "category": "OBJETOS",
    "word": "Espejo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_14",
    "category": "OBJETOS",
    "word": "Linterna",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_15",
    "category": "OBJETOS",
    "word": "Cámara fotográfica",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_16",
    "category": "OBJETOS",
    "word": "Impresora atascada",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_17",
    "category": "OBJETOS",
    "word": "Cargador de celular",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_18",
    "category": "OBJETOS",
    "word": "Llave inglesa",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_19",
    "category": "OBJETOS",
    "word": "Tijeras",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_20",
    "category": "OBJETOS",
    "word": "Lavadora centrifugando",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_21",
    "category": "OBJETOS",
    "word": "Nevera / Refrigerador",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_22",
    "category": "OBJETOS",
    "word": "Tostadora saltando pan",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_23",
    "category": "OBJETOS",
    "word": "Cafetera",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_24",
    "category": "OBJETOS",
    "word": "Olla de presión silbando",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_25",
    "category": "OBJETOS",
    "word": "Sartén antiadherente",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_26",
    "category": "OBJETOS",
    "word": "Cuchara sopera",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_27",
    "category": "OBJETOS",
    "word": "Tenedor",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_28",
    "category": "OBJETOS",
    "word": "Sacacorchos",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_29",
    "category": "OBJETOS",
    "word": "Abrelatas",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_30",
    "category": "OBJETOS",
    "word": "Colador",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_31",
    "category": "OBJETOS",
    "word": "Escoba y recogedor",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_32",
    "category": "OBJETOS",
    "word": "Manguera de jardín",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_33",
    "category": "OBJETOS",
    "word": "Cortadora de césped",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_34",
    "category": "OBJETOS",
    "word": "Taladro eléctrico",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_35",
    "category": "OBJETOS",
    "word": "Serrucho",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_36",
    "category": "OBJETOS",
    "word": "Destornillador",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_37",
    "category": "OBJETOS",
    "word": "Cinta adhesiva / Teipe",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_38",
    "category": "OBJETOS",
    "word": "Grapadora",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_39",
    "category": "OBJETOS",
    "word": "Calculadora",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_40",
    "category": "OBJETOS",
    "word": "Computadora portátil",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_41",
    "category": "OBJETOS",
    "word": "Teclado y mouse",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_42",
    "category": "OBJETOS",
    "word": "Televisor pantalla gigante",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_43",
    "category": "OBJETOS",
    "word": "Consola de videojuegos",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_44",
    "category": "OBJETOS",
    "word": "Dron volando",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_45",
    "category": "OBJETOS",
    "word": "Gafas de realidad virtual",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_46",
    "category": "OBJETOS",
    "word": "Reloj inteligente",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_47",
    "category": "OBJETOS",
    "word": "Corneta / Parlante Bluetooth",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_48",
    "category": "OBJETOS",
    "word": "Almohada suave",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_49",
    "category": "OBJETOS",
    "word": "Cobija / Manta",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_50",
    "category": "OBJETOS",
    "word": "Colchón inflable",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_51",
    "category": "OBJETOS",
    "word": "Hamaca",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_52",
    "category": "OBJETOS",
    "word": "Lámpara de noche",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_53",
    "category": "OBJETOS",
    "word": "Vela encendida",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_54",
    "category": "OBJETOS",
    "word": "Candado con llave",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_55",
    "category": "OBJETOS",
    "word": "Maleta con ruedas",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_56",
    "category": "OBJETOS",
    "word": "Balanza / Peso de baño",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_57",
    "category": "OBJETOS",
    "word": "Termómetro",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_58",
    "category": "OBJETOS",
    "word": "Binoculares",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_59",
    "category": "OBJETOS",
    "word": "Telescopio",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_60",
    "category": "OBJETOS",
    "word": "Brújula",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_61",
    "category": "OBJETOS",
    "word": "Abanico de mano",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_62",
    "category": "OBJETOS",
    "word": "Alcancía de cochinito",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_63",
    "category": "OBJETOS",
    "word": "Peluche gigante",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_64",
    "category": "OBJETOS",
    "word": "Reloj de arena",
    "kind": "PALABRA"
  },
  {
    "id": "ch_objetos_65",
    "category": "OBJETOS",
    "word": "Extintor de incendios",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_1",
    "category": "LUGARES",
    "word": "Aeropuerto",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_2",
    "category": "LUGARES",
    "word": "Playa soleada",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_3",
    "category": "LUGARES",
    "word": "Hospital",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_4",
    "category": "LUGARES",
    "word": "Cine oscuro",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_5",
    "category": "LUGARES",
    "word": "Biblioteca en silencio",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_6",
    "category": "LUGARES",
    "word": "Montaña rusa",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_7",
    "category": "LUGARES",
    "word": "Supermercado",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_8",
    "category": "LUGARES",
    "word": "Gimnasio",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_9",
    "category": "LUGARES",
    "word": "Zoológico",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_10",
    "category": "LUGARES",
    "word": "Museo de arte",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_11",
    "category": "LUGARES",
    "word": "Peluquería",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_12",
    "category": "LUGARES",
    "word": "Ascensor lleno de gente",
    "kind": "ESCENA"
  },
  {
    "id": "ch_lugares_13",
    "category": "LUGARES",
    "word": "Campamento con fogata",
    "kind": "ESCENA"
  },
  {
    "id": "ch_lugares_14",
    "category": "LUGARES",
    "word": "Estación de metro",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_15",
    "category": "LUGARES",
    "word": "Restaurante elegante",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_16",
    "category": "LUGARES",
    "word": "Desierto con calor",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_17",
    "category": "LUGARES",
    "word": "Selva tropical",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_18",
    "category": "LUGARES",
    "word": "Parque de diversiones",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_19",
    "category": "LUGARES",
    "word": "Estadio de fútbol",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_20",
    "category": "LUGARES",
    "word": "Iglesia",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_21",
    "category": "LUGARES",
    "word": "Colegio / Salón de clases",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_22",
    "category": "LUGARES",
    "word": "Universidad",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_23",
    "category": "LUGARES",
    "word": "Oficina",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_24",
    "category": "LUGARES",
    "word": "Banco haciendo fila",
    "kind": "ESCENA"
  },
  {
    "id": "ch_lugares_25",
    "category": "LUGARES",
    "word": "Farmacia",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_26",
    "category": "LUGARES",
    "word": "Panadería",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_27",
    "category": "LUGARES",
    "word": "Heladería",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_28",
    "category": "LUGARES",
    "word": "Centro comercial",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_29",
    "category": "LUGARES",
    "word": "Estacionamiento subterráneo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_30",
    "category": "LUGARES",
    "word": "Estación de gasolina",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_31",
    "category": "LUGARES",
    "word": "Taller mecánico",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_32",
    "category": "LUGARES",
    "word": "Consultorio del dentista",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_33",
    "category": "LUGARES",
    "word": "Piscina olímpica",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_34",
    "category": "LUGARES",
    "word": "Parque acuático",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_35",
    "category": "LUGARES",
    "word": "Circo con carpa",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_36",
    "category": "LUGARES",
    "word": "Teatro",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_37",
    "category": "LUGARES",
    "word": "Acuario gigante",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_38",
    "category": "LUGARES",
    "word": "Granja con animales",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_39",
    "category": "LUGARES",
    "word": "Montaña nevada",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_40",
    "category": "LUGARES",
    "word": "Isla desierta",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_41",
    "category": "LUGARES",
    "word": "Castillo medieval",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_42",
    "category": "LUGARES",
    "word": "Pirámides de Egipto",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_43",
    "category": "LUGARES",
    "word": "Torre Eiffel en París",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_44",
    "category": "LUGARES",
    "word": "Estatua de la Libertad",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_45",
    "category": "LUGARES",
    "word": "Muralla China",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_46",
    "category": "LUGARES",
    "word": "Espacio exterior",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_47",
    "category": "LUGARES",
    "word": "Fondo del océano",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_48",
    "category": "LUGARES",
    "word": "Casa embrujada",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_49",
    "category": "LUGARES",
    "word": "Spa con masajes",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_50",
    "category": "LUGARES",
    "word": "Lavandería automática",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_51",
    "category": "LUGARES",
    "word": "Mercado de frutas",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_52",
    "category": "LUGARES",
    "word": "Puerto con cruceros",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_53",
    "category": "LUGARES",
    "word": "Estación de bomberos",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_54",
    "category": "LUGARES",
    "word": "Estudio de grabación",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_55",
    "category": "LUGARES",
    "word": "Sauna lleno de vapor",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_56",
    "category": "LUGARES",
    "word": "Cueva oscura con murciélagos",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_57",
    "category": "LUGARES",
    "word": "Puente colgante",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_58",
    "category": "LUGARES",
    "word": "Faro junto al mar",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_59",
    "category": "LUGARES",
    "word": "Mirador en la montaña",
    "kind": "PALABRA"
  },
  {
    "id": "ch_lugares_60",
    "category": "LUGARES",
    "word": "Sala de espera aburrida",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_1",
    "category": "SITUACIONES",
    "word": "Llegar tarde y entrar en puntillas",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_2",
    "category": "SITUACIONES",
    "word": "Buscar señal en el celular",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_3",
    "category": "SITUACIONES",
    "word": "Quedarse sin papel en el baño",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_4",
    "category": "SITUACIONES",
    "word": "Olvidar el nombre de alguien",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_5",
    "category": "SITUACIONES",
    "word": "Fingir que no viste a alguien",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_6",
    "category": "SITUACIONES",
    "word": "Quemarse la lengua con sopa",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_7",
    "category": "SITUACIONES",
    "word": "Perseguir el autobús que se va",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_8",
    "category": "SITUACIONES",
    "word": "Matar un mosquito invisible",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_9",
    "category": "SITUACIONES",
    "word": "Aguantar la risa en un lugar serio",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_10",
    "category": "SITUACIONES",
    "word": "Abrir un regalo que no te gustó",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_11",
    "category": "SITUACIONES",
    "word": "Quedarse sin batería en 1%",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_12",
    "category": "SITUACIONES",
    "word": "Chocar contra una puerta de vidrio",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_13",
    "category": "SITUACIONES",
    "word": "Tropezar y disimular que bailas",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_14",
    "category": "SITUACIONES",
    "word": "Entrar al cuarto y olvidar a qué ibas",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_15",
    "category": "SITUACIONES",
    "word": "Saludar a alguien que saludaba al de atrás",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_16",
    "category": "SITUACIONES",
    "word": "Se fue la luz de repente",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_17",
    "category": "SITUACIONES",
    "word": "Quedarse encerrado sin llaves",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_18",
    "category": "SITUACIONES",
    "word": "Darse un golpe en el dedo pequeño del pie",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_19",
    "category": "SITUACIONES",
    "word": "Bañarse cuando el agua sale helada",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_20",
    "category": "SITUACIONES",
    "word": "Intentar dormir con calor y zancudos",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_21",
    "category": "SITUACIONES",
    "word": "Comer en secreto a medianoche",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_22",
    "category": "SITUACIONES",
    "word": "Hacerse el dormido para no levantarse",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_23",
    "category": "SITUACIONES",
    "word": "Llegar al cajero y olvidar la clave",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_24",
    "category": "SITUACIONES",
    "word": "Ver una cucaracha voladora",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_25",
    "category": "SITUACIONES",
    "word": "Hablar con el micrófono silenciado",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_26",
    "category": "SITUACIONES",
    "word": "Mandar un mensaje al chat equivocado",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_27",
    "category": "SITUACIONES",
    "word": "Pisar un charco con zapatos nuevos",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_28",
    "category": "SITUACIONES",
    "word": "Caminar sobre arena ardiendo en la playa",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_29",
    "category": "SITUACIONES",
    "word": "Tener hipo en medio de un discurso",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_30",
    "category": "SITUACIONES",
    "word": "Aguantar un estornudo en silencio",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_31",
    "category": "SITUACIONES",
    "word": "Buscar los lentes puestos en la cabeza",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_32",
    "category": "SITUACIONES",
    "word": "Cargar todas las bolsas en un solo viaje",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_33",
    "category": "SITUACIONES",
    "word": "Abrir una bolsa de snacks sin hacer ruido",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_34",
    "category": "SITUACIONES",
    "word": "Darse cuenta de que llevas la camisa al revés",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_35",
    "category": "SITUACIONES",
    "word": "Probarse ropa que no te queda",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_36",
    "category": "SITUACIONES",
    "word": "Sacar una foto grupal cuando alguien parpadea",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_37",
    "category": "SITUACIONES",
    "word": "Intentar sacar el último poquito de salsa",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_38",
    "category": "SITUACIONES",
    "word": "Pintarse las uñas y que te pique la nariz",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_39",
    "category": "SITUACIONES",
    "word": "Armar un mueble y que sobren tornillos",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_40",
    "category": "SITUACIONES",
    "word": "Perderse siguiendo el GPS",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_41",
    "category": "SITUACIONES",
    "word": "Quedarse dormido en el transporte público",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_42",
    "category": "SITUACIONES",
    "word": "Escuchar un chisme sin que se note",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_43",
    "category": "SITUACIONES",
    "word": "Hacer fila y que cierren la caja al llegar",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_44",
    "category": "SITUACIONES",
    "word": "Tratar de atrapar un objeto que cae",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_45",
    "category": "SITUACIONES",
    "word": "Caminar rápido porque llueve sin paraguas",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_46",
    "category": "SITUACIONES",
    "word": "Entrar a una piscina muy fría poco a poco",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_47",
    "category": "SITUACIONES",
    "word": "Hacer dieta frente a una torta",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_48",
    "category": "SITUACIONES",
    "word": "Pelear con el viento para peinarse",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_49",
    "category": "SITUACIONES",
    "word": "Ver el precio y devolver el producto disimulando",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_50",
    "category": "SITUACIONES",
    "word": "Desenredar audífonos con mil nudos",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_51",
    "category": "SITUACIONES",
    "word": "Intentar matar una araña con una chancleta",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_52",
    "category": "SITUACIONES",
    "word": "Salir apurado con dos medias distintas",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_53",
    "category": "SITUACIONES",
    "word": "Bostezar y contagiar a todos",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_54",
    "category": "SITUACIONES",
    "word": "Aprender a manejar carro sincrónico",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_55",
    "category": "SITUACIONES",
    "word": "Soplar la comida pensando que está caliente y es helado",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_56",
    "category": "SITUACIONES",
    "word": "Recibir una llamada mientras tienes las manos ocupadas",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_57",
    "category": "SITUACIONES",
    "word": "Tomar un refresco y que te dé cosquilla en la nariz",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_58",
    "category": "SITUACIONES",
    "word": "Sentarse en una silla con una pata floja",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_59",
    "category": "SITUACIONES",
    "word": "Cantar solo en el carro y que te vean en el semáforo",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_60",
    "category": "SITUACIONES",
    "word": "Tratar de leer letras pequeñitas sin lentes",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_61",
    "category": "SITUACIONES",
    "word": "Dar un consejo y tropezar justo después",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_62",
    "category": "SITUACIONES",
    "word": "Sacarse una piedra del zapato saltando en un pie",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_63",
    "category": "SITUACIONES",
    "word": "Dormirse viendo una película",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_64",
    "category": "SITUACIONES",
    "word": "Intentar sacar un pelo invisible de la lengua",
    "kind": "ESCENA"
  },
  {
    "id": "ch_situaciones_65",
    "category": "SITUACIONES",
    "word": "Olvidar dónde estacionaste el carro",
    "kind": "ESCENA"
  },
  {
    "id": "ch_personajes_1",
    "category": "PERSONAJES",
    "word": "Superman volando",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_2",
    "category": "PERSONAJES",
    "word": "Pinocho creciendo su nariz",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_3",
    "category": "PERSONAJES",
    "word": "Cenicienta perdiendo el zapato",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_4",
    "category": "PERSONAJES",
    "word": "Pirata con pata de palo",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_5",
    "category": "PERSONAJES",
    "word": "Mago sacando un conejo",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_6",
    "category": "PERSONAJES",
    "word": "Detective con lupa",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_7",
    "category": "PERSONAJES",
    "word": "Ninja sigiloso",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_8",
    "category": "PERSONAJES",
    "word": "Robot sin batería",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_9",
    "category": "PERSONAJES",
    "word": "Caballero con armadura",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_10",
    "category": "PERSONAJES",
    "word": "Vaquero del oeste",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_11",
    "category": "PERSONAJES",
    "word": "Fantasma asustado",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_12",
    "category": "PERSONAJES",
    "word": "Simón Bolívar",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_13",
    "category": "PERSONAJES",
    "word": "Albert Einstein",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_14",
    "category": "PERSONAJES",
    "word": "Lionel Messi",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_15",
    "category": "PERSONAJES",
    "word": "Cristiano Ronaldo celebrando",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_16",
    "category": "PERSONAJES",
    "word": "Michael Jackson bailando",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_17",
    "category": "PERSONAJES",
    "word": "Santa Claus / San Nicolás",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_18",
    "category": "PERSONAJES",
    "word": "Caperucita Roja",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_19",
    "category": "PERSONAJES",
    "word": "Blancanieves y la manzana",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_20",
    "category": "PERSONAJES",
    "word": "Rapunzel lanzando su trenza",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_21",
    "category": "PERSONAJES",
    "word": "Peter Pan volando",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_22",
    "category": "PERSONAJES",
    "word": "Capitán Garfio",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_23",
    "category": "PERSONAJES",
    "word": "Robin Hood con arco",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_24",
    "category": "PERSONAJES",
    "word": "Don Quijote luchando con molinos",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_25",
    "category": "PERSONAJES",
    "word": "Sherlock Holmes",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_26",
    "category": "PERSONAJES",
    "word": "Momia caminando",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_27",
    "category": "PERSONAJES",
    "word": "Vampiro escondiéndose del sol",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_28",
    "category": "PERSONAJES",
    "word": "Zombi caminando lento",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_29",
    "category": "PERSONAJES",
    "word": "Extraterrestre saludando",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_30",
    "category": "PERSONAJES",
    "word": "Sirena nadando",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_31",
    "category": "PERSONAJES",
    "word": "Hada con varita mágica",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_32",
    "category": "PERSONAJES",
    "word": "Genio saliendo de la lámpara",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_33",
    "category": "PERSONAJES",
    "word": "Rey con corona y cetro",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_34",
    "category": "PERSONAJES",
    "word": "Reina saludando al pueblo",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_35",
    "category": "PERSONAJES",
    "word": "Princesa en la torre",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_36",
    "category": "PERSONAJES",
    "word": "Espía secreto",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_37",
    "category": "PERSONAJES",
    "word": "Superhéroe poniéndose la capa",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_38",
    "category": "PERSONAJES",
    "word": "Mujer Maravilla",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_39",
    "category": "PERSONAJES",
    "word": "Iron Man",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_40",
    "category": "PERSONAJES",
    "word": "Hulk enojado",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_41",
    "category": "PERSONAJES",
    "word": "Thor con su martillo",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_42",
    "category": "PERSONAJES",
    "word": "Capitán América con escudo",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_43",
    "category": "PERSONAJES",
    "word": "Mickey Mouse",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_44",
    "category": "PERSONAJES",
    "word": "Pato Donald enojado",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_45",
    "category": "PERSONAJES",
    "word": "Winnie Pooh comiendo miel",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_46",
    "category": "PERSONAJES",
    "word": "Pikachu lanzando rayo",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_47",
    "category": "PERSONAJES",
    "word": "Garfield perezoso",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_48",
    "category": "PERSONAJES",
    "word": "Popeye comiendo espinaca",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_49",
    "category": "PERSONAJES",
    "word": "La Pantera Rosa",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_50",
    "category": "PERSONAJES",
    "word": "Cantinflas hablando",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_51",
    "category": "PERSONAJES",
    "word": "Leonardo da Vinci pintando",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_52",
    "category": "PERSONAJES",
    "word": "Cristóbal Colón descubriendo tierra",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_53",
    "category": "PERSONAJES",
    "word": "Napoleón Bonaparte",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_54",
    "category": "PERSONAJES",
    "word": "Cleopatra",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_55",
    "category": "PERSONAJES",
    "word": "Gladiador romano",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_56",
    "category": "PERSONAJES",
    "word": "Vikingo en su barco",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_57",
    "category": "PERSONAJES",
    "word": "Samurái con espada",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_58",
    "category": "PERSONAJES",
    "word": "Mimo atrapado en caja invisible",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_59",
    "category": "PERSONAJES",
    "word": "Estatua viviente en la plaza",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_personajes_60",
    "category": "PERSONAJES",
    "word": "Bebé aprendiendo a caminar",
    "kind": "PERSONAJE"
  },
  {
    "id": "ch_transportes_1",
    "category": "TRANSPORTES",
    "word": "Bicicleta",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_2",
    "category": "TRANSPORTES",
    "word": "Motocicleta acelerando",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_3",
    "category": "TRANSPORTES",
    "word": "Avión despegando",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_4",
    "category": "TRANSPORTES",
    "word": "Helicóptero",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_5",
    "category": "TRANSPORTES",
    "word": "Submarino",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_6",
    "category": "TRANSPORTES",
    "word": "Barco pirata",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_7",
    "category": "TRANSPORTES",
    "word": "Patineta / Skateboard",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_8",
    "category": "TRANSPORTES",
    "word": "Patines en línea",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_9",
    "category": "TRANSPORTES",
    "word": "Tren bala",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_10",
    "category": "TRANSPORTES",
    "word": "Camión de bomberos",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_11",
    "category": "TRANSPORTES",
    "word": "Ambulancia con sirena",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_12",
    "category": "TRANSPORTES",
    "word": "Tractor de granja",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_13",
    "category": "TRANSPORTES",
    "word": "Globo aerostático",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_14",
    "category": "TRANSPORTES",
    "word": "Cohete espacial despegando",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_15",
    "category": "TRANSPORTES",
    "word": "Moto de agua / Jet ski",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_16",
    "category": "TRANSPORTES",
    "word": "Carruaje de caballos",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_17",
    "category": "TRANSPORTES",
    "word": "Monopatín eléctrico",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_18",
    "category": "TRANSPORTES",
    "word": "Autobús lleno",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_19",
    "category": "TRANSPORTES",
    "word": "Patrulla de policía",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_20",
    "category": "TRANSPORTES",
    "word": "Taxi amarillo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_21",
    "category": "TRANSPORTES",
    "word": "Limusina larga",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_22",
    "category": "TRANSPORTES",
    "word": "Carro convertible",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_23",
    "category": "TRANSPORTES",
    "word": "Camión de basura",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_24",
    "category": "TRANSPORTES",
    "word": "Grúa remolcando un carro",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_25",
    "category": "TRANSPORTES",
    "word": "Excavadora",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_26",
    "category": "TRANSPORTES",
    "word": "Camioneta 4x4 en barro",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_27",
    "category": "TRANSPORTES",
    "word": "Triciclo de niño",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_28",
    "category": "TRANSPORTES",
    "word": "Monociclo de circo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_29",
    "category": "TRANSPORTES",
    "word": "Velero con viento",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_30",
    "category": "TRANSPORTES",
    "word": "Crucero gigante",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_31",
    "category": "TRANSPORTES",
    "word": "Lancha rápida",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_32",
    "category": "TRANSPORTES",
    "word": "Kayak",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_33",
    "category": "TRANSPORTES",
    "word": "Balsa salvavidas",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_34",
    "category": "TRANSPORTES",
    "word": "Góndola de Venecia",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_35",
    "category": "TRANSPORTES",
    "word": "Metro subterráneo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_36",
    "category": "TRANSPORTES",
    "word": "Tranvía",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_37",
    "category": "TRANSPORTES",
    "word": "Locomotora de vapor",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_38",
    "category": "TRANSPORTES",
    "word": "Trineo de nieve con perros",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_39",
    "category": "TRANSPORTES",
    "word": "Moto de nieve",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_40",
    "category": "TRANSPORTES",
    "word": "Parapente",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_41",
    "category": "TRANSPORTES",
    "word": "Ala delta",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_42",
    "category": "TRANSPORTES",
    "word": "Dirigible / Zeppelin",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_43",
    "category": "TRANSPORTES",
    "word": "Platillo volador / OVNI",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_44",
    "category": "TRANSPORTES",
    "word": "Carrito de supermercado",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_45",
    "category": "TRANSPORTES",
    "word": "Carretilla de construcción",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_46",
    "category": "TRANSPORTES",
    "word": "Silla de ruedas",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_47",
    "category": "TRANSPORTES",
    "word": "Coche de bebé",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_48",
    "category": "TRANSPORTES",
    "word": "Carrito de golf",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_49",
    "category": "TRANSPORTES",
    "word": "Carritos chocones",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_50",
    "category": "TRANSPORTES",
    "word": "Avioneta fumigadora",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_51",
    "category": "TRANSPORTES",
    "word": "Buque portacontenedores",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_52",
    "category": "TRANSPORTES",
    "word": "Ferry cruzando el mar",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_53",
    "category": "TRANSPORTES",
    "word": "Camión de helados",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_54",
    "category": "TRANSPORTES",
    "word": "Carro de carreras",
    "kind": "PALABRA"
  },
  {
    "id": "ch_transportes_55",
    "category": "TRANSPORTES",
    "word": "Alfombra mágica voladora",
    "kind": "PALABRA"
  },
  {
    "id": "ch_fiestas_1",
    "category": "FIESTAS",
    "word": "Romper una piñata con ojos vendados",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_2",
    "category": "FIESTAS",
    "word": "Boda lanzando el ramo",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_3",
    "category": "FIESTAS",
    "word": "Graduación lanzando el birrete",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_4",
    "category": "FIESTAS",
    "word": "Examen sorpresa en clase",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_5",
    "category": "FIESTAS",
    "word": "Reunión por videollamada",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_6",
    "category": "FIESTAS",
    "word": "Mudanza cargando muebles",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_7",
    "category": "FIESTAS",
    "word": "Intercambio de amigo secreto",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_8",
    "category": "FIESTAS",
    "word": "Foto familiar todos sonriendo",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_9",
    "category": "FIESTAS",
    "word": "Picnic en el parque",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_10",
    "category": "FIESTAS",
    "word": "Noche de juegos de mesa",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_11",
    "category": "FIESTAS",
    "word": "Cena de Navidad",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_12",
    "category": "FIESTAS",
    "word": "Fuegos artificiales de Año Nuevo",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_13",
    "category": "FIESTAS",
    "word": "Armar el árbol de Navidad",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_fiestas_14",
    "category": "FIESTAS",
    "word": "Desfile de Carnaval",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_15",
    "category": "FIESTAS",
    "word": "Búsqueda de huevos de Pascua",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_16",
    "category": "FIESTAS",
    "word": "Fiesta sorpresa gritando ¡Sorpresa!",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_17",
    "category": "FIESTAS",
    "word": "Baby shower",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_18",
    "category": "FIESTAS",
    "word": "Quince años bailando el vals",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_19",
    "category": "FIESTAS",
    "word": "Campamento juvenil con guitarras",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_20",
    "category": "FIESTAS",
    "word": "Retiro espiritual en la montaña",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_21",
    "category": "FIESTAS",
    "word": "Día de la Madre con flores",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_22",
    "category": "FIESTAS",
    "word": "Día del Padre con parrilla",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_23",
    "category": "FIESTAS",
    "word": "Primer día de clases",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_24",
    "category": "FIESTAS",
    "word": "Recreo en el colegio",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_25",
    "category": "FIESTAS",
    "word": "Exposición oral nervioso",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_26",
    "category": "FIESTAS",
    "word": "Copiar en un examen y que te descubran",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_27",
    "category": "FIESTAS",
    "word": "Hacer tarea a última hora",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_28",
    "category": "FIESTAS",
    "word": "Ir de compras en rebajas",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_29",
    "category": "FIESTAS",
    "word": "Pagar la cuenta entre amigos",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_30",
    "category": "FIESTAS",
    "word": "Despedida en el aeropuerto",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_31",
    "category": "FIESTAS",
    "word": "Reencuentro después de años",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_32",
    "category": "FIESTAS",
    "word": "Hacer una fogata con malvaviscos",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_33",
    "category": "FIESTAS",
    "word": "Ver las estrellas acostado",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_34",
    "category": "FIESTAS",
    "word": "Pedir un deseo a una estrella fugaz",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_35",
    "category": "FIESTAS",
    "word": "Tocar el timbre y salir corriendo",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_36",
    "category": "FIESTAS",
    "word": "Jugar a la silla musical",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_37",
    "category": "FIESTAS",
    "word": "Jugar a las estatuas",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_38",
    "category": "FIESTAS",
    "word": "Pelea de almohadas",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_39",
    "category": "FIESTAS",
    "word": "Guerra de globos de agua",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_40",
    "category": "FIESTAS",
    "word": "Hacer un castillo de arena",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_fiestas_41",
    "category": "FIESTAS",
    "word": "Enterrar a un amigo en la arena",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_42",
    "category": "FIESTAS",
    "word": "Ver un partido en familia gritando",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_43",
    "category": "FIESTAS",
    "word": "Limpieza general de sábado",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_44",
    "category": "FIESTAS",
    "word": "Almuerzo de domingo con la abuela",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_45",
    "category": "FIESTAS",
    "word": "Cocinar en familia",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_46",
    "category": "FIESTAS",
    "word": "Ir al cine en grupo",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_47",
    "category": "FIESTAS",
    "word": "Pasar la noche en vela estudiando",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_48",
    "category": "FIESTAS",
    "word": "Ganar la lotería",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_49",
    "category": "FIESTAS",
    "word": "Pedir matrimonio de rodillas",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_50",
    "category": "FIESTAS",
    "word": "Cortar la cinta de inauguración",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_51",
    "category": "FIESTAS",
    "word": "Aplauso de pie al final de una obra",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_52",
    "category": "FIESTAS",
    "word": "Cuenta regresiva de Año Nuevo",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_53",
    "category": "FIESTAS",
    "word": "Jugar bingo y gritar ¡BINGO!",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_54",
    "category": "FIESTAS",
    "word": "Cantar villancicos en grupo",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_55",
    "category": "FIESTAS",
    "word": "Tomarse foto con la torta",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_56",
    "category": "FIESTAS",
    "word": "Lanzar confeti al aire",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_fiestas_57",
    "category": "FIESTAS",
    "word": "Jugar al teléfono descompuesto",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_58",
    "category": "FIESTAS",
    "word": "Escribir una carta de amor",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_fiestas_59",
    "category": "FIESTAS",
    "word": "Hacer una parrillada en el patio",
    "kind": "ESCENA"
  },
  {
    "id": "ch_fiestas_60",
    "category": "FIESTAS",
    "word": "Celebrar una victoria en equipo",
    "kind": "ESCENA"
  },
  {
    "id": "ch_emociones_1",
    "category": "EMOCIONES",
    "word": "Sorpresa total",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_2",
    "category": "EMOCIONES",
    "word": "Vergüenza / Pena",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_3",
    "category": "EMOCIONES",
    "word": "Ataque de risa",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_emociones_4",
    "category": "EMOCIONES",
    "word": "Bostezar con mucho sueño",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_emociones_5",
    "category": "EMOCIONES",
    "word": "Temblar de frío",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_emociones_6",
    "category": "EMOCIONES",
    "word": "Calor insoportable",
    "kind": "ESCENA"
  },
  {
    "id": "ch_emociones_7",
    "category": "EMOCIONES",
    "word": "Susto repentino",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_8",
    "category": "EMOCIONES",
    "word": "Hipo incontrolable",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_emociones_9",
    "category": "EMOCIONES",
    "word": "Estornudo gigante",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_emociones_10",
    "category": "EMOCIONES",
    "word": "Alegría saltando",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_11",
    "category": "EMOCIONES",
    "word": "Tristeza llorando",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_12",
    "category": "EMOCIONES",
    "word": "Enojo echando humo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_13",
    "category": "EMOCIONES",
    "word": "Aburrimiento extremo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_14",
    "category": "EMOCIONES",
    "word": "Nerviosismo comiéndose las uñas",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_emociones_15",
    "category": "EMOCIONES",
    "word": "Confusión rascándose la cabeza",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_emociones_16",
    "category": "EMOCIONES",
    "word": "Enamorado suspirando",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_emociones_17",
    "category": "EMOCIONES",
    "word": "Orgullo caminando elegante",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_emociones_18",
    "category": "EMOCIONES",
    "word": "Alivio secándose el sudor",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_emociones_19",
    "category": "EMOCIONES",
    "word": "Cansancio agotado",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_20",
    "category": "EMOCIONES",
    "word": "Curiosidad espiando",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_emociones_21",
    "category": "EMOCIONES",
    "word": "Asco haciendo mueca",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_emociones_22",
    "category": "EMOCIONES",
    "word": "Dolor de muela",
    "kind": "ESCENA"
  },
  {
    "id": "ch_emociones_23",
    "category": "EMOCIONES",
    "word": "Dolor de barriga",
    "kind": "ESCENA"
  },
  {
    "id": "ch_emociones_24",
    "category": "EMOCIONES",
    "word": "Dolor de cabeza",
    "kind": "ESCENA"
  },
  {
    "id": "ch_emociones_25",
    "category": "EMOCIONES",
    "word": "Mareo dando vueltas",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_emociones_26",
    "category": "EMOCIONES",
    "word": "Cosquillas en los pies",
    "kind": "ESCENA"
  },
  {
    "id": "ch_emociones_27",
    "category": "EMOCIONES",
    "word": "Calambre en la pierna",
    "kind": "ESCENA"
  },
  {
    "id": "ch_emociones_28",
    "category": "EMOCIONES",
    "word": "Picazón en la espalda",
    "kind": "ESCENA"
  },
  {
    "id": "ch_emociones_29",
    "category": "EMOCIONES",
    "word": "Corbata muy apretada",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_30",
    "category": "EMOCIONES",
    "word": "Tacones muy altos",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_31",
    "category": "EMOCIONES",
    "word": "Lentes de sol",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_32",
    "category": "EMOCIONES",
    "word": "Sombrero vaquero",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_33",
    "category": "EMOCIONES",
    "word": "Guantes de boxeo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_34",
    "category": "EMOCIONES",
    "word": "Mochila pesadísima",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_35",
    "category": "EMOCIONES",
    "word": "Bufanda en invierno",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_36",
    "category": "EMOCIONES",
    "word": "Abrigo gigante",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_37",
    "category": "EMOCIONES",
    "word": "Botas de lluvia",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_38",
    "category": "EMOCIONES",
    "word": "Chancletas / Sandalias",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_39",
    "category": "EMOCIONES",
    "word": "Traje de baño y flotador",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_40",
    "category": "EMOCIONES",
    "word": "Pijama cómoda",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_41",
    "category": "EMOCIONES",
    "word": "Delantal de cocina",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_42",
    "category": "EMOCIONES",
    "word": "Casco de moto",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_43",
    "category": "EMOCIONES",
    "word": "Corona de reina",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_44",
    "category": "EMOCIONES",
    "word": "Bigote largo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_45",
    "category": "EMOCIONES",
    "word": "Barba de abuelo",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_46",
    "category": "EMOCIONES",
    "word": "Trenzas largas",
    "kind": "PALABRA"
  },
  {
    "id": "ch_emociones_47",
    "category": "EMOCIONES",
    "word": "Pestañear coquetamente",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_emociones_48",
    "category": "EMOCIONES",
    "word": "Guiñar un ojo",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_emociones_49",
    "category": "EMOCIONES",
    "word": "Cruzar los brazos indignado",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_emociones_50",
    "category": "EMOCIONES",
    "word": "Encogerse de hombros",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_emociones_51",
    "category": "EMOCIONES",
    "word": "Chocar los cinco",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_emociones_52",
    "category": "EMOCIONES",
    "word": "Dar un abrazo de oso",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_emociones_53",
    "category": "EMOCIONES",
    "word": "Aplaudir emocionado",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_emociones_54",
    "category": "EMOCIONES",
    "word": "Poner cara de póker",
    "kind": "ACCIÓN"
  },
  {
    "id": "ch_emociones_55",
    "category": "EMOCIONES",
    "word": "Sentirse súper valiente",
    "kind": "PALABRA"
  }
];
