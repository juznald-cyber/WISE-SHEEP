// WISE SHEEP - Motor Puro de 🎨 ¡MEZCLA! (Inspirado en mescla.com)
// Convierte todos los celulares conectados sobre la mesa en un único tablero interactivo compartido.
// 5 Modos: ⚡ Rush (Velocidad), 🔥 Last (Eliminación), 💣 Bomba (Papa Caliente), 🤝 Hold (Mantener), ⚔️ Duel (1 vs 1).

export const MEZCLA_COLORS = [
  { id: 'RED', name: 'Rojo', symbol: '▲', hex: '#EF4444', bgClass: 'bg-red-500', borderClass: 'border-red-200', textClass: 'text-white', pitch: 523.25 },
  { id: 'BLUE', name: 'Azul', symbol: '◆', hex: '#2563EB', bgClass: 'bg-blue-600', borderClass: 'border-blue-200', textClass: 'text-white', pitch: 587.33 },
  { id: 'YELLOW', name: 'Amarillo', symbol: '●', hex: '#FACC15', bgClass: 'bg-yellow-400', borderClass: 'border-yellow-100', textClass: 'text-slate-950', pitch: 659.25 },
  { id: 'GREEN', name: 'Verde', symbol: '■', hex: '#10B981', bgClass: 'bg-emerald-500', borderClass: 'border-emerald-200', textClass: 'text-white', pitch: 783.99 },
  { id: 'PURPLE', name: 'Morado', symbol: '★', hex: '#9333EA', bgClass: 'bg-purple-600', borderClass: 'border-purple-200', textClass: 'text-white', pitch: 880.00 },
  { id: 'ORANGE', name: 'Naranja', symbol: '⬢', hex: '#F97316', bgClass: 'bg-orange-500', borderClass: 'border-orange-200', textClass: 'text-white', pitch: 1046.50 },
  { id: 'PINK', name: 'Fucsia', symbol: '♥', hex: '#EC4899', bgClass: 'bg-pink-500', borderClass: 'border-pink-200', textClass: 'text-white', pitch: 440.00 },
  { id: 'CYAN', name: 'Celeste', symbol: '✦', hex: '#06B6D4', bgClass: 'bg-cyan-400', borderClass: 'border-cyan-100', textClass: 'text-slate-950', pitch: 493.88 },
  { id: 'LIME', name: 'Lima', symbol: '✚', hex: '#84CC16', bgClass: 'bg-lime-400', borderClass: 'border-lime-100', textClass: 'text-slate-950', pitch: 698.46 },
  { id: 'ROSE', name: 'Coral', symbol: '☀', hex: '#F43F5E', bgClass: 'bg-rose-500', borderClass: 'border-rose-200', textClass: 'text-white', pitch: 739.99 },
  { id: 'INDIGO', name: 'Índigo', symbol: '❖', hex: '#4F46E5', bgClass: 'bg-indigo-600', borderClass: 'border-indigo-200', textClass: 'text-white', pitch: 622.25 },
  { id: 'AMBER', name: 'Dorado', symbol: '♛', hex: '#F59E0B', bgClass: 'bg-amber-400', borderClass: 'border-amber-100', textClass: 'text-slate-950', pitch: 987.77 }
];

