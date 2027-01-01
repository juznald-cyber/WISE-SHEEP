// WISE SHEEP - Motor Puro para los 7 Juegos de Fiesta Multijugador
// 1) 🕵️ IMPOSTOR  2) 🖌️ DRAW_GUESS  3) 📞 GARTIC_PHONE
// 4) 🎭 LIAR      5) 🧠 HIVE_MIND   6) 🧭 WAVELENGTH   7) 💣 BOMB_SYLLABLE

import {
  IMPOSTOR_WORDS,
  DRAW_WORDS,
  LIAR_FACTS,
  HIVE_HERD_QUESTIONS,
  HIVE_JUST_ONE_WORDS,
  WAVELENGTH_SPECTRUMS,
  BOMB_SYLLABLES,
  BOMB_SCRAMBLE_WORDS
} from '../data/partyGamesData.js';
import { normalizeStopWord } from './stopEngine.js';
import { calculateTimeScore } from './scoring.js';

export function filterBankByTheme(bank = [], theme = 'MIXED') {
  if (!theme || theme === 'MIXED') return [...bank];
  const filtered = bank.filter(item => item.theme === theme);
  return filtered.length > 0 ? filtered : [...bank];
}

export function shuffleList(arr = [], rng = Math.random) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// =========================================================================
// 1. 🕵️ ¡EL IMPOSTOR!
// =========================================================================

export function assignImpostorRoles(playerIds = [], impostorCount = 1, rng = Math.random) {
  const ids = [...playerIds];
  if (ids.length === 0) return { impostorIds: [], citizenIds: [] };
  const maxImp = Math.max(1, Math.min(impostorCount, Math.max(1, Math.floor((ids.length - 1) / 2))));
  const shuffled = shuffleList(ids, rng);
  const impostorIds = shuffled.slice(0, ids.length === 1 ? 1 : maxImp);
  const impSet = new Set(impostorIds);
  const citizenIds = ids.filter(id => !impSet.has(id));
  return { impostorIds, citizenIds };
}

export function tallyImpostorVotes(votes = {}, playerIds = []) {
  const counts = {};
  playerIds.forEach(pid => { counts[pid] = 0; });
  Object.values(votes || {}).forEach(targetId => {
    if (counts[targetId] !== undefined) counts[targetId] += 1;
  });

  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const topVotes = sorted[0]?.[1] || 0;
  const tiedTop = sorted.filter(([, c]) => c === topVotes && c > 0).map(([id]) => id);

  return {
    counts,
    accusedId: tiedTop.length === 1 ? tiedTop[0] : null,
    isTie: tiedTop.length > 1,
    topVotes
  };
}

export function evaluateImpostorOutcome({
  playerIds = [],
  impostorIds = [],
  votes = {},
  secretWord = '',
  impostorGuess = null
}) {
  const impSet = new Set(impostorIds);
  const tally = tallyImpostorVotes(votes, playerIds);
  const caught = Boolean(tally.accusedId && impSet.has(tally.accusedId));
  const guessHit = caught && Boolean(impostorGuess) && isWordMatch(impostorGuess, secretWord);

  let winnerSide = 'IMPOSTOR';
  if (caught && !guessHit) {
    winnerSide = 'CITIZENS';
  }

  const pointsByPlayer = {};
  playerIds.forEach(pid => {
    const isImp = impSet.has(pid);
    if (winnerSide === 'CITIZENS') {
      if (isImp) {
        pointsByPlayer[pid] = 0;
      } else {
        const votedRight = Boolean(votes[pid] && impSet.has(votes[pid]));
        pointsByPlayer[pid] = votedRight ? 450 : 250;
      }
    } else {
      if (isImp) {
        pointsByPlayer[pid] = guessHit ? 700 : 600;
      } else {
        const votedRight = Boolean(votes[pid] && impSet.has(votes[pid]));
        pointsByPlayer[pid] = votedRight ? 100 : 0;
      }
    }
  });

  return {
    winnerSide,
    caught,
    guessHit,
    tally,
    pointsByPlayer
  };
}

// =========================================================================
// 2. 🖌️ ¡DIBUJA Y ADIVINA! (Levenshtein + coincidencia flexible en español)
// =========================================================================

