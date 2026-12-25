// WISE SHEEP - Motor de Puntuación por Acierto y Velocidad
// Garantiza que quien responda correctamente más rápido obtenga siempre el mayor puntaje,
// sin depender de diferencias de reloj entre el computador del anfitrión y los celulares.

export const SCORING_CONFIG = {
  MIN_CORRECT_POINTS: 500,         // Mínimo garantizado por respuesta correcta (incluso en el último segundo)
  MAX_TIME_POINTS: 950,            // Puntaje base máximo por velocidad instantánea
  GRACE_PERIOD_SEC: 0.5,           // Margen inicial (<= 0.5s obtiene el máximo puntaje base)
  SPEED_RANK_BONUSES: [50, 25, 10] // Bono adicional para 1° (+50), 2° (+25) y 3° (+10) más rápido -> Máx. total: 1,000 pts
};

/**
 * Limita el tiempo de respuesta dentro del rango válido [0.1, timeLimit].
 */
export function clampResponseTime(seconds, timeLimit = 20) {
  const safeLimit = Math.max(1, Number(timeLimit) || 20);
  const val = Number(seconds);
  if (!Number.isFinite(val)) return safeLimit;
  return Math.max(0.1, Math.min(safeLimit, val));
}

/**
 * Calcula el puntaje base por velocidad (entre MIN_CORRECT_POINTS y MAX_TIME_POINTS)
 * decreciendo proporcionalmente con precisión de milisegundos según el tiempo límite.
 */
export function calculateTimeScore(responseTimeSec, timeLimit = 20) {
  const safeLimit = Math.max(1, Number(timeLimit) || 20);
  const t = clampResponseTime(responseTimeSec, safeLimit);
  const grace = Math.min(SCORING_CONFIG.GRACE_PERIOD_SEC, safeLimit * 0.1);
  const effectiveWindow = Math.max(0.1, safeLimit - grace);
  const ratio = Math.max(0, Math.min(1, (t - grace) / effectiveWindow));
  const span = SCORING_CONFIG.MAX_TIME_POINTS - SCORING_CONFIG.MIN_CORRECT_POINTS;
  return Math.round(SCORING_CONFIG.MIN_CORRECT_POINTS + span * (1 - ratio));
}

/**
 * Formatea un tiempo en segundos para mostrarlo en pantalla (ej. "4.2s").
 */
export function formatResponseTime(seconds) {
  const val = Number(seconds);
  if (!Number.isFinite(val) || val < 0) return '0.0s';
  return `${val.toFixed(1)}s`;
}

/**
 * Determina si dos respuestas tienen una diferencia real de velocidad (b es estrictamente más lento que a).
 */
function isStrictlySlower(curr, prev) {
  if (Number.isFinite(curr.serverTimeMs) && Number.isFinite(prev.serverTimeMs)) {
    if (curr.serverTimeMs !== prev.serverTimeMs) {
      return curr.serverTimeMs > prev.serverTimeMs;
    }
  }
  if (Math.abs(curr.unclampedTimeSec - prev.unclampedTimeSec) > 0.001) {
    return curr.unclampedTimeSec > prev.unclampedTimeSec;
  }
  if (Number.isFinite(curr.clientTimeTaken) && Number.isFinite(prev.clientTimeTaken)) {
    if (Math.abs(curr.clientTimeTaken - prev.clientTimeTaken) > 0.001) {
      return curr.clientTimeTaken > prev.clientTimeTaken;
    }
  }
  return (curr.arrivalOrder || 0) > (prev.arrivalOrder || 0);
}

/**
 * Comparador determinístico de velocidad (más rápido primero).
 * Prioriza el timestamp del servidor de Firestore (un único reloj autoritativo para todos),
 * luego el tiempo medido por el reloj monotónico del anfitrión, luego el del cliente y el orden de llegada.
 */
function compareBySpeed(a, b) {
  if (Number.isFinite(a.serverTimeMs) && Number.isFinite(b.serverTimeMs)) {
    if (a.serverTimeMs !== b.serverTimeMs) {
      return a.serverTimeMs - b.serverTimeMs;
    }
  }
  if (Math.abs(a.unclampedTimeSec - b.unclampedTimeSec) > 0.001) {
    return a.unclampedTimeSec - b.unclampedTimeSec;
  }
  if (Number.isFinite(a.clientTimeTaken) && Number.isFinite(b.clientTimeTaken)) {
    if (Math.abs(a.clientTimeTaken - b.clientTimeTaken) > 0.001) {
      return a.clientTimeTaken - b.clientTimeTaken;
    }
  }
  return (a.arrivalOrder || 0) - (b.arrivalOrder || 0);
}

/**
 * Evalúa todas las respuestas recibidas de una pregunta de forma justa y sincronizada.
 *
 * @param {Record<string, Object>} receivedAnswers Mapa { [playerId]: { answerIndex, orderedIndices, hostElapsedMs, serverTimeMs, clientTimeTaken, arrivalOrder } }
 * @param {number|Function} correctMatcher Índice de la opción correcta o función evaluadora (entry) => boolean
 * @param {number} timeLimit Tiempo límite de la pregunta en segundos
 * @returns {{ resultsByPlayer: Record<string, Object>, fastestCorrect: Array<Object> }}
 */
