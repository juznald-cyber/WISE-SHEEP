// WISE SHEEP - Motor de Validación Semántica para ⚡ ¡Basta Relámpago!
// Verifica cada respuesta contra la base de conocimiento del reto activo y la letra de la ronda,
// permitiendo marcar en rojo las respuestas dudosas o incorrectas para facilitar la decisión del anfitrión.

import { BLITZ_BANKS_CLASSIC } from '../data/blitzBanksClassic.js';
import { BLITZ_BANKS_BIBLE } from '../data/blitzBanksBible.js';
import { BLITZ_BANKS_LATINO } from '../data/blitzBanksLatino.js';
import { BLITZ_PROMPT_MAP } from '../data/blitzPromptMap.js';
import { STOP_STANDARD_LETTERS, STOP_ALL_LETTERS } from '../data/stopGamesData.js';
import { normalizeStopWord, normalizeLetter, startsWithLetter, pickRandomLetter } from './stopEngine.js';
import { levenshteinDistance } from './partyEngine.js';
import { isSpanishDictionaryReady, isValidSpanishWord } from './spanishDictionary.js';

const ALL_BLITZ_BANKS = {
  ...BLITZ_BANKS_CLASSIC,
  ...BLITZ_BANKS_BIBLE,
  ...BLITZ_BANKS_LATINO
};

// Palabras funcionales que no deben habilitar coincidencias de prefijo en respuestas compuestas
// (evita trampas clásicas como escribir "La pelota" para la letra L)
const LEADING_STOPWORDS = new Set([
  'a', 'al', 'algo', 'buen', 'buena', 'bueno', 'con', 'cosa', 'de', 'del', 'el', 'en',
  'esa', 'ese', 'eso', 'esta', 'este', 'esto', 'gran', 'grande', 'la', 'las', 'lo', 'los',
  'mas', 'mega', 'mi', 'mini', 'mis', 'mucho', 'muy', 'no', 'para', 'por', 'sin', 'su',
  'super', 'sus', 'todo', 'toda', 'tu', 'tus', 'un', 'una', 'unas', 'uno', 'unos'
]);

// Caché compilada por promptId para validación instantánea O(1)
const promptIndexCache = new Map();
let globalTermSetCache = null;

function buildGlobalTermSet() {
  if (globalTermSetCache) return globalTermSetCache;
  const set = new Set();
  Object.values(ALL_BLITZ_BANKS).forEach(list => {
    for (const raw of list) {
      const norm = normalizeStopWord(raw);
      if (norm) {
        set.add(norm);
        set.add(norm.replace(/\s+/g, ''));
      }
    }
  });
  Object.values(BLITZ_PROMPT_MAP).forEach(cfg => {
    if (Array.isArray(cfg.extra)) {
      for (const raw of cfg.extra) {
        const norm = normalizeStopWord(raw);
        if (norm) {
          set.add(norm);
          set.add(norm.replace(/\s+/g, ''));
        }
      }
    }
  });
  globalTermSetCache = set;
  return set;
}

/**
 * Compila y cachea el índice semántico de un reto específico (promptId).
 */
export function getPromptKnowledgeIndex(promptId) {
  if (!promptId || !BLITZ_PROMPT_MAP[promptId]) return null;
  if (promptIndexCache.has(promptId)) return promptIndexCache.get(promptId);

  const cfg = BLITZ_PROMPT_MAP[promptId];
  const exactSet = new Set();
  const compactSet = new Set();
  const byLetterCompact = new Map();
  const examplesByLetter = new Map();

  const addTerm = (raw) => {
    const norm = normalizeStopWord(raw);
    if (!norm) return;
    const compact = norm.replace(/\s+/g, '');
    if (compact.length < 2) return;

    const first = norm[0];
    if (!exactSet.has(norm)) {
      exactSet.add(norm);
      if (!examplesByLetter.has(first)) examplesByLetter.set(first, []);
      examplesByLetter.get(first).push(raw.trim());
    }
    if (!compactSet.has(compact)) {
      compactSet.add(compact);
      if (!byLetterCompact.has(first)) byLetterCompact.set(first, []);
      byLetterCompact.get(first).push(compact);
    }
  };

  if (Array.isArray(cfg.banks)) {
    for (const bankKey of cfg.banks) {
      const words = ALL_BLITZ_BANKS[bankKey];
      if (Array.isArray(words)) {
        for (const w of words) addTerm(w);
      }
    }
  }
  if (Array.isArray(cfg.extra)) {
    for (const w of cfg.extra) addTerm(w);
  }

  const index = {
    promptId,
    exactSet,
    compactSet,
    byLetterCompact,
    examplesByLetter,
    strictGender: Boolean(cfg.strictGender),
    totalTerms: exactSet.size
  };

  promptIndexCache.set(promptId, index);
  return index;
}