export function levenshteinDistance(a = '', b = '') {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function stripLeadingArticle(normStr) {
  return normStr.replace(/^(?:el|la|los|las|un|una|unos|unas)\s+/, '').trim();
}

export function isWordMatch(guess, secretWord) {
  const g = stripLeadingArticle(normalizeStopWord(guess));
  const s = stripLeadingArticle(normalizeStopWord(secretWord));
  if (!g || !s) return false;
  if (g === s) return true;
  // Tolerar plural simple (s / es) en palabras >= 4 letras
  if (s.length >= 4 && (g === s + 's' || s === g + 's' || g === s + 'es' || s === g + 'es')) {
    return true;
  }
  // Tolerar 1 error tipográfico en palabras largas (>= 6 letras)
  if (s.length >= 6 && levenshteinDistance(g, s) <= 1) {
    return true;
  }
  return false;
}

export function isWordClose(guess, secretWord) {
  if (isWordMatch(guess, secretWord)) return false;
  const g = stripLeadingArticle(normalizeStopWord(guess));
  const s = stripLeadingArticle(normalizeStopWord(secretWord));
  if (!g || !s || g.length < 3) return false;
  const dist = levenshteinDistance(g, s);
  return dist <= 2 || (g.length >= 4 && s.includes(g)) || (s.length >= 4 && g.includes(s));
}

export function calculateDrawGuessScore(elapsedSec, timeLimit = 60, guessOrder = 1) {
  const base = calculateTimeScore(elapsedSec, timeLimit);
  const rankBonus = guessOrder === 1 ? 50 : (guessOrder === 2 ? 25 : (guessOrder === 3 ? 10 : 0));
  return {
    guesserPoints: base + rankBonus,
    artistBonus: 120
  };
}

export function maskSecretWord(word = '', revealCount = 0) {
  const chars = [...String(word || '')];
  const letterIndices = [];
  chars.forEach((ch, idx) => {
    if (/[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ0-9]/.test(ch)) letterIndices.push(idx);
  });
  const revealedSet = new Set();
  if (revealCount > 0 && letterIndices.length > 2) {
    revealedSet.add(letterIndices[0]);
    if (revealCount >= 2 && letterIndices.length > 4) {
      revealedSet.add(letterIndices[Math.floor(letterIndices.length / 2)]);
    }
    if (revealCount >= 3 && letterIndices.length > 6) {
      revealedSet.add(letterIndices[letterIndices.length - 1]);
    }
  }
  return chars.map((ch, idx) => {
    if (ch === ' ') return '   ';
    if (!/[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ0-9]/.test(ch)) return ch;
    return revealedSet.has(idx) ? ch : '_';
  }).join(' ');
}

// =========================================================================
// 3. 📞 ¡TELÉFONO DIBUJADO! (Gartic Phone)
// =========================================================================

/**
 * Genera el plan de pasos para Teléfono Dibujado:
 * - Paso 0: WRITE (cada jugador escribe una frase)
 * - Paso 1: DRAW (dibuja la frase de otro jugador)
 * - Paso 2: DESCRIBE (describe el dibujo de otro jugador)
 * - Paso 3 (si hay >= 4 jugadores): DRAW
 * - Paso 4 (si hay >= 5 jugadores): DESCRIBE
 * Garantiza que cada libro rote de dueño en cada paso (desplazamiento cíclico).
 */
export function buildPhoneChainSteps(playerIds = []) {
  const n = playerIds.length;
  if (n === 0) return [];
  const stepTypes = n >= 5
    ? ['WRITE', 'DRAW', 'DESCRIBE', 'DRAW', 'DESCRIBE']
    : (n >= 4
      ? ['WRITE', 'DRAW', 'DESCRIBE', 'DRAW']
      : ['WRITE', 'DRAW', 'DESCRIBE']);

  return stepTypes.map((type, stepIdx) => {
    const assignments = {};
    playerIds.forEach((pid, pIdx) => {
      // El jugador `pid` trabaja sobre el libro del dueño `(pIdx + stepIdx) % n`
      const bookOwnerId = playerIds[(pIdx + stepIdx) % n];
      assignments[pid] = bookOwnerId;
    });
    return { stepIdx, type, assignments };
  });
}

// =========================================================================
// 4. 🎭 ¡MENTIROSO CREATIVO! (Fibbage)
// =========================================================================

export function buildLiarChoices({ fact, liesByPlayer = {}, rng = Math.random }) {
  const truthNorm = normalizeStopWord(fact?.answer || '');
  const grouped = new Map();

  // Agrupar mentiras idénticas para que no salgan duplicadas en la lista de votación
  Object.entries(liesByPlayer || {}).forEach(([pid, rawLie]) => {
    const text = String(rawLie || '').trim();
    const norm = normalizeStopWord(text);
    if (!norm || norm === truthNorm) return;
    if (!grouped.has(norm)) {
      grouped.set(norm, {
        id: `lie_${norm.slice(0, 12)}_${grouped.size}`,
        text,
        norm,
        isTruth: false,
        authorIds: []
      });
    }
    grouped.get(norm).authorIds.push(pid);
  });

  const choices = [
    ...Array.from(grouped.values()),
    {
      id: 'TRUTH',
      text: fact?.answer || '',
      norm: truthNorm,
      isTruth: true,
      authorIds: []
    }
  ];

  return shuffleList(choices, rng);
}

export function evaluateLiarRound({ choices = [], votesByPlayer = {}, playerIds = [] }) {
  const choiceMap = new Map(choices.map(c => [c.id, c]));
  const pointsByPlayer = {};
  const fooledCounts = {};
  const foundTruthIds = [];

  playerIds.forEach(pid => {
    pointsByPlayer[pid] = 0;
    fooledCounts[pid] = 0;
  });

  const votersByChoice = {};
  choices.forEach(c => { votersByChoice[c.id] = []; });

  Object.entries(votesByPlayer || {}).forEach(([voterId, choiceId]) => {
    const choice = choiceMap.get(choiceId);
    if (!choice) return;
    // Bloquear autovoto por seguridad
    if (!choice.isTruth && choice.authorIds.includes(voterId)) return;

    votersByChoice[choiceId].push(voterId);
    if (choice.isTruth) {
      pointsByPlayer[voterId] = (pointsByPlayer[voterId] || 0) + 500;
      foundTruthIds.push(voterId);
    } else {
      choice.authorIds.forEach(authorId => {
        pointsByPlayer[authorId] = (pointsByPlayer[authorId] || 0) + 150;
        fooledCounts[authorId] = (fooledCounts[authorId] || 0) + 1;
      });
    }
  });

  return {
    pointsByPlayer,
    fooledCounts,
    foundTruthIds,
    votersByChoice
  };
}

// =========================================================================
// 5. 🧠 ¡MENTE COLECTIVA! (Rebaño & Pista Única / Just One)
// =========================================================================

export function evaluateHerdRound(submissions = {}, playerIds = []) {
  const groups = new Map();
  Object.entries(submissions || {}).forEach(([pid, rawWord]) => {
    const word = String(rawWord || '').trim();
    const norm = stripLeadingArticle(normalizeStopWord(word));
    if (!norm) return;
    if (!groups.has(norm)) {
      groups.set(norm, { norm, displayWord: word, playerIds: [] });
    }
    groups.get(norm).playerIds.push(pid);
  });

  const sortedGroups = Array.from(groups.values()).sort((a, b) => b.playerIds.length - a.playerIds.length);
  const maxCount = sortedGroups[0]?.playerIds.length || 0;
  const topGroups = sortedGroups.filter(g => g.playerIds.length === maxCount && maxCount > 0);
  // Se requiere al menos 2 personas coincidiendo para ser "Rebaño" (salvo prueba con 1 solo jugador)
  const minForHerd = playerIds.length <= 1 ? 1 : 2;
  const hasMajority = maxCount >= minForHerd;

  const winnerSet = new Set();
  if (hasMajority) {
    topGroups.forEach(g => g.playerIds.forEach(pid => winnerSet.add(pid)));
  }

  const pointsByPlayer = {};
  playerIds.forEach(pid => {
    pointsByPlayer[pid] = winnerSet.has(pid) ? 300 : 0;
  });

  return {
    groups: sortedGroups,
    maxCount,
    hasMajority,
    winnerIds: Array.from(winnerSet),
    pointsByPlayer
  };
}

export function filterJustOneClues(cluesByPlayer = {}, secretWord = '') {
  const secretNorm = stripLeadingArticle(normalizeStopWord(secretWord));
  const freq = {};
  const entries = Object.entries(cluesByPlayer || {}).map(([pid, raw]) => {
    const text = String(raw || '').trim();
    const norm = stripLeadingArticle(normalizeStopWord(text));
    const singleWord = text.split(/\s+/)[0] || '';
    const isForbidden = !norm || norm === secretNorm || (secretNorm.length >= 4 && (norm.includes(secretNorm) || secretNorm.includes(norm)));
    if (!isForbidden) {
      freq[norm] = (freq[norm] || 0) + 1;
    }
    return { playerId: pid, text: singleWord || text, norm, isForbidden };
  });

  const surviving = [];
  const cancelled = [];

  entries.forEach(e => {
    if (e.isForbidden) {
      cancelled.push({ ...e, cancelReason: 'PROHIBIDA' });
    } else if ((freq[e.norm] || 0) > 1) {
      cancelled.push({ ...e, cancelReason: 'REPETIDA' });
    } else {
      surviving.push(e);
    }
  });

  return { surviving, cancelled };
}

// =========================================================================
// 6. 🧭 ¡TERMÓMETRO MENTAL! (Wavelength)
// =========================================================================

export function calculateWavelengthScore(guess, target) {
  const g = Math.max(0, Math.min(100, Number(guess) || 50));
  const t = Math.max(0, Math.min(100, Number(target) || 50));
  const diff = Math.abs(g - t);

  if (diff <= 5) return { points: 500, tier: 'BULLSEYE', label: '🎯 ¡DIANA PERFECTA!', diff };
  if (diff <= 12) return { points: 300, tier: 'CLOSE', label: '🔥 ¡MUY CERCA!', diff };
  if (diff <= 20) return { points: 150, tier: 'NEAR', label: '👍 ¡TIBIO!', diff };
  return { points: 0, tier: 'MISS', label: '❄️ Frío...', diff };
}

export function evaluateWavelengthRound({ target, guessesByPlayer = {}, psychicId = null, playerIds = [] }) {
  const resultsByPlayer = {};
  let totalGuesserPts = 0;
  let guessersCount = 0;

  playerIds.forEach(pid => {
    if (pid === psychicId) return;
    if (guessesByPlayer[pid] === undefined || guessesByPlayer[pid] === null) {
      resultsByPlayer[pid] = { guess: null, points: 0, tier: 'MISS', label: 'Sin respuesta', diff: 100 };
      return;
    }
    const res = calculateWavelengthScore(guessesByPlayer[pid], target);
    resultsByPlayer[pid] = { guess: guessesByPlayer[pid], ...res };
    totalGuesserPts += res.points;
    guessersCount += 1;
  });

  // El psíquico gana el promedio de los aciertos del grupo (si dio buena pista, todos ganan!)
  const psychicPoints = psychicId && guessersCount > 0
    ? Math.round(totalGuesserPts / guessersCount)
    : 0;

  if (psychicId) {
    resultsByPlayer[psychicId] = {
      guess: target,
      points: psychicPoints,
      tier: psychicPoints >= 300 ? 'BULLSEYE' : (psychicPoints > 0 ? 'CLOSE' : 'MISS'),
      label: '🧠 Bono del Psíquico',
      diff: 0,
      isPsychic: true
    };
  }

  return { target, resultsByPlayer, psychicPoints };
}

// =========================================================================
// 7. 💣 ¡BOMBA DE SÍLABAS! (BombParty)
// =========================================================================

export function pickRandomSyllable(difficulty = 'NORMAL', usedSyllables = [], rng = Math.random) {
  const pool = difficulty === 'EASY'
    ? BOMB_SYLLABLES.EASY
    : (difficulty === 'HARD'
      ? [...BOMB_SYLLABLES.NORMAL, ...BOMB_SYLLABLES.HARD]
      : [...BOMB_SYLLABLES.EASY, ...BOMB_SYLLABLES.NORMAL]);
  const used = new Set(usedSyllables);
  const fresh = pool.filter(s => !used.has(s));
  const candidates = fresh.length > 0 ? fresh : pool;
  return candidates[Math.floor(rng() * candidates.length)];
}

export function validateSyllableWord(rawWord, syllable, usedWordsSet = new Set(), dictionaryCheck = null) {
  const norm = normalizeStopWord(rawWord).replace(/\s+/g, '');
  const syl = normalizeStopWord(syllable).replace(/\s+/g, '');

  if (!norm) return { valid: false, reason: 'Escribe una palabra.' };
  if (!/^[a-zñ]+$/.test(norm)) return { valid: false, reason: 'Usa solo letras sin números ni espacios.' };
  if (norm.length < Math.max(3, syl.length)) {
    return { valid: false, reason: 'La palabra debe tener al menos 3 letras.' };
  }
  if (!norm.includes(syl)) {
    return { valid: false, reason: `Debe contener "${syllable.toUpperCase()}".` };
  }
  if (usedWordsSet.has(norm)) {
    return { valid: false, reason: '¡Esa palabra ya se usó! Piensa otra.' };
  }
  if (typeof dictionaryCheck === 'function' && !dictionaryCheck(norm)) {
    return {
      valid: false,
      notInDictionary: true,
      reason: `🚫 "${String(rawWord || '').trim().toUpperCase()}" no existe en el diccionario español.`
    };
  }
  return { valid: true, normalized: norm, reason: 'OK' };
}

/**
 * Selector justo de turnos por ronda para los juegos de Bomba (Sílabas y Palabras).
 * Garantiza que TODOS los jugadores vivos pasen exactamente 1 vez por ronda,
 * sin saltar a nadie cuando un jugador queda eliminado en medio de la ronda.
 */
export function pickNextFairBombTurn({
  playerOrder = [],
  aliveIds = [],
  roundQueue = [],
  roundNumber = 1
}) {
  const aliveSet = new Set(aliveIds);
  const aliveInOrder = playerOrder.filter(pid => aliveSet.has(pid));

  if (aliveInOrder.length === 0) {
    return {
      activeId: null,
      nextUpId: null,
      remainingQueue: [],
      roundNumber: Math.max(1, Number(roundNumber) || 1),
      turnInRound: 0,
      totalInRound: 0
    };
  }

  let queue = (roundQueue || []).filter(pid => aliveSet.has(pid));
  let round = Math.max(1, Number(roundNumber) || 1);

  if (queue.length === 0) {
    queue = [...aliveInOrder];
    if (Array.isArray(roundQueue)) {
      round += 1;
    }
  }

  const activeId = queue[0];
  const remainingQueue = queue.slice(1);
  const totalInRound = aliveInOrder.length;
  const turnInRound = Math.max(1, Math.min(totalInRound, totalInRound - remainingQueue.length));
  const nextUpId = remainingQueue[0] || aliveInOrder.find(pid => pid !== activeId) || activeId;

  return {
    activeId,
    nextUpId,
    remainingQueue,
    roundNumber: round,
    turnInRound,
    totalInRound
  };
}

// =========================================================================
// 8. 🔤 ¡BOMBA DE PALABRAS! (Anagramas Explosivos — ej. GENESIS -> NISEGES)
// =========================================================================

/**
 * Desordena las letras de una palabra en mayúsculas sin tildes (conservando Ñ),
 * garantizando que el resultado nunca coincida con la palabra original.
 */
export function scrambleBombWord(word = '', rng = Math.random) {
  const clean = normalizeStopWord(word).replace(/\s+/g, '').toUpperCase();
  const letters = [...clean];
  if (letters.length <= 1) return clean;

  // Verificar que existan al menos 2 letras distintas para poder desordenar
  if (new Set(letters).size <= 1) return clean;

  for (let attempt = 0; attempt < 20; attempt++) {
    const arr = shuffleList(letters, rng);
    const candidate = arr.join('');
    if (candidate !== clean) return candidate;
  }

  // Fallback determinista: rotar hasta diferir
  for (let shift = 1; shift < letters.length; shift++) {
    const rotated = [...letters.slice(shift), ...letters.slice(0, shift)].join('');
    if (rotated !== clean) return rotated;
  }
  return letters.reverse().join('');
}

export function validateScrambledWordAnswer(rawGuess, targetWord) {
  const guessNorm = normalizeStopWord(rawGuess).replace(/\s+/g, '');
  const targetNorm = normalizeStopWord(targetWord).replace(/\s+/g, '');
  if (!guessNorm) {
    return { valid: false, reason: 'Escribe la palabra ordenada.' };
  }
  if (guessNorm === targetNorm) {
    return { valid: true, normalized: guessNorm, reason: 'OK' };
  }
  if (guessNorm.length !== targetNorm.length) {
    return {
      valid: false,
      reason: `Debe tener ${targetNorm.length} letras (escribiste ${guessNorm.length}).`
    };
  }
  return { valid: false, reason: '¡Casi! Revisa el orden de las letras e intenta de nuevo.' };
}

export function calculateBombScramblePoints(fuseLeft = 0, fuseTotal = 15) {
  const ratio = fuseTotal > 0 ? Math.max(0, Math.min(1, fuseLeft / fuseTotal)) : 0;
  return 100 + Math.round(ratio * 100);
}

/**
 * Hash compacto (djb2) sobre la palabra normalizada para feedback instantáneo
 * en el celular sin exponer la palabra correcta en texto plano en Firestore.
 */
export function hashNormalizedWord(rawWord = '') {
  const norm = normalizeStopWord(rawWord).replace(/\s+/g, '');
  let h = 5381;
  for (let i = 0; i < norm.length; i++) {
    h = (((h << 5) + h) ^ norm.charCodeAt(i)) >>> 0;
  }
  return h.toString(36);
}

export {
  IMPOSTOR_WORDS,
  DRAW_WORDS,
  LIAR_FACTS,
  HIVE_HERD_QUESTIONS,
  HIVE_JUST_ONE_WORDS,
  WAVELENGTH_SPECTRUMS,
  BOMB_SYLLABLES,
  BOMB_SCRAMBLE_WORDS
};