export const MEZCLA_MODES = {
  RUSH: {
    id: 'RUSH',
    name: 'Rush (Velocidad)',
    icon: '⚡',
    badge: 'Clásico',
    shortDesc: 'Toca tu color en cualquier celular de la mesa. ¡Cada segundo va más rápido!',
    rulesText: 'Pon todos los celulares boca arriba sobre la mesa. Toca tu color/ícono donde aparezca. ¡Si tocas el color de otro, le regalas los puntos a tu rival!'
  },
  LAST: {
    id: 'LAST',
    name: 'Last (Sillas Musicales)',
    icon: '🔥',
    badge: 'Eliminación',
    shortDesc: 'Todos los colores salen de golpe tras una pausa sorpresa. ¡El último queda fuera!',
    rulesText: 'Espera en silencio con las manos listas. Al brillar los celulares, toca TU color en la mesa. El último en tocar cada ronda queda eliminado hasta que quede 1 campeón.'
  },
  BOMB: {
    id: 'BOMB',
    name: 'Bomba (Papa Caliente)',
    icon: '💣',
    badge: 'Caos',
    shortDesc: 'Toca la bomba cuando tenga tu color para pasarla a otro celular antes de que explote.',
    rulesText: 'Una bomba encendida salta de teléfono en teléfono con el color de un jugador. Tócala rápido para pasarla (+75 pts) antes del ¡KABOOM! (-150 pts).'
  },
  HOLD: {
    id: 'HOLD',
    name: 'Hold (Mantén Presionado)',
    icon: '🤝',
    badge: 'Cooperativo',
    shortDesc: 'Mantén presionado tu color hasta llenar el anillo. ¡A veces salen 2 teléfonos a la vez!',
    rulesText: 'Mantén el dedo sobre tu color sin soltar hasta completar el anillo (+150 pts). Con el avance del tiempo, aparecerán objetivos dobles para estirar ambas manos.'
  },
  DUEL: {
    id: 'DUEL',
    name: 'Duel (Duelo 1 vs 1)',
    icon: '⚔️',
    badge: 'Cara a Cara',
    shortDesc: 'Dos jugadores se retan frente a la mesa. ¡El primero en tocar su color gana!',
    rulesText: 'Dos duelistas esperan la señal sorpresa sobre la mesa. Al aparecer sus dos colores en los teléfonos, el primero en tocar su color gana el duelo (+400 pts).'
  }
};

export const MEZCLA_PACES = {
  CALM: { id: 'CALM', label: '🐢 Tranquilo', factor: 1.3 },
  NORMAL: { id: 'NORMAL', label: '⚡ Normal', factor: 1.0 },
  CHAOS: { id: 'CHAOS', label: '🔥 Caos Total', factor: 0.72 }
};

export const MEZCLA_SCORING = {
  RUSH_BASE_POINTS: 100,
  RUSH_MAX_SPEED_BONUS: 50,
  RUSH_TRAP_PENALTY: -50,
  HOLD_COMPLETE_POINTS: 150,
  BOMB_PASS_POINTS: 75,
  BOMB_EXPLODE_PENALTY: -150,
  BOMB_SURVIVOR_POINTS: 150,
  LAST_FIRST_POINTS: 300,
  LAST_MIN_SURVIVAL_POINTS: 100,
  DUEL_WIN_POINTS: 400
};

/**
 * Asigna un color e ícono único de MEZCLA_COLORS a cada jugador conectado.
 */
export function assignPlayerColors(playerIds = []) {
  const assignments = {};
  (playerIds || []).forEach((pid, idx) => {
    const color = MEZCLA_COLORS[idx % MEZCLA_COLORS.length];
    assignments[pid] = { ...color };
  });
  return assignments;
}

/**
 * Calcula la ventana de vida de cada objetivo en modo Rush (se acelera con el progreso 0..1).
 */
export function getRushLifetimeMs(progressRatio = 0, pace = 'NORMAL') {
  const p = Math.max(0, Math.min(1, Number(progressRatio) || 0));
  const factor = MEZCLA_PACES[pace]?.factor || 1.0;
  // Empieza en 3200ms y acelera progresivamente hasta 1350ms
  const baseMs = 3200 - (1850 * p);
  return Math.round(Math.max(950, baseMs * factor));
}

/**
 * Calcula puntaje por velocidad en Rush (entre 100 y 150 pts según qué tan rápido se tocó).
 */
export function calculateRushTapPoints(reactionMs, maxWindowMs = 2500) {
  const safeWindow = Math.max(400, Number(maxWindowMs) || 2500);
  const clamped = Math.max(100, Math.min(safeWindow, Number(reactionMs) || safeWindow));
  const ratio = 1 - ((clamped - 100) / Math.max(1, safeWindow - 100));
  const bonus = Math.round(MEZCLA_SCORING.RUSH_MAX_SPEED_BONUS * Math.max(0, Math.min(1, ratio)));
  return MEZCLA_SCORING.RUSH_BASE_POINTS + bonus;
}