/**
 * Genera variantes morfológicas en español (singular/plural, género, diminutivos y verbos)
 * conservando siempre la primera letra intacta.
 */
function generateSpanishMorphVariants(normStr, { strictGender = false } = {}) {
  const variants = new Set();
  if (!normStr) return variants;
  variants.add(normStr);

  const add = (candidate) => {
    if (candidate && candidate.length >= 2 && candidate[0] === normStr[0]) {
      variants.add(candidate);
    }
  };

  // 1. Plural -> Singular y Singular -> Plural
  if (normStr.length >= 4 && normStr.endsWith('s')) {
    const s1 = normStr.slice(0, -1);
    add(s1);
    if (normStr.length >= 5 && normStr.endsWith('es')) {
      add(normStr.slice(0, -2));
    }
    if (normStr.length >= 5 && normStr.endsWith('ces')) {
      add(normStr.slice(0, -3) + 'z');
    }
  } else {
    add(normStr + 's');
    add(normStr + 'es');
    if (normStr.endsWith('z') && normStr.length >= 3) {
      add(normStr.slice(0, -1) + 'ces');
    }
  }

  // 2. Variaciones de género (-o/-a, -os/-as, -or/-ora, -on/-ona) — omitido en nombres propios / géneros estrictos
  if (!strictGender) {
    const baseList = Array.from(variants);
    for (const w of baseList) {
      if (w.length >= 4) {
        if (w.endsWith('a')) {
          add(w.slice(0, -1) + 'o');
          if (w.endsWith('ora') || w.endsWith('ona') || w.endsWith('esa')) {
            add(w.slice(0, -1));
          }
        } else if (w.endsWith('o')) {
          add(w.slice(0, -1) + 'a');
        } else if (w.endsWith('or') || w.endsWith('on')) {
          add(w + 'a');
        }
      }
    }
  }

  // 3. Diminutivos regulares (-ito/-ita/-itos/-itas, -cito/-cita/-citos/-citas)
  const dimMatch = normStr.match(/^([a-zñ]{3,}?)(c?it[oa]s?)$/);
  if (dimMatch) {
    const stem = dimMatch[1];
    const suffix = dimMatch[2];
    add(stem);
    add(stem + 'o');
    add(stem + 'a');
    add(stem + 'e');
    if (stem.endsWith('gu')) {
      add(stem.slice(0, -1) + 'o');
      add(stem.slice(0, -1) + 'a');
    }
    if (stem.endsWith('qu')) {
      add(stem.slice(0, -2) + 'co');
      add(stem.slice(0, -2) + 'ca');
    }
    if (suffix.startsWith('c') && stem.endsWith('e')) {
      add(stem.slice(0, -1));
      add(stem.slice(0, -1) + 'z');
    }
  }

  // 4. Formas verbales comunes (reflexivos -se, gerundios -ando/-iendo)
  if (!normStr.includes(' ')) {
    if (normStr.length >= 5 && normStr.endsWith('se')) {
      add(normStr.slice(0, -2));
    }
    if (normStr.length >= 6 && normStr.endsWith('ando')) {
      add(normStr.slice(0, -4) + 'ar');
    }
    if (normStr.length >= 7 && normStr.endsWith('iendo')) {
      add(normStr.slice(0, -5) + 'er');
      add(normStr.slice(0, -5) + 'ir');
    }
  }

  return variants;
}

function looksLikeGibberish(compactWord) {
  if (!compactWord || compactWord.length < 2) return true;
  // 4 o más letras idénticas seguidas (ej. "llll", "laaaa")
  if (/(.)\1{3,}/.test(compactWord)) return true;
  // Palabras largas sin ninguna vocal ni 'y'
  if (compactWord.length >= 5 && !/[aeiouy]/.test(compactWord)) return true;
  return false;
}

