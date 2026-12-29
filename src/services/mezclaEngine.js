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
    rulesText: 'Pon todos los celulares boca arriba sobre la mesa. Toca tu color/ícono donde aparezca. Todos los colores salen de forma equitativa para que todos tengan las mismas oportunidades.'
  },
  LAST: {
    id: 'LAST',
    name: 'Last (Sillas Musicales)',
    icon: '🔥',
    badge: 'Eliminación',
    shortDesc: 'Todos los colores salen al mismo tiempo tras una pausa sorpresa. ¡El último queda fuera!',
    rulesText: 'Espera en silencio con las manos listas. Al brillar los celulares al unísono, toca TU color en la mesa. El último en tocar cada ronda queda eliminado hasta que quede 1 campeón.'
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
    badge: 'Equitativo',
    shortDesc: 'Mantén presionado tu color hasta llenar el anillo. ¡Todos los colores salen de forma justa!',
    rulesText: 'Mantén el dedo sobre tu color sin soltar hasta completar el anillo (+150 pts). Todos los jugadores reciben la misma cantidad de apariciones para competir en igualdad.'
  },
  DUEL: {
    id: 'DUEL',
    name: 'Duel (Duelo 1 vs 1)',
    icon: '⚔️',
    badge: 'Cara a Cara',
    shortDesc: 'Dos jugadores se retan frente a la mesa. ¡El primero en tocar su color gana!',
    rulesText: 'Dos duelistas esperan la señal sorpresa sobre la mesa. Al aparecer sus dos colores al mismo tiempo en los teléfonos, el primero en tocar su color gana el duelo (+400 pts).'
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
 * Selecciona equitativamente un jugador priorizando estrictamente a quienes han salido MENOS veces.
 * Garantiza que max(counts) - min(counts) <= 1 durante toda la partida.
 */
export function pickFairPlayerId({
  playerIds = [],
  spawnCounts = {},
  excludedSet = null,
  preferredAvoidId = null,
  rng = Math.random
}) {
  if (!playerIds || playerIds.length === 0) return null;

  let pool = excludedSet
    ? playerIds.filter(pid => !excludedSet.has(pid))
    : [...playerIds];
  if (pool.length === 0) pool = [...playerIds];

  let minCount = Infinity;
  for (const pid of pool) {
    const c = spawnCounts[pid] || 0;
    if (c < minCount) minCount = c;
  }

  let fairPool = pool.filter(pid => (spawnCounts[pid] || 0) <= minCount);
  if (preferredAvoidId && fairPool.length > 1) {
    const crossPool = fairPool.filter(pid => pid !== preferredAvoidId);
    if (crossPool.length > 0) fairPool = crossPool;
  }

  return fairPool[Math.floor(rng() * fairPool.length)];
}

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
  // Empieza en 3400ms y acelera progresivamente hasta 1550ms
  const baseMs = 3400 - (1850 * p);
  return Math.round(Math.max(1100, baseMs * factor));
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
 * Construye una nueva distribución equitativa de objetivos sobre los teléfonos de la mesa para modo RUSH.
 * Garantiza que todos los colores aparezcan la misma cantidad de veces (±1) y sincroniza la revelación.
 */
export function buildRushWave({
  deviceIds = [],
  playerColors = {},
  progressRatio = 0,
  pace = 'NORMAL',
  includeTraps = true,
  existingBoard = {},
  nowMs = Date.now(),
  revealDelayMs = 0,
  hostClockSynced = false,
  spawnCounts = null,
  seqRef = { value: 0 },
  rng = Math.random
}) {
  const devices = [...deviceIds];
  if (devices.length === 0) return {};

  const lifetimeMs = getRushLifetimeMs(progressRatio, pace);
  const counts = spawnCounts || {};
  const board = {};

  // Mantener objetivos aún vigentes que no han expirado
  let activeCount = 0;
  let activeTrapCount = 0;
  for (const devId of devices) {
    const tile = existingBoard?.[devId];
    if (tile && tile.kind !== 'IDLE' && tile.expiresAt > nowMs) {
      board[devId] = tile;
      activeCount++;
      if (tile.kind === 'TRAP') activeTrapCount++;
    } else {
      board[devId] = { kind: 'IDLE', deviceId: devId, spawnId: null };
    }
  }

  // Cantidad deseada de teléfonos encendidos simultáneamente
  const targetActive = devices.length === 1
    ? 1
    : Math.min(devices.length, Math.max(1, Math.ceil(devices.length * (progressRatio > 0.55 ? 0.65 : 0.5))));

  const idleDevices = devices.filter(d => board[d].kind === 'IDLE');
  const playerIds = Object.keys(playerColors);

  // Colores que ya están activos en la mesa para no duplicar el mismo jugador a la vez
  const activeTargetSet = new Set(
    Object.values(board).filter(t => t.kind === 'COLOR' && t.targetPlayerId).map(t => t.targetPlayerId)
  );

  const revealAtServerMs = nowMs + Math.max(0, Number(revealDelayMs) || 0);
  const maxTraps = devices.length === 1 ? 1 : Math.max(1, Math.floor(devices.length / 2));

  let needed = Math.max(0, targetActive - activeCount);
  while (needed > 0 && idleDevices.length > 0 && playerIds.length > 0) {
    const devPickIdx = Math.floor(rng() * idleDevices.length);
    const devId = idleDevices.splice(devPickIdx, 1)[0];

    seqRef.value += 1;
    const spawnId = `rush_${nowMs}_${seqRef.value}`;

    // Probabilidad controlada de trampa en Rush (~12% después del primer 15% de la partida)
    const shouldTrap = includeTraps
      && progressRatio >= 0.15
      && activeTrapCount < maxTraps
      && rng() < (devices.length === 1 ? 0.1 : 0.12);

    if (shouldTrap) {
      activeTrapCount++;
      board[devId] = {
        kind: 'TRAP',
        deviceId: devId,
        spawnId,
        targetPlayerId: null,
        color: { id: 'TRAP', name: '¡NO TOQUES!', symbol: '☠️', hex: '#1E1B4B', bgClass: 'bg-slate-950', borderClass: 'border-rose-500', textClass: 'text-rose-400', pitch: 185 },
        revealAtServerMs,
        waitMs: Math.max(0, Number(revealDelayMs) || 0),
        hostClockSynced: Boolean(hostClockSynced),
        spawnedAt: revealAtServerMs,
        expiresAt: revealAtServerMs + Math.round(lifetimeMs * 0.85)
      };
      needed--;
      continue;
    }

    // Selección ESTRICTAMENTE EQUITATIVA entre jugadores con menos apariciones
    const targetPlayerId = pickFairPlayerId({
      playerIds,
      spawnCounts: counts,
      excludedSet: activeTargetSet,
      preferredAvoidId: devices.length >= 2 ? devId : null,
      rng
    });
    if (!targetPlayerId) break;

    counts[targetPlayerId] = (counts[targetPlayerId] || 0) + 1;
    activeTargetSet.add(targetPlayerId);

    board[devId] = {
      kind: 'COLOR',
      deviceId: devId,
      spawnId,
      targetPlayerId,
      color: playerColors[targetPlayerId],
      revealAtServerMs,
      waitMs: Math.max(0, Number(revealDelayMs) || 0),
      hostClockSynced: Boolean(hostClockSynced),
      spawnedAt: revealAtServerMs,
      expiresAt: revealAtServerMs + lifetimeMs
    };
    needed--;
  }

  return board;
}

/**
 * Construye el tablero de flash simultáneo para modo 🔥 LAST y ⚔️ DUEL.
 * Soporta `revealAtServerMs` para que todos los celulares pasen de ESPERA a COLOR en el mismo milisegundo.
 */
export function buildLastRoundBoard({
  deviceIds = [],
  aliveIds = [],
  playerColors = {},
  roundNumber = 1,
  nowMs = Date.now(),
  revealAtServerMs = null,
  waitMs = 0,
  hostClockSynced = false,
  waitMessage = '🤫 ¡Espera la señal!',
  rng = Math.random
}) {
  const devices = [...deviceIds];
  const alive = [...aliveIds];
  const effectiveRevealAt = Number.isFinite(revealAtServerMs) ? revealAtServerMs : nowMs;
  const effectiveWaitMs = Math.max(0, Number(waitMs) || Math.max(0, effectiveRevealAt - nowMs));
  const board = {};
  devices.forEach(devId => {
    board[devId] = {
      kind: 'IDLE',
      deviceId: devId,
      spawnId: null,
      revealAtServerMs: effectiveRevealAt,
      waitMs: effectiveWaitMs,
      hostClockSynced: Boolean(hostClockSynced),
      waitMessage
    };
  });
  if (devices.length === 0 || alive.length === 0) return board;

  // Barajar dispositivos disponibles (Fisher-Yates)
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
      color: playerColors[pid] || MEZCLA_COLORS[idx % MEZCLA_COLORS.length],
      revealAtServerMs: effectiveRevealAt,
      waitMs: effectiveWaitMs,
      hostClockSynced: Boolean(hostClockSynced),
      waitMessage,
      spawnedAt: effectiveRevealAt,
      expiresAt: effectiveRevealAt + 12000
    };
  });

  return board;
}

