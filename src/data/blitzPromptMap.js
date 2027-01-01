// WISE SHEEP - Mapa Semántico Completo para los 330 Retos de ⚡ ¡Basta Relámpago!
// Conecta cada promptId (wb_c01..wb_c130, wb_b01..wb_b100, wb_l01..wb_l100) con sus bancos de conocimiento
// y términos específicos adicionales para detectar con precisión respuestas válidas vs sospechosas.

export const BLITZ_PROMPT_MAP = {
  // =========================================================================
  // CLÁSICO FIESTA (wb_c01 – wb_c130)
  // =========================================================================
  wb_c01: { banks: ['SUMMER_BEACH_ITEMS', 'CLOTHING_ACCESSORIES', 'DRINKS', 'FRUITS', 'CANDIES_SNACKS'] }, // Algo que llevas a la playa
  wb_c02: { banks: ['KITCHEN_ITEMS', 'COOKING_INGREDIENTS', 'FOODS_GENERAL', 'FRUITS', 'VEGETABLES', 'DRINKS'] }, // Algo que encuentras en una cocina
  wb_c03: { banks: ['ANIMALS_CREEPY', 'ANIMALS_WILD', 'ANIMALS_SEA', 'ANIMALS_FLYING'] }, // Un animal que nadie querría tener en su cama
  wb_c04: { banks: ['FOODS_GENERAL', 'DESSERTS_SWEETS', 'CANDIES_SNACKS', 'BAKERY', 'LATINO_FOODS_ALL', 'FRUITS'] }, // Algo delicioso para comer en una fiesta
  wb_c05: { banks: ['SCHOOL_OFFICE_ITEMS', 'PHYSICAL_SMALL_POCKET', 'TECH_ELECTRIC_ITEMS', 'TRAVEL_CAMPING_ITEMS'] }, // Algo que siempre está dentro de una mochila
  wb_c06: {
    banks: ['GENERAL_ACTIVITIES_CONCEPTS'],
    extra: [
      'accidente', 'alarma', 'alerta', 'ansiedad', 'apuro', 'apurado', 'apurarse', 'atascado',
      'atasco', 'atrasado', 'atrasar', 'atraso', 'autobus', 'auto', 'bus', 'cafecito', 'calle',
      'cansancio', 'carrera', 'carro', 'castigo', 'cita', 'cola', 'congestion', 'correr', 'corriendo',
      'culpa', 'demora', 'demorado', 'desayuno', 'descuido', 'despertador', 'despiste', 'dia',
      'disculpa', 'dormido', 'dormir', 'ducha', 'embotellamiento', 'enojo', 'espera', 'estres',
      'excusa', 'falta', 'fila', 'freno', 'hora', 'horario', 'impuntual', 'impuntualidad', 'jefe',
      'lento', 'llamada', 'llaves', 'llegar', 'lluvia', 'luz roja', 'madrugada', 'mañana', 'mensaje',
      'metro', 'micro', 'minuto', 'minutos', 'multa', 'nervios', 'olvido', 'parada', 'pena',
      'perdon', 'pereza', 'plan', 'preocupacion', 'prisa', 'profesor', 'puntual', 'puntualidad',
      'rapido', 'regaño', 'reloj', 'retrasado', 'retraso', 'reunion', 'rojo', 'ropa', 'ruta',
      'salida', 'semaforo', 'siesta', 'sueño', 'taco', 'tapon', 'tardanza', 'tarde', 'taxi',
      'tiempo', 'trabajo', 'trafico', 'trancon', 'transporte', 'tren', 'urgencia', 'verguenza', 'zapatos'
    ]
  }, // Una palabra relacionada con llegar tarde
  wb_c07: { banks: ['PHYSICAL_COLD', 'DRINKS', 'DESSERTS_SWEETS'] }, // Algo que siempre está frío
  wb_c08: { banks: ['PHYSICAL_HOT', 'DRINKS', 'FOODS_GENERAL', 'WINTER_ITEMS'] }, // Algo caliente o que da calor
  wb_c09: { banks: ['PHYSICAL_ROUND', 'FRUITS'] }, // Un objeto o alimento que sea redondo
  wb_c10: { banks: ['TRAVEL_CAMPING_ITEMS', 'CLOTHING_ACCESSORIES', 'BATHROOM_ITEMS', 'TECH_ELECTRIC_ITEMS'] }, // Algo que metes en la maleta de viaje
  wb_c11: { banks: ['PARTY_BIRTHDAY_WEDDING', 'CLOTHING_ACCESSORIES', 'TECH_ELECTRIC_ITEMS', 'GAMES_TOYS_HOBBIES', 'CANDIES_SNACKS', 'DESSERTS_SWEETS', 'EXPENSIVE_VALUABLE', 'FLOWERS_TREES_PLANTS'] }, // Un buen regalo de cumpleaños
  wb_c12: { banks: ['SCHOOL_OFFICE_ITEMS', 'SCHOOL_SUBJECTS'] }, // Algo que ves en un salón de clases
  wb_c13: { banks: ['RAIN_ITEMS', 'WINTER_ITEMS', 'WEATHER_NATURE'] }, // Algo que usas o haces un día de lluvia
  wb_c14: { banks: ['FRUITS', 'VEGETABLES', 'FOODS_GENERAL', 'DRINKS', 'COOKING_INGREDIENTS', 'CANDIES_SNACKS', 'DESSERTS_SWEETS', 'BAKERY', 'CLEANING_ITEMS', 'BATHROOM_ITEMS'] }, // Algo que compras en el supermercado
  wb_c15: { banks: ['MUSIC_INSTRUMENTS_GENRES'] }, // Un instrumento musical o género de música
  wb_c16: { banks: ['TRANSPORT_CAR_PARTS'] }, // Un medio de transporte o parte de un auto
  wb_c17: { banks: ['CLOTHING_ACCESSORIES'] }, // Una prenda de vestir o accesorio
  wb_c18: { banks: ['WEATHER_NATURE', 'FLOWERS_TREES_PLANTS', 'ANIMALS_WILD', 'ANIMALS_FLYING', 'ANIMALS_PETS_FARM'], extra: ['banca', 'banco', 'basurero', 'bicicleta', 'cabaña', 'camino', 'cancha', 'columpio', 'estatua', 'fuente', 'gente', 'hamaca', 'juegos', 'letrero', 'niños', 'paseo', 'pelota', 'perro', 'picnic', 'puente', 'resbalin', 'sendero', 'sombra', 'tobogán', 'tobogan', 'tronco'] }, // Algo que ves en un parque o bosque
  wb_c19: { banks: ['MOVIES_SERIES_CARTOONS', 'SUPERHEROES_FANTASY'] }, // Una película, serie o personaje animado
  wb_c20: { banks: ['SPORTS_ACTIVITIES'] }, // Un deporte o actividad física
  wb_c21: { banks: ['PROFESSIONS'] }, // Una profesión u oficio
  wb_c22: { banks: ['COUNTRIES_CITIES_WORLD', 'LATINO_COUNTRIES', 'VZLA_STATES_CITIES', 'CHILE_CITIES_REGIONS', 'LATINO_CITIES_PLACES'] }, // Un país, capital o ciudad famosa
  wb_c23: { banks: ['FRUITS', 'VEGETABLES', 'DESSERTS_SWEETS'] }, // Una fruta, verdura o postre
  wb_c24: { banks: ['TECH_ELECTRIC_ITEMS'] }, // Algo tecnológico o que usa electricidad
  wb_c25: { banks: ['BEDROOM_ITEMS', 'CLOTHING_ACCESSORIES', 'TECH_ELECTRIC_ITEMS'] }, // Algo que tienes en tu dormitorio
  wb_c26: { banks: ['ANIMALS_FLYING'] }, // Un insecto, ave o criatura que vuela
  wb_c27: { banks: ['ANIMALS_SEA'] }, // Algo que vive o está en el mar
  wb_c28: { banks: ['SCHOOL_SUBJECTS'] }, // Un tema escolar o materia de estudio
  wb_c29: { banks: ['COLORS_SHAPES_ART'] }, // Un color, forma o material de arte
  wb_c30: { banks: ['DRINKS', 'LATINO_DRINKS_COFFEES_HERBS'] }, // Una bebida fría o caliente
  wb_c31: { banks: ['POSITIVE_ADJECTIVES', 'BIBLE_VALUES_VIRTUES'] }, // Un adjetivo positivo para describir a un amigo
  wb_c32: { banks: ['TRAVEL_CAMPING_ITEMS', 'TOOLS_HARDWARE'] }, // Algo indispensable para ir de campamento
  wb_c33: { banks: ['TOOLS_HARDWARE', 'MATERIALS_METALS_STONES'] }, // Una herramienta o cosa de ferretería
  wb_c34: { banks: ['PARTY_BIRTHDAY_WEDDING', 'LATINO_TRADITIONS_FESTIVALS', 'FOODS_GENERAL', 'DRINKS', 'DESSERTS_SWEETS'] }, // Algo que nunca falta en una celebración
  wb_c35: { banks: ['SPACE_ASTRONOMY', 'BEDROOM_ITEMS', 'GENERAL_ACTIVITIES_CONCEPTS'], extra: ['buho', 'cena', 'cenar', 'cielo', 'concierto', 'descansar', 'dormir', 'estrella', 'estrellas', 'farol', 'fiesta', 'foco', 'frio', 'gato', 'grillo', 'lampara', 'lechuza', 'leer', 'linterna', 'luciernaga', 'luna', 'luz', 'madrugada', 'manta', 'meditar', 'murcielago', 'musica', 'noche', 'nube', 'orar', 'oscuridad', 'pelicula', 'pesadilla', 'pijama', 'polilla', 'relajarse', 'reloj', 'roncar', 'sabana', 'sereno', 'serie', 'silencio', 'sombra', 'soñar', 'sueño', 'te', 'television', 'vela', 'velada', 'vigilia'] }, // Algo que haces o ves de noche
  wb_c36: { banks: ['GENERAL_ACTIVITIES_CONCEPTS', 'BATHROOM_ITEMS', 'DRINKS', 'BAKERY'], extra: ['agua', 'alarma', 'alegria', 'amanecer', 'arepa', 'avena', 'bañarse', 'baño', 'bostezar', 'cafe', 'cama', 'caminar', 'cepillarse', 'cereal', 'colegio', 'correr', 'desayunar', 'desayuno', 'despertador', 'despertar', 'despertarse', 'devocional', 'ducha', 'ducharse', 'ejercicio', 'empanada', 'escuela', 'estirarse', 'estudiar', 'fruta', 'gallo', 'huevo', 'jabon', 'jugo', 'lavarse', 'leche', 'leer', 'levantarse', 'luz', 'madrugar', 'mañana', 'mate', 'noticias', 'oficina', 'orar', 'pajaro', 'pan', 'peinarse', 'perro', 'radio', 'reloj', 'rocio', 'ropa', 'rutina', 'salir', 'sol', 'te', 'tender', 'tostada', 'trabajar', 'trabajo', 'uniforme', 'vestirse', 'yogur'] }, // Algo que haces por la mañana
  wb_c37: { banks: ['BATHROOM_ITEMS', 'CLEANING_ITEMS'] }, // Algo que hay en el baño
  wb_c38: { banks: ['PHYSICAL_SMALL_POCKET'] }, // Algo pequeño que cabe en tu bolsillo
  wb_c39: { banks: ['PHYSICAL_GIANT_HEAVY'] }, // Algo gigante o muy pesado
  wb_c40: { banks: ['PHYSICAL_FAST'] }, // Algo muy rápido
  wb_c41: { banks: ['PHYSICAL_SLOW'] }, // Algo lento o muy tranquilo
  wb_c42: { banks: ['GENERAL_ACTIVITIES_CONCEPTS', 'SPORTS_ACTIVITIES', 'VERBS_HANDS', 'VERBS_FEET', 'VERBS_MOUTH', 'BIBLE_VERBS'] }, // Una acción que puedes hacer en equipo
  wb_c43: { banks: ['GAMES_TOYS_HOBBIES'] }, // Un juego de mesa, juguete o pasatiempo
  wb_c44: { banks: ['HEALTH_HOSPITAL_PHARMACY'] }, // Algo relacionado con la salud o un hospital
  wb_c45: { banks: ['PHYSICAL_SHINY_LIGHT', 'SPACE_ASTRONOMY'] }, // Algo que brilla o produce luz
  wb_c46: { banks: ['FRUITS', 'VEGETABLES', 'DRINKS', 'FOODS_GENERAL', 'DESSERTS_SWEETS', 'COOKING_INGREDIENTS', 'LATINO_SAUCES'], extra: ['carne', 'cerveza', 'crema', 'embutido', 'flan', 'gelatina', 'helado', 'hielo', 'huevo', 'huevos', 'jamon', 'jugo', 'ketchup', 'leche', 'mantequilla', 'margarina', 'mayonesa', 'mermelada', 'mostaza', 'mortadela', 'nata', 'pescado', 'pollo', 'queso', 'refresco', 'salchicha', 'salsa', 'sobras', 'sopa', 'tocino', 'torta', 'yogur'] }, // Algo que guardas en el refrigerador
  wb_c47: { banks: ['PHYSICAL_LOUD', 'MUSIC_INSTRUMENTS_GENRES'] }, // Algo que hace mucho ruido
  wb_c48: { banks: ['PHYSICAL_SOFT_QUIET'] }, // Algo suave o muy silencioso
  wb_c49: { banks: ['DESSERTS_SWEETS', 'CANDIES_SNACKS', 'FRUITS', 'BAKERY'] }, // Algo dulce que te encanta
  wb_c50: { banks: ['SALTY_SOUR_SPICY', 'LATINO_SAUCES', 'CANDIES_SNACKS'] }, // Algo ácido, salado o picante
  wb_c51: { banks: ['LIVING_ROOM_ITEMS'] }, // Un mueble u objeto de la sala de estar
  wb_c52: { banks: ['SCHOOL_OFFICE_ITEMS', 'TECH_ELECTRIC_ITEMS'] }, // Algo que encuentras en una oficina o escritorio
  wb_c53: { banks: ['ANIMALS_PETS_FARM'] }, // Una mascota o animal de granja
  wb_c54: { banks: ['ANIMALS_WILD'] }, // Un animal salvaje de la selva o sabana
  wb_c55: { banks: ['WINTER_ITEMS', 'CLOTHING_ACCESSORIES'] }, // Algo que usas cuando hace mucho frío
  wb_c56: { banks: ['SUMMER_BEACH_ITEMS', 'CLOTHING_ACCESSORIES'] }, // Algo que usas en verano o con mucho sol
  wb_c57: { banks: ['PARTY_BIRTHDAY_WEDDING', 'DESSERTS_SWEETS', 'CANDIES_SNACKS', 'GAMES_TOYS_HOBBIES'] }, // Algo que ves en una fiesta de cumpleaños
  wb_c58: { banks: ['FLOWERS_TREES_PLANTS', 'LATINO_FLORA_TREES'] }, // Una flor, árbol o planta
  wb_c59: { banks: ['BODY_PARTS'] }, // Una parte del cuerpo humano
  wb_c60: { banks: ['FAMOUS_BRANDS', 'CANDIES_SNACKS'] }, // Una marca famosa de cualquier producto
  wb_c61: { banks: ['MALE_NAMES', 'BIBLE_OT_PEOPLE', 'BIBLE_NT_PEOPLE'] }, // Un nombre propio de hombre
  wb_c62: { banks: ['FEMALE_NAMES'] }, // Un nombre propio de mujer
  wb_c63: { banks: ['SPANISH_SURNAMES'] }, // Un apellido común en español
  wb_c64: { banks: ['SUPERHEROES_FANTASY'] }, // Un superhéroe, héroe o superpoder
  wb_c65: { banks: ['SUPERHEROES_FANTASY', 'MOVIES_SERIES_CARTOONS'] }, // Un personaje de cuento, fábula o fantasía
  wb_c66: { banks: ['SPACE_ASTRONOMY'] }, // Algo del espacio, astronomía o cielo
  wb_c67: { banks: ['WEATHER_NATURE'] }, // Un fenómeno natural o del clima
  wb_c68: { banks: ['MATERIALS_METALS_STONES'] }, // Un material, metal o piedra
  wb_c69: { banks: ['PHYSICAL_SQUARE'] }, // Algo cuadrado o rectangular
  wb_c70: { banks: ['PHYSICAL_LIGHT_FLOATING'] }, // Algo muy liviano que flota o vuela con el viento
  wb_c71: { banks: ['LIQUIDS', 'DRINKS'] }, // Un líquido o algo que se puede derramar
  wb_c72: { banks: ['CLEANING_ITEMS'] }, // Algo que usas para limpiar la casa
  wb_c73: { banks: ['TRAVEL_CAMPING_ITEMS', 'SUMMER_BEACH_ITEMS', 'CLOTHING_ACCESSORIES'] }, // Algo que te llevas a una excursión o paseo
  wb_c74: { banks: ['PLACES_BUILDINGS_CITY'] }, // Un lugar donde haces fila
  wb_c75: {
    banks: ['SPORTS_ACTIVITIES'],
    extra: [
      'aficion', 'agua', 'aliento', 'antena', 'aplauso', 'arbitro', 'arco', 'arquero', 'asiento',
      'atleta', 'balon', 'banca', 'bandera', 'banderin', 'barra', 'bate', 'bebida', 'boleto',
      'botella', 'camara', 'camiseta', 'campeon', 'cancha', 'cantos', 'capitan', 'carrera', 'casco',
      'cerveza', 'cesped', 'chiflado', 'comida', 'competencia', 'copa', 'corneta', 'cronometro',
      'deporte', 'deportista', 'director', 'dt', 'entrada', 'entrenador', 'equipo', 'estadio',
      'fanatico', 'fans', 'fiesta', 'foco', 'fuegos artificiales', 'futbol', 'futbolista', 'ganador',
      'gente', 'gol', 'gorra', 'grada', 'gradas', 'grito', 'guantes', 'guardia', 'hinchada',
      'himno', 'hinchas', 'juez', 'jugador', 'jugadores', 'linea', 'luces', 'marcador', 'mascota',
      'medalla', 'microfono', 'multitud', 'musica', 'numero', 'ola', 'palomitas', 'pancarta',
      'pantalla', 'parlante', 'partido', 'pasto', 'pelota', 'penal', 'periodista', 'perro caliente',
      'pista', 'pito', 'policia', 'porra', 'porteria', 'portero', 'premio', 'publico', 'punto',
      'red', 'refresco', 'reloj', 'reportero', 'seguridad', 'silbato', 'silla', 'sonido', 'taco',
      'taquilla', 'tarjeta', 'tecnico', 'terreno', 'ticket', 'torneo', 'tribuna', 'trofeo',
      'uniforme', 'var', 'vendedor', 'vestuario', 'victoria', 'vuvuzela', 'zapatos'
    ]
  }, // Algo que ves en un estadio o evento deportivo
  wb_c76: { banks: ['FOODS_GENERAL', 'DRINKS', 'DESSERTS_SWEETS', 'KITCHEN_ITEMS', 'LATINO_FOODS_ALL', 'LATINO_SAUCES'], extra: ['agua', 'almuerzo', 'anfitrion', 'aperitivo', 'barra', 'bebida', 'boleta', 'buffet', 'caja', 'camarero', 'carta', 'cena', 'chef', 'cocina', 'cocinero', 'comida', 'copa', 'cubiertos', 'cuchara', 'cuchillo', 'cuenta', 'desayuno', 'entrada', 'factura', 'garzon', 'hielo', 'jarra', 'mantel', 'menu', 'mesa', 'mesero', 'mozo', 'orden', 'palillo', 'pan', 'pedido', 'pimentero', 'plato', 'postre', 'propina', 'recibo', 'reserva', 'salero', 'salsa', 'servilleta', 'silla', 'sommelier', 'sopa', 'taza', 'tenedor', 'vajilla', 'vaso', 'vino'] }, // Algo que pides o ves en un restaurante
  wb_c77: { banks: ['BAKERY', 'DESSERTS_SWEETS'] }, // Algo que compras en una panadería o pastelería
  wb_c78: {
    banks: [],
    extra: [
      'aceite', 'acondicionador', 'afeitada', 'afeitadora', 'agua', 'alcohol', 'alisado', 'asiento',
      'barba', 'barbero', 'bata', 'bigote', 'bolsa', 'brillo', 'brocha', 'cabello', 'cabello corto',
      'caja', 'capa', 'cejas', 'cepillo', 'cera', 'champu', 'cliente', 'clip', 'colonia', 'color',
      'corte', 'cortadora', 'crema', 'cuchilla', 'decolorante', 'degradado', 'depilacion', 'escoba',
      'esmalte', 'espejo', 'espuma', 'estilista', 'fijador', 'foto', 'gancho', 'gel', 'gorro',
      'guantes', 'hoja', 'horquilla', 'jabon', 'laca', 'lavacabezas', 'lavado', 'liga', 'limpieza',
      'locion', 'luces', 'manicura', 'maquillaje', 'maquina', 'maquinilla', 'masaje', 'mascarilla',
      'mechas', 'mostrador', 'mousse', 'musica', 'navaja', 'ondulado', 'paño', 'papel', 'peinado',
      'peine', 'peineta', 'pelo', 'peluca', 'peluquera', 'peluquero', 'perfume', 'permanente',
      'pinza', 'pinzas', 'piso', 'plancha', 'polvo', 'pomada', 'poste', 'producto', 'rasuradora',
      'rayitos', 'recogido', 'revista', 'rizador', 'rociador', 'secador', 'shampoo', 'silla',
      'sillon', 'spray', 'talco', 'tijera', 'tijeras', 'tinte', 'tintura', 'toalla', 'tocado',
      'tratamiento', 'trenza', 'uñas', 'vapor', 'vitamina'
    ]
  }, // Algo que ves en una peluquería o barbería
  wb_c79: { banks: ['HEALTH_HOSPITAL_PHARMACY', 'BATHROOM_ITEMS'] }, // Algo que compras en una farmacia
  wb_c80: { banks: ['SCHOOL_OFFICE_ITEMS'], extra: ['agenda', 'album', 'archivo', 'articulo', 'asiento', 'atlas', 'autor', 'banco', 'biblia', 'biblioteca', 'bibliotecario', 'biografia', 'boligrafo', 'boletin', 'buscador', 'cafe', 'caja', 'calendario', 'carnet', 'carpeta', 'carta', 'catalogo', 'cd', 'ciencia', 'coleccion', 'comic', 'computador', 'computadora', 'conocimiento', 'cuaderno', 'cuento', 'cultura', 'diario', 'diccionario', 'documento', 'drama', 'editorial', 'enciclopedia', 'ensayo', 'escalera', 'escritor', 'escritorio', 'estante', 'estanteria', 'estudiante', 'estudio', 'fabula', 'ficha', 'fichero', 'filosofia', 'folleto', 'geografia', 'guia', 'historia', 'historieta', 'hoja', 'impresora', 'indice', 'informacion', 'internet', 'investigacion', 'lampara', 'lapiz', 'lector', 'lectura', 'leyenda', 'libreta', 'libreria', 'librero', 'libro', 'literatura', 'lupa', 'manga', 'manual', 'mapa', 'marcapaginas', 'mesa', 'misterio', 'novela', 'obra', 'pagina', 'papel', 'periodico', 'poema', 'poesia', 'portada', 'prestamo', 'publicacion', 'recibo', 'registro', 'revista', 'romance', 'sala', 'sello', 'separador', 'silencio', 'silla', 'tarjeta', 'teatro', 'tesis', 'texto', 'titulo', 'tomo', 'traduccion', 'volumen', 'wifi'] }, // Algo que ves en una biblioteca o librería
  wb_c81: {
    banks: ['GAMES_TOYS_HOBBIES', 'CANDIES_SNACKS'],
    extra: [
      'acrobacia', 'acrobata', 'agua', 'alegria', 'algodon', 'algodon de azucar', 'animales',
      'aplauso', 'arena', 'aro', 'artista', 'atraccion', 'autos chocones', 'aventura', 'bailarina',
      'balon', 'bandera', 'barco pirata', 'bebida', 'boleto', 'boleteria', 'bolsa', 'caballo',
      'cabritas', 'caja', 'camara', 'cañon', 'caramelo', 'carpa', 'carrusel', 'casa del terror',
      'chiste', 'churro', 'circo', 'comida', 'confeti', 'cuerda', 'cuerda floja', 'dardos',
      'diversion', 'domador', 'dulce', 'elefante', 'entrada', 'equilibrista', 'espectaculo',
      'estrella', 'familia', 'feria', 'fiera', 'fila', 'foca', 'foto', 'fuego', 'funcion',
      'gente', 'globo', 'gorra', 'grada', 'grito', 'helado', 'hilo', 'ilusion', 'ilusionista',
      'jaula', 'juego', 'juegos', 'juguete', 'lazo', 'leon', 'letrero', 'luces', 'magia', 'mago',
      'malabar', 'malabares', 'malabarista', 'manzana acaramelada', 'maquillaje', 'mascara',
      'mimo', 'mono', 'montaña rusa', 'musica', 'nariz roja', 'niños', 'noria', 'orquesta', 'oso',
      'palomitas', 'parque', 'payaso', 'pelota', 'peluche', 'perro', 'perro caliente', 'pista',
      'premio', 'presentador', 'publico', 'red', 'refresco', 'risa', 'rueda', 'rueda de la fortuna',
      'salto', 'silla', 'sillas voladoras', 'sonido', 'sorpresa', 'tambor', 'taquilla', 'telon',
      'ticket', 'tigre', 'tiro al blanco', 'tobogán', 'tobogan', 'trampolin', 'trapecio',
      'trapecista', 'tren', 'truco', 'uniciclo', 'vendedor', 'vestuario', 'zancos'
    ]
  }, // Algo que ves en un circo o parque de diversiones
  wb_c82: { banks: ['ANIMALS_ALL', 'ANIMALS_SEA', 'ANIMALS_WILD', 'ANIMALS_FLYING'], extra: ['acuario', 'agua', 'alimento', 'arbol', 'arena', 'banca', 'baño', 'bebida', 'boleto', 'camara', 'camino', 'cartel', 'comida', 'coral', 'cuidador', 'entrada', 'estanque', 'familia', 'foto', 'fuente', 'gente', 'guia', 'habitat', 'helado', 'jaula', 'lago', 'letrero', 'mapa', 'naturaleza', 'niños', 'parque', 'paseo', 'pecera', 'piedra', 'piscina', 'planta', 'puente', 'reja', 'roca', 'sendero', 'taquilla', 'ticket', 'tienda', 'tunel', 'vidrio', 'visitante', 'zoologico'] }, // Algo que ves en un zoológico o acuario
  wb_c83: { banks: ['TRANSPORT_CAR_PARTS', 'TRAVEL_CAMPING_ITEMS'], extra: ['aduana', 'aerolinea', 'aeropuerto', 'alarma', 'altoparlante', 'anden', 'anuncio', 'asiento', 'autobus', 'avion', 'azafata', 'baño', 'banda', 'bandera', 'bar', 'basurero', 'bebida', 'billetera', 'boleteria', 'boleto', 'bolso', 'bus', 'cabina', 'cafe', 'cafeteria', 'cajero', 'camara', 'carrito', 'carro', 'cartera', 'cedula', 'celular', 'checkin', 'cinta', 'cola', 'comida', 'conductor', 'control', 'correo', 'credenical', 'demora', 'destino', 'dinero', 'documento', 'duty free', 'embarque', 'empleado', 'entrada', 'equipaje', 'escala', 'escalera', 'escaner', 'espera', 'estacion', 'estacionamiento', 'etiqueta', 'fila', 'freno', 'gente', 'guardia', 'guia', 'hangar', 'helice', 'horario', 'hotel', 'informacion', 'itinerario', 'jefe', 'jet', 'kiosco', 'lancha', 'letrero', 'llegada', 'locomotora', 'luces', 'maleta', 'maletero', 'mapa', 'maquina', 'metro', 'micro', 'migracion', 'mochila', 'monitor', 'mostrador', 'nave', 'numero', 'oficina', 'pantalla', 'paradero', 'pasaje', 'pasajero', 'pasaporte', 'pasillo', 'pista', 'piloto', 'policia', 'portal', 'puerta', 'puerto', 'radar', 'radio', 'reloj', 'restaurante', 'retraso', 'revista', 'riel', 'rueda', 'sala', 'salida', 'seguridad', 'sello', 'señal', 'silla', 'subte', 'taquilla', 'tarjeta', 'taxi', 'techo', 'telefono', 'terminal', 'ticket', 'tienda', 'torre', 'tranvia', 'tren', 'tripulacion', 'turista', 'vagon', 'valija', 'vendedor', 'ventana', 'viaje', 'viajero', 'visa', 'vuelo', 'wifi'] }, // Algo que ves en un aeropuerto o estación
  wb_c84: { banks: ['BEDROOM_ITEMS', 'BATHROOM_ITEMS', 'LIVING_ROOM_ITEMS'], extra: ['agua', 'aire acondicionado', 'alberca', 'alfombra', 'almohada', 'almuerzo', 'armario', 'ascensor', 'balcon', 'bañera', 'baño', 'bar', 'bata', 'bebida', 'botones', 'buffet', 'cafe', 'caja fuerte', 'cama', 'camarera', 'camarero', 'carnet', 'carta', 'cena', 'cepillo', 'champu', 'checkin', 'checkout', 'cliente', 'closet', 'cobija', 'cojin', 'colchon', 'comedor', 'comida', 'conserje', 'control', 'copa', 'cortina', 'cuadro', 'cuenta', 'cuna', 'desayuno', 'despertador', 'ducha', 'edificio', 'elevador', 'empleado', 'entrada', 'equipaje', 'escalera', 'escritorio', 'espejo', 'estacionamiento', 'estrella', 'estrellas', 'factura', 'foco', 'frigobar', 'gimnasio', 'guardia', 'habitacion', 'hielo', 'hospedaje', 'huesped', 'internet', 'jabon', 'jacuzzi', 'jardin', 'lampara', 'lavanderia', 'letrero', 'limpieza', 'llave', 'llavero', 'lobby', 'maleta', 'maletero', 'manta', 'mapa', 'masaje', 'menu', 'mesa', 'mesero', 'minibar', 'mirror', 'mostrador', 'mueble', 'numero', 'pantuflas', 'pañuelo', 'papel', 'parqueo', 'pasillo', 'patio', 'peine', 'percha', 'piscina', 'piso', 'plancha', 'plato', 'portero', 'puerta', 'recepcion', 'recepcionista', 'reloj', 'reserva', 'restaurante', 'revista', 'ropa', 'sabana', 'sabanas', 'sala', 'salon', 'sauna', 'secador', 'seguridad', 'servicio', 'shampoo', 'silla', 'sillon', 'sofa', 'spa', 'suite', 'tarjeta', 'taza', 'te', 'tele', 'telefono', 'television', 'televisor', 'terraza', 'timbre', 'toalla', 'toallas', 'tocador', 'turista', 'valija', 'vaso', 'vela', 'ventana', 'ventilador', 'vista', 'wifi'] }, // Algo que encuentras en un hotel
  wb_c85: { banks: ['PARTY_BIRTHDAY_WEDDING'] }, // Algo que ves en una boda o matrimonio
  wb_c86: { banks: ['BABY_ITEMS', 'CLOTHING_ACCESSORIES'] }, // Algo que necesita un bebé
  wb_c87: { banks: ['GRANDPARENTS_ITEMS', 'ANTIQUE_THINGS', 'LIVING_ROOM_ITEMS'] }, // Algo clásico de la casa de los abuelos
  wb_c88: { banks: ['COMMONLY_LOST', 'PHYSICAL_SMALL_POCKET'] }, // Algo que la gente pierde con frecuencia
  wb_c89: { banks: ['TECH_ELECTRIC_ITEMS', 'GAMES_TOYS_HOBBIES'] }, // Algo que funciona con pilas o batería
  wb_c90: { banks: ['TRANSPORT_CAR_PARTS'], extra: ['andador', 'aspiradora', 'auto', 'autobus', 'automovil', 'avion', 'bicicleta', 'bus', 'buseta', 'camilla', 'camion', 'camioneta', 'caravana', 'carreta', 'carretilla', 'carriola', 'carrito', 'carro', 'carruaje', 'coche', 'cochecito', 'colectivo', 'combi', 'cortacesped', 'cuatrimoto', 'excavadora', 'ferrocarril', 'furgon', 'furgoneta', 'grua', 'jeep', 'kart', 'limusina', 'locomotora', 'maleta', 'metro', 'micro', 'minivan', 'monopatin', 'moto', 'motocicleta', 'motoneta', 'omnibus', 'patin', 'patines', 'patineta', 'remolque', 'robot', 'scooter', 'segway', 'silla', 'silla de ruedas', 'suv', 'tanque', 'taxi', 'tractor', 'trailer', 'tranvia', 'tren', 'triciclo', 'trolebus', 'vagon', 'valija', 'van', 'vehiculo', 'vespa'] }, // Algo que tiene ruedas
  wb_c91: { banks: ['TECH_ELECTRIC_ITEMS', 'CLOTHING_ACCESSORIES', 'MUSIC_INSTRUMENTS_GENRES'], extra: ['abrigo', 'acordeon', 'alarma', 'ascensor', 'auto', 'batidora', 'blusa', 'cafetera', 'cajero', 'calculadora', 'camara', 'camisa', 'campera', 'celular', 'chaqueta', 'computador', 'computadora', 'consola', 'control', 'control remoto', 'despertador', 'elevador', 'estufa', 'falda', 'flauta', 'freidora', 'gamepad', 'grabadora', 'horno', 'impresora', 'interruptor', 'ipad', 'iphone', 'jean', 'jeans', 'joystick', 'juguete', 'lampara', 'laptop', 'lavadora', 'lavavajillas', 'licuadora', 'linterna', 'mando', 'maquina', 'maquina de escribir', 'microondas', 'monitor', 'mouse', 'nintendo', 'notebook', 'organo', 'pantalon', 'parlante', 'pc', 'piano', 'pijama', 'playstation', 'polo', 'proyector', 'radio', 'raton', 'reloj', 'saco', 'saxofon', 'secador', 'secadora', 'sintetizador', 'smartphone', 'smartwatch', 'sueter', 'switch', 'tablet', 'teclado', 'tele', 'telefono', 'television', 'televisor', 'termometro', 'timbre', 'tostador', 'traje', 'trompeta', 'ventilador', 'vestido', 'videojuego', 'xbox'] }, // Algo que tiene botones o teclas
  wb_c92: { banks: ['GLASS_THINGS'] }, // Algo hecho de vidrio o transparente
  wb_c93: { banks: ['PAPER_THINGS'] }, // Algo hecho de papel o cartón
  wb_c94: { banks: ['WOOD_THINGS'] }, // Algo hecho de madera
  wb_c95: { banks: ['METAL_THINGS', 'MATERIALS_METALS_STONES'] }, // Algo hecho de metal
  wb_c96: { banks: ['COLOR_GREEN'] }, // Algo que normalmente es de color verde
  wb_c97: { banks: ['COLOR_RED'] }, // Algo que normalmente es de color rojo
  wb_c98: { banks: ['COLOR_YELLOW'] }, // Algo que normalmente es de color amarillo
  wb_c99: { banks: ['COLOR_BLUE'] }, // Algo que normalmente es de color azul
  wb_c100: { banks: ['COLOR_WHITE'] }, // Algo que normalmente es de color blanco
  wb_c101: { banks: ['SMELL_GOOD', 'FLOWERS_TREES_PLANTS', 'FRUITS', 'DESSERTS_SWEETS'] }, // Algo que huele muy bien
  wb_c102: { banks: ['SMELL_BAD'] }, // Algo que huele fuerte o desagradable
  wb_c103: { banks: ['STICKY_ROUGH_PRICKLY'] }, // Algo pegajoso, áspero o que pincha
  wb_c104: { banks: ['PHYSICAL_SOFT_QUIET', 'BEDROOM_ITEMS', 'DESSERTS_SWEETS'] }, // Algo suave o esponjoso
  wb_c105: { banks: ['VERBS_HANDS'] }, // Un verbo o acción que haces con las manos
  wb_c106: { banks: ['VERBS_FEET'] }, // Un verbo o acción que haces con los pies
  wb_c107: { banks: ['VERBS_MOUTH'] }, // Un verbo o acción que haces con la boca o la voz
  wb_c108: { banks: ['EMOTIONS_FEELINGS', 'BIBLE_VALUES_VIRTUES'] }, // Una emoción o sentimiento humano
  wb_c109: { banks: ['GENERAL_ACTIVITIES_CONCEPTS', 'SPORTS_ACTIVITIES', 'MUSIC_INSTRUMENTS_GENRES', 'SCHOOL_SUBJECTS', 'VERBS_HANDS', 'VERBS_MOUTH'], extra: ['actuar', 'adivinar', 'ajedrez', 'alpinismo', 'aprender', 'arquitectura', 'arte', 'bailar', 'baile', 'boxeo', 'buceo', 'caligrafia', 'cantar', 'canto', 'carpinteria', 'charlar', 'ciclismo', 'ciencia', 'cocina', 'cocinar', 'comedia', 'componer', 'comunicacion', 'comunicar', 'conducir', 'construir', 'correr', 'coser', 'costura', 'creatividad', 'danza', 'danzar', 'deporte', 'dibujar', 'dibujo', 'diseñar', 'diseño', 'economia', 'edicion', 'elocuencia', 'empatia', 'enseñar', 'escalar', 'escribir', 'escritura', 'escultura', 'esgrima', 'esqui', 'finanzas', 'fisica', 'fotografia', 'futbol', 'gimnasia', 'guitarra', 'hablar', 'idiomas', 'ilustracion', 'imaginacion', 'informatica', 'ingenio', 'ingles', 'inteligencia', 'jardineria', 'karate', 'leer', 'liderazgo', 'logica', 'magia', 'malabares', 'manejar', 'manualidades', 'maquillaje', 'matematica', 'matematicas', 'mecanica', 'medicina', 'memoria', 'musica', 'nadar', 'natacion', 'negociacion', 'oratoria', 'organizacion', 'origami', 'paciencia', 'pasteleria', 'patinaje', 'persuasion', 'pesca', 'piano', 'pintar', 'pintura', 'poesia', 'programacion', 'programar', 'psicologia', 'redaccion', 'reposteria', 'robotica', 'sabiduria', 'salud', 'saltar', 'senderismo', 'surf', 'teatro', 'tejer', 'tenis', 'tocar', 'traduccion', 'velocidad', 'ventas', 'violin', 'volar', 'voleibol', 'yoga'] }, // Una habilidad o talento que te gustaría tener
  wb_c110: { banks: ['GAMES_TOYS_HOBBIES', 'INTERNET_SOCIAL_MEDIA'] }, // Un videojuego, consola o app famosa
  wb_c111: { banks: ['INTERNET_SOCIAL_MEDIA'] }, // Una palabra del mundo de internet o redes sociales
  wb_c112: { banks: ['COOKING_INGREDIENTS', 'VEGETABLES', 'FRUITS'] }, // Un ingrediente básico para cocinar
  wb_c113: { banks: ['HEALTHY_FOOD', 'FRUITS', 'VEGETABLES'] }, // Algo saludable para comer
  wb_c114: { banks: ['CANDIES_SNACKS', 'FOODS_GENERAL', 'DESSERTS_SWEETS', 'DRINKS'] }, // Un snack o comida para ver películas
  wb_c115: { banks: ['WEATHER_NATURE'] }, // Un tipo de lugar o paisaje
  wb_c116: { banks: ['PLACES_BUILDINGS_CITY'] }, // Un edificio o lugar de la ciudad
  wb_c117: { banks: ['EXPENSIVE_VALUABLE', 'TRANSPORT_CAR_PARTS', 'TECH_ELECTRIC_ITEMS'] }, // Algo caro o valioso que la gente sueña comprar
  wb_c118: { banks: ['GENERAL_ACTIVITIES_CONCEPTS', 'EMOTIONS_FEELINGS', 'BIBLE_VALUES_VIRTUES', 'WEATHER_NATURE', 'FLOWERS_TREES_PLANTS', 'FRUITS', 'CANDIES_SNACKS'], extra: ['abrazo', 'agua', 'aire', 'alegria', 'amanecer', 'amigos', 'amistad', 'amor', 'aplauso', 'arbol', 'arcoiris', 'arena', 'atardecer', 'baile', 'bebida', 'beso', 'biblia', 'brisa', 'broma', 'cafe', 'calma', 'cama', 'caminata', 'caminar', 'campo', 'cancion', 'cantar', 'caricia', 'cariño', 'caramelo', 'charla', 'chicle', 'chiste', 'chocolate', 'cielo', 'comida', 'compañia', 'compartir', 'consuelo', 'conversar', 'corazon', 'cuento', 'descanso', 'dibujar', 'dios', 'dormir', 'dulce', 'empanada', 'encuentro', 'esperanza', 'estrella', 'familia', 'fe', 'felicidad', 'fiesta', 'flor', 'foto', 'fruta', 'galleta', 'gato', 'gozo', 'gracia', 'gratitud', 'helado', 'hogar', 'iglesia', 'jardin', 'juego', 'jugar', 'lago', 'leer', 'libertad', 'libro', 'limonada', 'lluvia', 'luna', 'luz', 'mar', 'mate', 'melodia', 'merienda', 'miel', 'montaña', 'musica', 'naturaleza', 'nieve', 'nube', 'oceano', 'oracion', 'orar', 'paisaje', 'pajaro', 'palabra', 'paloma', 'pan', 'parque', 'paseo', 'paz', 'pelicula', 'pelota', 'perdon', 'perro', 'pintar', 'playa', 'plaza', 'poema', 'postre', 'regalo', 'reir', 'respeto', 'rio', 'risa', 'salud', 'saludo', 'siesta', 'silencio', 'sol', 'sombra', 'sonrisa', 'sopaipilla', 'sueño', 'te', 'ternura', 'tiempo', 'tranquilidad', 'union', 'vacaciones', 'verdad', 'vida', 'viento'] }, // Algo barato o gratis que te hace feliz
  wb_c119: { banks: ['ANTIQUE_THINGS'] }, // Algo antiguo o de otra época
  wb_c120: { banks: ['FUTURISTIC_THINGS', 'SPACE_ASTRONOMY'] }, // Algo futurista o de ciencia ficción
  wb_c121: { banks: ['GENERAL_ACTIVITIES_CONCEPTS', 'SPORTS_ACTIVITIES', 'TRAVEL_CAMPING_ITEMS', 'SUMMER_BEACH_ITEMS', 'GAMES_TOYS_HOBBIES'] }, // Algo que haces en vacaciones o fin de semana
  wb_c122: { banks: ['GENERAL_ACTIVITIES_CONCEPTS', 'BEDROOM_ITEMS', 'BATHROOM_ITEMS'], extra: ['abrazar', 'acostarse', 'agua', 'alarma', 'almohada', 'apagar', 'apagar la luz', 'arroparse', 'bañarse', 'beber', 'bendecir', 'besar', 'biblia', 'bostezar', 'cama', 'cambiarse', 'cantar', 'cargar', 'celular', 'cenar', 'cepillarse', 'cerrar', 'chatear', 'cobija', 'conversar', 'crema', 'cuento', 'desconectar', 'descansar', 'desmaquillarse', 'despedirse', 'despertador', 'devocional', 'diario', 'dormir', 'ducharse', 'escuchar', 'estirar', 'frazada', 'hablar', 'hilo dental', 'iglesia', 'infusion', 'jabon', 'lavarse', 'leche', 'leer', 'libro', 'luz', 'manta', 'manzanilla', 'meditar', 'mensaje', 'mirar', 'musica', 'notificaciones', 'oracion', 'orar', 'ordenar', 'pelicula', 'pensar', 'pijama', 'poner alarma', 'radio', 'reflexionar', 'relajarse', 'reloj', 'revisar', 'rezar', 'sabana', 'saludar', 'serie', 'silencio', 'soñar', 'suspirar', 'te', 'telefono', 'television', 'vela', 'ver', 'youtube'] }, // Algo que haces justo antes de dormir
  wb_c123: { banks: ['SCHOOL_OFFICE_ITEMS'] }, // Un útil escolar o de papelería
  wb_c124: { banks: ['HEALTH_HOSPITAL_PHARMACY'] }, // Algo que hay en un botiquín de primeros auxilios
  wb_c125: { banks: ['FLOWERS_TREES_PLANTS', 'TOOLS_HARDWARE', 'WEATHER_NATURE', 'ANIMALS_FLYING', 'ANIMALS_PETS_FARM'], extra: ['agua', 'alambre', 'alberca', 'amaca', 'andador', 'animal', 'araña', 'arbol', 'arbusto', 'arena', 'asador', 'ave', 'azadon', 'balde', 'banca', 'banco', 'barro', 'basurero', 'bebedero', 'bicicleta', 'bicho', 'bodega', 'borde', 'bosque', 'cabaña', 'cable', 'camino', 'cancha', 'caracol', 'carretilla', 'casa', 'caseta', 'cerca', 'cerco', 'cesped', 'chimenea', 'chinchorro', 'columpio', 'compost', 'cuerda', 'ducha', 'enredadera', 'escoba', 'estatua', 'estanque', 'farol', 'fertilizante', 'flor', 'flores', 'foco', 'fogata', 'fruta', 'fuente', 'galpon', 'gato', 'grama', 'grava', 'grifo', 'grillo', 'guantes', 'hacha', 'hamaca', 'helecho', 'herramienta', 'hierba', 'hilo', 'hoja', 'hongo', 'hormiga', 'huerto', 'insecto', 'invernadero', 'jardin', 'jaula', 'juguete', 'ladrillo', 'lampara', 'leña', 'llave', 'lombriz', 'luz', 'maceta', 'macetero', 'madera', 'malla', 'manguera', 'mariposa', 'mata', 'mesa', 'muro', 'musgo', 'nido', 'pajaro', 'pala', 'palma', 'palmera', 'pared', 'parrilla', 'pasto', 'patio', 'pelota', 'pergola', 'perro', 'piedra', 'pileta', 'pino', 'piscina', 'planta', 'podadora', 'polen', 'porton', 'pozo', 'puerta', 'quitasol', 'raiz', 'rama', 'rana', 'rastrillo', 'regadera', 'reja', 'riego', 'roca', 'rosa', 'semilla', 'sendero', 'seto', 'silla', 'sombra', 'sombrilla', 'suelo', 'tapa', 'techo', 'tierra', 'tijera', 'toldo', 'toma', 'trampolin', 'trapo', 'tronco', 'tubo', 'valla', 'verdura', 'yerba'] }, // Algo que encuentras en un jardín o patio
  wb_c126: { banks: ['PHYSICAL_SHINY_LIGHT', 'TRAVEL_CAMPING_ITEMS', 'TECH_ELECTRIC_ITEMS'], extra: ['agua', 'alarma', 'antorcha', 'apagon', 'bateria', 'baterias', 'biblia', 'botiquin', 'brújula', 'cable', 'calma', 'camara', 'candela', 'candelabro', 'candil', 'cargador', 'cartas', 'cava', 'celular', 'cerillo', 'cerillos', 'cera', 'chimenea', 'chispa', 'cirio', 'cobija', 'cocina', 'comida', 'conserva', 'dinero', 'domino', 'encendedor', 'enchufe', 'enlatados', 'energia', 'estufa', 'extension', 'farol', 'foco', 'fogata', 'fosforo', 'fosforos', 'frazada', 'fuego', 'fusible', 'gas', 'generador', 'hielo', 'hielera', 'inversor', 'juego', 'juegos', 'lampara', 'laptop', 'led', 'leña', 'libro', 'linterna', 'llave', 'luz', 'manta', 'mechero', 'mecha', 'musica', 'nevera', 'paciencia', 'panel solar', 'pila', 'pilas', 'planta', 'planta electrica', 'powerbank', 'radio', 'regulador', 'reloj', 'repuesto', 'silencio', 'silla', 'solar', 'tablet', 'telefono', 'termo', 'ups', 'vela', 'veladora', 'velon', 'ventilador', 'yesquero'] }, // Algo que necesitas si se corta la luz en casa
  wb_c127: { banks: ['COSTUMES_THEATER', 'SUPERHEROES_FANTASY'] }, // Un tipo de disfraz o personaje de teatro
  wb_c128: { banks: ['GENERAL_ACTIVITIES_CONCEPTS', 'SPORTS_ACTIVITIES'], extra: ['acierto', 'alegria', 'aplauso', 'aplausos', 'arbitro', 'atleta', 'bandera', 'beca', 'bono', 'bronce', 'campeon', 'campeona', 'campeonato', 'cancha', 'carrera', 'celebracion', 'certificado', 'cinta', 'clasificacion', 'competencia', 'competidor', 'competir', 'concurso', 'confeti', 'copa', 'corona', 'corredor', 'cronometro', 'deporte', 'desempate', 'dinero', 'diploma', 'disciplina', 'distincion', 'duelo', 'eliminatoria', 'empate', 'encuentro', 'entrenamiento', 'equipo', 'esfuerzo', 'estadio', 'estrella', 'exito', 'fama', 'felicitacion', 'final', 'finalista', 'foto', 'galardon', 'ganador', 'ganar', 'gloria', 'gol', 'grado', 'himno', 'honor', 'insignia', 'juego', 'juez', 'jugador', 'jurado', 'laurel', 'lider', 'liga', 'logro', 'lucha', 'marca', 'marcador', 'medalla', 'mejor', 'merito', 'meta', 'mencion', 'mundial', 'numero uno', 'olimpiada', 'orgullo', 'oro', 'ovacion', 'palmas', 'participante', 'partido', 'pasion', 'pelota', 'perseverancia', 'pista', 'placa', 'plata', 'podio', 'podium', 'premio', 'premios', 'primero', 'progreso', 'prueba', 'publico', 'puntaje', 'punto', 'puntos', 'rango', 'recompensa', 'reconocimiento', 'record', 'regalo', 'resultado', 'reto', 'rival', 'ronda', 'semifinal', 'sorteo', 'superacion', 'talento', 'tiempo', 'titulo', 'torneo', 'triunfo', 'trofeo', 'vencedor', 'vencer', 'victoria', 'vuelta'] }, // Algo relacionado con ganar un premio o competencia
  wb_c129: { banks: ['GENERAL_ACTIVITIES_CONCEPTS', 'EMOTIONS_FEELINGS', 'BIBLE_VALUES_VIRTUES', 'POSITIVE_ADJECTIVES'], extra: ['abuela', 'abuelo', 'abrazos', 'afecto', 'alegria', 'alianza', 'alma', 'amiga', 'amigo', 'amigos', 'amistad', 'amor', 'apoyo', 'armonia', 'ayuda', 'bebe', 'bendicion', 'beso', 'bienestar', 'boda', 'bondad', 'calidez', 'calor', 'cariño', 'casa', 'celebracion', 'cena', 'cercania', 'charla', 'chiste', 'comadre', 'comida', 'compadre', 'compañerismo', 'compañia', 'compartir', 'compasion', 'complicidad', 'comprension', 'compromiso', 'comunicacion', 'confianza', 'consejo', 'consuelo', 'conversacion', 'corazon', 'cuidado', 'cuñado', 'cumpleaños', 'devocion', 'dialogo', 'dicha', 'diversion', 'dulzura', 'empatia', 'encuentro', 'equipo', 'escucha', 'esperanza', 'esposa', 'esposo', 'estima', 'familia', 'familiar', 'felicidad', 'fidelidad', 'fiesta', 'foto', 'fraternidad', 'fuerza', 'generosidad', 'gente', 'gozo', 'gracia', 'gratitud', 'grupo', 'hermana', 'hermandad', 'hermano', 'hija', 'hijo', 'historia', 'hogar', 'honestidad', 'honor', 'honra', 'hospitalidad', 'humildad', 'infancia', 'intimidad', 'juego', 'juntos', 'lealtad', 'legado', 'madre', 'mama', 'matrimonio', 'memoria', 'mesa', 'nieta', 'nieto', 'niños', 'novia', 'novio', 'nuera', 'oracion', 'orgullo', 'paciencia', 'padre', 'padres', 'padrino', 'papa', 'pareja', 'pariente', 'paseo', 'paz', 'perdon', 'pertenencia', 'pilar', 'prima', 'primo', 'proteccion', 'raices', 'recuerdo', 'regalo', 'reir', 'relacion', 'respaldo', 'respeto', 'reunion', 'risa', 'salud', 'sangre', 'seguridad', 'servicio', 'simpatia', 'sinceridad', 'sobrina', 'sobrino', 'solidaridad', 'sonrisa', 'suegra', 'suegro', 'ternura', 'tia', 'tiempo', 'tio', 'tolerancia', 'tradicion', 'union', 'valor', 'valores', 'verdad', 'viaje', 'vida', 'vinculo', 'visita', 'yerno'] }, // Una palabra que represente amistad o familia
  wb_c130: { banks: ['GENERAL_ACTIVITIES_CONCEPTS', 'SPORTS_ACTIVITIES', 'BIBLE_VALUES_VIRTUES', 'BIBLE_VERBS', 'EXPENSIVE_VALUABLE'], extra: ['abundancia', 'adelgazar', 'ahorrar', 'ahorro', 'alegria', 'alimentacion', 'amar', 'amigos', 'amistad', 'amor', 'aprender', 'armonia', 'arte', 'ascenso', 'auto', 'autoestima', 'aventura', 'ayudar', 'bajar de peso', 'baile', 'beca', 'bienestar', 'boda', 'cambiar', 'cambio', 'caminar', 'carrera', 'carro', 'casa', 'casarse', 'ciencia', 'cocinar', 'comer sano', 'compartir', 'comprar', 'compromiso', 'comunicacion', 'conocer', 'constancia', 'correr', 'crecer', 'crecimiento', 'creer', 'cuidarse', 'cumplir', 'curso', 'deporte', 'descansar', 'deseo', 'dieta', 'dinero', 'diploma', 'disciplina', 'disfrutar', 'doctorado', 'dormir', 'economia', 'educacion', 'ejercicio', 'ejercitarse', 'empleo', 'emprender', 'empresa', 'energia', 'enseñar', 'entrenar', 'equilibrio', 'escribir', 'esfuerzo', 'esperanza', 'espiritualidad', 'estabilidad', 'estudiar', 'estudio', 'exito', 'familia', 'fe', 'felicidad', 'finanzas', 'fitness', 'fortaleza', 'fuerza', 'futuro', 'ganar', 'gimnasio', 'gozo', 'graduarse', 'gratitud', 'guitarra', 'habilidad', 'habito', 'habitos', 'hijos', 'hogar', 'idiomas', 'iglesia', 'ilusion', 'independencia', 'ingles', 'invertir', 'jubilacion', 'lealtad', 'lectura', 'leer', 'libertad', 'libro', 'liderazgo', 'lograr', 'logro', 'madurez', 'maestria', 'maraton', 'matrimonio', 'meditar', 'mejorar', 'meta', 'metas', 'mision', 'motivacion', 'mudanza', 'mudarse', 'musica', 'nadar', 'negocio', 'nutricion', 'objetivo', 'oficio', 'optimismo', 'oracion', 'orar', 'orden', 'organizacion', 'organizarse', 'paciencia', 'pagar', 'pareja', 'paz', 'perdonar', 'perseverancia', 'peso', 'piano', 'plan', 'planificar', 'positivo', 'practicar', 'profesion', 'programar', 'progreso', 'promesa', 'proposito', 'prosperidad', 'proyecto', 'puntualidad', 'quitar', 'realizacion', 'reconciliacion', 'regalar', 'relajarse', 'renovar', 'resiliencia', 'respeto', 'responsabilidad', 'retiro', 'reto', 'riqueza', 'rutina', 'sabiduria', 'salud', 'saludable', 'sanar', 'santidad', 'seguridad', 'serenidad', 'servicio', 'servir', 'sinceridad', 'solidaridad', 'soñar', 'sueño', 'superacion', 'superarse', 'talento', 'tenis', 'terapia', 'tiempo', 'titulo', 'trabajo', 'tranquilidad', 'triunfo', 'union', 'universidad', 'vacaciones', 'valentia', 'valor', 'viajar', 'viaje', 'victoria', 'vida', 'vivienda', 'voluntariado', 'yoga'] }, // Un sueño o meta que la gente se propone en Año Nuevo

  // =========================================================================
  // EDICIÓN BÍBLICA (wb_b01 – wb_b100)
  // =========================================================================
  wb_b01: { banks: ['BIBLE_OT_PEOPLE'] }, // Un personaje del Antiguo Testamento
  wb_b02: { banks: ['BIBLE_NT_PEOPLE'] }, // Un personaje del Nuevo Testamento
  wb_b03: { banks: ['BIBLE_BOOKS'] }, // Un libro de la Biblia
  wb_b04: { banks: ['BIBLE_VALUES_VIRTUES'] }, // Un valor cristiano o fruto del Espíritu
  wb_b05: { banks: ['BIBLE_PLACES', 'BIBLE_WATER_BODIES'] }, // Una ciudad, río o monte mencionado en la Biblia
  wb_b06: { banks: ['BIBLE_ANIMALS'] }, // Un animal mencionado en la Biblia
  wb_b07: { banks: ['BIBLE_OT_PEOPLE', 'BIBLE_NT_PEOPLE'] }, // Un rey, profeta o líder bíblico
  wb_b08: {
    banks: [],
    extra: [
      'abigail', 'agar', 'ana', 'atalia', 'berenice', 'betsabe', 'bilha', 'claudia', 'dalila',
      'damaris', 'debora', 'dina', 'dorcas', 'drusila', 'elisabet', 'elisabeth', 'ester', 'esther',
      'eunice', 'eva', 'evodia', 'febe', 'gomer', 'hadassah', 'herodias', 'hulda', 'isabel',
      'jael', 'jezabel', 'joana', 'jocabed', 'juana', 'judit', 'lea', 'lidia', 'loida', 'maaca',
      'maria', 'maria magdalena', 'marta', 'mical', 'miriam', 'noemi', 'orfa', 'penina', 'persida',
      'prisca', 'priscila', 'pua', 'rahab', 'raquel', 'rebeca', 'reina de saba', 'rut', 'ruth',
      'safira', 'salome', 'samaritana', 'sara', 'sarai', 'sefora', 'sifra', 'sintique', 'sunamita',
      'susana', 'tabita', 'tamar', 'vasti', 'zilpa'
    ]
  }, // Una mujer valiente o destacada de la Biblia
  wb_b09: { banks: ['BIBLE_GOD_NAMES_TITLES', 'BIBLE_VALUES_VIRTUES', 'POSITIVE_ADJECTIVES'] }, // Un atributo o nombre de Dios
  wb_b10: { banks: ['BIBLE_VERBS', 'BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_VALUES_VIRTUES'] }, // Algo que hacemos en la iglesia o reunión
  wb_b11: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS'] }, // Un objeto mencionado en la Biblia
  wb_b12: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'FRUITS', 'VEGETABLES', 'FLOWERS_TREES_PLANTS'] }, // Un alimento o planta mencionado en la Biblia
  wb_b13: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_VALUES_VIRTUES', 'BIBLE_GOD_NAMES_TITLES', 'BIBLE_VERBS'] }, // Una palabra de alabanza o adoración
  wb_b14: { banks: ['BIBLE_VALUES_VIRTUES', 'BIBLE_OBJECTS_PLANTS_TERMS'], extra: ['armadura', 'calzado', 'casco', 'cinturon', 'coraza', 'escudo', 'espada', 'espiritu', 'evangelio', 'fe', 'justicia', 'oracion', 'palabra', 'paz', 'salvacion', 'verdad', 'yelmo'] }, // Una pieza de la armadura de Dios o virtud espiritual
  wb_b15: { banks: ['BIBLE_DISCIPLES_APOSTLES'] }, // Un discípulo, apóstol o misionero bíblico
  wb_b16: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_VERBS', 'BIBLE_PLACES', 'BIBLE_OT_PEOPLE', 'BIBLE_NT_PEOPLE'] }, // Una palabra relacionada con un milagro de la Biblia
  wb_b17: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_VALUES_VIRTUES', 'BIBLE_VERBS', 'BIBLE_ANIMALS'] }, // Una enseñanza o tema de las parábolas de Jesús
  wb_b18: { banks: ['BIBLE_VERBS', 'BIBLE_VALUES_VIRTUES', 'GENERAL_ACTIVITIES_CONCEPTS'] }, // Una forma práctica de mostrar amor al prójimo
  wb_b19: { banks: ['ANIMALS_ALL', 'FLOWERS_TREES_PLANTS', 'WEATHER_NATURE', 'SPACE_ASTRONOMY', 'FRUITS', 'VEGETABLES', 'BIBLE_ANIMALS'], extra: ['adan', 'agua', 'aire', 'amanecer', 'animales', 'arbol', 'arcoiris', 'arena', 'astro', 'atardecer', 'ave', 'aves', 'ballena', 'bestia', 'bosque', 'brisa', 'campo', 'cielo', 'cielos', 'colina', 'cordero', 'costilla', 'creacion', 'desierto', 'dia', 'eden', 'espacio', 'estrella', 'estrellas', 'eva', 'familia', 'fauna', 'firmamento', 'flora', 'flor', 'flores', 'fruto', 'fuego', 'galaxia', 'ganado', 'gente', 'hierba', 'huerto', 'hombre', 'humanidad', 'humano', 'insecto', 'isla', 'jardin', 'lago', 'leon', 'lluvia', 'lumbrera', 'luna', 'luz', 'mañana', 'mar', 'mares', 'metal', 'montaña', 'monte', 'mujer', 'mundo', 'naturaleza', 'nieve', 'noche', 'nube', 'oceano', 'oro', 'oscuridad', 'oveja', 'pajaro', 'paloma', 'paraiso', 'pasto', 'peces', 'persona', 'pez', 'piedra', 'planeta', 'planta', 'plantas', 'playa', 'polvo', 'prado', 'reptil', 'rio', 'roca', 'rocio', 'sabado', 'selva', 'semilla', 'serpiente', 'sol', 'tarde', 'tiempo', 'tierra', 'universo', 'vaca', 'valle', 'verdura', 'vida', 'viento', 'volcan'] }, // Algo creado por Dios en Génesis
  wb_b20: { banks: ['BIBLE_PEOPLES_TRIBES', 'BIBLE_PLACES'] }, // Un pueblo, tribu o nación de los tiempos bíblicos
  wb_b21: { banks: ['BIBLE_CHRISTIAN_ARTISTS'] }, // Un cantante o banda de música cristiana
  wb_b22: { banks: ['BIBLE_VALUES_VIRTUES', 'BIBLE_GOD_NAMES_TITLES', 'BIBLE_OBJECTS_PLANTS_TERMS'] }, // Una promesa o bendición que Dios nos da
  wb_b23: { banks: ['BIBLE_VALUES_VIRTUES', 'BIBLE_OBJECTS_PLANTS_TERMS', 'GENERAL_ACTIVITIES_CONCEPTS', 'EMOTIONS_FEELINGS', 'FOODS_GENERAL', 'FRUITS'] }, // Algo por lo cual dar gracias a Dios hoy
  wb_b24: {
    banks: ['PROFESSIONS'],
    extra: [
      'agricultor', 'alfarero', 'anciano', 'apostol', 'arquitecto', 'artesano', 'bodeguero',
      'camellero', 'cantor', 'capitan', 'carpintero', 'carretero', 'cazador', 'centurion', 'cocinero',
      'comerciante', 'consejero', 'constructor', 'copero', 'curtidor', 'diacono', 'discipulo',
      'doctor', 'enviado', 'escriba', 'escultor', 'espia', 'evangelista', 'fabricante', 'fariseo',
      'ganadero', 'gobernador', 'guardia', 'guerrero', 'herrero', 'hilandera', 'hortelano',
      'interprete', 'jardinero', 'jefe', 'joyero', 'juez', 'labrador', 'leñador', 'levita',
      'maestro', 'mago', 'marinero', 'mayordomo', 'medico', 'mensajero', 'mercader', 'militar',
      'minero', 'ministro', 'misionero', 'molinero', 'musico', 'navegante', 'obrero', 'orfebre',
      'panadero', 'partera', 'pastor', 'perfumero', 'pescador', 'picapedrero', 'pintor', 'platero',
      'portero', 'posadero', 'predicador', 'principe', 'profeta', 'publicano', 'rabi', 'recaudador',
      'reina', 'rey', 'sabio', 'sacerdote', 'sastre', 'segador', 'sembrador', 'senador', 'servidor',
      'siervo', 'soldado', 'sumo sacerdote', 'talabartero', 'tejedor', 'tendero', 'tesorero',
      'tintorera', 'trabajador', 'vendedor', 'vigia', 'viñador', 'zapatero'
    ]
  }, // Un oficio o profesión en tiempos bíblicos
  wb_b25: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_NT_PEOPLE', 'BIBLE_PLACES', 'BIBLE_VALUES_VIRTUES', 'BIBLE_ANIMALS'], extra: ['adoracion', 'alegria', 'amor', 'angel', 'angeles', 'anunciacion', 'asno', 'belen', 'bendicion', 'buey', 'burro', 'camello', 'canto', 'censo', 'cielo', 'cordero', 'diciembre', 'dios', 'emanuel', 'emmanuel', 'establo', 'estrella', 'estrella de belen', 'familia', 'fe', 'gabriel', 'gloria', 'gozo', 'herodes', 'hijo', 'humildad', 'incienso', 'israel', 'jesus', 'jose', 'judea', 'lucas', 'luz', 'magos', 'maria', 'mateo', 'mesias', 'milagro', 'mirra', 'nacimiento', 'navidad', 'nazaret', 'niño', 'niño jesus', 'noche', 'nochebuena', 'ofrenda', 'oriente', 'oro', 'oveja', 'paja', 'pañales', 'pastor', 'pastores', 'paz', 'pesebre', 'posada', 'profecia', 'promesa', 'regalo', 'regalos', 'rey', 'reyes', 'reyes magos', 'sabios', 'salvacion', 'salvador', 'señal', 'sueño', 'tesoro', 'vida', 'villancico', 'virgen'] }, // Algo relacionado con el nacimiento de Jesús
  wb_b26: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_VALUES_VIRTUES', 'BIBLE_GOD_NAMES_TITLES', 'BIBLE_VERBS', 'WEATHER_NATURE'] }, // Una palabra frecuente en el libro de Salmos
  wb_b27: { banks: ['BIBLE_VALUES_VIRTUES', 'BIBLE_VERBS', 'BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_SINS_AVOID'] }, // Un consejo sabio de Proverbios
  wb_b28: { banks: ['BIBLE_OT_PEOPLE', 'BIBLE_NT_PEOPLE'] }, // Un personaje que vio un milagro extraordinario
  wb_b29: { banks: ['BIBLE_VALUES_VIRTUES', 'POSITIVE_ADJECTIVES'] }, // Una cualidad de un buen líder o servidor
  wb_b30: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_VALUES_VIRTUES', 'BIBLE_GOD_NAMES_TITLES', 'BIBLE_VERBS', 'BIBLE_BOOKS', 'BIBLE_PLACES', 'BIBLE_OT_PEOPLE', 'BIBLE_NT_PEOPLE'] }, // Una palabra importante que aparece en la Biblia
  wb_b31: { banks: ['BIBLE_OT_PEOPLE', 'BIBLE_NT_PEOPLE'] }, // Un personaje bíblico muy valiente
  wb_b32: { banks: ['MUSIC_INSTRUMENTS_GENRES', 'BIBLE_OBJECTS_PLANTS_TERMS'] }, // Un instrumento musical mencionado en la Biblia o en la alabanza
  wb_b33: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_PLACES', 'BIBLE_OT_PEOPLE', 'BIBLE_VALUES_VIRTUES', 'BIBLE_ANIMALS'], extra: ['aaron', 'agua', 'alianza', 'altar', 'amalec', 'amor', 'arca', 'arena', 'becerro', 'canaan', 'calor', 'campamento', 'carpa', 'codorniz', 'columna', 'columna de fuego', 'columna de nube', 'cordero', 'cuarenta', 'desierto', 'diez mandamientos', 'dios', 'egipto', 'esclavitud', 'exodo', 'faraon', 'fe', 'fuego', 'guia', 'hebreos', 'horeb', 'idolo', 'israel', 'jehova', 'jetro', 'josue', 'caleb', 'ley', 'liberacion', 'libertad', 'madian', 'mana', 'mandamiento', 'mandamientos', 'mar', 'mar rojo', 'mara', 'milagro', 'miriam', 'moises', 'monte', 'monte sinai', 'nube', 'obediencia', 'ofrenda', 'oro', 'pacto', 'pan', 'pascua', 'peña', 'piedra', 'plaga', 'plagas', 'promesa', 'provision', 'pueblo', 'rana', 'roca', 'sacerdote', 'sacrificio', 'salvacion', 'sangre', 'serpiente', 'sinai', 'sol', 'tabernaculo', 'tablas', 'tienda', 'tierra prometida', 'tribu', 'vara', 'zarza', 'zarza ardiente'] }, // Algo relacionado con el Éxodo o el desierto de Israel
  wb_b34: { banks: ['BIBLE_ANIMALS', 'ANIMALS_ALL', 'BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_VALUES_VIRTUES'], extra: ['agua', 'aguacero', 'alianza', 'altar', 'animales', 'ararat', 'arbol', 'arca', 'arcoiris', 'aves', 'barco', 'barmiz', 'bestias', 'brea', 'cam', 'carpintero', 'cielo', 'construccion', 'cuarenta', 'cuervo', 'diluvio', 'dios', 'especies', 'familia', 'fe', 'fuentes', 'ganado', 'gofer', 'historia', 'hijos', 'hoja', 'inundacion', 'jafet', 'juicio', 'justo', 'lluvia', 'madera', 'mar', 'martillo', 'montaña', 'monte', 'monte ararat', 'mundo', 'nave', 'noe', 'nube', 'obediencia', 'ofrenda', 'ola', 'olivo', 'pacto', 'pajaro', 'paloma', 'pareja', 'parejas', 'pecado', 'peña', 'piso', 'promesa', 'proteccion', 'puerta', 'rama', 'refugio', 'rescate', 'salvacion', 'sem', 'señal', 'techo', 'tempestad', 'tierra', 'tormenta', 'ventana', 'vida'] }, // Algo relacionado con el Arca de Noé y el Diluvio
  wb_b35: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_VALUES_VIRTUES', 'BIBLE_OT_PEOPLE'], extra: ['armadura', 'arroyo', 'batalla', 'burla', 'cabeza', 'campamento', 'casco', 'cinco', 'confianza', 'coraje', 'coraza', 'corazon', 'dardo', 'david', 'desafio', 'dios', 'ejercito', 'ela', 'enemigo', 'escudo', 'espada', 'fe', 'filisteo', 'filisteos', 'frente', 'fuerza', 'gat', 'gigante', 'gloria', 'goliat', 'guerra', 'guerrero', 'hermanos', 'hierro', 'honda', 'isai', 'israel', 'jabalina', 'jehova', 'joven', 'lanza', 'leon', 'lucha', 'miedo', 'nombre', 'oso', 'oveja', 'ovejas', 'pan', 'pastor', 'piedra', 'piedras', 'poder', 'pueblo', 'queso', 'reto', 'rey', 'rio', 'samuel', 'saul', 'soldado', 'triunfo', 'valiente', 'valentia', 'valle', 'valle de ela', 'vara', 'vencedor', 'victoria', 'yelmo', 'zurron'] }, // Algo relacionado con la historia de David y Goliat
  wb_b36: { banks: ['BIBLE_ANIMALS', 'BIBLE_PLACES', 'BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_VALUES_VIRTUES', 'BIBLE_OT_PEOPLE', 'BIBLE_NT_PEOPLE'], extra: ['agua', 'ancla', 'arrepentimiento', 'ayuno', 'ballena', 'barca', 'barco', 'bodega', 'borda', 'calabaza', 'calabacera', 'calma', 'capitan', 'carga', 'chipre', 'creta', 'cuerda', 'desobediencia', 'dios', 'estomago', 'galilea', 'golpe', 'gracia', 'gusano', 'huida', 'huir', 'isla', 'jesus', 'jonas', 'jope', 'lago', 'macedonia', 'malta', 'mar', 'marineros', 'mastil', 'mediterraneo', 'mensaje', 'milagro', 'misericordia', 'naufragio', 'nave', 'ninive', 'obediencia', 'oceano', 'ola', 'olas', 'oracion', 'orar', 'pablo', 'pasaje', 'pecado', 'pedro', 'perdon', 'pescador', 'pez', 'planta', 'playa', 'predicacion', 'predicar', 'profeta', 'proa', 'puerto', 'red', 'remo', 'rey', 'salvacion', 'silicio', 'sol', 'sombra', 'suerte', 'sueño', 'tarsis', 'tempestad', 'tierra', 'timon', 'tormenta', 'tres', 'tripulacion', 'vela', 'viaje', 'vientre', 'viento', 'vomito'] }, // Algo relacionado con Jonás o viajes en barco en la Biblia
  wb_b37: { banks: ['BIBLE_VALUES_VIRTUES', 'BIBLE_BOOKS', 'BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_OT_PEOPLE'], extra: ['acertijo', 'adoracion', 'alegria', 'altar', 'amor', 'arca', 'arquitectura', 'bebe', 'betsabe', 'bronce', 'cantares', 'cantar', 'castillo', 'cedro', 'ciencia', 'conocimiento', 'consejo', 'construccion', 'corazon', 'corona', 'david', 'decision', 'dios', 'discernimiento', 'eclesiastes', 'entendimiento', 'espada', 'esposas', 'especias', 'fama', 'fe', 'gloria', 'gobierno', 'herencia', 'hijo', 'hijos', 'hiram', 'honor', 'humildad', 'incienso', 'inteligencia', 'israel', 'jerusalen', 'joyas', 'juez', 'juicio', 'justicia', 'leones', 'libano', 'libro', 'madera', 'madre', 'madres', 'marfil', 'metal', 'natan', 'niño', 'noche', 'ofrenda', 'oracion', 'oro', 'palacio', 'paz', 'piedras', 'plata', 'poder', 'poesia', 'proverbios', 'prudencia', 'pueblo', 'reina', 'reina de saba', 'reino', 'rey', 'riqueza', 'riquezas', 'saba', 'sabiduria', 'sabio', 'sacrificio', 'salomon', 'sueño', 'temor', 'templo', 'tesoro', 'tiro', 'trono', 'verdad'] }, // Algo relacionado con Salomón y la sabiduría
  wb_b38: { banks: ['BIBLE_VALUES_VIRTUES', 'BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_OT_PEOPLE', 'BIBLE_PLACES'], extra: ['abednego', 'agua', 'amigos', 'angel', 'animales', 'arrodillarse', 'ayuno', 'babilonia', 'banquete', 'belsasar', 'bestia', 'boca', 'calor', 'cautiverio', 'cielo', 'comida', 'confianza', 'coraje', 'corte', 'cuarto', 'cueva', 'daniel', 'dario', 'decreto', 'dieta', 'dios', 'edicto', 'envidia', 'escritura', 'estatua', 'estrella', 'exilio', 'fe', 'fidelidad', 'foso', 'fuego', 'garras', 'gloria', 'hambre', 'horno', 'humo', 'idolo', 'imagen', 'instrumento', 'integridad', 'interpretacion', 'jerusalen', 'joven', 'jovenes', 'juda', 'juicio', 'justicia', 'legumbres', 'leon', 'leones', 'ley', 'llama', 'llamas', 'mano', 'medos', 'mesac', 'milagro', 'musica', 'nabucodonosor', 'noche', 'obediencia', 'oracion', 'orar', 'oro', 'palacio', 'pared', 'persas', 'piedra', 'poder', 'profecia', 'profeta', 'proteccion', 'prueba', 'reino', 'rescate', 'rey', 'ropa', 'sabiduria', 'sadrac', 'salvacion', 'sello', 'sueño', 'sueños', 'temor', 'testimonio', 'trampa', 'tres', 'trompeta', 'valentia', 'vegetales', 'ventana', 'verduras', 'victoria', 'vino', 'vision'] }, // Algo relacionado con Daniel, el horno o los leones
  wb_b39: { banks: ['BIBLE_VALUES_VIRTUES', 'BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_OT_PEOPLE', 'BIBLE_PLACES'], extra: ['abundancia', 'agua', 'alimento', 'almacen', 'amor', 'anillo', 'años', 'arrepentimiento', 'belen', 'bendicion', 'benjamin', 'booz', 'cadena', 'campo', 'canaan', 'carcel', 'carro', 'cebada', 'celos', 'cisterna', 'colores', 'comida', 'compasion', 'copa', 'copero', 'cosecha', 'dinero', 'dios', 'egipto', 'elimelec', 'envidia', 'era', 'esclavitud', 'esclavo', 'espiga', 'espigas', 'esposa', 'estrellas', 'extranjera', 'familia', 'faraon', 'fe', 'fidelidad', 'foso', 'gobernador', 'gracia', 'granero', 'grano', 'hambre', 'hambruna', 'herencia', 'hermanos', 'hijo', 'hogar', 'humildad', 'interpretacion', 'israel', 'jacob', 'jose', 'juda', 'justicia', 'lagrimas', 'lealtad', 'lino', 'luna', 'maiz', 'manto', 'matrimonio', 'mercaderes', 'miedo', 'miel', 'moab', 'mujer', 'nilo', 'noemi', 'obed', 'orfa', 'oro', 'ovejas', 'padre', 'palacio', 'pan', 'panadero', 'pariente', 'perdon', 'piedad', 'plata', 'poder', 'potifar', 'pozo', 'prision', 'proposito', 'proteccion', 'provision', 'pueblo', 'raquel', 'reconciliacion', 'redentor', 'rescate', 'rey', 'ruben', 'rut', 'ruth', 'sabiduria', 'saco', 'salvacion', 'sangre', 'segadores', 'semilla', 'servicio', 'siete', 'sol', 'suegra', 'sueño', 'sueños', 'tierra', 'trigo', 'tunica', 'vacas', 'viaje', 'vida', 'viuda'] }, // Algo relacionado con José en Egipto o Rut
  wb_b40: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_NT_PEOPLE', 'BIBLE_VALUES_VIRTUES', 'BIBLE_PLACES'], extra: ['abrazo', 'alegria', 'aleluya', 'amanecer', 'amor', 'angel', 'angeles', 'apóstol', 'apostol', 'arimatea', 'arrepentimiento', 'ascension', 'ayuno', 'barrabas', 'bautismo', 'bendicion', 'beso', 'betania', 'burro', 'caifas', 'calvario', 'camino', 'cena', 'centurion', 'cielo', 'clavo', 'clavos', 'copa', 'cordero', 'corona', 'corona de espinas', 'cruz', 'crucifixion', 'cuerpo', 'dios', 'discipulo', 'discipulos', 'domingo', 'dolor', 'emaus', 'entrega', 'esperanza', 'espinas', 'espiritu', 'esponja', 'eterno', 'evangelio', 'fe', 'fiesta', 'galilea', 'gallo', 'getsemani', 'gloria', 'golgota', 'gracia', 'guardia', 'heridas', 'herodes', 'hosanna', 'huerto', 'huellas', 'iglesia', 'inscripcion', 'jerusalen', 'jesus', 'jesucristo', 'jose', 'juan', 'judas', 'jueves', 'juicio', 'justicia', 'ladrón', 'ladron', 'lagrimas', 'lanza', 'latigo', 'lavamiento', 'libertad', 'lienzo', 'lino', 'luz', 'madero', 'madrugada', 'magdalena', 'manos', 'manto', 'maria', 'maría magdalena', 'mesias', 'milagro', 'misericordia', 'muerte', 'mujeres', 'olivos', 'oracion', 'palmas', 'pan', 'pascua', 'pasion', 'paz', 'pecado', 'pedro', 'perdon', 'perfume', 'piedra', 'pilato', 'poder', 'promesa', 'ramos', 'redencion', 'reino', 'resucito', 'resurreccion', 'rey', 'roca', 'romanos', 'sabado', 'sacrificio', 'salvacion', 'salvador', 'sangre', 'santa cena', 'semana santa', 'señor', 'sepulcro', 'soldado', 'sudario', 'sufrimiento', 'templo', 'tercer dia', 'terremoto', 'testigo', 'tinieblas', 'tomas', 'traicion', 'triunfo', 'tumba', 'tunica', 'ultima cena', 'unguento', 'vacio', 'velo', 'victoria', 'vida', 'viernes', 'viernes santo', 'vinagre', 'vino'] }, // Algo relacionado con la resurrección y Semana Santa
  wb_b41: { banks: ['BIBLE_NT_EPISTLES'] }, // Una carta o epístola del Nuevo Testamento
  wb_b42: { banks: ['BIBLE_JUDGES_PRIESTS_PATRIARCHS'] }, // Un juez, sacerdote o patriarca del Antiguo Testamento
  wb_b43: { banks: ['BIBLE_PROPHETS'] }, // Un profeta del Antiguo Testamento
  wb_b44: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_GOD_NAMES_TITLES', 'BIBLE_VALUES_VIRTUES', 'WEATHER_NATURE'], extra: ['aceite', 'agua', 'agua viva', 'aire', 'aliento', 'amor', 'antorcha', 'arca', 'arcoiris', 'brisa', 'cielo', 'columna', 'consolador', 'dios', 'don', 'dones', 'espiritu', 'estrella', 'fuego', 'fuente', 'gloria', 'gozo', 'gracia', 'guia', 'incienso', 'lampara', 'lenguas', 'lenguas de fuego', 'lluvia', 'luz', 'manantial', 'nube', 'olivo', 'paloma', 'paz', 'pentecostes', 'poder', 'presencia', 'rio', 'rocio', 'sello', 'soplo', 'templo', 'tormenta', 'trueno', 'uncion', 'viento', 'voz', 'zarza'] }, // Un símbolo del Espíritu Santo o de la presencia de Dios
  wb_b45: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'FRUITS', 'FLOWERS_TREES_PLANTS'] }, // Una fruta, semilla o árbol mencionado en la Biblia
  wb_b46: { banks: ['BIBLE_GOD_NAMES_TITLES', 'BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_ANIMALS', 'WEATHER_NATURE'], extra: ['agua', 'agua viva', 'alfa', 'amigo', 'ancla', 'arbol', 'buen pastor', 'camino', 'castillo', 'cielo', 'cordero', 'cuerpo', 'escudo', 'espada', 'estrella', 'flor', 'fuego', 'fuente', 'grano', 'guia', 'higuera', 'iglesia', 'juez', 'lampara', 'leon', 'levadura', 'lirio', 'luz', 'maestro', 'manantial', 'medico', 'mesa', 'mostaza', 'novio', 'omega', 'oveja', 'ovejas', 'paloma', 'pan', 'pan de vida', 'pampano', 'pastor', 'paz', 'perla', 'pescador', 'piedra', 'piedra angular', 'pozo', 'puerta', 'raiz', 'rama', 'rebaño', 'red', 'refugio', 'resurreccion', 'rey', 'rio', 'roca', 'rosa', 'sal', 'sarmiento', 'sembrador', 'semilla', 'sol', 'templo', 'tesoro', 'trigo', 'verdad', 'vid', 'vida', 'viña'] }, // Una metáfora que usó Jesús
  wb_b47: {
    banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_VERBS'],
    extra: [
      'accion social', 'adolescentes', 'adoracion', 'alabanza', 'ancianos', 'apoyo', 'arte', 'aseo',
      'audio', 'audiovisual', 'ayuda', 'baile', 'banda', 'bautismo', 'benevolencia', 'biblia',
      'bienvenida', 'caballeros', 'cafeteria', 'camaras', 'campamento', 'canto', 'carcel',
      'carceles', 'catequesis', 'celula', 'celulas', 'cocina', 'comunicacion', 'comunicaciones',
      'consejeria', 'consolidacion', 'coro', 'creatividad', 'cuidado', 'cuna', 'damas', 'danza',
      'deporte', 'deportes', 'diaconado', 'diaconos', 'direccion', 'discipulado', 'diseño',
      'drama', 'educacion', 'enseñanza', 'escuela biblica', 'escuela dominical', 'estacionamiento',
      'evangelismo', 'eventos', 'familia', 'familias', 'finanzas', 'fotografia', 'grupos',
      'hospitales', 'hospitalidad', 'hombres', 'iluminacion', 'infantil', 'intercesion', 'internet',
      'jovenes', 'juvenil', 'kids', 'liderazgo', 'limpieza', 'liturgia', 'logistica', 'luces',
      'maestros', 'mantenimiento', 'matrimonios', 'medios', 'mensajeria', 'misericordia', 'mision',
      'misiones', 'mujeres', 'multimedia', 'musica', 'niñez', 'niños', 'obra social', 'ofrenda',
      'oracion', 'orden', 'orquesta', 'padres', 'pandero', 'parejas', 'parqueo', 'pastoral',
      'pastores', 'predicacion', 'prejuveniles', 'primera infancia', 'produccion', 'proyeccion',
      'protocolo', 'publicidad', 'recepcion', 'redes', 'redes sociales', 'salud', 'seguridad',
      'servicio', 'servidores', 'social', 'solteros', 'sonido', 'teatro', 'tecnologia', 'teologia',
      'tercera edad', 'tesoreria', 'transmision', 'transporte', 'ujier', 'ujieres', 'varones',
      'video', 'visitacion', 'visitas', 'voluntariado'
    ]
  }, // Un ministerio o área de servicio en la iglesia
  wb_b48: { banks: ['BIBLE_VALUES_VIRTUES', 'BIBLE_GOD_NAMES_TITLES', 'BIBLE_OBJECTS_PLANTS_TERMS', 'GENERAL_ACTIVITIES_CONCEPTS', 'EMOTIONS_FEELINGS'] }, // Una razón para celebrar y gozarnos en el Señor
  wb_b49: { banks: ['BIBLE_VERBS', 'BIBLE_VALUES_VIRTUES', 'BIBLE_OBJECTS_PLANTS_TERMS'] }, // Un hábito espiritual saludable
  wb_b50: { banks: ['BIBLE_VALUES_VIRTUES', 'GENERAL_ACTIVITIES_CONCEPTS', 'BIBLE_OBJECTS_PLANTS_TERMS', 'EMOTIONS_FEELINGS', 'HEALTH_HOSPITAL_PHARMACY'] }, // Algo por lo que solemos pedir en oración
  wb_b51: { banks: ['BIBLE_YOUNG_PEOPLE'] }, // Un joven o niño destacado en la Biblia
  wb_b52: {
    banks: [],
    extra: [
      'abuela', 'abuelo', 'abuelos', 'adoptado', 'ahijado', 'amado', 'ancestro', 'antepasado',
      'bisabuelo', 'bisnieto', 'casado', 'compañero', 'concubina', 'concuñado', 'consuegro',
      'criado', 'cuñada', 'cuñado', 'descendiente', 'esposa', 'esposo', 'esposos', 'familia',
      'familiar', 'gemelo', 'gemelos', 'generacion', 'heredero', 'hermana', 'hermanastra',
      'hermanastro', 'hermano', 'hermanos', 'hija', 'hijastra', 'hijastro', 'hijo', 'hijos',
      'hogar', 'huerfano', 'linaje', 'madrastra', 'madre', 'mama', 'marido', 'matrimonio',
      'mellizo', 'mujer', 'nieta', 'nieto', 'niño', 'novia', 'novio', 'nuera', 'padrastro',
      'padre', 'padres', 'papa', 'pareja', 'pariente', 'patriarca', 'prima', 'primogenito', 'primo',
      'progenitor', 'prometida', 'prometido', 'sangre', 'sobrina', 'sobrino', 'suegra', 'suegro',
      'tia', 'tio', 'tribu', 'varon', 'viuda', 'viudo', 'yerno'
    ]
  }, // Una relación familiar mencionada en la Biblia
  wb_b53: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'MATERIALS_METALS_STONES'] }, // Algo que había en el Tabernáculo o el Templo de Jerusalén
  wb_b54: { banks: ['BIBLE_WATER_BODIES', 'BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_VERBS', 'BIBLE_VALUES_VIRTUES', 'BIBLE_OT_PEOPLE', 'BIBLE_NT_PEOPLE'], extra: ['agua', 'agua viva', 'arrepentimiento', 'arroyo', 'bautismo', 'bautista', 'bautizar', 'bautizo', 'bebida', 'betesda', 'caná', 'cana', 'cantaro', 'cielo', 'cisterna', 'conversion', 'cristo', 'diluvio', 'dios', 'discipulo', 'espiritu', 'estanque', 'eunuco', 'fe', 'felipe', 'fuente', 'galilea', 'iglesia', 'inmersion', 'jesus', 'jordan', 'juan', 'juan el bautista', 'lago', 'lavamiento', 'lavar', 'limpieza', 'lluvia', 'manantial', 'mar', 'mar rojo', 'milagro', 'moises', 'naaman', 'nacimiento', 'nilo', 'noe', 'nuevo', 'obediencia', 'ola', 'pacto', 'paloma', 'pecado', 'pedro', 'perdon', 'pescado', 'pez', 'piscina', 'pozo', 'promesa', 'pureza', 'purificacion', 'renacer', 'rio', 'roca', 'rocio', 'salvacion', 'samaritana', 'sanidad', 'sed', 'señal', 'siloe', 'sumergir', 'testimonio', 'tinaja', 'tormenta', 'vida', 'vino', 'voz'] }, // Algo relacionado con el agua o el bautismo en la Biblia
  wb_b55: { banks: ['BIBLE_VALUES_VIRTUES', 'BIBLE_OBJECTS_PLANTS_TERMS', 'POSITIVE_ADJECTIVES', 'BIBLE_GOD_NAMES_TITLES'], extra: ['alegria', 'amor', 'bendicion', 'bienaventurados', 'bienaventuranza', 'cielo', 'clementes', 'compasion', 'consolacion', 'consolados', 'consuelo', 'corazon', 'dicha', 'dios', 'dulzura', 'espiritu', 'felices', 'felicidad', 'galardon', 'gozo', 'gracia', 'hambre', 'herencia', 'hijos', 'hijos de dios', 'humildad', 'humildes', 'jesus', 'justicia', 'lagrimas', 'limpios', 'lloran', 'llorar', 'mansedumbre', 'mansos', 'mateo', 'misericordia', 'misericordiosos', 'monte', 'pacificadores', 'paz', 'persecucion', 'perseguidos', 'pobres', 'premio', 'promesa', 'pureza', 'puros', 'recompensa', 'reino', 'reino de los cielos', 'saciados', 'salud', 'sed', 'sermon', 'tierra', 'verdad'] }, // Un tema de las Bienaventuranzas
  wb_b56: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_NT_PEOPLE', 'BIBLE_PLACES', 'BIBLE_VALUES_VIRTUES', 'BIBLE_VERBS'], extra: ['adoracion', 'alabanza', 'alegria', 'amor', 'ananias', 'antioquia', 'apostol', 'apostoles', 'aposento', 'aposento alto', 'arrepentimiento', 'ascension', 'atenas', 'ayuno', 'bautismo', 'bernabe', 'camino', 'carcel', 'cesarea', 'cielo', 'cincuenta', 'comunion', 'conversion', 'corinto', 'cornelio', 'creyentes', 'cristianos', 'damasco', 'diaconos', 'dios', 'discipulos', 'don', 'dones', 'dorcas', 'efeso', 'enseñanza', 'envio', 'espiritu', 'espiritu santo', 'esteban', 'estruendo', 'evangelio', 'evangelismo', 'fe', 'felipe', 'fiesta', 'filipos', 'fuego', 'gentiles', 'gloria', 'gozo', 'gracia', 'hechos', 'hermanos', 'idiomas', 'iglesia', 'jerusalen', 'jesus', 'jope', 'juan', 'judea', 'lengua', 'lenguas', 'libertad', 'lidia', 'llenos', 'lucas', 'martir', 'matias', 'milagro', 'milagros', 'mision', 'misionero', 'multitud', 'naciones', 'ofrenda', 'oracion', 'orar', 'pablo', 'palabra', 'pan', 'pedro', 'pentecostes', 'perdon', 'persecucion', 'poder', 'predicacion', 'predicar', 'priscila', 'profecia', 'promesa', 'reunion', 'roma', 'safira', 'salvacion', 'samaria', 'sanidad', 'saulo', 'señales', 'silas', 'templo', 'testigo', 'testigos', 'testimonio', 'tierra', 'timoteo', 'uncion', 'unidad', 'viento', 'vision'] }, // Algo relacionado con Pentecostés y el libro de Hechos
  wb_b57: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_GOD_NAMES_TITLES', 'BIBLE_PLACES', 'BIBLE_VALUES_VIRTUES', 'MATERIALS_METALS_STONES'], extra: ['adoracion', 'agua', 'agua de vida', 'aguila', 'alabanza', 'aleluya', 'alfa', 'altar', 'amen', 'ancianos', 'angel', 'angeles', 'apocalipsis', 'arbol', 'arbol de la vida', 'arca', 'armagedon', 'azufre', 'babilonia', 'bandera', 'batalla', 'bestia', 'blanco', 'bodas', 'caballo', 'caballos', 'cadena', 'candelabro', 'candelero', 'cantico', 'cielo', 'ciudad', 'ciudad santa', 'copa', 'copas', 'cordero', 'corona', 'cristal', 'cruz', 'dios', 'dragon', 'efeso', 'ejercito', 'esmeralda', 'esmirna', 'espada', 'espiritu', 'estrella', 'estrellas', 'eternidad', 'fiesta', 'filadelfia', 'fuego', 'gloria', 'granizo', 'guerra', 'iglesia', 'iglesias', 'incienso', 'infierno', 'isla', 'jaspe', 'jerusalen', 'jesus', 'jinete', 'jinetes', 'juan', 'juicio', 'justicia', 'lago', 'lagrima', 'lagrimas', 'lampara', 'laodicea', 'leon', 'libro', 'libro de la vida', 'lino', 'llave', 'llaves', 'luna', 'luz', 'mar', 'mar de cristal', 'martir', 'milenio', 'muerte', 'muro', 'naciones', 'nombre', 'novia', 'nube', 'nueva jerusalen', 'numero', 'omega', 'oro', 'palma', 'paraiso', 'patmos', 'paz', 'pergamo', 'perla', 'perlas', 'piedra', 'plaga', 'plagas', 'poder', 'profecia', 'promesa', 'puerta', 'puertas', 'reino', 'relampago', 'resurreccion', 'revelacion', 'rey', 'rey de reyes', 'rio', 'rollo', 'ropa', 'sangre', 'santo', 'sardis', 'satanas', 'sello', 'sellos', 'señal', 'serpiente', 'siete', 'sol', 'templo', 'terremoto', 'testigo', 'tiatira', 'tierra', 'tribu', 'tribulacion', 'triunfo', 'trompeta', 'trompetas', 'trono', 'trueno', 'tunica', 'vencedor', 'vestiduras', 'victoria', 'vida', 'vision', 'voz', 'zafiro'] }, // Algo mencionado en el libro de Apocalipsis
  wb_b58: { banks: ['MATERIALS_METALS_STONES', 'BIBLE_OBJECTS_PLANTS_TERMS'] }, // Un metal, joya o tesoro mencionado en la Biblia
  wb_b59: { banks: ['CLOTHING_ACCESSORIES', 'BIBLE_OBJECTS_PLANTS_TERMS'] }, // Una vestimenta o accesorio mencionado en la Biblia
  wb_b60: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS'], extra: ['arco', 'arma', 'armadura', 'arpon', 'ballesta', 'bandera', 'baston', 'bocina', 'caballo', 'cadena', 'carro', 'casco', 'catapulta', 'cinturon', 'coraza', 'cuchillo', 'daga', 'dardo', 'ejercito', 'escudo', 'espada', 'estandarte', 'flecha', 'fuego', 'garrote', 'guerra', 'hacha', 'honda', 'jabalina', 'lanza', 'latigo', 'maza', 'mazo', 'piedra', 'puñal', 'quijada', 'sable', 'saeta', 'soga', 'trompeta', 'vara', 'yelmo'] }, // Un arma o elemento de batalla de los relatos bíblicos
  wb_b61: { banks: ['TRANSPORT_CAR_PARTS', 'BIBLE_ANIMALS'], extra: ['andando', 'animal', 'arca', 'asna', 'asno', 'balsa', 'barca', 'barco', 'bestia', 'bote', 'buey', 'burro', 'caballo', 'camello', 'caminar', 'camino', 'canoa', 'caravana', 'carreta', 'carro', 'carroza', 'carruaje', 'dromedario', 'jumento', 'litera', 'mula', 'mulo', 'nave', 'pie', 'pies', 'pollino', 'potro', 'remo', 'sandalia', 'trineo', 'velero', 'yegua'] }, // Un medio de transporte en tiempos bíblicos
  wb_b62: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'COOKING_INGREDIENTS', 'FLOWERS_TREES_PLANTS', 'SMELL_GOOD'] }, // Una especia, perfume o aceite bíblico
  wb_b63: {
    banks: ['BIBLE_VALUES_VIRTUES', 'BIBLE_GOD_NAMES_TITLES'],
    extra: [
      'amen', 'así', 'asi', 'cielo', 'cielos', 'como', 'contra', 'cotidiano', 'culpa', 'culpas',
      'danos', 'deja', 'deuda', 'deudas', 'deudores', 'dia', 'dios', 'en', 'estas', 'gloria',
      'haga', 'hagase', 'hoy', 'jesus', 'libra', 'libranos', 'mal', 'malo', 'mateo', 'no', 'nombre',
      'nosotros', 'nuestro', 'ofenden', 'ofensa', 'ofensas', 'oracion', 'padre', 'pan', 'pecado',
      'perdon', 'perdona', 'perdonamos', 'poder', 'reino', 'santificado', 'santo', 'sea', 'señor',
      'siempre', 'siglos', 'tentacion', 'tierra', 'tu', 'tuyo', 'venga', 'voluntad'
    ]
  }, // Una palabra que aparece en el Padre Nuestro
  wb_b64: {
    banks: ['BIBLE_VALUES_VIRTUES', 'BIBLE_GOD_NAMES_TITLES'],
    extra: [
      'aceite', 'aderezas', 'agua', 'aguas', 'alma', 'amor', 'angustia', 'baston', 'bien', 'bondad',
      'cabeza', 'camino', 'caminar', 'casa', 'cayado', 'conforta', 'conmigo', 'consuelo', 'copa',
      'cuidado', 'david', 'delicados', 'descanso', 'dias', 'dios', 'enemigos', 'falta', 'faltara',
      'fe', 'fidelidad', 'guia', 'guiara', 'infundo', 'jehova', 'justicia', 'largos', 'lugar',
      'mal', 'mesa', 'miedo', 'misericordia', 'morada', 'morare', 'muerte', 'nada', 'nombre',
      'oveja', 'pastor', 'pastos', 'paz', 'prado', 'prados', 'presencia', 'proteccion', 'provision',
      'rebosa', 'rebosando', 'refugio', 'reposo', 'salmo', 'seguridad', 'senda', 'sendas', 'señor',
      'sombra', 'temere', 'temor', 'todos', 'tranquilidad', 'unges', 'valle', 'vara', 'verdes', 'vida'
    ]
  }, // Una palabra que aparece en el Salmo 23
  wb_b65: {
    banks: ['BIBLE_VALUES_VIRTUES', 'POSITIVE_ADJECTIVES', 'BIBLE_SINS_AVOID'],
    extra: [
      'acaba', 'aguanta', 'alegra', 'alegria', 'amable', 'amor', 'angel', 'angeles', 'benigno',
      'bondad', 'bondadoso', 'busca', 'caridad', 'celos', 'ciencia', 'cimbales', 'cobre', 'comprension',
      'confia', 'conocimiento', 'constancia', 'corintios', 'cree', 'creer', 'cuerpo', 'deja',
      'egoismo', 'envidia', 'espera', 'esperanza', 'eterno', 'fe', 'fidelidad', 'fuego', 'generoso',
      'goza', 'gozo', 'grande', 'guarda', 'habla', 'hombres', 'humildad', 'humilde', 'indebido',
      'injusticia', 'irrita', 'jactancioso', 'justicia', 'lenguas', 'mayor', 'metal', 'misterio',
      'montes', 'nada', 'niño', 'nunca', 'orgullo', 'orgulloso', 'pablo', 'paciencia', 'paciente',
      'paz', 'perdon', 'perfeccion', 'perfecto', 'permanece', 'persevera', 'pobres', 'profecia',
      'puro', 'rencor', 'respeto', 'sabiduria', 'sacrificio', 'sensible', 'servicial', 'sincero',
      'soberbia', 'soporta', 'sufrido', 'sufre', 'todo', 'tolerancia', 'vanidad', 'verdad'
    ]
  }, // Una cualidad del amor según 1 Corintios 13
  wb_b66: {
    banks: ['BIBLE_VALUES_VIRTUES', 'BIBLE_SINS_AVOID', 'BIBLE_OBJECTS_PLANTS_TERMS'],
    extra: [
      'adorar', 'adulterio', 'ajeno', 'alianza', 'amar', 'amor', 'arca', 'bienes', 'casa', 'celoso',
      'codicia', 'codiciar', 'cielo', 'creador', 'cumplir', 'dedo', 'descanso', 'deuteronomio',
      'dia', 'diez', 'dios', 'dioses', 'egipto', 'esclavo', 'escrito', 'escultura', 'esposa',
      'exodo', 'falso', 'falso testimonio', 'familia', 'fidelidad', 'guardar', 'honra', 'honrar',
      'hurtar', 'idolo', 'idolos', 'imagen', 'israel', 'jehova', 'juramento', 'justicia', 'ley',
      'libertad', 'madre', 'mandamiento', 'mandamientos', 'mar', 'matar', 'mentir', 'mentira',
      'moises', 'monte', 'mujer', 'nombre', 'norma', 'obediencia', 'pacto', 'padre', 'padres',
      'palabra', 'piedra', 'precepto', 'projimo', 'promesa', 'pueblo', 'regla', 'reposo',
      'respeto', 'robar', 'robo', 'sabado', 'santificar', 'santo', 'seis', 'señor', 'septimo',
      'servir', 'siervo', 'sinai', 'tablas', 'testimonio', 'tierra', 'trabajo', 'unico', 'vano',
      'verdad', 'vida'
    ]
  }, // Una palabra relacionada con los Diez Mandamientos
  wb_b67: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_NT_PEOPLE', 'BIBLE_PLACES', 'BIBLE_VERBS', 'HEALTH_HOSPITAL_PHARMACY'], extra: ['agua', 'andar', 'bartimeo', 'betesda', 'calmar', 'caminar', 'cana', 'capernaum', 'centurion', 'ciego', 'cojo', 'comida', 'cuerpo', 'curacion', 'curar', 'demonio', 'endemoniado', 'enfermedad', 'enfermo', 'epileptico', 'fe', 'fiebre', 'flujo', 'galilea', 'gadara', 'hija de jairo', 'higuera', 'jairo', 'jesus', 'lazaro', 'lepra', 'leproso', 'levanta', 'liberacion', 'lodo', 'malco', 'mano', 'mano seca', 'manto', 'mar', 'milagro', 'moneda', 'mudo', 'muerte', 'multiplicacion', 'nain', 'oido', 'ojo', 'ojos', 'oreja', 'palabras', 'pan', 'panes', 'paralitico', 'peces', 'pedro', 'pesca', 'pez', 'poder', 'resucitar', 'resurreccion', 'saliva', 'salud', 'salvacion', 'sanacion', 'sanar', 'sangre', 'sanidad', 'siervo', 'siloe', 'sordo', 'suegra', 'tempestad', 'tierra', 'tormenta', 'tumba', 'ver', 'vida', 'viento', 'vino', 'vista', 'viuda'] }, // Una sanidad o milagro que hizo Jesús
  wb_b68: { banks: ['BIBLE_PLACES', 'BIBLE_OBJECTS_PLANTS_TERMS', 'WEATHER_NATURE'] }, // Un lugar donde alguien oró o tuvo un encuentro con Dios
  wb_b69: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_VALUES_VIRTUES', 'BIBLE_GOD_NAMES_TITLES', 'BIBLE_VERBS'] }, // Una palabra común en los coros y canciones cristianas
  wb_b70: { banks: ['TRAVEL_CAMPING_ITEMS', 'BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_VALUES_VIRTUES', 'GENERAL_ACTIVITIES_CONCEPTS', 'GAMES_TOYS_HOBBIES', 'FOODS_GENERAL'] }, // Algo que disfrutas en un retiro o campamento cristiano
  wb_b71: { banks: ['BIBLE_SINS_AVOID'] }, // Una actitud que debemos evitar según la Biblia
  wb_b72: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'WEATHER_NATURE', 'FLOWERS_TREES_PLANTS', 'BIBLE_ANIMALS', 'BIBLE_VERBS'], extra: ['abono', 'agua', 'arado', 'arbol', 'ave', 'aves', 'buena tierra', 'calor', 'camino', 'campo', 'cebada', 'ciento', 'cizaña', 'corazon', 'cosecha', 'crecer', 'crecimiento', 'cultivo', 'diablo', 'dios', 'engano', 'espiga', 'espina', 'espinas', 'espinos', 'fe', 'fertil', 'fruto', 'grano', 'granja', 'hierba', 'hoja', 'hoz', 'huerto', 'jesus', 'labrador', 'lluvia', 'luz', 'maleza', 'mostaza', 'obrero', 'pajaro', 'pajaros', 'palabra', 'parabola', 'pasto', 'pedregal', 'piedra', 'piedras', 'planta', 'prado', 'preocupacion', 'profundidad', 'raiz', 'reino', 'riquezas', 'roca', 'secado', 'secar', 'segador', 'sembrador', 'sembrar', 'semilla', 'senda', 'sesenta', 'siega', 'siembra', 'sol', 'suelo', 'tierra', 'treinta', 'trigo', 'valle', 'verdad', 'vida', 'viña'] }, // Una palabra de la parábola del sembrador o del campo
  wb_b73: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_NT_PEOPLE', 'BIBLE_VALUES_VIRTUES'], extra: ['abundancia', 'agradecer', 'alimento', 'amor', 'andres', 'apostoles', 'asombro', 'barca', 'bendecir', 'bendicion', 'betsaida', 'canasta', 'canastas', 'cebada', 'cesta', 'cestas', 'cielo', 'cinco', 'comer', 'comida', 'compartir', 'compasion', 'creer', 'cuatro', 'dar', 'desierto', 'dinero', 'dios', 'discipulo', 'discipulos', 'doce', 'dos', 'fe', 'felipe', 'galilea', 'generosidad', 'gente', 'gracias', 'gratitud', 'hambre', 'hierba', 'hombres', 'jesus', 'joven', 'juan', 'lago', 'mar', 'milagro', 'milagros', 'misericordia', 'monte', 'muchacho', 'mujeres', 'multiplicacion', 'multiplicar', 'multitud', 'niño', 'niños', 'ofrenda', 'oracion', 'orar', 'pan', 'panes', 'partir', 'pasto', 'peces', 'pedazos', 'pescado', 'pescados', 'pez', 'poder', 'provision', 'recoger', 'repartir', 'saciados', 'sentarse', 'servir', 'siete', 'sobras', 'tarde'] }, // Algo relacionado con la multiplicación de los panes y peces
  wb_b74: { banks: ['BIBLE_GOD_NAMES_TITLES', 'BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_VALUES_VIRTUES'], extra: ['adoracion', 'alas', 'alegria', 'aleluya', 'alma', 'altisimo', 'amor', 'angel', 'angeles', 'arcangel', 'arca', 'arpa', 'bendicion', 'blanco', 'brillo', 'calle de oro', 'canto', 'celeste', 'celestial', 'cielo', 'cielos', 'ciudad', 'cordero', 'corona', 'cristal', 'dios', 'ejercito', 'espiritu', 'estrella', 'eternidad', 'eterno', 'fe', 'felicidad', 'gabriel', 'gloria', 'gozo', 'gracia', 'halo', 'hogar', 'hosanna', 'inmortal', 'jerusalen', 'jesus', 'luz', 'majestad', 'mansiones', 'mensajero', 'miguel', 'morada', 'musica', 'nube', 'nueva jerusalen', 'oro', 'padre', 'paraiso', 'paz', 'perla', 'perlas', 'poder', 'presencia', 'promesa', 'puerta', 'pureza', 'querubin', 'querubines', 'rafael', 'reino', 'resplandor', 'rey', 'rio', 'salvacion', 'santidad', 'santo', 'señor', 'serafin', 'serafines', 'trinidad', 'trompeta', 'trono', 'tunica', 'victoria', 'vida', 'vida eterna'] }, // Un ser celestial o palabra relacionada con el cielo
  wb_b75: { banks: ['BIBLE_WRITERS'] }, // Un personaje que escribió parte de la Biblia
  wb_b76: { banks: ['BIBLE_OT_PEOPLE', 'BIBLE_NT_PEOPLE'] }, // Un personaje famoso por su paciencia o fe
  wb_b77: { banks: ['BIBLE_VALUES_VIRTUES', 'BIBLE_VERBS', 'BIBLE_OBJECTS_PLANTS_TERMS', 'GENERAL_ACTIVITIES_CONCEPTS'] }, // Un don espiritual o talento para servir a otros
  wb_b78: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_VERBS', 'BIBLE_VALUES_VIRTUES', 'COUNTRIES_CITIES_WORLD', 'BIBLE_PLACES', 'TRAVEL_CAMPING_ITEMS'] }, // Algo relacionado con las misiones y compartir el evangelio
  wb_b79: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_VALUES_VIRTUES', 'BIBLE_ANIMALS', 'FOODS_GENERAL', 'FRUITS', 'DRINKS'], extra: ['abundancia', 'aceite', 'agua', 'alimento', 'amor', 'arca', 'ayuda', 'bendicion', 'canaan', 'carne', 'cielo', 'codornices', 'codorniz', 'comida', 'cuidado', 'desierto', 'dinero', 'dios', 'espiritu', 'familia', 'fe', 'fuego', 'fuente', 'gracia', 'guia', 'harina', 'herencia', 'hogar', 'israel', 'jesus', 'leche', 'ley', 'libertad', 'lluvia', 'luz', 'mana', 'miel', 'milagro', 'moises', 'nube', 'ofrenda', 'oro', 'oveja', 'pacto', 'pan', 'paz', 'peces', 'peña', 'pescado', 'piedra', 'plata', 'pozo', 'promesa', 'proteccion', 'provision', 'pueblo', 'refugio', 'rey', 'rio', 'roca', 'ropa', 'sabiduria', 'salud', 'salvacion', 'sandalias', 'sanidad', 'sol', 'tabernaculo', 'techo', 'tierra', 'tierra prometida', 'trabajo', 'trigo', 'uva', 'vestido', 'victoria', 'vida', 'vino'] }, // Algo que Dios dio a su pueblo como provisión
  wb_b80: { banks: ['BIBLE_VALUES_VIRTUES', 'POSITIVE_ADJECTIVES', 'GENERAL_ACTIVITIES_CONCEPTS'] }, // Un valor fundamental para un hogar cristiano
  wb_b81: { banks: ['BIBLE_VERBS'] }, // Un verbo que la Biblia nos manda practicar
  wb_b82: { banks: ['BIBLE_VERBS', 'BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_VALUES_VIRTUES', 'BIBLE_CHRISTIAN_ARTISTS'] }, // Algo que te ayuda a crecer en tu fe cada día
  wb_b83: { banks: ['BIBLE_VALUES_VIRTUES', 'BIBLE_GOD_NAMES_TITLES', 'BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_VERBS'] }, // Una palabra que describe la gracia y el perdón de Dios
  wb_b84: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_OT_PEOPLE', 'BIBLE_PLACES', 'BIBLE_VALUES_VIRTUES', 'TOOLS_HARDWARE'], extra: ['agua', 'albañil', 'alianza', 'altar', 'amigos', 'arca', 'arma', 'armas', 'artajerjes', 'ayuno', 'babilonia', 'batalla', 'bendicion', 'bocina', 'bocinas', 'caleb', 'canaan', 'casa', 'ciudad', 'colina', 'conquista', 'construccion', 'construir', 'copero', 'cordon', 'cordon rojo', 'corneta', 'cuerda', 'defensa', 'derrumbe', 'dios', 'edificar', 'ejercito', 'enemigo', 'escombro', 'esdras', 'espada', 'espia', 'espias', 'esfuerzo', 'familia', 'fe', 'fiesta', 'firmeza', 'fortaleza', 'fuerza', 'grito', 'guardia', 'guerra', 'herramienta', 'israel', 'jerico', 'jerusalen', 'jordan', 'josue', 'juda', 'ladrillo', 'lanza', 'ley', 'lider', 'llanto', 'lucha', 'madera', 'martillo', 'milagro', 'muralla', 'murallas', 'muro', 'muros', 'nehemias', 'obediencia', 'obra', 'oracion', 'orar', 'orden', 'palacio', 'pared', 'perseverancia', 'persia', 'piedra', 'piedras', 'plan', 'poder', 'portal', 'promesa', 'proteccion', 'pueblo', 'puerta', 'puertas', 'rahab', 'reconstruccion', 'reconstruir', 'reino', 'restauracion', 'rey', 'rio', 'roca', 'rojo', 'ruinas', 'sacerdote', 'sacerdotes', 'salvacion', 'sanbalat', 'señal', 'septimo', 'shofar', 'siete', 'silencio', 'soldado', 'templo', 'tierra', 'tobias', 'torre', 'trabajo', 'triunfo', 'trompeta', 'trompetas', 'unidad', 'union', 'valentia', 'victoria', 'vigilia', 'vuelta', 'vueltas'] }, // Algo relacionado con Nehemías, Jericó o murallas bíblicas
  wb_b85: { banks: ['BIBLE_WATER_BODIES', 'BIBLE_PLACES'] }, // Un cuerpo de agua mencionado en la Biblia
  wb_b86: { banks: ['BIBLE_OT_PEOPLE', 'BIBLE_NT_PEOPLE'] }, // Un personaje que habló directamente con Dios o un ángel
  wb_b87: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'PARTY_BIRTHDAY_WEDDING'], extra: ['adoracion', 'alabanza', 'alegria', 'alianza', 'año', 'banquete', 'boda', 'bodas', 'bodas de cana', 'cabañas', 'cana', 'cantico', 'celebracion', 'cena', 'cosecha', 'danza', 'dedicacion', 'descanso', 'dios', 'enramadas', 'expiacion', 'fiesta', 'fiestas', 'gozo', 'hanukkah', 'iglesia', 'israel', 'jerusalen', 'jubileo', 'libertad', 'luces', 'luna', 'musica', 'navidad', 'ofrenda', 'palmas', 'pan', 'panes sin levadura', 'pascua', 'pentecostes', 'perdon', 'pesaj', 'primicias', 'purim', 'regocijo', 'reposo', 'resurreccion', 'reunion', 'sabado', 'sacrificio', 'santa cena', 'semanas', 'shabat', 'shofar', 'sucot', 'tabernaculos', 'templo', 'trompetas', 'ultima cena', 'vino', 'yom kipur'] }, // Una fiesta o celebración bíblica
  wb_b88: { banks: ['BIBLE_VALUES_VIRTUES', 'POSITIVE_ADJECTIVES', 'BIBLE_VERBS', 'EMOTIONS_FEELINGS'] }, // Una palabra de aliento que le dirías a alguien desanimado
  wb_b89: { banks: ['BIBLE_PLACES'], extra: ['acaya', 'antioquia', 'arabia', 'atenas', 'berea', 'cesarea', 'chipre', 'cilicia', 'colosas', 'corinto', 'creta', 'damasco', 'derbe', 'efeso', 'españa', 'filipos', 'frigia', 'galacia', 'grecia', 'iconio', 'ilirico', 'italia', 'jerusalen', 'judea', 'laodicea', 'listra', 'macedonia', 'malta', 'mileto', 'mira', 'pafos', 'panfilia', 'perge', 'pisidia', 'ptolemaida', 'rodas', 'roma', 'salamina', 'samos', 'seleucia', 'sidon', 'siracusa', 'siria', 'tarso', 'tesalonica', 'tiro', 'troas'] }, // Una ciudad visitada por el apóstol Pablo
  wb_b90: { banks: ['BIBLE_OT_PEOPLE', 'BIBLE_NT_PEOPLE'] }, // Un personaje que se arrepintió y cambió su vida en la Biblia
  wb_b91: { banks: ['WEATHER_NATURE', 'SPACE_ASTRONOMY', 'FLOWERS_TREES_PLANTS', 'BIBLE_ANIMALS'] }, // Un elemento de la naturaleza mencionado en los Salmos
  wb_b92: { banks: [], extra: ['ana', 'asaf', 'coro', 'david', 'debora', 'eliseo', 'etan', 'heman', 'isaias', 'jedutun', 'jeremias', 'jesus', 'job', 'jonas', 'jubal', 'levitas', 'maria', 'miriam', 'moises', 'pablo', 'salomon', 'samuel', 'silas', 'zacarias'] }, // Un personaje que tocaba música o cantó en la Biblia
  wb_b93: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_GOD_NAMES_TITLES', 'SPACE_ASTRONOMY', 'WEATHER_NATURE'], extra: ['agua', 'aguja', 'angel', 'antorcha', 'arca', 'arcoiris', 'bandera', 'baston', 'biblia', 'brújula', 'brujula', 'camino', 'candelabro', 'cayado', 'cielo', 'columna', 'columna de fuego', 'columna de nube', 'consejo', 'corazon', 'dios', 'espiritu', 'estandarte', 'estrella', 'estrella de belen', 'faro', 'fe', 'fuego', 'guia', 'hilo', 'jesus', 'lampara', 'ley', 'libro', 'linterna', 'lumbrera', 'luna', 'luz', 'mapa', 'nube', 'oracion', 'palabra', 'paloma', 'pastor', 'piedra', 'profeta', 'puerta', 'rayo', 'roca', 'sabiduria', 'senda', 'sendero', 'señal', 'sol', 'sueño', 'tablas', 'vara', 'verdad', 'viento', 'vision', 'voz', 'zarza'] }, // Algo que simboliza guía o dirección en la Biblia
  wb_b94: { banks: ['BIBLE_VALUES_VIRTUES', 'POSITIVE_ADJECTIVES', 'BIBLE_GOD_NAMES_TITLES'] }, // Una cualidad de Jesús que más admiras
  wb_b95: { banks: ['BIBLE_BOOKS', 'BIBLE_VALUES_VIRTUES', 'BIBLE_OBJECTS_PLANTS_TERMS'], extra: ['alabanza', 'alegria', 'amor', 'cantar', 'cantares', 'cantico', 'consejo', 'corazon', 'dios', 'eclesiastes', 'entendimiento', 'esperanza', 'fe', 'gozo', 'gracia', 'humildad', 'job', 'justicia', 'ley', 'luz', 'misericordia', 'musica', 'oracion', 'paciencia', 'palabra', 'pastor', 'paz', 'poesia', 'proverbio', 'proverbios', 'prudencia', 'roca', 'sabiduria', 'sabio', 'salmo', 'salmos', 'salomon', 'temor', 'tiempo', 'vanidad', 'verdad', 'vida'] }, // Un libro poético o de sabiduría de la Biblia o palabra de ellos
  wb_b96: { banks: ['BIBLE_BIRDS', 'ANIMALS_FLYING'] }, // Un ave mencionada en la Biblia
  wb_b97: { banks: ['BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_NT_PEOPLE', 'BIBLE_VALUES_VIRTUES'], extra: ['agua', 'alianza', 'amor', 'andres', 'apostol', 'apostoles', 'aposento', 'aposento alto', 'bandeja', 'bartolome', 'bebida', 'bendecir', 'bendicion', 'bocado', 'caliz', 'canto', 'cena', 'compartir', 'comunion', 'copa', 'cordero', 'cuerpo', 'dios', 'discipulo', 'discipulos', 'doce', 'entrega', 'esperanza', 'eucaristia', 'fe', 'felipe', 'fiesta', 'fuego', 'gracias', 'gratitud', 'heridas', 'hermanos', 'hierbas', 'himno', 'humildad', 'iglesia', 'jacobo', 'jarra', 'jerusalen', 'jesus', 'jesucristo', 'juan', 'judas', 'jueves', 'jugo', 'jugo de uva', 'lampara', 'lavamiento', 'lavar', 'levadura', 'luz', 'madera', 'mandamiento', 'manos', 'mateo', 'memoria', 'mesa', 'misterio', 'muerte', 'noche', 'nuevo pacto', 'obediencia', 'ofrenda', 'oracion', 'pacto', 'pan', 'pan sin levadura', 'partir', 'pascua', 'paz', 'pecado', 'pedro', 'perdon', 'pies', 'plato', 'promesa', 'recordar', 'recuerdo', 'redencion', 'reino', 'remision', 'reunion', 'sacrificio', 'sala', 'salvacion', 'sangre', 'santa cena', 'santiago', 'servicio', 'servir', 'silla', 'simon', 'tadeo', 'toalla', 'tomas', 'traicion', 'trigo', 'ultima cena', 'unidad', 'union', 'uva', 'vasija', 'vaso', 'vida', 'vino'] }, // Algo presente en la Última Cena o Santa Cena
  wb_b98: { banks: ['BIBLE_GOD_NAMES_TITLES', 'BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_VALUES_VIRTUES'] }, // Una palabra que describe a Dios como refugio
  wb_b99: { banks: ['BIBLE_GOD_NAMES_TITLES'] }, // Un título de Jesús
  wb_b100: { banks: ['BIBLE_VALUES_VIRTUES', 'BIBLE_OBJECTS_PLANTS_TERMS', 'BIBLE_GOD_NAMES_TITLES', 'BIBLE_VERBS', 'POSITIVE_ADJECTIVES', 'EMOTIONS_FEELINGS'] }, // Una palabra que termine en alegría o bendición para tu iglesia

  // =========================================================================
  // LATINO (VENEZUELA, CHILE Y LATINOAMÉRICA — wb_l01 – wb_l100)
  // =========================================================================
  wb_l01: { banks: ['LATINO_FOODS_ALL', 'FOODS_GENERAL'] }, // Una comida típica venezolana, chilena o latina
  wb_l02: { banks: ['LATINO_SLANG_ALL', 'LATINO_SLANG_COOL', 'LATINO_SLANG_FAST', 'LATINO_SLANG_LAZY', 'LATINO_SLANG_PARTY', 'LATINO_AFFECTIONATE_GREETINGS'] }, // Un modismo venezolano o chileno
  wb_l03: { banks: ['LATINO_CITIES_PLACES', 'VZLA_STATES_CITIES', 'CHILE_CITIES_REGIONS', 'LATINO_COUNTRIES'] }, // Una ciudad o región de Latinoamérica
  wb_l04: { banks: ['AREPA_COMPLETO_FILLINGS', 'LATINO_SAUCES', 'VEGETABLES'] }, // Un ingrediente que va en una arepa o un completo
  wb_l05: { banks: ['DESSERTS_SWEETS', 'CANDIES_SNACKS', 'BAKERY', 'LATINO_FOODS_ALL'] }, // Un dulce, postre o merienda latina
  wb_l06: { banks: ['FRUITS'] }, // Una fruta tropical o de Sudamérica
  wb_l07: { banks: ['MUSIC_INSTRUMENTS_GENRES', 'LATINO_MUSIC_ARTISTS_SONGS'] }, // Un ritmo musical o baile latinoamericano
  wb_l08: { banks: ['LATINO_DRINKS_COFFEES_HERBS', 'DRINKS'] }, // Una bebida o jugo tradicional latino
  wb_l09: { banks: ['LATINO_CITIES_PLACES', 'VZLA_STATES_CITIES', 'CHILE_CITIES_REGIONS'] }, // Un lugar turístico famoso de América Latina
  wb_l10: { banks: ['PARTY_BIRTHDAY_WEDDING', 'LATINO_FOODS_ALL', 'LATINO_DRINKS_COFFEES_HERBS', 'LATINO_SAUCES', 'FOODS_GENERAL', 'KITCHEN_ITEMS', 'LATINO_SLANG_PARTY'], extra: ['abrazos', 'alegria', 'amigos', 'anticucho', 'arepa', 'arroz', 'asado', 'baile', 'bebida', 'brasa', 'brindis', 'buen humor', 'cafe', 'cancion', 'carbon', 'carne', 'cerveza', 'charla', 'chicha', 'chiste', 'choripan', 'chorizo', 'churrasco', 'comida', 'compartir', 'completo', 'costillas', 'cuatro', 'cueca', 'cumbia', 'domino', 'dulce', 'empanada', 'ensalada', 'familia', 'fuego', 'gaita', 'gaseosa', 'guasacaca', 'guitarra', 'helado', 'hielo', 'humo', 'juego', 'jugo', 'leña', 'limon', 'longaniza', 'mantel', 'mesa', 'musica', 'niños', 'pan', 'papa', 'papas', 'parlante', 'parrilla', 'pasapalos', 'pastel', 'pebre', 'picoteo', 'pinzas', 'plato', 'pollo', 'postre', 'queso', 'refresco', 'reunion', 'risa', 'risas', 'sal', 'salchicha', 'salsa', 'sancocho', 'servilleta', 'silla', 'soda', 'taca taca', 'tequeño', 'torta', 'vaso', 'vino', 'yuca'] }, // Algo que nunca falta en una reunión o asado familiar
  wb_l11: { banks: ['CHILE_CITIES_REGIONS', 'LATINO_FOODS_ALL', 'LATINO_SLANG_ALL', 'LATINO_TRADITIONS_FESTIVALS', 'LATINO_DRINKS_COFFEES_HERBS', 'LATINO_ANIMALS', 'LATINO_FLORA_TREES', 'LATINO_MUSIC_ARTISTS_SONGS', 'LATINO_TV_NOVELAS', 'LATINO_ATHLETES', 'LATINO_TEAMS'] }, // Algo típico de Chile
  wb_l12: { banks: ['VZLA_STATES_CITIES', 'LATINO_FOODS_ALL', 'LATINO_SLANG_ALL', 'LATINO_TRADITIONS_FESTIVALS', 'LATINO_DRINKS_COFFEES_HERBS', 'LATINO_ANIMALS', 'LATINO_FLORA_TREES', 'LATINO_MUSIC_ARTISTS_SONGS', 'LATINO_TV_NOVELAS', 'LATINO_ATHLETES', 'LATINO_TEAMS', 'CANDIES_SNACKS'] }, // Algo típico de Venezuela
  wb_l13: { banks: ['LATINO_MUSIC_ARTISTS_SONGS', 'LATINO_ATHLETES', 'LATINO_HISTORICAL', 'LATINO_WRITERS_POETS', 'LATINO_TV_NOVELAS', 'BIBLE_CHRISTIAN_ARTISTS'] }, // Un cantante, grupo o personaje famoso latino
  wb_l14: { banks: ['BAKERY', 'LATINO_FOODS_ALL', 'DRINKS', 'LATINO_DRINKS_COFFEES_HERBS', 'DESSERTS_SWEETS', 'FRUITS', 'AREPA_COMPLETO_FILLINGS'] }, // Algo que se come al desayuno o a la once
  wb_l15: { banks: ['LATINO_ANIMALS'] }, // Un animal típico de Sudamérica
  wb_l16: { banks: ['LATINO_TRADITIONS_FESTIVALS', 'LATINO_FOODS_ALL', 'DESSERTS_SWEETS', 'PARTY_BIRTHDAY_WEDDING'] }, // Algo típico de Navidad o Año Nuevo en tu país
  wb_l17: { banks: ['LATINO_ATHLETES'] }, // Un futbolista o deportista latinoamericano
  wb_l18: { banks: ['LATINO_BEACHES_ISLANDS', 'LATINO_MOUNTAINS_VOLCANOES'] }, // Una playa, isla o cordillera de Latinoamérica
  wb_l19: { banks: ['LATINO_FOODS_ALL', 'FOODS_GENERAL', 'VEGETABLES'] }, // Una sopa, guiso o plato caliente casero
  wb_l20: { banks: ['BAKERY', 'AREPA_COMPLETO_FILLINGS', 'LATINO_FOODS_ALL', 'LATINO_SAUCES'] }, // Un tipo de pan, queso o acompañante típico
  wb_l21: { banks: ['PLACES_BUILDINGS_CITY', 'TRANSPORT_CAR_PARTS', 'WEATHER_NATURE', 'FLOWERS_TREES_PLANTS', 'ANIMALS_PETS_FARM'], extra: ['acera', 'agua', 'alcantarilla', 'ambulancia', 'anuncio', 'arbol', 'asfalto', 'auto', 'autobus', 'avenida', 'aviso', 'banco', 'bandera', 'barrio', 'basura', 'basurero', 'bici', 'bicicleta', 'bocina', 'bodega', 'bulevar', 'bus', 'buseta', 'cable', 'cafe', 'calle', 'camion', 'camioneta', 'carabinero', 'carro', 'cartel', 'casa', 'charco', 'chofer', 'ciclista', 'cielo', 'ciudad', 'colectivo', 'combi', 'comercio', 'comida', 'cruce', 'delivery', 'edificio', 'empanada', 'esquina', 'estacion', 'farmacia', 'feria', 'fila', 'flor', 'foco', 'furgon', 'gato', 'gente', 'grafiti', 'guardia', 'heladero', 'iglesia', 'jardin', 'kiosco', 'lampara', 'letrero', 'libreria', 'linea', 'lluvia', 'local', 'luces', 'luz', 'mercado', 'metro', 'micro', 'moto', 'motocicleta', 'muro', 'musica', 'negocio', 'niños', 'nube', 'obra', 'oficina', 'paloma', 'panaderia', 'paradero', 'parque', 'pasaje', 'pasarela', 'paseo', 'paso', 'peaton', 'perro', 'persona', 'personas', 'pila', 'piso', 'plaza', 'policia', 'poste', 'puente', 'puesto', 'quiosco', 'reja', 'reloj', 'restaurante', 'rotonda', 'ruido', 'semaforo', 'señal', 'sol', 'sombra', 'sopaipilla', 'supermercado', 'taco', 'taller', 'taxi', 'techo', 'telefono', 'tienda', 'trafico', 'transporte', 'tranvia', 'tren', 'valla', 'vehiculo', 'vendedor', 'ventana', 'vereda', 'viento', 'vitrina', 'zapatillas'] }, // Algo que ves todos los días en la calle en tu ciudad
  wb_l22: { banks: ['LATINO_AFFECTIONATE_GREETINGS', 'LATINO_SLANG_ALL'] }, // Una palabra cariñosa para amigos o familia
  wb_l23: { banks: ['GAMES_TOYS_HOBBIES'] }, // Un juego tradicional de infancia
  wb_l24: { banks: ['LATINO_FOODS_ALL', 'FOODS_GENERAL', 'CANDIES_SNACKS', 'BAKERY', 'DESSERTS_SWEETS'] }, // Una comida callejera sabrosa
  wb_l25: {
    banks: ['LATINO_MUSIC_ARTISTS_SONGS'],
    extra: [
      'alma llanera', 'amiga mia', 'amor eterno', 'arroz con leche', 'asereje', 'ave maria',
      'baila conmigo', 'bailando', 'bamboleo', 'besame mucho', 'bichota', 'billete', 'caballo viejo',
      'calma', 'camisa negra', 'canta y no llores', 'carita inocente', 'cielito lindo', 'color esperanza',
      'como te extraño', 'con calma', 'corazon espinado', 'corazon partio', 'cuatro', 'cueca',
      'cumpleaños feliz', 'dakisiti', 'danza kuduro', 'de musica ligera', 'despacito', 'dios esta aqui',
      'el baile del gorila', 'el burrito sabanero', 'el perdon', 'el taxi', 'el venao', 'eres tu',
      'felices los 4', 'feliz navidad', 'flaca', 'gasolina', 'gata bajo la lluvia', 'gracias a la vida',
      'guantanamera', 'hawai', 'himno', 'himno nacional', 'hoy', 'la bamba', 'la bicicleta',
      'la camisa negra', 'la cucaracha', 'la flaca', 'la gasolina', 'la gozadera', 'la incondicional',
      'la macarena', 'la pollera colora', 'la vida es un carnaval', 'lamento boliviano', 'las mañanitas',
      'limbo', 'livin la vida loca', 'lloraras', 'macarena', 'mama', 'mañanitas', 'mariposa traicionera',
      'me gustas tu', 'mi burrito sabanero', 'mi gente', 'moliendo cafe', 'musica ligera', 'navidad',
      'no me queda mas', 'noche de paz', 'ojala que llueva cafe', 'oye como va', 'pedro navaja',
      'perfume de gardenias', 'persiana americana', 'piel canela', 'pollito pio', 'popurri',
      'propuesta indecente', 'que bonita vecindad', 'querida', 'rayando el sol', 'rebelion',
      'renuevame', 'rosas', 'sabor a mi', 'sanctus', 'se preparó', 'si nos dejan', 'sirena',
      'solamente tu', 'suavemente', 'taki taki', 'te bote', 'te felicito', 'todos juntos',
      'torero', 'travesuras', 'tren al sur', 'tu falta de querer', 'tusa', 'un año', 'un millon de amigos',
      'venezuela', 'viejas', 'vivir mi vida', 'waka waka', 'yo no se mañana'
    ]
  }, // Una canción que todo el grupo conoce
  wb_l26: { banks: ['FLOWERS_TREES_PLANTS', 'LATINO_FLORA_TREES'] }, // Una flor, árbol o planta de América Latina
  wb_l27: { banks: ['FRUITS', 'VEGETABLES', 'FLOWERS_TREES_PLANTS', 'FOODS_GENERAL', 'LATINO_FOODS_ALL', 'BAKERY', 'COOKING_INGREDIENTS', 'CLOTHING_ACCESSORIES'] }, // Algo que compras en la feria o el mercado
  wb_l28: { banks: ['KITCHEN_ITEMS', 'LATINO_FOODS_ALL', 'LATINO_SAUCES', 'COOKING_INGREDIENTS', 'DRINKS', 'FOODS_GENERAL'], extra: ['abridor', 'agua', 'aji', 'ajo', 'aluminio', 'amigos', 'anticucho', 'arepa', 'asado', 'asador', 'atizador', 'bandeja', 'bebida', 'bistec', 'bolsa', 'brasa', 'brasas', 'budare', 'buen humor', 'carbon', 'carne', 'cebolla', 'cerveza', 'chimichurri', 'choripan', 'chorizo', 'churrasco', 'cocina', 'comal', 'comida', 'condimento', 'costilla', 'costillas', 'cuchillo', 'delantal', 'diario', 'empanada', 'encendedor', 'ensalada', 'fogon', 'fosforo', 'fosforos', 'fuego', 'fuente', 'gaseosa', 'guasacaca', 'guitarra', 'hacha', 'hielo', 'humo', 'jamon', 'jugo', 'leña', 'limon', 'lomo', 'longaniza', 'madera', 'maiz', 'marraqueta', 'mesa', 'morcilla', 'mostaza', 'musica', 'pala', 'palta', 'pan', 'papa', 'papas', 'papel', 'parlante', 'parrilla', 'parrillero', 'pebre', 'pechuga', 'pernil', 'pimienta', 'pincho', 'pinza', 'pinzas', 'plato', 'pollo', 'prieta', 'queso', 'quincho', 'refresco', 'sal', 'salchicha', 'salsa', 'servilleta', 'silla', 'soplador', 'tabla', 'tenaza', 'tenedor', 'tocino', 'tomate', 'vaso', 'verdura', 'vino', 'yuca'] }, // Algo indispensable para hacer una parrilla o asado
  wb_l29: { banks: ['CANDIES_SNACKS', 'DESSERTS_SWEETS'] }, // Una golosina, chocolate o snack famoso (¡Ejemplo explícito del usuario!)
  wb_l30: { banks: ['LATINO_FOODS_ALL', 'LATINO_CITIES_PLACES', 'VZLA_STATES_CITIES', 'CHILE_CITIES_REGIONS', 'LATINO_MUSIC_ARTISTS_SONGS', 'LATINO_ATHLETES', 'LATINO_TEAMS', 'LATINO_HISTORICAL', 'LATINO_WRITERS_POETS', 'LATINO_ANIMALS', 'LATINO_FLORA_TREES', 'LATINO_TRADITIONS_FESTIVALS', 'BIBLE_VALUES_VIRTUES', 'POSITIVE_ADJECTIVES'], extra: ['acento', 'alegria', 'amabilidad', 'amistad', 'amor', 'arte', 'bandera', 'belleza', 'cacao', 'cafe', 'calidez', 'caribe', 'carisma', 'ciencia', 'clima', 'cobre', 'comida', 'cordillera', 'costa', 'creatividad', 'cultura', 'danza', 'deporte', 'diversidad', 'escudo', 'familia', 'fauna', 'flora', 'folclore', 'frutas', 'futbol', 'gastronomia', 'gente', 'geografia', 'himno', 'historia', 'hospitalidad', 'humor', 'identidad', 'idioma', 'ingenio', 'isla', 'jerga', 'literatura', 'mar', 'montaña', 'mujeres', 'musica', 'naturaleza', 'nieve', 'oro', 'paisaje', 'patrimonio', 'paz', 'petroleo', 'playa', 'playas', 'poesia', 'pueblo', 'resiliencia', 'riqueza', 'selva', 'solidaridad', 'sonrisa', 'talento', 'tierra', 'trabajo', 'tradicion', 'turismo', 'union', 'valentia', 'vino'] }, // Algo que te da orgullo de tu país
  wb_l31: { banks: ['VZLA_STATES_CITIES'] }, // Un estado o ciudad de Venezuela
  wb_l32: { banks: ['CHILE_CITIES_REGIONS'] }, // Una ciudad o región de Chile
  wb_l33: { banks: ['AREPA_COMPLETO_FILLINGS', 'LATINO_FOODS_ALL', 'VEGETABLES'] }, // Un relleno clásico de arepa o empanada
  wb_l34: { banks: ['LATINO_SAUCES', 'COOKING_INGREDIENTS'] }, // Una salsa o condimento que amas
  wb_l35: { banks: ['LATINO_FOODS_ALL', 'FOODS_GENERAL', 'CANDIES_SNACKS', 'BAKERY'], extra: ['alitas', 'arepa', 'arepita', 'aros de cebolla', 'buñuelo', 'caluga', 'camaron', 'carimañola', 'chicharron', 'chifles', 'chips', 'churro', 'croqueta', 'cuchufli', 'deditos', 'dona', 'doritos', 'empanada', 'empanadilla', 'falafel', 'fritura', 'galleta', 'huevo', 'mandoca', 'milanesa', 'nachos', 'nuggets', 'palito', 'papa', 'papas', 'papas fritas', 'pastel', 'pastelito', 'patacon', 'pescado', 'picarones', 'platanitos', 'platano', 'pollo', 'pollo frito', 'pretzel', 'ramitas', 'rollito', 'rosquilla', 'salchipapa', 'sopaipilla', 'taco', 'tajada', 'tajadas', 'takis', 'tequeño', 'tequeños', 'tocino', 'torta frita', 'tortilla', 'tostada', 'tostones', 'yuca', 'yuca frita'] }, // Una comida frita o crocante irresistible
  wb_l36: { banks: ['LATINO_FOODS_ALL', 'FOODS_GENERAL', 'CANDIES_SNACKS'], extra: ['arepa', 'atole', 'bollo', 'bollito', 'cabritas', 'cachapa', 'canchita', 'canguil', 'carato', 'chicha', 'chilaquiles', 'choclo', 'chochoca', 'cotufas', 'crispetas', 'doritos', 'elote', 'empanada', 'enchilada', 'esquites', 'frijol', 'funche', 'gordita', 'hallaca', 'harina', 'harina pan', 'humita', 'locro', 'maicena', 'maiz', 'majarete', 'mandoca', 'mazamorra', 'mazorca', 'mote', 'nachos', 'palomitas', 'pan', 'pan de elote', 'pan de maiz', 'pastel', 'pastel de choclo', 'pastelera', 'pipoca', 'pochoclo', 'polenta', 'pozole', 'pupusa', 'quesadilla', 'sopa', 'sopa paraguaya', 'sopes', 'taco', 'tacos', 'tamal', 'tamales', 'tlayuda', 'tortilla', 'tostada', 'tostitos'] }, // Un plato hecho con maíz o choclo
  wb_l37: { banks: ['LATINO_FOODS_ALL', 'FOODS_GENERAL', 'CANDIES_SNACKS'], extra: ['almojábana', 'arepa', 'bife', 'bolon', 'buñuelo', 'carimañola', 'casabe', 'causa', 'cazuela', 'chapalele', 'charquican', 'chifles', 'chorrillana', 'croqueta', 'curanto', 'empanada', 'enyucado', 'fufu', 'guiso', 'hallaca', 'hamburguesa', 'llapingacho', 'locro', 'lomo saltado', 'mangu', 'milcao', 'mofongo', 'ñoquis', 'pabellon', 'pan de bono', 'pan de queso', 'pan de yuca', 'papa', 'papa a la huancaina', 'papa rellena', 'papas', 'papas bravas', 'papas duquesas', 'papas fritas', 'papas mayo', 'papas rellenas', 'pastel', 'pastel de papa', 'patacon', 'patacones', 'pisca', 'platanitos', 'platano', 'platano asado', 'platano frito', 'platano horneado', 'platano maduro', 'pure', 'salchipapa', 'sancocho', 'sopa', 'tajada', 'tajadas', 'torta', 'torta de platano', 'tortilla', 'tostones', 'yo yo', 'yoyo', 'yuca', 'yuca frita', 'yuca sancochada'] }, // Un plato hecho con papa, yuca o plátano
  wb_l38: { banks: ['FOODS_GENERAL', 'LATINO_FOODS_ALL', 'VEGETABLES'], extra: ['abastero', 'aguacate', 'albondigas', 'alitas', 'almuerzo', 'anticucho', 'arroz', 'asado', 'asado de tira', 'asado negro', 'asiento', 'bife', 'bistec', 'bollo', 'brocheta', 'carne', 'carne asada', 'carne mechada', 'casabe', 'cazuela', 'cebolla', 'cerdo', 'chicharron', 'choclo', 'choripan', 'chorizo', 'chuleta', 'churrasco', 'conejo', 'cordero', 'costilla', 'costillar', 'costillas', 'empanada', 'ensalada', 'entraña', 'entrecot', 'estofado', 'fideos', 'filete', 'ganso', 'guiso', 'hallaca', 'hamburguesa', 'huevo', 'jamon', 'lasaña', 'lechuga', 'lentejas', 'lomito', 'lomo', 'lomo liso', 'lomo vetado', 'longaniza', 'malaya', 'mechada', 'milanesa', 'morcilla', 'osobuco', 'pabellon', 'palta', 'pan', 'papa', 'papas', 'papas fritas', 'papas mayo', 'parrilla', 'pasta', 'pastel', 'patacon', 'pato', 'pavo', 'pebre', 'pechuga', 'pernil', 'pescado', 'picaña', 'picana', 'platano', 'plateada', 'polenta', 'pollo', 'pollo asado', 'porotos', 'posta', 'prieta', 'punta de ganso', 'punta picana', 'pure', 'queso', 'rabo', 'res', 'ribeye', 'rostbeef', 'salchicha', 'salmon', 'salsa', 'sancocho', 'solomillo', 'sopa', 'sobrecostilla', 'tajadas', 'tallarines', 'tapabarriga', 'ternera', 'tocino', 'tomate', 'tostones', 'vacio', 'yuca'] }, // Un corte de carne o acompañante de almuerzo dominguero
  wb_l39: { banks: ['DRINKS', 'LATINO_DRINKS_COFFEES_HERBS'] }, // Algo que tomas para acompañar la merienda o la once
  wb_l40: { banks: ['DESSERTS_SWEETS', 'PHYSICAL_COLD', 'DRINKS'], extra: ['agua', 'banana split', 'batido', 'bavarois', 'bombon helado', 'carlota', 'casata', 'cassata', 'cepillado', 'cheesecake', 'chicha', 'choco', 'chocolate', 'chupete', 'cocada', 'cono', 'copa', 'copa helada', 'crema', 'cremolada', 'escarchado', 'flan', 'frappe', 'fruta', 'frutilla', 'galleta', 'gelatina', 'gelato', 'granizado', 'helado', 'hielo', 'jalea', 'jugo', 'leche', 'leche nevada', 'limon', 'limonada', 'lucuma', 'malteada', 'mango', 'manjar', 'maracuya', 'marquesa', 'merengada', 'mora', 'mote', 'mote con huesillo', 'mousse', 'naranja', 'nieve', 'paleta', 'parchita', 'pie', 'piña', 'pistacho', 'polo', 'postre', 'quesillo', 'raspado', 'raspadilla', 'refresco', 'sandia', 'semifrio', 'smoothie', 'sorbete', 'sundae', 'tarta', 'te helado', 'teta', 'tiramisu', 'tizana', 'torta', 'torta helada', 'tres leches', 'vainilla', 'yogur'] }, // Un helado, raspado o postre frío para el calor
  wb_l41: { banks: ['LATINO_REGIONAL_DIFFERENCES', 'LATINO_SLANG_ALL'] }, // Una palabra que cambia de significado entre países latinos
  wb_l42: { banks: ['LATINO_MOM_SAYINGS', 'LATINO_SLANG_ALL'] }, // Un dicho o palabra típica de las mamás latinas
  wb_l43: { banks: ['LATINO_TRADITIONS_FESTIVALS', 'LATINO_FOODS_ALL', 'CHILE_CITIES_REGIONS', 'LATINO_DRINKS_COFFEES_HERBS', 'LATINO_SLANG_ALL'] }, // Algo típico de las Fiestas Patrias (el 18 en Chile)
  wb_l44: { banks: ['LATINO_TRADITIONS_FESTIVALS', 'LATINO_FOODS_ALL', 'VZLA_STATES_CITIES', 'LATINO_DRINKS_COFFEES_HERBS', 'PARTY_BIRTHDAY_WEDDING'] }, // Algo típico de la Navidad venezolana
  wb_l45: { banks: ['MUSIC_INSTRUMENTS_GENRES'] }, // Un instrumento musical folclórico latino
  wb_l46: { banks: ['LATINO_COUNTRIES'] }, // Un país de América Latina o el Caribe
  wb_l47: { banks: ['LATINO_HISTORICAL'] }, // Un prócer o personaje histórico de Latinoamérica
  wb_l48: { banks: ['LATINO_TEAMS'] }, // Un equipo de fútbol o béisbol famoso en Latinoamérica
  wb_l49: { banks: ['LATINO_TV_NOVELAS', 'MOVIES_SERIES_CARTOONS'] }, // Un programa de TV, comedia o novela recordada en Latinoamérica
  wb_l50: { banks: ['LATINO_WATER_BODIES'] }, // Un río, lago o cascada de Sudamérica
  wb_l51: { banks: ['LATINO_MOUNTAINS_VOLCANOES'] }, // Un volcán, cerro o montaña latinoamericana
  wb_l52: { banks: ['LATINO_ANIMALS', 'ANIMALS_FLYING'] }, // Un ave o animal colorido de América Latina
  wb_l53: { banks: ['ANIMALS_SEA', 'LATINO_FOODS_ALL'] }, // Un pescado o marisco que se come en la costa latina
  wb_l54: { banks: ['VEGETABLES', 'COOKING_INGREDIENTS'] }, // Una verdura, legumbre o grano de la cocina latina
  wb_l55: { banks: ['KITCHEN_ITEMS', 'FOODS_GENERAL', 'LATINO_FOODS_ALL', 'LATINO_SAUCES', 'DRINKS', 'BAKERY', 'COOKING_INGREDIENTS', 'PARTY_BIRTHDAY_WEDDING'] }, // Algo que nunca falta en la mesa de una familia latina
  wb_l56: { banks: ['PARTY_BIRTHDAY_WEDDING', 'LATINO_TRADITIONS_FESTIVALS', 'DESSERTS_SWEETS', 'FOODS_GENERAL', 'LATINO_FOODS_ALL'] }, // Algo que pasa en todos los cumpleaños latinos
  wb_l57: { banks: ['TRANSPORT_CAR_PARTS', 'LATINO_REGIONAL_DIFFERENCES', 'LATINO_SLANG_ALL'] }, // Un nombre que le dan al transporte público en Latinoamérica
  wb_l58: {
    banks: ['LATINO_SLANG_ALL'],
    extra: [
      'ahorro', 'balboa', 'banco', 'billete', 'billetera', 'bola', 'bolivar', 'bolivares',
      'boliviano', 'bono', 'cambio', 'cajero', 'capo', 'cartera', 'centavo', 'centimo', 'cheque',
      'chivo', 'cobre', 'colon', 'cordoba', 'credito', 'cuatro', 'cuenta', 'cuota', 'debito',
      'deuda', 'dinero', 'divisa', 'dolar', 'dolares', 'economia', 'efectivo', 'escudo', 'euro',
      'feria', 'ficha', 'gamba', 'gasto', 'gourde', 'guarani', 'guita', 'impuesto', 'inflacion',
      'inversion', 'lana', 'lempira', 'locha', 'luca', 'lucas', 'mango', 'mangos', 'medio',
      'menu', 'menudo', 'mil', 'moneda', 'monedas', 'morlaco', 'oro', 'pago', 'palo', 'palos',
      'pasta', 'pavos', 'peso', 'pesos', 'picho', 'plata', 'precio', 'prestamo', 'puya', 'quetzal',
      'quina', 'real', 'reales', 'remesa', 'riqueza', 'rublo', 'salario', 'saldo', 'sencillo',
      'sol', 'soles', 'sucre', 'sueldo', 'tarjeta', 'transferencia', 'verde', 'verdes', 'vuelto'
    ]
  }, // Una moneda o palabra relacionada con el dinero en Latinoamérica
  wb_l59: { banks: ['FRUITS', 'CANDIES_SNACKS', 'DRINKS', 'BAKERY', 'FOODS_GENERAL', 'LATINO_FOODS_ALL', 'DESSERTS_SWEETS', 'KITCHEN_ITEMS'] }, // Algo que llevabas en tu lonchera o colación del colegio
  wb_l60: { banks: ['CLOTHING_ACCESSORIES', 'LATINO_REGIONAL_DIFFERENCES', 'LATINO_SLANG_ALL'] }, // Una prenda de vestir típica o con nombre regional
  wb_l61: {
    banks: ['CLOTHING_ACCESSORIES', 'LATINO_REGIONAL_DIFFERENCES'],
    extra: [
      'alpargata', 'alpargatas', 'bota', 'botas', 'botin', 'botines', 'calzado', 'caites', 'chalas',
      'championes', 'chanclas', 'chancletas', 'cholas', 'cotiza', 'cotizas', 'crocs', 'escarpines',
      'gomas', 'guayos', 'huarache', 'huaraches', 'mocasin', 'ojotas', 'pantuflas', 'sandalia',
      'sandalias', 'tacos', 'tacones', 'tenis', 'zapatilla', 'zapatillas', 'zapato', 'zapatos',
      'zueco', 'zuecos'
    ]
  }, // Un nombre regional para zapatos o calzado
  wb_l62: { banks: ['LATINO_SLANG_PARTY', 'PARTY_BIRTHDAY_WEDDING'] }, // Un sinónimo latino para decir fiesta o reunión
  wb_l63: { banks: ['LATINO_SLANG_COOL', 'POSITIVE_ADJECTIVES'] }, // Una expresión latina para decir que algo es genial
  wb_l64: { banks: ['LATINO_SLANG_FAST'] }, // Una expresión latina para decir rápido o de inmediato
  wb_l65: { banks: ['LATINO_SLANG_LAZY'] }, // Una expresión latina para decir flojera o sueño
  wb_l66: { banks: ['PLACES_BUILDINGS_CITY'] }, // Un tipo de barrio, plaza o lugar de encuentro en la ciudad
  wb_l67: { banks: ['LATINO_WRITERS_POETS'] }, // Un escritor, poeta o premio Nobel latinoamericano
  wb_l68: {
    banks: ['CLOTHING_ACCESSORIES', 'MUSIC_INSTRUMENTS_GENRES', 'KITCHEN_ITEMS'],
    extra: [
      'abaco', 'abanico', 'adornos', 'aguayo', 'alfombra', 'alpaca', 'alpargata', 'anillo', 'arcilla',
      'arete', 'aretes', 'arpa', 'artesania', 'azulejo', 'bandera', 'barro', 'billetera', 'bolso',
      'bordado', 'brazalete', 'cafe', 'caja', 'calavera', 'camiseta', 'canasta', 'cantaro',
      'cartera', 'ceramica', 'cesta', 'cesto', 'chal', 'chamanto', 'charango', 'chinchorro',
      'chocolate', 'chullo', 'chupalla', 'cobre', 'collar', 'copa', 'cuadro', 'cuatro', 'cuero',
      'diablo', 'diablos', 'escultura', 'esmeralda', 'espejo', 'estatua', 'estatuilla', 'faja',
      'figura', 'figurita', 'florero', 'foto', 'gorro', 'greda', 'guitarra', 'hamaca', 'hilo',
      'iman', 'jade', 'jarra', 'jarron', 'joya', 'juguete', 'kultrun', 'lana', 'lapislazuli',
      'libro', 'licor', 'llavero', 'llama', 'madera', 'manta', 'mantel', 'maraca', 'maracas',
      'mascara', 'mate', 'mimbre', 'moai', 'mochila', 'mola', 'monedero', 'muñeca', 'muñeco',
      'obsidiana', 'olla', 'oro', 'paja', 'pañuelo', 'papel', 'petate', 'piedra', 'piñata',
      'pintura', 'pisco', 'plata', 'plato', 'polera', 'poncho', 'postal', 'pulsera', 'quena',
      'recuerdo', 'reloj', 'ron', 'ruana', 'sandalia', 'silla', 'sombrero', 'souvenir', 'talla',
      'tambor', 'tapiz', 'taza', 'tejido', 'tela', 'terracota', 'tetera', 'textil', 'tocado',
      'trompo', 'vasija', 'vaso', 'vela', 'vestido', 'vidrio', 'vino', 'zampoña'
    ]
  }, // Una artesanía o recuerdo turístico típico de Latinoamérica
  wb_l69: { banks: ['DESSERTS_SWEETS', 'CANDIES_SNACKS', 'LATINO_FOODS_ALL'] }, // Un dulce típico artesanal
  wb_l70: { banks: ['VEGETABLES', 'FRUITS', 'ANIMALS_SEA', 'COOKING_INGREDIENTS', 'LATINO_SAUCES'] }, // Un ingrediente de un buen ceviche o ensalada fresca
  wb_l71: { banks: ['FOODS_GENERAL', 'LATINO_FOODS_ALL', 'VEGETABLES', 'LATINO_SAUCES', 'BAKERY', 'DRINKS'] }, // Un acompañamiento clásico del pollo asado o a la brasa
  wb_l72: { banks: ['LATINO_DRINKS_COFFEES_HERBS', 'DRINKS'] }, // Una forma de pedir el café en Latinoamérica
  wb_l73: { banks: ['LATINO_DRINKS_COFFEES_HERBS', 'FLOWERS_TREES_PLANTS', 'COOKING_INGREDIENTS'] }, // Una hierba o infusión que preparan las abuelas
  wb_l74: { banks: ['DESSERTS_SWEETS', 'BAKERY', 'FRUITS'] }, // Una torta o pastel clásico de cumpleaños latino
  wb_l75: { banks: ['LATINO_CITIES_PLACES', 'LATINO_COUNTRIES', 'VZLA_STATES_CITIES', 'CHILE_CITIES_REGIONS'] }, // Un destino soñado para vacacionar en América Latina
  wb_l76: { banks: ['RAIN_ITEMS', 'GENERAL_ACTIVITIES_CONCEPTS', 'GAMES_TOYS_HOBBIES', 'LATINO_FOODS_ALL', 'DESSERTS_SWEETS', 'DRINKS'] }, // Algo que haces en casa un domingo lluvioso en familia
  wb_l77: { banks: ['LATINO_MUSIC_ARTISTS_SONGS'] }, // Una banda de rock o pop en español muy conocida
  wb_l78: { banks: ['LATINO_MUSIC_ARTISTS_SONGS'] }, // Un artista de salsa, merengue, cumbia o balada latina
  wb_l79: { banks: ['MUSIC_INSTRUMENTS_GENRES', 'LATINO_MUSIC_ARTISTS_SONGS', 'SPORTS_ACTIVITIES'], extra: ['agarrado', 'apretado', 'bachata', 'baile', 'bolero', 'bossa nova', 'brinco', 'caderazo', 'calipso', 'chacarera', 'chachacha', 'champeta', 'conga', 'cueca', 'cumbia', 'dembow', 'disco', 'flamenco', 'folclore', 'gaita', 'giro', 'guaracha', 'hip hop', 'hora loca', 'joropo', 'kizomba', 'lambada', 'macarena', 'mambo', 'marinera', 'merengue', 'milonga', 'moonwalk', 'paso', 'paso basico', 'pasodoble', 'perreo', 'polka', 'pop', 'punta', 'quebradita', 'ranchera', 'reggaeton', 'regueton', 'rock', 'ronda', 'rumba', 'salsa', 'salto', 'samba', 'son', 'swing', 'tambor', 'tango', 'tren', 'trencito', 'twist', 'vallenato', 'vals', 'vuelta', 'zapateo', 'zumba'] }, // Un paso o estilo de baile que todos intentan en las fiestas
  wb_l80: { banks: ['SPORTS_ACTIVITIES', 'GAMES_TOYS_HOBBIES'] }, // Un deporte muy practicado en los barrios latinos
  wb_l81: { banks: ['GAMES_TOYS_HOBBIES', 'SUMMER_BEACH_ITEMS', 'SPORTS_ACTIVITIES'] }, // Algo que vuelas o juegas al aire libre en vacaciones
  wb_l82: { banks: ['GAMES_TOYS_HOBBIES'] }, // Un juego de mesa o cartas clásico de las familias latinas
  wb_l83: { banks: ['FAMOUS_BRANDS', 'CANDIES_SNACKS', 'DRINKS'] }, // Una marca clásica de comida o bebida que todos conocen en casa
  wb_l84: { banks: ['LATINO_FOODS_ALL', 'ANIMALS_SEA', 'FOODS_GENERAL'] }, // Un plato típico de la costa o el oriente
  wb_l85: { banks: ['LATINO_FOODS_ALL', 'FOODS_GENERAL'] }, // Un plato típico de la montaña, el sur o los Andes
  wb_l86: { banks: ['LATINO_TRADITIONS_FESTIVALS', 'LATINO_CITIES_PLACES'] }, // Un festival, feria o celebración famosa de América Latina
  wb_l87: { banks: ['FLOWERS_TREES_PLANTS', 'LATINO_FLORA_TREES'] }, // Una flor nacional o emblemática
  wb_l88: { banks: ['FLOWERS_TREES_PLANTS', 'LATINO_FLORA_TREES'] }, // Un árbol famoso de Sudamérica
  wb_l89: { banks: ['LATINO_FOODS_ALL', 'FOODS_GENERAL', 'DESSERTS_SWEETS', 'DRINKS', 'LATINO_DRINKS_COFFEES_HERBS', 'BAKERY', 'PHYSICAL_HOT'] }, // Algo que comes cuando hace mucho frío en invierno
  wb_l90: { banks: ['FRUITS', 'DESSERTS_SWEETS', 'DRINKS', 'LATINO_DRINKS_COFFEES_HERBS', 'PHYSICAL_COLD', 'LATINO_FOODS_ALL', 'FOODS_GENERAL'] }, // Algo refrescante que comes en pleno verano
  wb_l91: { banks: ['LATINO_FOODS_ALL', 'LATINO_CITIES_PLACES', 'LATINO_TRADITIONS_FESTIVALS', 'LATINO_DRINKS_COFFEES_HERBS', 'CANDIES_SNACKS', 'FRUITS', 'GENERAL_ACTIVITIES_CONCEPTS', 'BIBLE_VALUES_VIRTUES', 'WEATHER_NATURE', 'LATINO_SLANG_ALL'] }, // Algo que extrañas cuando viajas lejos de tu país
  wb_l92: { banks: ['KITCHEN_ITEMS'] }, // Un utensilio indispensable en la cocina latina
  wb_l93: { banks: ['DESSERTS_SWEETS', 'CANDIES_SNACKS', 'DRINKS', 'BAKERY', 'FRUITS', 'FLOWERS_TREES_PLANTS', 'FOODS_GENERAL', 'LATINO_FOODS_ALL', 'PARTY_BIRTHDAY_WEDDING'] }, // Un detalle típico que llevas cuando te invitan a una casa
  wb_l94: { banks: ['LATINO_AFFECTIONATE_GREETINGS', 'LATINO_SLANG_ALL'] }, // Un saludo amistoso común en Latinoamérica
  wb_l95: { banks: ['LATINO_AFFECTIONATE_GREETINGS', 'LATINO_SLANG_ALL'] }, // Un apodo cariñoso muy usado entre amigos latinos
  wb_l96: { banks: ['TRAVEL_CAMPING_ITEMS', 'CANDIES_SNACKS', 'DRINKS', 'FRUITS', 'TECH_ELECTRIC_ITEMS', 'CLOTHING_ACCESSORIES', 'GAMES_TOYS_HOBBIES', 'TRANSPORT_CAR_PARTS'] }, // Algo que llevas en el auto para un viaje por carretera en familia
  wb_l97: { banks: ['PARTY_BIRTHDAY_WEDDING', 'WEATHER_NATURE', 'SUMMER_BEACH_ITEMS', 'TRAVEL_CAMPING_ITEMS', 'CLOTHING_ACCESSORIES', 'FOODS_GENERAL', 'GENERAL_ACTIVITIES_CONCEPTS', 'ANIMALS_PETS_FARM'], extra: ['abuela', 'abuelo', 'abuelos', 'abrazo', 'agua', 'alegria', 'amigos', 'amor', 'anteojos', 'arbol', 'arena', 'asado', 'atardecer', 'auto', 'bandera', 'barco', 'bebe', 'bebida', 'bicicleta', 'bolso', 'broma', 'cabello', 'cafe', 'camara', 'camisa', 'campo', 'carpa', 'carro', 'casa', 'celular', 'cerro', 'cielo', 'comida', 'cordillera', 'cuñado', 'cumpleaños', 'dedos', 'edificio', 'equipo', 'estatua', 'familia', 'fiesta', 'flor', 'flores', 'foto', 'gafas', 'gato', 'gente', 'globo', 'gorra', 'gorro', 'grupo', 'guagua', 'helado', 'hermana', 'hermano', 'hija', 'hijo', 'hijos', 'hotel', 'iglesia', 'isla', 'jardin', 'juego', 'lago', 'lentes', 'letrero', 'luz', 'madre', 'maleta', 'mama', 'manos', 'mar', 'mascota', 'mate', 'mesa', 'mochila', 'montaña', 'monumento', 'naturaleza', 'nieve', 'niña', 'niño', 'niños', 'nube', 'ojos', 'ola', 'padre', 'padres', 'paisaje', 'pajaro', 'palmera', 'papa', 'paraguas', 'parque', 'parrilla', 'paseo', 'pastel', 'pasto', 'patio', 'pelota', 'perro', 'persona', 'personas', 'picnic', 'piedra', 'piscina', 'playa', 'plaza', 'polera', 'pose', 'prima', 'primo', 'puente', 'quitasol', 'refresco', 'reunion', 'rio', 'risa', 'risas', 'roca', 'ropa', 'salto', 'sandalia', 'selfie', 'silla', 'sol', 'sombra', 'sombrero', 'sombrilla', 'sonrisa', 'sonrisas', 'taza', 'tia', 'tio', 'toalla', 'torta', 'turista', 'union', 'vacaciones', 'valle', 'vaso', 'vestido', 'viaje', 'vista', 'volcan', 'zapatillas'] }, // Algo que siempre aparece en las fotos familiares de paseo
  wb_l98: { banks: ['PHYSICAL_LOUD', 'LATINO_MUSIC_ARTISTS_SONGS', 'MUSIC_INSTRUMENTS_GENRES', 'ANIMALS_PETS_FARM'], extra: ['alarma', 'ambulancia', 'aplauso', 'auto', 'autobus', 'ave', 'bateria', 'bebe', 'bicicleta', 'bocina', 'bomba', 'bombero', 'bus', 'buseta', 'camion', 'campana', 'cancion', 'cantante', 'canto', 'carcajada', 'carro', 'chatarrero', 'chiflido', 'chisme', 'cigarra', 'claxon', 'cohete', 'colchonero', 'combi', 'concierto', 'corneta', 'cueca', 'cumbia', 'equipo', 'escandalo', 'feria', 'fiesta', 'fuegos', 'fuegos artificiales', 'gaita', 'gallo', 'gas', 'gato', 'gente', 'gol', 'grillo', 'grito', 'guitarra', 'heladero', 'juego', 'karaoke', 'ladrido', 'licuadora', 'llanto', 'lluvia', 'loro', 'martillo', 'megafono', 'merengue', 'metro', 'micro', 'microfono', 'moto', 'motocicleta', 'motor', 'musica', 'niños', 'pajaro', 'paloma', 'pan', 'panadero', 'parlante', 'partido', 'pato', 'pelota', 'perro', 'petardo', 'pito', 'plato', 'policia', 'pregon', 'pregonero', 'radio', 'reggaeton', 'regueton', 'risa', 'risas', 'rock', 'ruido', 'salsa', 'saludo', 'serrucho', 'silbato', 'silbido', 'sirena', 'sonido', 'taladro', 'tambor', 'taxi', 'tele', 'telefono', 'television', 'timbre', 'tormenta', 'trafico', 'tren', 'trompeta', 'trueno', 'vaca', 'vallenato', 'vecino', 'vecinos', 'vendedor', 'viento', 'voz'] }, // Un sonido clásico de un barrio latino
  wb_l99: { banks: ['POSITIVE_ADJECTIVES', 'BIBLE_VALUES_VIRTUES', 'EMOTIONS_FEELINGS'] }, // Una cualidad que caracteriza la calidez de nuestra gente latina
  wb_l100: { banks: ['LATINO_SLANG_ALL', 'LATINO_SLANG_COOL', 'LATINO_AFFECTIONATE_GREETINGS', 'LATINO_FOODS_ALL', 'POSITIVE_ADJECTIVES', 'EMOTIONS_FEELINGS', 'BIBLE_VALUES_VIRTUES'] } // Una palabra latina que siempre te saca una sonrisa
};