function matchAgainstIndex(normText, index) {
  const compact = normText.replace(/\s+/g, '');
  const morphOpts = { strictGender: index.strictGender };

  if (index.exactSet.has(normText) || index.compactSet.has(compact)) {
    return { matched: true, matchedTerm: normText, matchType: 'EXACT' };
  }

  // Probar variantes morfológicas sobre el texto completo
  for (const variant of generateSpanishMorphVariants(normText, morphOpts)) {
    const vCompact = variant.replace(/\s+/g, '');
    if (index.exactSet.has(variant) || index.compactSet.has(vCompact)) {
      return { matched: true, matchedTerm: variant, matchType: 'MORPH' };
    }
  }

  // Para respuestas compuestas (ej. "Lays clásicas", "Limonada con menta", "Lomo saltado casero"),
  // comprobar los dos primeros tokens o el primer sustantivo principal si no es artículo/stopword.
  const tokens = normText.split(' ').filter(Boolean);
  if (tokens.length >= 2) {
    if (tokens.length >= 3) {
      const firstTwo = `${tokens[0]} ${tokens[1]}`;
      for (const variant of generateSpanishMorphVariants(firstTwo, morphOpts)) {
        const vCompact = variant.replace(/\s+/g, '');
        if (index.exactSet.has(variant) || index.compactSet.has(vCompact)) {
          return { matched: true, matchedTerm: variant, matchType: 'HEAD_PHRASE' };
        }
      }
    }

    const head = tokens[0];
    if (head.length >= 3 && !LEADING_STOPWORDS.has(head)) {
      for (const variant of generateSpanishMorphVariants(head, morphOpts)) {
        if (index.exactSet.has(variant) || index.compactSet.has(variant)) {
          return { matched: true, matchedTerm: variant, matchType: 'HEAD_WORD' };
        }
      }
    }
  }

  // Tolerancia de 1 error tipográfico al escribir rápido (palabras >= 6 letras, misma letra inicial).
  // Solo aplica si la palabra escrita NO es ya otra palabra real distinta del diccionario español
  // (evita falsos positivos como "camisa" coincidiendo con "camila" por 1 letra de diferencia).
  const firstLetter = compact[0];
  const sameLetterPool = index.byLetterCompact.get(firstLetter) || [];
  const isDistinctRealWord = (word) => isSpanishDictionaryReady() && isValidSpanishWord(word);

  if (compact.length >= 6 && !isDistinctRealWord(compact)) {
    for (const candidate of sameLetterPool) {
      if (Math.abs(candidate.length - compact.length) <= 1 && candidate.length >= 6) {
        if (levenshteinDistance(compact, candidate) <= 1) {
          return { matched: true, matchedTerm: candidate, matchType: 'FUZZY' };
        }
      }
    }
  }
  if (tokens.length >= 2 && tokens[0].length >= 6 && !LEADING_STOPWORDS.has(tokens[0]) && !isDistinctRealWord(tokens[0])) {
    const head = tokens[0];
    for (const candidate of sameLetterPool) {
      if (Math.abs(candidate.length - head.length) <= 1 && candidate.length >= 6) {
        if (levenshteinDistance(head, candidate) <= 1) {
          return { matched: true, matchedTerm: candidate, matchType: 'FUZZY_HEAD' };
        }
      }
    }
  }

  return { matched: false };
}

/**
 * Valida una respuesta de ⚡ ¡Basta Relámpago! contra el reto (`promptId`) y la letra (`targetLetter`).
 *
 * Retorna:
 * - { matched: true, confidence: 'VERIFIED', reason: string, matchedTerm?: string }
 * - { matched: false, confidence: 'SUSPECT' | 'WRONG_LETTER' | 'EMPTY', reason: string }
 */
