// WISE SHEEP - Motor Puro de Evaluación para 🛑 ¡STOP! y ⚡ ¡Basta Relámpago!
// Sin dependencias del DOM para pruebas unitarias deterministas y recálculo en tiempo real.

import {
  STOP_STANDARD_LETTERS,
  STOP_ALL_LETTERS
} from '../data/stopGamesData.js';
import {
  SCORING_CONFIG,
  calculateTimeScore,
  clampResponseTime
} from './scoring.js';

export const STOP_SCORING = {
  UNIQUE_POINTS: 100,    // Palabra válida y única en esa categoría
  REPEATED_POINTS: 50,   // Palabra válida pero repetida por 2 o más jugadores
  INVALID_POINTS: 0,     // Vacía, letra incorrecta o rechazada por el anfitrión
  STOP_CALLER_BONUS: 50, // Bono extra si quien gritó ¡STOP! acertó TODAS las categorías
  MIN_WORD_LENGTH: 2     // Mínimo de letras para evitar respuestas de 1 sola letra
};

export const BLITZ_SCORING = {
  REPEATED_POINTS: 250,  // 💥 ¡Choque de Mentes! (palabra válida pero repetida)
  INVALID_POINTS: 0
};

/**
 * Normaliza una palabra para comparaciones justas de duplicados en español:
 * - Recorta espacios, pasa a minúsculas
 * - Conserva la 'ñ' distinta de la 'n'
 * - Elimina tildes en vocales (á->a, é->e, í->i, ó->o, ú->u, ü->u)
 * - Elimina signos de puntuación sobrantes
 */