export function evaluateQuestionAnswers(receivedAnswers = {}, correctMatcher = 0, timeLimit = 20) {
  const safeLimit = Math.max(1, Number(timeLimit) || 20);
  const matcherFn = typeof correctMatcher === 'function'
    ? correctMatcher
    : (entry) => entry.answerIndex === correctMatcher;

  const entries = Object.entries(receivedAnswers || {}).map(([playerId, raw]) => {
    const hostElapsedMs = Number.isFinite(raw?.hostElapsedMs)
      ? Math.max(0, raw.hostElapsedMs)
      : (Number.isFinite(raw?.hostElapsed) ? Math.max(0, raw.hostElapsed * 1000) : null);
    const serverTimeMs = Number.isFinite(raw?.serverTimeMs) ? raw.serverTimeMs : null;
    const clientTimeTaken = Number.isFinite(raw?.clientTimeTaken) && raw.clientTimeTaken > 0
      ? raw.clientTimeTaken
      : null;

    return {
      playerId,
      answerIndex: raw?.answerIndex,
      orderedIndices: raw?.orderedIndices,
      orderedText: raw?.orderedText,
      hostElapsedMs,
      serverTimeMs,
      clientTimeTaken,
      arrivalOrder: raw?.arrivalOrder || 0
    };
  });

  // Anclar los timestamps del servidor de Firestore al reloj monotónico del anfitrión.
  // Si el anfitrión sufrió un microcorte y recibió varias respuestas en el mismo paquete,
  // bestOffset reconstruye el instante exacto en el que cada respuesta llegó al servidor.
  let bestServerToHostOffset = null;
  for (const e of entries) {
    if (e.serverTimeMs !== null && e.hostElapsedMs !== null) {
      const offset = e.hostElapsedMs - e.serverTimeMs;
      if (bestServerToHostOffset === null || offset < bestServerToHostOffset) {
        bestServerToHostOffset = offset;
      }
    }
  }

  const normalized = entries.map(e => {
    let rawTimeSec;
    if (e.serverTimeMs !== null && bestServerToHostOffset !== null) {
      rawTimeSec = (e.serverTimeMs + bestServerToHostOffset) / 1000;
    } else if (e.hostElapsedMs !== null) {
      rawTimeSec = e.hostElapsedMs / 1000;
    } else if (e.clientTimeTaken !== null) {
      rawTimeSec = e.clientTimeTaken;
    } else {
      rawTimeSec = safeLimit;
    }

    const clampedSec = clampResponseTime(rawTimeSec, safeLimit);
    return {
      ...e,
      unclampedTimeSec: Number.isFinite(rawTimeSec) ? rawTimeSec : safeLimit,
      rawTimeSec: clampedSec,
      responseTime: Number(clampedSec.toFixed(2)),
      isCorrect: Boolean(matcherFn(e))
    };
  });

  const resultsByPlayer = {};
  const correctList = [];

  for (const entry of normalized) {
    if (!entry.isCorrect) {
      resultsByPlayer[entry.playerId] = {
        playerId: entry.playerId,
        answerIndex: entry.answerIndex,
        isCorrect: false,
        answered: true,
        responseTime: entry.responseTime,
        timeScore: 0,
        speedBonus: 0,
        pointsEarned: 0,
        speedRank: null
      };
    } else {
      correctList.push(entry);
    }
  }

  // Ordenar respuestas correctas estrictamente de la más rápida a la más lenta
  correctList.sort(compareBySpeed);

  const fastestCorrect = [];
  let prevPoints = Infinity;

  correctList.forEach((entry, idx) => {
    const speedRank = idx + 1;
    const timeScore = calculateTimeScore(entry.rawTimeSec, safeLimit);
    const speedBonus = SCORING_CONFIG.SPEED_RANK_BONUSES[idx] || 0;
    let pointsEarned = timeScore + speedBonus;

    // Regla de separación estricta: quien respondió más lento nunca iguala ni supera
    // el puntaje de quien respondió antes (hasta el piso garantizado de MIN_CORRECT_POINTS).
    if (idx > 0 && isStrictlySlower(entry, correctList[idx - 1]) && pointsEarned >= prevPoints) {
      pointsEarned = Math.max(SCORING_CONFIG.MIN_CORRECT_POINTS, prevPoints - 1);
    }

    prevPoints = pointsEarned;

    const result = {
      playerId: entry.playerId,
      answerIndex: entry.answerIndex,
      isCorrect: true,
      answered: true,
      responseTime: entry.responseTime,
      timeScore,
      speedBonus,
      pointsEarned,
      speedRank
    };

    resultsByPlayer[entry.playerId] = result;
    fastestCorrect.push(result);
  });

  return {
    resultsByPlayer,
    fastestCorrect
  };
}