/**
 * Construye una nueva distribución de objetivos sobre los teléfonos de la mesa para modo RUSH.
 * Siempre prefiere mezclar colores en teléfonos de OTROS jugadores cuando hay >= 2 dispositivos.
 */
export function buildRushWave({
  deviceIds = [],
  playerColors = {},
  progressRatio = 0,
  pace = 'NORMAL',
  includeTraps = true,
  existingBoard = {},
  nowMs = Date.now(),
  seqRef = { value: 0 },
  rng = Math.random
}) {
  const devices = [...deviceIds];
  if (devices.length === 0) return {};

  const lifetimeMs = getRushLifetimeMs(progressRatio, pace);
  const board = {};

  // Mantener objetivos aún vigentes que no han expirado
  let activeCount = 0;
  for (const devId of devices) {
    const tile = existingBoard?.[devId];
    if (tile && tile.kind !== 'IDLE' && tile.expiresAt > nowMs) {
      board[devId] = tile;
      activeCount++;
    } else {
      board[devId] = { kind: 'IDLE', deviceId: devId };
    }
  }

  // Cantidad deseada de teléfonos encendidos simultáneamente
  const targetActive = devices.length === 1
    ? 1
    : Math.min(devices.length, Math.max(1, Math.ceil(devices.length * (progressRatio > 0.55 ? 0.65 : 0.5))));

  const idleDevices = devices.filter(d => board[d].kind === 'IDLE');
  const playerIds = Object.keys(playerColors);

  // Colores que ya están activos en la mesa para no duplicar innecesariamente el mismo jugador
  const activeTargetSet = new Set(
    Object.values(board).filter(t => t.kind === 'COLOR' && t.targetPlayerId).map(t => t.targetPlayerId)
  );

  let needed = Math.max(0, targetActive - activeCount);
  while (needed > 0 && idleDevices.length > 0 && playerIds.length > 0) {
    const devPickIdx = Math.floor(rng() * idleDevices.length);
    const devId = idleDevices.splice(devPickIdx, 1)[0];

    seqRef.value += 1;
    const spawnId = `rush_${nowMs}_${seqRef.value}`;

    // Probabilidad de trampa/bomba señuelo en Rush (~14% después del primer 15% de la partida)
    const shouldTrap = includeTraps && progressRatio >= 0.15 && rng() < 0.14;
    if (shouldTrap) {
      board[devId] = {
        kind: 'TRAP',
        deviceId: devId,
        spawnId,
        targetPlayerId: null,
        color: { id: 'TRAP', name: '¡NO TOQUES!', symbol: '☠️', hex: '#1E1B4B', bgClass: 'bg-slate-950', borderClass: 'border-rose-500', textClass: 'text-rose-400', pitch: 185 },
        spawnedAt: nowMs,
        expiresAt: nowMs + Math.round(lifetimeMs * 0.85)
      };
      needed--;
      continue;
    }

    // Elegir un jugador dueño del color (preferiblemente alguien diferente al dueño del teléfono y no repetido)
    let candidates = playerIds.filter(pid => !activeTargetSet.has(pid));
    if (candidates.length === 0) candidates = [...playerIds];
    if (devices.length >= 2) {
      const otherCandidates = candidates.filter(pid => pid !== devId);
      if (otherCandidates.length > 0) candidates = otherCandidates;
    }

    const targetPlayerId = candidates[Math.floor(rng() * candidates.length)];
    activeTargetSet.add(targetPlayerId);

    board[devId] = {
      kind: 'COLOR',
      deviceId: devId,
      spawnId,
      targetPlayerId,
      color: playerColors[targetPlayerId],
      spawnedAt: nowMs,
      expiresAt: nowMs + lifetimeMs
    };
    needed--;
  }

  return board;
}

/**
 * Construye el tablero de flash simultáneo para modo 🔥 LAST (Sillas Musicales).
 * Todos los jugadores vivos ven su color mezclado en algún celular de la mesa.
 */
