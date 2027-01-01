// WISE SHEEP - Diccionario Español Interno (+636,700 palabras reales)
// Fuente base: an-array-of-spanish-words (Licencia MIT) + vocabulario bíblico, Venezuela y Chile.
// Almacenado en formato front-coded compacto (src/data/spanishDict.fc.txt, ~214 KB en Brotli).

import { normalizeStopWord } from './stopEngine.js';

let loadedDictSet = null;
let loadingPromise = null;

/**
 * Decodifica un archivo front-coded donde cada línea tiene:
 * <longitudPrefijoBase36><sufijo>
 */
export function decodeFrontCodedDict(encodedText = '') {
  const dict = new Set();
  let cur = '';
  let start = 0;
  const len = encodedText.length;

  for (let i = 0; i <= len; i++) {
    if (i === len || encodedText.charCodeAt(i) === 10) {
      if (i > start) {
        let end = i;
        if (end > start && encodedText.charCodeAt(end - 1) === 13) end--;
        if (end > start) {
          const pLen = parseInt(encodedText[start], 36);
          if (!Number.isNaN(pLen)) {
            cur = cur.slice(0, pLen) + encodedText.slice(start + 1, end);
            dict.add(cur);
          }
        }
      }
      start = i + 1;
    }
  }
  return dict;
}

/**
 * Carga de forma perezosa y cacheada el diccionario español completo.
 * Funciona en navegador vía fetch() a ./src/data/spanishDict.fc.txt.
 */
export async function ensureSpanishDictionaryLoaded(url = './src/data/spanishDict.fc.txt?v=9.2') {
  if (loadedDictSet && loadedDictSet.size > 0) {
    return { ready: true, size: loadedDictSet.size };
  }
  if (loadingPromise) return loadingPromise;

  loadingPromise = (async () => {
    try {
      const resp = await fetch(url, { cache: 'force-cache' });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const text = await resp.text();
      const decoded = decodeFrontCodedDict(text);
      if (decoded.size > 10000) {
        loadedDictSet = decoded;
        return { ready: true, size: loadedDictSet.size };
      }
      throw new Error('Diccionario incompleto');
    } catch (err) {
      console.warn('No se pudo cargar el diccionario español:', err);
      loadingPromise = null;
      return { ready: false, size: 0 };
    }
  })();

  return loadingPromise;
}

export function isSpanishDictionaryReady() {
  return Boolean(loadedDictSet && loadedDictSet.size > 0);
}

export function getSpanishDictionarySize() {
  return loadedDictSet ? loadedDictSet.size : 0;
}

export function setSpanishDictionaryForTests(dictSet) {
  loadedDictSet = dictSet;
  loadingPromise = null;
}

/**
 * Verifica si una palabra existe realmente en español (con soporte para
 * tildes normalizadas, conservación de Ñ y plurales regulares -s / -es / -ces).
 */
export function isValidSpanishWord(rawWord = '', customDictSet = null) {
  const dict = customDictSet || loadedDictSet;
  if (!dict || dict.size === 0) return true; // Fallback seguro si aún no se inyecta diccionario

  const norm = normalizeStopWord(rawWord).replace(/\s+/g, '');
  if (!norm || norm.length < 3 || !/^[a-zñ]+$/.test(norm)) return false;

  if (dict.has(norm)) return true;

  // Plural regular en vocal + "s" (ej. gatito -> gatitos, perrito -> perritos)
  if (norm.length >= 4 && norm.endsWith('s')) {
    const singular = norm.slice(0, -1);
    if (/[aeiou]$/.test(singular) && dict.has(singular)) return true;
  }

  // Plural regular en consonante + "es" (ej. pabellon -> pabellones)
  if (norm.length >= 5 && norm.endsWith('es')) {
    const singular = norm.slice(0, -2);
    if (/[^aeiou]$/.test(singular) && dict.has(singular)) return true;
  }

  // Plural terminado en "-ces" desde "-z" (ej. lapiz -> lapices)
  if (norm.length >= 5 && norm.endsWith('ces')) {
    const singularZ = norm.slice(0, -3) + 'z';
    if (dict.has(singularZ)) return true;
  }

  // Diminutivos regulares del español (-ito/-ita/-itos/-itas, -cito/-cita/-citos/-citas)
  // solo si la raíz real existe en el diccionario español
  const dimMatch = norm.match(/^([a-zñ]{3,}?)(c?it[oa]s?)$/);
  if (dimMatch) {
    const stem = dimMatch[1];
    const suffix = dimMatch[2];
    if (dict.has(stem) || dict.has(stem + 'o') || dict.has(stem + 'a') || dict.has(stem + 'e')) {
      return true;
    }
    // Cambios ortográficos regulares: amigo -> amiguito, chico -> chiquito, luz -> lucecita
    if (stem.endsWith('gu') && (dict.has(stem.slice(0, -1) + 'o') || dict.has(stem.slice(0, -1) + 'a'))) {
      return true;
    }
    if (stem.endsWith('qu') && (dict.has(stem.slice(0, -2) + 'co') || dict.has(stem.slice(0, -2) + 'ca'))) {
      return true;
    }
    if (suffix.startsWith('c') && stem.endsWith('e') && (dict.has(stem.slice(0, -1)) || dict.has(stem.slice(0, -1) + 'z'))) {
      return true;
    }
  }

  // Superlativos regulares (-isimo/-isima/-isimos/-isimas) sobre adjetivos existentes
  const supMatch = norm.match(/^([a-zñ]{3,}?)isim[oa]s?$/);
  if (supMatch) {
    const stem = supMatch[1];
    if (dict.has(stem) || dict.has(stem + 'o') || dict.has(stem + 'a') || dict.has(stem + 'e')) {
      return true;
    }
  }

  return false;
}