/**
 * Determina el resultado de una ronda de 🔥 LAST (quién se salva, puntos y quién queda eliminado).
 * Si se pasa `reactionMap`, ordena por velocidad real de reacción para evitar injusticias por latencia de red.
 */
export function resolveLastRound({ aliveIds = [], safeOrder = [], reactionMap = null }) {
  const aliveSet = new Set(aliveIds);
  let cleanSafe = [];
  const seen = new Set();
  for (const pid of safeOrder) {
    if (aliveSet.has(pid) && !seen.has(pid)) {
      seen.add(pid);
      cleanSafe.push(pid);
    }
  }

  // Si tenemos tiempos de reacción locales medidos desde la revelación sincronizada, ordenar por rapidez real
  if (reactionMap && cleanSafe.length > 1) {
    const arrivalRank = new Map(cleanSafe.map((pid, idx) => [pid, idx]));
    cleanSafe.sort((a, b) => {
      const ra = Number.isFinite(reactionMap[a]) ? reactionMap[a] : Infinity;
      const rb = Number.isFinite(reactionMap[b]) ? reactionMap[b] : Infinity;
      if (ra !== rb) return ra - rb;
      return (arrivalRank.get(a) ?? 0) - (arrivalRank.get(b) ?? 0);
    });
  }

  const timedOut = aliveIds.filter(pid => !seen.has(pid));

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
 * Elige equitativamente el siguiente portador y dispositivo para la bomba en modo 💣 BOMBA.
 * Evita que la bomba rebote solo entre 2 personas cuando hay más jugadores.
 */
export function pickNextBombTarget({
  playerIds = [],
  deviceIds = [],
  currentHolderId = null,
  currentDeviceId = null,
  targetCounts = null,
  nowMs = Date.now(),
  seqRef = { value: 0 },
  rng = Math.random
}) {
  if (playerIds.length === 0 || deviceIds.length === 0) return null;

  const counts = targetCounts || {};
  const excludedSet = (playerIds.length > 1 && currentHolderId)
    ? new Set([currentHolderId])
    : null;

  const nextHolderId = pickFairPlayerId({
    playerIds,
    spawnCounts: counts,
    excludedSet,
    preferredAvoidId: null,
    rng
  });
  if (!nextHolderId) return null;

  counts[nextHolderId] = (counts[nextHolderId] || 0) + 1;

  // Preferir otro teléfono diferente al actual y diferente al dueño del color cuando sea posible
  let devPool = deviceIds.length > 1
    ? deviceIds.filter(d => d !== currentDeviceId)
    : [...deviceIds];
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
 * Genera objetivos ESTRICTAMENTE EQUITATIVOS para modo 🤝 HOLD (mantener presionado el anillo circular).
 * Garantiza que todos los colores aparezcan la misma cantidad de veces (±1) en toda la partida.
 * Los objetivos dobles ("dos manos") solo se otorgan a jugadores empatados en el mínimo de apariciones.
 */
export function buildHoldWave({
  deviceIds = [],
  playerColors = {},
  progressRatio = 0,
  pace = 'NORMAL',
  existingBoard = {},
  nowMs = Date.now(),
  revealDelayMs = 0,
  hostClockSynced = false,
  spawnCounts = null,
  seqRef = { value: 0 },
  rng = Math.random
}) {
  const devices = [...deviceIds];
  const playerIds = Object.keys(playerColors);
  if (devices.length === 0 || playerIds.length === 0) return {};

  const factor = MEZCLA_PACES[pace]?.factor || 1.0;
  const holdDurationMs = Math.round(Math.max(1200, Math.min(2500, 1750 * factor)));
  const tileLifetimeMs = Math.round(Math.max(9000, holdDurationMs * 5.2) * factor);
  const counts = spawnCounts || {};

  const board = {};
  let activeCount = 0;
  const activeCountByPlayer = {};
  playerIds.forEach(pid => { activeCountByPlayer[pid] = 0; });

  for (const devId of devices) {
    const tile = existingBoard?.[devId];
    if (tile && tile.kind === 'HOLD' && tile.expiresAt > nowMs) {
      board[devId] = tile;
      activeCount++;
      if (tile.targetPlayerId) {
        activeCountByPlayer[tile.targetPlayerId] = (activeCountByPlayer[tile.targetPlayerId] || 0) + 1;
      }
    } else {
      board[devId] = { kind: 'IDLE', deviceId: devId, spawnId: null };
    }
  }

  const desiredActive = devices.length === 1
    ? 1
    : Math.min(devices.length, Math.max(2, Math.ceil(devices.length * (progressRatio > 0.4 ? 0.75 : 0.6))));

  const idleDevices = devices.filter(d => board[d].kind === 'IDLE');
  const revealAtServerMs = nowMs + Math.max(0, Number(revealDelayMs) || 0);
  let needed = Math.max(0, desiredActive - activeCount);

  while (needed > 0 && idleDevices.length > 0) {
    const devId = idleDevices.splice(Math.floor(rng() * idleDevices.length), 1)[0];
    seqRef.value += 1;

    // Calcular mínimo global de apariciones para mantener equidad absoluta (max - min <= 1)
    let globalMin = Infinity;
    for (const pid of playerIds) {
      const c = counts[pid] || 0;
      if (c < globalMin) globalMin = c;
    }

    // Jugadores elegibles para objetivo doble (dos manos): solo si tienen 1 activo y están en el mínimo global
    const doubleHandEligible = playerIds.filter(
      pid => (activeCountByPlayer[pid] || 0) === 1 && (counts[pid] || 0) <= globalMin
    );

    let targetPlayerId = null;
    if (progressRatio >= 0.35 && devices.length >= 2 && doubleHandEligible.length > 0 && rng() < 0.22) {
      let pool = doubleHandEligible;
      if (pool.length > 1) {
        const cross = pool.filter(pid => pid !== devId);
        if (cross.length > 0) pool = cross;
      }
      targetPlayerId = pool[Math.floor(rng() * pool.length)];
    } else {
      // Priorizar jugadores que NO están activos en mesa y tienen el mínimo global de apariciones
      const inactiveAtMin = playerIds.filter(
        pid => (activeCountByPlayer[pid] || 0) === 0 && (counts[pid] || 0) <= globalMin
      );
      if (inactiveAtMin.length > 0) {
        let pool = inactiveAtMin;
        if (devices.length >= 2 && pool.length > 1) {
          const cross = pool.filter(pid => pid !== devId);
          if (cross.length > 0) pool = cross;
        }
        targetPlayerId = pool[Math.floor(rng() * pool.length)];
      } else {
        // Si todos los del mínimo global ya están en mesa, preferir alguien que no tenga 2 activos todavía y esté en el menor conteo
        const underCap = playerIds.filter(pid => (activeCountByPlayer[pid] || 0) < 2);
        const candidates = underCap.length > 0 ? underCap : playerIds;
        const alreadyActiveSet = new Set(playerIds.filter(pid => (activeCountByPlayer[pid] || 0) > 0));
        // Si alguien en candidates no está activo y su conteo <= globalMin + 1, usarlo; si no, respetar estrictamente globalMin
        const anyAtGlobalMin = candidates.filter(pid => (counts[pid] || 0) <= globalMin);
        if (anyAtGlobalMin.length > 0) {
          let pool = anyAtGlobalMin;
          if (devices.length >= 2 && pool.length > 1) {
            const cross = pool.filter(pid => pid !== devId);
            if (cross.length > 0) pool = cross;
          }
          targetPlayerId = pool[Math.floor(rng() * pool.length)];
        } else {
          targetPlayerId = pickFairPlayerId({
            playerIds: candidates,
            spawnCounts: counts,
            excludedSet: alreadyActiveSet,
            preferredAvoidId: devices.length >= 2 ? devId : null,
            rng
          });
        }
      }
    }

    if (!targetPlayerId) break;

    counts[targetPlayerId] = (counts[targetPlayerId] || 0) + 1;
    activeCountByPlayer[targetPlayerId] = (activeCountByPlayer[targetPlayerId] || 0) + 1;

    board[devId] = {
      kind: 'HOLD',
      deviceId: devId,
      spawnId: `hold_${nowMs}_${seqRef.value}`,
      targetPlayerId,
      color: playerColors[targetPlayerId],
      holdDurationMs,
      revealAtServerMs,
      waitMs: Math.max(0, Number(revealDelayMs) || 0),
      hostClockSynced: Boolean(hostClockSynced),
      spawnedAt: revealAtServerMs,
      expiresAt: revealAtServerMs + tileLifetimeMs
    };
    needed--;
  }

  return board;
}

/**
 * Genera emparejamientos ESTRICTAMENTE EQUILIBRADOS para modo ⚔️ DUEL (1 vs 1).
 * Garantiza que todos los jugadores disputen la misma cantidad de duelos (±1) y minimiza repeticiones.
 */
export function generateDuelMatchups(playerIds = [], totalRounds = 6, rng = Math.random) {
  const ids = [...playerIds];
  if (ids.length === 0) return [];
  if (ids.length === 1) {
    return Array.from({ length: totalRounds }, () => [ids[0]]);
  }

  const appearances = {};
  ids.forEach(id => { appearances[id] = 0; });
  const pairCounts = {};
  const pairKey = (a, b) => (a < b ? `${a}|${b}` : `${b}|${a}`);

  const result = [];
  for (let r = 0; r < totalRounds; r++) {
    // 1. Elegir primer duelista entre quienes tienen menos duelos jugados
    const minAppA = Math.min(...ids.map(id => appearances[id]));
    const poolA = ids.filter(id => appearances[id] === minAppA);
    const pA = poolA[Math.floor(rng() * poolA.length)];

    // 2. Elegir rival entre los demás con menos duelos jugados (y menor cantidad de enfrentamientos previos contra pA)
    const others = ids.filter(id => id !== pA);
    const minAppB = Math.min(...others.map(id => appearances[id]));
    const lowAppOthers = others.filter(id => appearances[id] === minAppB);

    const minPair = Math.min(...lowAppOthers.map(id => pairCounts[pairKey(pA, id)] || 0));
    const bestOpponents = lowAppOthers.filter(id => (pairCounts[pairKey(pA, id)] || 0) === minPair);
    const pB = bestOpponents[Math.floor(rng() * bestOpponents.length)];

    appearances[pA] += 1;
    appearances[pB] += 1;
    const pk = pairKey(pA, pB);
    pairCounts[pk] = (pairCounts[pk] || 0) + 1;

    result.push(rng() < 0.5 ? [pA, pB] : [pB, pA]);
  }

  return result;
}