export function buildLastRoundBoard({
  deviceIds = [],
  aliveIds = [],
  playerColors = {},
  roundNumber = 1,
  nowMs = Date.now(),
  rng = Math.random
}) {
  const devices = [...deviceIds];
  const alive = [...aliveIds];
  const board = {};
  devices.forEach(devId => {
    board[devId] = { kind: 'IDLE', deviceId: devId };
  });
  if (devices.length === 0 || alive.length === 0) return board;

  // Barajar dispositivos disponibles
  const shuffledDevices = [...devices];
  for (let i = shuffledDevices.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [shuffledDevices[i], shuffledDevices[j]] = [shuffledDevices[j], shuffledDevices[i]];
  }

  // Evitar que todos queden en su propio teléfono cuando hay >= 2 jugadores vivos
  if (alive.length >= 2 && shuffledDevices.length >= alive.length) {
    const allOwn = alive.every((pid, idx) => shuffledDevices[idx] === pid);
    if (allOwn) {
      const first = shuffledDevices[0];
      shuffledDevices[0] = shuffledDevices[1];
      shuffledDevices[1] = first;
    }
  }

  alive.forEach((pid, idx) => {
    const devId = shuffledDevices[idx % shuffledDevices.length];
    board[devId] = {
      kind: 'COLOR',
      deviceId: devId,
      spawnId: `last_r${roundNumber}_${pid}_${nowMs}`,
      targetPlayerId: pid,
      color: playerColors[pid],
      spawnedAt: nowMs,
      expiresAt: nowMs + 12000
    };
  });

  return board;
}

/**
 * Determina el resultado de una ronda de 🔥 LAST (quién se salva, puntos y quién queda eliminado).
 */
export function resolveLastRound({ aliveIds = [], safeOrder = [] }) {
  const aliveSet = new Set(aliveIds);
  const cleanSafe = safeOrder.filter(pid => aliveSet.has(pid));
  const timedOut = aliveIds.filter(pid => !cleanSafe.includes(pid));

  let eliminatedIds = [];
  let survivors = [];

  if (aliveIds.length <= 1) {
    survivors = [...aliveIds];
    eliminatedIds = [];
  } else if (timedOut.length > 0) {
    // Si nadie tocó, solo eliminar al último de la lista para no borrar a todos; si hubo salvados, los que no tocaron salen
    if (cleanSafe.length === 0) {
      eliminatedIds = [timedOut[timedOut.length - 1]];
      survivors = timedOut.slice(0, -1);
    } else {
      eliminatedIds = timedOut;
      survivors = [...cleanSafe];
    }
  } else {
    // Todos alcanzaron a tocar -> el último en tocar queda eliminado
    eliminatedIds = [cleanSafe[cleanSafe.length - 1]];
    survivors = cleanSafe.slice(0, -1);
  }

  const pointsByPlayer = {};
  const totalSurvivors = survivors.length;
  survivors.forEach((pid, idx) => {
    const span = MEZCLA_SCORING.LAST_FIRST_POINTS - MEZCLA_SCORING.LAST_MIN_SURVIVAL_POINTS;
    const pts = totalSurvivors <= 1
      ? MEZCLA_SCORING.LAST_FIRST_POINTS
      : Math.round(MEZCLA_SCORING.LAST_FIRST_POINTS - (span * (idx / (totalSurvivors - 1))));
    pointsByPlayer[pid] = pts;
  });
  eliminatedIds.forEach(pid => {
    pointsByPlayer[pid] = 0;
  });

  return {
    survivors,
    eliminatedIds,
    pointsByPlayer
  };
}

/**
 * Elige el siguiente portador y dispositivo para la bomba en modo 💣 BOMBA.
 */
export function pickNextBombTarget({
  playerIds = [],
  deviceIds = [],
  currentHolderId = null,
  currentDeviceId = null,
  nowMs = Date.now(),
  seqRef = { value: 0 },
  rng = Math.random
}) {
  if (playerIds.length === 0 || deviceIds.length === 0) return null;

  const otherPlayers = playerIds.length > 1
    ? playerIds.filter(pid => pid !== currentHolderId)
    : playerIds;
  const nextHolderId = otherPlayers[Math.floor(rng() * otherPlayers.length)];

  // Preferir otro teléfono diferente al actual y diferente al dueño del color cuando sea posible
  let devPool = deviceIds.length > 1
    ? deviceIds.filter(d => d !== currentDeviceId)
    : deviceIds;
  if (devPool.length > 1) {
    const crossPhone = devPool.filter(d => d !== nextHolderId);
    if (crossPhone.length > 0) devPool = crossPhone;
  }
  const nextDeviceId = devPool[Math.floor(rng() * devPool.length)];

  seqRef.value += 1;
  return {
    spawnId: `bomb_${nowMs}_${seqRef.value}`,
    holderId: nextHolderId,
    deviceId: nextDeviceId
  };
}