export function normalizeStopWord(rawWord) {
  const str = String(rawWord || '').trim().toLowerCase();
  if (!str) return '';

  // Proteger la ñ antes de descomponer tildes (NFD convierte ñ en n + \u0303)
  const protectedEnye = str.replace(/ñ/g, '__ENYE__');
  const stripped = protectedEnye
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/__ENYE__/g, 'ñ')
    .replace(/[^a-z0-9ñ\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return stripped;
}

/**
 * Normaliza la letra objetivo (A-Z o Ñ) en minúscula.
 */
export function normalizeLetter(letter) {
  const clean = normalizeStopWord(letter);
  return clean ? clean[0] : '';
}

/**
 * Comprueba si una palabra escrita por un jugador comienza con la letra de la ronda
 * y cumple el largo mínimo requerido.
 */
export function startsWithLetter(rawWord, targetLetter) {
  const normWord = normalizeStopWord(rawWord);
  const normLetter = normalizeLetter(targetLetter);
  if (!normWord || !normLetter) return false;

  // Contar solo caracteres alfanuméricos reales
  const compact = normWord.replace(/\s+/g, '');
  if (compact.length < STOP_SCORING.MIN_WORD_LENGTH) return false;

  return normWord[0] === normLetter;
}

/**
 * Selecciona una letra aleatoria sin repetir hasta agotar el banco activo.
 */
export function pickRandomLetter(usedLetters = [], includeHardLetters = false, rng = Math.random) {
  const pool = includeHardLetters ? STOP_ALL_LETTERS : STOP_STANDARD_LETTERS;
  const usedSet = new Set((usedLetters || []).map(l => String(l || '').toUpperCase()));
  const available = pool.filter(l => !usedSet.has(l));
  const candidates = available.length > 0 ? available : pool;
  const idx = Math.floor(rng() * candidates.length);
  return candidates[Math.max(0, Math.min(candidates.length - 1, idx))];
}

/**
 * Evalúa una ronda completa de 🛑 ¡STOP! (Tutti Frutti).
 *
 * @param {Object} params
 * @param {Record<string, { answers: string[], calledStop?: boolean, clientTimeTaken?: number }>} params.submissions
 * @param {Array<{ id: string, name: string, icon?: string }>} params.categories
 * @param {string} params.letter Letra de la ronda (ej. 'M')
 * @param {Record<string, Record<number, boolean>>} [params.overrides] Anulaciones manuales del anfitrión { [playerId]: { [catIdx]: true|false } }
 * @param {string|null} [params.stopCallerId] ID del jugador que gritó ¡STOP! primero
 * @param {string[]} [params.playerIds] Lista completa de jugadores en la sala
 */
export function evaluateStopRound({
  submissions = {},
  categories = [],
  letter = 'A',
  overrides = {},
  stopCallerId = null,
  playerIds = null
}) {
  const allPlayerIds = Array.from(new Set([
    ...(Array.isArray(playerIds) ? playerIds : []),
    ...Object.keys(submissions || {})
  ]));

  const catCount = categories.length;
  const cellsByCategory = Array.from({ length: catCount }, () => ({}));
  const playerTotals = {};

  allPlayerIds.forEach(pid => {
    playerTotals[pid] = {
      playerId: pid,
      totalPoints: 0,
      uniqueCount: 0,
      repeatedCount: 0,
      validCount: 0,
      invalidCount: 0,
      emptyCount: 0,
      calledStop: pid === stopCallerId || Boolean(submissions[pid]?.calledStop),
      stopBonus: 0,
      cells: []
    };
  });

  // 1. Evaluar validez por categoría (auto-regla de letra + override del anfitrión)
  for (let cIdx = 0; cIdx < catCount; cIdx++) {
    const wordFrequency = {};
    const draftCells = [];

    for (const pid of allPlayerIds) {
      const rawAnswers = Array.isArray(submissions[pid]?.answers) ? submissions[pid].answers : [];
      const rawText = String(rawAnswers[cIdx] || '').trim();
      const normWord = normalizeStopWord(rawText);
      const autoValid = startsWithLetter(rawText, letter);

      const playerOverrides = overrides?.[pid];
      const hasOverride = playerOverrides && Object.prototype.hasOwnProperty.call(playerOverrides, cIdx);
      const overrideVal = hasOverride ? Boolean(playerOverrides[cIdx]) : null;

      let isValid = false;
      let reason = 'EMPTY';

      if (!rawText) {
        isValid = false;
        reason = 'EMPTY';
      } else if (hasOverride) {
        isValid = overrideVal;
        reason = overrideVal ? 'APPROVED' : 'REJECTED';
      } else if (autoValid) {
        isValid = true;
        reason = 'AUTO_VALID';
      } else {
        isValid = false;
        reason = 'WRONG_LETTER';
      }

      if (isValid && normWord) {
        wordFrequency[normWord] = (wordFrequency[normWord] || 0) + 1;
      }

      draftCells.push({
        playerId: pid,
        categoryIndex: cIdx,
        rawText,
        normWord,
        autoValid,
        hasOverride,
        overrideVal,
        isValid,
        reason
      });
    }

    // 2. Asignar puntajes: 100 única / 50 repetida / 0 inválida o vacía
    for (const cell of draftCells) {
      let status = 'EMPTY';
      let points = STOP_SCORING.INVALID_POINTS;
      let duplicateCount = 0;

      if (cell.isValid) {
        duplicateCount = wordFrequency[cell.normWord] || 1;
        if (duplicateCount > 1) {
          status = 'REPEATED';
          points = STOP_SCORING.REPEATED_POINTS;
          playerTotals[cell.playerId].repeatedCount += 1;
        } else {
          status = 'UNIQUE';
          points = STOP_SCORING.UNIQUE_POINTS;
          playerTotals[cell.playerId].uniqueCount += 1;
        }
        playerTotals[cell.playerId].validCount += 1;
      } else {
        if (cell.reason === 'EMPTY') {
          status = 'EMPTY';
          playerTotals[cell.playerId].emptyCount += 1;
        } else if (cell.reason === 'REJECTED') {
          status = 'REJECTED';
          playerTotals[cell.playerId].invalidCount += 1;
        } else {
          status = 'INVALID';
          playerTotals[cell.playerId].invalidCount += 1;
        }
      }

      const finalCell = {
        ...cell,
        status,
        points,
        duplicateCount
      };

      cellsByCategory[cIdx][cell.playerId] = finalCell;
      playerTotals[cell.playerId].cells.push(finalCell);
      playerTotals[cell.playerId].totalPoints += points;
    }
  }

  // 3. Bono de velocidad para quien gritó ¡STOP! si completó TODAS las categorías válidas
  if (stopCallerId && playerTotals[stopCallerId] && catCount > 0) {
    if (playerTotals[stopCallerId].validCount === catCount) {
      playerTotals[stopCallerId].stopBonus = STOP_SCORING.STOP_CALLER_BONUS;
      playerTotals[stopCallerId].totalPoints += STOP_SCORING.STOP_CALLER_BONUS;
    }
  }

  const ranking = Object.values(playerTotals).sort((a, b) => {
    if (b.totalPoints !== a.totalPoints) return b.totalPoints - a.totalPoints;
    if (b.uniqueCount !== a.uniqueCount) return b.uniqueCount - a.uniqueCount;
    return b.validCount - a.validCount;
  });

  return {
    letter,
    categoriesCount: catCount,
    cellsByCategory,
    playerTotals,
    ranking
  };
}

/**
 * Evalúa una ronda de ⚡ ¡Basta Relámpago! (Palabra Única Express):
 * - Palabra válida y ÚNICA -> 500 a 950 pts por velocidad + bono Top-3 (+50/+25/+10, máx 1,000 pts)
 * - Palabra válida pero REPETIDA (💥 Choque de Mentes) -> 250 pts
 * - Sospechosa según la base de conocimiento (🔴 marcada en rojo para cuestionar) -> 0 pts hasta que el anfitrión la valide
 * - Vacía, letra incorrecta o rechazada -> 0 pts
 */
export function evaluateWordBlitzRound({
  submissions = {},
  letter = 'A',
  timeLimit = 20,
  overrides = {},
  playerIds = null,
  validateAnswer = null
}) {
  const safeLimit = Math.max(1, Number(timeLimit) || 20);
  const allPlayerIds = Array.from(new Set([
    ...(Array.isArray(playerIds) ? playerIds : []),
    ...Object.keys(submissions || {})
  ]));

  // Anclar timestamps del servidor al reloj del host (misma técnica justa de scoring.js)
  let bestServerToHostOffset = null;
  for (const pid of allPlayerIds) {
    const raw = submissions[pid];
    if (!raw) continue;
    const hMs = Number.isFinite(raw.hostElapsedMs) ? Math.max(0, raw.hostElapsedMs) : null;
    const sMs = Number.isFinite(raw.serverTimeMs) ? raw.serverTimeMs : null;
    if (hMs !== null && sMs !== null) {
      const offset = hMs - sMs;
      if (bestServerToHostOffset === null || offset < bestServerToHostOffset) {
        bestServerToHostOffset = offset;
      }
    }
  }

  const wordFreq = {};
  const draft = allPlayerIds.map(pid => {
    const raw = submissions[pid] || null;
    const word = String(raw?.word || '').trim();
    const normWord = normalizeStopWord(word);
    const autoValid = startsWithLetter(word, letter);
    const hasOverride = overrides && Object.prototype.hasOwnProperty.call(overrides, pid);
    const overrideVal = hasOverride ? Boolean(overrides[pid]) : null;

    // Verificación semántica contra la base de conocimiento del reto (si se proporcionó validador)
    let kbResult = null;
    if (word && autoValid && typeof validateAnswer === 'function') {
      kbResult = validateAnswer(word, letter);
    }
    const kbMatched = kbResult ? Boolean(kbResult.matched) : autoValid;
    const kbStatus = !word
      ? 'EMPTY'
      : (!autoValid ? 'WRONG_LETTER' : (kbMatched ? 'VERIFIED' : 'SUSPECT'));
    const kbReason = kbResult?.reason || (!autoValid && word ? `No empieza con "${letter}"` : '');

    let isValid = false;
    let reason = 'EMPTY';
    if (!word) {
      isValid = false;
      reason = 'EMPTY';
    } else if (hasOverride) {
      isValid = overrideVal;
      reason = overrideVal ? 'APPROVED' : 'REJECTED';
    } else if (!autoValid) {
      isValid = false;
      reason = 'WRONG_LETTER';
    } else if (kbStatus === 'SUSPECT') {
      isValid = false;
      reason = 'KB_SUSPECT';
    } else {
      isValid = true;
      reason = kbResult ? 'KB_VERIFIED' : 'AUTO_VALID';
    }

    if (isValid && normWord) {
      wordFreq[normWord] = (wordFreq[normWord] || 0) + 1;
    }

    let rawTimeSec = safeLimit;
    const hMs = Number.isFinite(raw?.hostElapsedMs) ? Math.max(0, raw.hostElapsedMs) : null;
    const sMs = Number.isFinite(raw?.serverTimeMs) ? raw.serverTimeMs : null;
    const cSec = Number.isFinite(raw?.clientTimeTaken) && raw.clientTimeTaken > 0 ? raw.clientTimeTaken : null;

    if (sMs !== null && bestServerToHostOffset !== null) {
      rawTimeSec = (sMs + bestServerToHostOffset) / 1000;
    } else if (hMs !== null) {
      rawTimeSec = hMs / 1000;
    } else if (cSec !== null) {
      rawTimeSec = cSec;
    }

    const clampedSec = raw ? clampResponseTime(rawTimeSec, safeLimit) : null;

    return {
      playerId: pid,
      answered: Boolean(raw && word),
      word,
      normWord,
      autoValid,
      hasOverride,
      overrideVal,
      isValid,
      reason,
      kbStatus,
      kbReason,
      serverTimeMs: sMs,
      unclampedTimeSec: Number.isFinite(rawTimeSec) ? rawTimeSec : safeLimit,
      rawTimeSec: clampedSec,
      responseTime: clampedSec !== null ? Number(clampedSec.toFixed(2)) : null,
      clientTimeTaken: cSec,
      arrivalOrder: raw?.arrivalOrder || 0
    };
  });

  // Separar Únicas (competencia por velocidad) vs Repetidas (choque de mentes) vs Sospechosas (rojas por revisar) vs Inválidas
  const uniqueValid = [];
  const repeatedValid = [];
  const suspectEntries = [];
  const invalidEntries = [];

  for (const entry of draft) {
    if (!entry.isValid) {
      if (entry.reason === 'KB_SUSPECT') {
        suspectEntries.push({
          ...entry,
          status: 'SUSPECT',
          pointsEarned: BLITZ_SCORING.INVALID_POINTS,
          timeScore: 0,
          speedBonus: 0,
          speedRank: null,
          duplicateCount: 0
        });
      } else {
        invalidEntries.push({
          ...entry,
          status: entry.reason === 'EMPTY' ? 'EMPTY' : (entry.reason === 'REJECTED' ? 'REJECTED' : 'INVALID'),
          pointsEarned: BLITZ_SCORING.INVALID_POINTS,
          timeScore: 0,
          speedBonus: 0,
          speedRank: null,
          duplicateCount: 0
        });
      }
    } else {
      const count = wordFreq[entry.normWord] || 1;
      if (count > 1) {
        repeatedValid.push({
          ...entry,
          status: 'REPEATED',
          pointsEarned: BLITZ_SCORING.REPEATED_POINTS,
          timeScore: BLITZ_SCORING.REPEATED_POINTS,
          speedBonus: 0,
          speedRank: null,
          duplicateCount: count
        });
      } else {
        uniqueValid.push({ ...entry, duplicateCount: 1 });
      }
    }
  }

  // Ordenar únicas por velocidad (más rápido primero)
  uniqueValid.sort((a, b) => {
    if (Number.isFinite(a.serverTimeMs) && Number.isFinite(b.serverTimeMs) && a.serverTimeMs !== b.serverTimeMs) {
      return a.serverTimeMs - b.serverTimeMs;
    }
    if (Math.abs(a.unclampedTimeSec - b.unclampedTimeSec) > 0.001) {
      return a.unclampedTimeSec - b.unclampedTimeSec;
    }
    if (Number.isFinite(a.clientTimeTaken) && Number.isFinite(b.clientTimeTaken) && Math.abs(a.clientTimeTaken - b.clientTimeTaken) > 0.001) {
      return a.clientTimeTaken - b.clientTimeTaken;
    }
    return (a.arrivalOrder || 0) - (b.arrivalOrder || 0);
  });

  const scoredUnique = [];
  let prevPts = Infinity;
  uniqueValid.forEach((entry, idx) => {
    const speedRank = idx + 1;
    const timeScore = calculateTimeScore(entry.rawTimeSec ?? safeLimit, safeLimit);
    const speedBonus = SCORING_CONFIG.SPEED_RANK_BONUSES[idx] || 0;
    let pointsEarned = timeScore + speedBonus;

    if (idx > 0 && pointsEarned >= prevPts) {
      const prev = uniqueValid[idx - 1];
      const strictlySlower =
        (Number.isFinite(entry.serverTimeMs) && Number.isFinite(prev.serverTimeMs) && entry.serverTimeMs > prev.serverTimeMs) ||
        (entry.unclampedTimeSec - prev.unclampedTimeSec > 0.001) ||
        ((entry.arrivalOrder || 0) > (prev.arrivalOrder || 0));
      if (strictlySlower) {
        pointsEarned = Math.max(SCORING_CONFIG.MIN_CORRECT_POINTS, prevPts - 1);
      }
    }
    prevPts = pointsEarned;

    scoredUnique.push({
      ...entry,
      status: 'UNIQUE',
      pointsEarned,
      timeScore,
      speedBonus,
      speedRank
    });
  });

  // Agrupar choques por palabra normalizada para mostrarlos bonitos en TV
  const clashMap = {};
  repeatedValid.forEach(item => {
    if (!clashMap[item.normWord]) {
      clashMap[item.normWord] = {
        normWord: item.normWord,
        displayWord: item.word,
        players: []
      };
    }
    clashMap[item.normWord].players.push(item);
  });

  const resultsByPlayer = {};
  [...scoredUnique, ...repeatedValid, ...suspectEntries, ...invalidEntries].forEach(r => {
    resultsByPlayer[r.playerId] = r;
  });

  return {
    letter,
    resultsByPlayer,
    uniqueList: scoredUnique,
    repeatedList: repeatedValid,
    clashGroups: Object.values(clashMap),
    suspectList: suspectEntries,
    invalidList: invalidEntries
  };
}