export function validateBlitzAnswer(rawAnswer, promptId, targetLetter) {
  const raw = String(rawAnswer || '').trim();
  if (!raw) {
    return { matched: false, confidence: 'EMPTY', reason: 'Sin respuesta' };
  }

  const normLetter = normalizeLetter(targetLetter);
  if (!startsWithLetter(raw, targetLetter)) {
    return {
      matched: false,
      confidence: 'WRONG_LETTER',
      reason: `No empieza con la letra "${(normLetter || targetLetter || '').toUpperCase()}"`
    };
  }

  const index = getPromptKnowledgeIndex(promptId);
  if (!index) {
    // Si el reto no tuviera mapa registrado, no bloquear por falso negativo
    return { matched: true, confidence: 'VERIFIED', reason: 'Letra válida' };
  }

  const normText = normalizeStopWord(raw);
  const compact = normText.replace(/\s+/g, '');

  const hit = matchAgainstIndex(normText, index);
  if (hit.matched) {
    return {
      matched: true,
      confidence: 'VERIFIED',
      matchedTerm: hit.matchedTerm,
      matchType: hit.matchType,
      reason: 'Verificada en la base de este reto'
    };
  }

  if (looksLikeGibberish(compact)) {
    return {
      matched: false,
      confidence: 'SUSPECT',
      reason: 'Texto sospechoso o sin sentido — revisar'
    };
  }

  // Diagnóstico más preciso para ayudar al anfitrión a cuestionar la palabra
  const tokens = normText.split(' ').filter(Boolean);
  if (tokens.length >= 2 && LEADING_STOPWORDS.has(tokens[0])) {
    return {
      matched: false,
      confidence: 'SUSPECT',
      reason: `Empieza con "${tokens[0]}" y no figura en la base del reto`
    };
  }

  const globalTerms = buildGlobalTermSet();
  const singleToken = tokens.length === 1 ? tokens[0] : null;
  if (
    singleToken &&
    isSpanishDictionaryReady() &&
    !globalTerms.has(singleToken) &&
    !isValidSpanishWord(singleToken)
  ) {
    return {
      matched: false,
      confidence: 'SUSPECT',
      reason: 'No figura en español ni en la base de este reto'
    };
  }

  return {
    matched: false,
    confidence: 'SUSPECT',
    reason: 'No corresponde a la base de este reto — cuestionar'
  };
}

/**
 * Obtiene ejemplos válidos de la base de conocimiento para un reto y letra dados
 * (mostrados al anfitrión durante la revisión, nunca mientras juegan).
 */
export function getBlitzPromptExamples(promptId, targetLetter, limit = 6) {
  const index = getPromptKnowledgeIndex(promptId);
  const normLetter = normalizeLetter(targetLetter);
  if (!index || !normLetter) return [];

  const list = index.examplesByLetter.get(normLetter) || [];
  if (list.length === 0) return [];

  // Elegir ejemplos variados y bien formateados (capitalizados)
  const seen = new Set();
  const out = [];
  for (const item of list) {
    const clean = item.trim();
    const key = normalizeStopWord(clean);
    if (!clean || seen.has(key)) continue;
    seen.add(key);
    const formatted = clean.replace(/(^|\s)([a-zñáéíóúü])/g, (m, sp, ch) => sp + ch.toUpperCase());
    out.push(formatted);
    if (out.length >= limit) break;
  }
  return out;
}

export function getBlitzKnowledgeStats() {
  const promptIds = Object.keys(BLITZ_PROMPT_MAP);
  const globalSet = buildGlobalTermSet();
  return {
    promptsCovered: promptIds.length,
    banksCount: Object.keys(ALL_BLITZ_BANKS).length,
    uniqueTermsCount: globalSet.size
  };
}

/**
 * Elige una letra inteligente para un reto específico de ¡Basta Relámpago!,
 * priorizando letras que realmente tienen respuestas válidas en la base de ese reto
 * (evita combinaciones imposibles como "Un saludo amistoso con la letra R").
 */
export function pickSmartLetterForBlitzPrompt(promptId, usedLetters = [], includeHardLetters = false) {
  const pool = includeHardLetters ? STOP_ALL_LETTERS : STOP_STANDARD_LETTERS;
  const usedSet = new Set((usedLetters || []).map(l => String(l || '').toUpperCase()));
  const index = getPromptKnowledgeIndex(promptId);

  if (!index) {
    return pickRandomLetter(usedLetters, includeHardLetters);
  }

  const unused = pool.filter(l => !usedSet.has(l));
  const searchPool = unused.length > 0 ? unused : pool;

  const rich = searchPool.filter(l => (index.examplesByLetter.get(normalizeLetter(l))?.length || 0) >= 2);
  if (rich.length > 0) {
    return rich[Math.floor(Math.random() * rich.length)];
  }

  const valid = searchPool.filter(l => (index.examplesByLetter.get(normalizeLetter(l))?.length || 0) >= 1);
  if (valid.length > 0) {
    return valid[Math.floor(Math.random() * valid.length)];
  }

  // Si todas las letras con ejemplos ya salieron en rondas previas, permitir reutilizar una letra jugable
  const anyPlayable = pool.filter(l => (index.examplesByLetter.get(normalizeLetter(l))?.length || 0) >= 1);
  if (anyPlayable.length > 0) {
    return anyPlayable[Math.floor(Math.random() * anyPlayable.length)];
  }

  return pickRandomLetter(usedLetters, includeHardLetters);
}