/**
 * Genera objetivos para modo 🤝 HOLD (mantener presionado el anillo circular).
 * Después del 35% de la partida puede generar objetivos dobles para un mismo jugador en 2 teléfonos distintos.
 */
export function buildHoldWave({
  deviceIds = [],
  playerColors = {},
  progressRatio = 0,
  pace = 'NORMAL',
  existingBoard = {},
  nowMs = Date.now(),
  seqRef = { value: 0 },
  rng = Math.random
}) {
  const devices = [...deviceIds];
  const playerIds = Object.keys(playerColors);
  if (devices.length === 0 || playerIds.length === 0) return {};

  const factor = MEZCLA_PACES[pace]?.factor || 1.0;
  const holdDurationMs = Math.round(Math.max(1200, Math.min(2600, 1800 * factor)));
  const tileLifetimeMs = Math.round(9500 * factor);

  const board = {};
  let activeCount = 0;
  for (const devId of devices) {
    const tile = existingBoard?.[devId];
    if (tile && tile.kind === 'HOLD' && tile.expiresAt > nowMs) {
      board[devId] = tile;
      activeCount++;
    } else {
      board[devId] = { kind: 'IDLE', deviceId: devId };
    }
  }

  const desiredActive = devices.length === 1
    ? 1
    : Math.min(devices.length, Math.max(2, Math.ceil(devices.length * (progressRatio > 0.4 ? 0.75 : 0.55))));

  const idleDevices = devices.filter(d => board[d].kind === 'IDLE');
  let needed = Math.max(0, desiredActive - activeCount);

  while (needed > 0 && idleDevices.length > 0) {
    const devId = idleDevices.splice(Math.floor(rng() * idleDevices.length), 1)[0];
    seqRef.value += 1;

    // Tras 35% del tiempo y con >= 2 teléfonos, 30% de probabilidad de duplicar el color de un jugador activo (¡dos manos!)
    const activePlayersOnBoard = Object.values(board).filter(t => t.kind === 'HOLD').map(t => t.targetPlayerId);
    let targetPlayerId;
    if (progressRatio >= 0.35 && activePlayersOnBoard.length > 0 && rng() < 0.3) {
      targetPlayerId = activePlayersOnBoard[Math.floor(rng() * activePlayersOnBoard.length)];
    } else {
      const otherPlayers = devices.length >= 2 ? playerIds.filter(pid => pid !== devId) : playerIds;
      const pool = otherPlayers.length > 0 ? otherPlayers : playerIds;
      targetPlayerId = pool[Math.floor(rng() * pool.length)];
    }

    board[devId] = {
      kind: 'HOLD',
      deviceId: devId,
      spawnId: `hold_${nowMs}_${seqRef.value}`,
      targetPlayerId,
      color: playerColors[targetPlayerId],
      holdDurationMs,
      spawnedAt: nowMs,
      expiresAt: nowMs + tileLifetimeMs
    };
    needed--;
  }

  return board;
}

/**
 * Genera emparejamientos equilibrados para modo ⚔️ DUEL (1 vs 1).
 */
export function generateDuelMatchups(playerIds = [], totalRounds = 6, rng = Math.random) {
  const ids = [...playerIds];
  if (ids.length === 0) return [];
  if (ids.length === 1) {
    return Array.from({ length: totalRounds }, () => [ids[0]]);
  }

  const pairs = [];
  for (let i = 0; i < ids.length; i++) {
    for (let j = i + 1; j < ids.length; j++) {
      pairs.push([ids[i], ids[j]]);
    }
  }

  const result = [];
  while (result.length < totalRounds) {
    const bag = [...pairs];
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
    result.push(...bag);
  }
  return result.slice(0, totalRounds);
}
