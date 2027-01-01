// WISE SHEEP - Controladores Multijugador (Grupo B)
// 4) 🎭 ¡Mentiroso Creativo! (LIAR / Fibbage)
// 5) 🧠 ¡Mente Colectiva! (HIVE_MIND: Rebaño & Pista Única)
// 6) 🧭 ¡Termómetro Mental! (WAVELENGTH)
// 7) 💣 ¡Bomba de Sílabas! (BOMB_SYLLABLE / BombParty)
// 8) 🔤 ¡Bomba de Palabras! (BOMB_SCRAMBLE / Anagramas Explosivos)

import {
  PARTY_THEMES,
  LIAR_FACTS,
  HIVE_HERD_QUESTIONS,
  HIVE_JUST_ONE_WORDS,
  WAVELENGTH_SPECTRUMS,
  BOMB_SCRAMBLE_WORDS
} from '../data/partyGamesData.js';
import {
  filterBankByTheme,
  shuffleList,
  buildLiarChoices,
  evaluateLiarRound,
  evaluateHerdRound,
  filterJustOneClues,
  isWordMatch,
  evaluateWavelengthRound,
  pickRandomSyllable,
  validateSyllableWord,
  pickNextFairBombTurn,
  scrambleBombWord,
  validateScrambledWordAnswer,
  calculateBombScramblePoints,
  hashNormalizedWord
} from './partyEngine.js';
import {
  ensureSpanishDictionaryLoaded,
  isSpanishDictionaryReady,
  isValidSpanishWord,
  getSpanishDictionarySize
} from './spanishDictionary.js';
import { normalizeStopWord } from './stopEngine.js';
import { sounds } from './sound.js';
import { roomSync } from './firebase.js';

export class PartyGamesBController {
  constructor(app) {
    this.app = app;

    // Configuración en Setup
    this.theme = 'MIXED';
    this.rounds = 6;
    this.hiveSubMode = 'HERD'; // 'HERD' (Rebaño) | 'JUST_ONE' (Pista Única)
    this.bombDifficulty = 'NORMAL'; // 'EASY' | 'NORMAL' | 'HARD'
    this.bombLives = 3;

    // Timers del Host
    this.timer = null;
    this.timeLeft = 0;

    // Estado común
    this.matchToken = null;
    this.roundIndex = 0;
    this.deck = [];

    // Estado 🎭 LIAR
    this.liarFact = null;
    this.liarLies = {};
    this.liarChoices = [];
    this.liarVotes = {};

    // Estado 🧠 HIVE_MIND
    this.hiveItem = null;
    this.hiveSubs = {};
    this.hiveGuesserId = null;
    this.hiveCluesResult = null;

    // Estado 🧭 WAVELENGTH
    this.wlSpectrum = null;
    this.wlPsychicId = null;
    this.wlTarget = 50;
    this.wlClue = '';
    this.wlGuesses = {};

    // Estado 💣 BOMB_SYLLABLE (Rondas estrictas + Diccionario Español)
    this.bombPlayerOrder = [];
    this.bombRoundQueue = [];
    this.bombRoundNumber = 1;
    this.bombActiveId = null;
    this.bombNextUpId = null;
    this.bombTurnInRound = 0;
    this.bombTotalInRound = 0;
    this.bombSeq = 0;
    this.bombLivesByPlayer = {};
    this.bombSyllable = 'MAR';
    this.bombUsedSyllables = [];
    this.bombUsedWords = new Set();
    this.bombHistory = [];
    this.bombFuseTotal = 10;
    this.bombFuseLeft = 10;
    this.bombBoomTimeout = null;
    this.bombIsExploded = false;

    // Estado 🔤 BOMB_SCRAMBLE (Bomba de Palabras Desordenadas + Rondas estrictas)
    this.bscrTimeLimit = 15;
    this.bscrLives = 3;
    this.bscrPlayerOrder = [];
    this.bscrRoundQueue = [];
    this.bscrRoundNumber = 1;
    this.bscrActiveId = null;
    this.bscrNextUpId = null;
    this.bscrTurnInRound = 0;
    this.bscrTotalInRound = 0;
    this.bscrSeq = 0;
    this.bscrLivesByPlayer = {};
    this.bscrDeck = [];
    this.bscrDeckIdx = 0;
    this.bscrCurrentItem = null;
    this.bscrScrambled = '';
    this.bscrSolvedCount = 0;
    this.bscrHistory = [];
    this.bscrFuseLeft = 15;
    this.bscrBoomTimeout = null;
    this.bscrIsExploded = false;

    // Estado del Celular (Player)
    this.playerRenderKey = null;
    this.playerHasSubmitted = false;
    this.playerBombTimer = null;
  }

  stopAllTimers() {
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    if (this.bombBoomTimeout) { clearTimeout(this.bombBoomTimeout); this.bombBoomTimeout = null; }
    if (this.bscrBoomTimeout) { clearTimeout(this.bscrBoomTimeout); this.bscrBoomTimeout = null; }
    if (this.playerBombTimer) { clearInterval(this.playerBombTimer); this.playerBombTimer = null; }
    sounds.stopTensionMusic();
  }

  preloadSpanishDictionary() {
    ensureSpanishDictionaryLoaded().then(res => {
      const badge = document.getElementById('setup-bomb-dict-badge');
      if (badge && res.ready) {
        badge.innerText = `📚 Diccionario español cargado: ${res.size.toLocaleString()} palabras reales (cero palabras inventadas)`;
      }
    });
  }

  // =========================================================================
  // SETUP UI (Renderizado en #setup-party-options)
  // =========================================================================

  renderSetupUI(mod) {
    const container = document.getElementById('setup-party-options');
    if (!container) return;

    const themeButtons = Object.values(PARTY_THEMES).map(t => `
      <button type="button" onclick="app.partyB.setTheme('${t.id}', '${mod}')" class="px-3 py-2 rounded-xl border-2 text-xs font-extrabold transition ${
        this.theme === t.id
          ? 'border-yellow-300 bg-gradient-to-r from-amber-400/45 to-fuchsia-500/45 text-white shadow-lg'
          : 'border-white/15 bg-white/10 hover:bg-white/15 text-indigo-100'
      }">${t.icon} ${t.name}</button>
    `).join('');

    if (mod === 'LIAR') {
      container.innerHTML = `
        <div class="space-y-4 bg-gradient-to-br from-amber-500/20 via-orange-600/25 to-rose-600/20 border-2 border-amber-300/60 rounded-3xl p-4 sm:p-5">
          <div class="border-b border-white/15 pb-3">
            <h4 class="font-display font-bold text-lg text-white flex items-center gap-2"><span>🎭</span> Configuración de ¡Mentiroso Creativo!</h4>
            <p class="text-xs text-amber-100">Inventa mentiras convincentes para engañar a tus amigos (+150 por cada engañado) y descubre el dato real (+500).</p>
          </div>
          <div>
            <label class="block text-xs font-extrabold text-yellow-200 mb-1.5">📚 Temática de Datos Reales (100 curiosidades):</label>
            <div class="flex flex-wrap gap-2">${themeButtons}</div>
          </div>
          <div>
            <label class="block text-xs font-extrabold text-yellow-200 mb-1">🔄 Rondas:</label>
            <select id="setup-partyb-rounds" onchange="app.partyB.rounds = parseInt(this.value)||6" class="w-full bg-indigo-950 border-2 border-white/25 rounded-xl px-3 py-2 text-white font-bold text-sm outline-none">
              <option value="4" ${this.rounds === 4 ? 'selected' : ''}>4 Rondas (Rápido)</option>
              <option value="6" ${this.rounds === 6 ? 'selected' : ''}>6 Rondas (Recomendado)</option>
              <option value="10" ${this.rounds === 10 ? 'selected' : ''}>10 Rondas (Fiesta)</option>
            </select>
          </div>
        </div>
      `;
    } else if (mod === 'HIVE_MIND') {
      container.innerHTML = `
        <div class="space-y-4 bg-gradient-to-br from-emerald-500/20 via-teal-600/25 to-cyan-600/25 border-2 border-emerald-300/60 rounded-3xl p-4 sm:p-5">
          <div class="border-b border-white/15 pb-3">
            <h4 class="font-display font-bold text-lg text-white flex items-center gap-2"><span>🧠</span> Configuración de ¡Mente Colectiva!</h4>
            <p class="text-xs text-emerald-100">Elige entre coincidir con la mayoría (Rebaño) o dar pistas únicas que no se repitan (Just One).</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button type="button" onclick="app.partyB.setHiveSubMode('HERD')" class="p-3 rounded-2xl border-2 text-left transition ${
              this.hiveSubMode === 'HERD' ? 'border-yellow-300 bg-emerald-500/40 text-white shadow-lg' : 'border-white/15 bg-white/10 text-indigo-100'
            }">
              <div class="font-extrabold text-sm">🐑 Modo Rebaño (Herd)</div>
              <div class="text-[11px] opacity-90 mt-0.5">Todos responden lo que creen que dirá la mayoría (+300 pts si coinciden).</div>
            </button>
            <button type="button" onclick="app.partyB.setHiveSubMode('JUST_ONE')" class="p-3 rounded-2xl border-2 text-left transition ${
              this.hiveSubMode === 'JUST_ONE' ? 'border-yellow-300 bg-cyan-500/40 text-white shadow-lg' : 'border-white/15 bg-white/10 text-indigo-100'
            }">
              <div class="font-extrabold text-sm">✨ Modo Pista Única (Just One)</div>
              <div class="text-[11px] opacity-90 mt-0.5">1 jugador adivina; los demás dan 1 pista y ¡las repetidas se borran!</div>
            </button>
          </div>
          <div>
            <label class="block text-xs font-extrabold text-yellow-200 mb-1.5">🎭 Temática:</label>
            <div class="flex flex-wrap gap-2">${themeButtons}</div>
          </div>
          <div>
            <label class="block text-xs font-extrabold text-yellow-200 mb-1">🔄 Cantidad de Rondas:</label>
            <select id="setup-partyb-rounds" onchange="app.partyB.rounds = parseInt(this.value)||8" class="w-full bg-indigo-950 border-2 border-white/25 rounded-xl px-3 py-2 text-white font-bold text-sm outline-none">
              <option value="5" ${this.rounds === 5 ? 'selected' : ''}>5 Rondas</option>
              <option value="8" ${this.rounds === 8 ? 'selected' : ''}>8 Rondas (Recomendado)</option>
              <option value="12" ${this.rounds === 12 ? 'selected' : ''}>12 Rondas</option>
            </select>
          </div>
        </div>
      `;
    } else if (mod === 'WAVELENGTH') {
      container.innerHTML = `
        <div class="space-y-4 bg-gradient-to-br from-cyan-500/20 via-blue-600/25 to-violet-600/25 border-2 border-cyan-300/60 rounded-3xl p-4 sm:p-5">
          <div class="border-b border-white/15 pb-3">
            <h4 class="font-display font-bold text-lg text-white flex items-center gap-2"><span>🧭</span> Configuración de ¡Termómetro Mental!</h4>
            <p class="text-xs text-cyan-100">Un Psíquico ve el punto secreto en el arco (0–100) y da 1 pista. Todos ajustan su dial en el celular para atinarle.</p>
          </div>
          <div>
            <label class="block text-xs font-extrabold text-yellow-200 mb-1.5">🎭 Temática de Escalas (90 pares):</label>
            <div class="flex flex-wrap gap-2">${themeButtons}</div>
          </div>
          <div>
            <label class="block text-xs font-extrabold text-yellow-200 mb-1">🔄 Cantidad de Rondas:</label>
            <select id="setup-partyb-rounds" onchange="app.partyB.rounds = parseInt(this.value)||6" class="w-full bg-indigo-950 border-2 border-white/25 rounded-xl px-3 py-2 text-white font-bold text-sm outline-none">
              <option value="4" ${this.rounds === 4 ? 'selected' : ''}>4 Rondas</option>
              <option value="6" ${this.rounds === 6 ? 'selected' : ''}>6 Rondas (Recomendado)</option>
              <option value="10" ${this.rounds === 10 ? 'selected' : ''}>10 Rondas</option>
            </select>
          </div>
        </div>
      `;
    } else if (mod === 'BOMB_SYLLABLE') {
      this.preloadSpanishDictionary();
      const dictLabel = isSpanishDictionaryReady()
        ? `📚 Diccionario español cargado: ${getSpanishDictionarySize().toLocaleString()} palabras reales (cero palabras inventadas)`
        : '📚 Diccionario español interno (+636,700 palabras reales — rechaza palabras inventadas)';
      container.innerHTML = `
        <div class="space-y-4 bg-gradient-to-br from-red-500/25 via-orange-600/25 to-amber-500/25 border-2 border-orange-300/70 rounded-3xl p-4 sm:p-5">
          <div class="border-b border-white/15 pb-3">
            <h4 class="font-display font-bold text-lg text-white flex items-center gap-2"><span>💣</span> Configuración de ¡Bomba de Sílabas!</h4>
            <p class="text-xs text-orange-100">Escribe rápido una palabra <strong>real en español</strong> que contenga las letras mostradas (sin repetir) antes de que explote la bomba. Rondas estrictas para que todos participen por igual.</p>
          </div>
          <div id="setup-bomb-dict-badge" class="text-[11px] font-extrabold text-emerald-200 bg-emerald-500/20 border border-emerald-300/50 rounded-xl px-3 py-2">
            ${dictLabel}
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-extrabold text-yellow-200 mb-1">🔥 Dificultad de Sílabas:</label>
              <select id="setup-bomb-diff" onchange="app.partyB.bombDifficulty = this.value" class="w-full bg-indigo-950 border-2 border-white/25 rounded-xl px-3 py-2 text-white font-bold text-sm outline-none">
                <option value="EASY" ${this.bombDifficulty === 'EASY' ? 'selected' : ''}>🌱 Fácil (2 letras: CA, MA, SOL...)</option>
                <option value="NORMAL" ${this.bombDifficulty === 'NORMAL' ? 'selected' : ''}>⚡ Normal (2 y 3 letras: MAR, TRA...)</option>
                <option value="HARD" ${this.bombDifficulty === 'HARD' ? 'selected' : ''}>🔥 Difícil (CIO, BRI, GUE, ZAN...)</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-extrabold text-yellow-200 mb-1">❤️ Vidas por Jugador:</label>
              <select id="setup-bomb-lives" onchange="app.partyB.bombLives = parseInt(this.value)||3" class="w-full bg-indigo-950 border-2 border-white/25 rounded-xl px-3 py-2 text-white font-bold text-sm outline-none">
                <option value="2" ${this.bombLives === 2 ? 'selected' : ''}>2 Vidas (Rápido)</option>
                <option value="3" ${this.bombLives === 3 ? 'selected' : ''}>3 Vidas (Recomendado)</option>
                <option value="4" ${this.bombLives === 4 ? 'selected' : ''}>4 Vidas (Extendido)</option>
              </select>
            </div>
          </div>
        </div>
      `;
    } else if (mod === 'BOMB_SCRAMBLE') {
      const availCount = filterBankByTheme(BOMB_SCRAMBLE_WORDS, this.theme).length;
      container.innerHTML = `
        <div class="space-y-4 bg-gradient-to-br from-orange-500/25 via-rose-600/25 to-purple-700/25 border-2 border-yellow-300/75 rounded-3xl p-4 sm:p-5">
          <div class="border-b border-white/15 pb-3">
            <h4 class="font-display font-bold text-lg text-white flex items-center gap-2"><span>🔤</span> Configuración de ¡Bomba de Palabras!</h4>
            <p class="text-xs text-amber-100">Cada jugador recibe en su celular una palabra con las letras revueltas (ej. <strong>NISEGES → GÉNESIS</strong>). Si la arma a tiempo pasa la bomba al siguiente jugador; si no, ¡BOOM!.</p>
          </div>
          <div>
            <label class="block text-xs font-extrabold text-yellow-200 mb-1.5">📚 Temática de Palabras (${availCount} disponibles en esta selección):</label>
            <div class="flex flex-wrap gap-2">${themeButtons}</div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-extrabold text-yellow-200 mb-1">⏱️ Tiempo de la Bomba por Turno:</label>
              <select id="setup-bscr-time" onchange="app.partyB.bscrTimeLimit = parseInt(this.value)||15" class="w-full bg-indigo-950 border-2 border-white/25 rounded-xl px-3 py-2 text-white font-bold text-sm outline-none">
                <option value="10" ${this.bscrTimeLimit === 10 ? 'selected' : ''}>10 segundos (🔥 Extremo)</option>
                <option value="15" ${this.bscrTimeLimit === 15 ? 'selected' : ''}>15 segundos (⚡ Recomendado)</option>
                <option value="20" ${this.bscrTimeLimit === 20 ? 'selected' : ''}>20 segundos (🌱 Relajado)</option>
                <option value="25" ${this.bscrTimeLimit === 25 ? 'selected' : ''}>25 segundos (🐢 Familiar)</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-extrabold text-yellow-200 mb-1">❤️ Vidas por Jugador:</label>
              <select id="setup-bscr-lives" onchange="app.partyB.bscrLives = parseInt(this.value)||3" class="w-full bg-indigo-950 border-2 border-white/25 rounded-xl px-3 py-2 text-white font-bold text-sm outline-none">
                <option value="2" ${this.bscrLives === 2 ? 'selected' : ''}>2 Vidas (Rápido)</option>
                <option value="3" ${this.bscrLives === 3 ? 'selected' : ''}>3 Vidas (Recomendado)</option>
                <option value="4" ${this.bscrLives === 4 ? 'selected' : ''}>4 Vidas (Extendido)</option>
              </select>
            </div>
          </div>
        </div>
      `;
    }
  }

  setTheme(t, mod) {
    sounds.playClick();
    this.theme = t;
    this.renderSetupUI(mod);
  }

  setHiveSubMode(sub) {
    sounds.playClick();
    this.hiveSubMode = sub;
    this.renderSetupUI('HIVE_MIND');
  }

  // =========================================================================
  // 4. 🎭 ¡MENTIROSO CREATIVO! (LIAR / Fibbage) — HOST (TV)
  // =========================================================================

  startLiarMatch() {
    this.stopAllTimers();
    this.rounds = parseInt(document.getElementById('setup-partyb-rounds')?.value || this.rounds) || 6;
    this.matchToken = `liar_${this.app.matchId || this.app.roomPin}_${Date.now()}`;
    this.deck = shuffleList(filterBankByTheme(LIAR_FACTS, this.theme));
    this.roundIndex = 0;
    this.startLiarRound(0);
  }

  startLiarRound(idx) {
    this.stopAllTimers();
    if (idx >= this.rounds) {
      this.app.showFinalPodium();
      return;
    }
    this.roundIndex = idx;
    this.liarFact = this.deck[idx % this.deck.length] || LIAR_FACTS[0];
    this.liarLies = {};
    this.liarChoices = [];
    this.liarVotes = {};
    this.timeLeft = 45;
    this.app.roomStatus = 'LIAR_WRITE';
    this.app.switchView('view-host-party');
    sounds.playGo();

    this.renderHostLiarWrite();
    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'LIAR_WRITE',
      module: 'LIAR',
      partyToken: `${this.matchToken}_r${idx}`,
      liarRound: idx + 1,
      liarTotalRounds: this.rounds,
      liarPrompt: this.liarFact.prompt,
      liarTruthNorm: normalizeStopWord(this.liarFact.answer)
    });

    this.timer = setInterval(() => {
      this.timeLeft--;
      const el = document.getElementById('host-liar-timer');
      if (el) el.innerText = `${Math.max(0, this.timeLeft)}s`;
      if (this.timeLeft <= 0) this.startLiarVoting();
    }, 1000);
  }

  renderHostLiarWrite() {
    const root = document.getElementById('host-party-root');
    if (!root) return;
    const players = Object.entries(this.app.players || {});
    const done = Object.keys(this.liarLies).length;

    root.innerHTML = `
      <div class="flex flex-col gap-4 flex-1">
        <div class="glass-card rounded-3xl px-5 py-3 flex items-center justify-between gap-3">
          <div class="flex items-center gap-2">
            <span class="bg-gradient-to-r from-amber-500 to-rose-500 px-3.5 py-1.5 rounded-2xl font-display font-bold text-white">🎭 MENTIROSO CREATIVO</span>
            <span class="bg-yellow-300 text-slate-950 px-3 py-1 rounded-xl font-black text-xs">Ronda ${this.roundIndex + 1}/${this.rounds}</span>
          </div>
          <div id="host-liar-timer" class="w-14 h-14 rounded-full border-4 border-yellow-300 bg-indigo-950 flex items-center justify-center font-display font-bold text-lg text-white">${this.timeLeft}s</div>
        </div>

        <div class="glass-card rounded-3xl p-6 sm:p-10 text-center space-y-3">
          <span class="text-xs uppercase tracking-widest font-black text-amber-300">Inventa una mentira creíble en tu celular para llenar el espacio:</span>
          <h3 class="font-display font-bold text-2xl sm:text-4xl text-white leading-snug max-w-3xl mx-auto">
            ${this.app.escapeHtml(this.liarFact.prompt)}
          </h3>
        </div>

        <div class="glass-card rounded-3xl p-5 flex-1 flex flex-col gap-3">
          <div class="flex items-center justify-between">
            <span class="text-xs font-black text-cyan-200">✍️ Mentiras enviadas: ${done} / ${players.length}</span>
            <button type="button" onclick="app.partyB.startLiarVoting()" class="btn-3d px-4 py-2 bg-yellow-300 text-slate-950 font-black text-xs rounded-xl">
              🗳️ Pasar a Votación Ahora ➡️
            </button>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 content-start">
            ${players.map(([pid, p]) => {
              const ok = Boolean(this.liarLies[pid]);
              return `<div class="border-2 ${ok ? 'bg-emerald-500/25 border-emerald-300' : 'bg-white/10 border-white/20'} rounded-2xl p-3 flex items-center justify-between text-white text-xs font-bold"><span class="truncate">${p.avatar || '🐑'} ${this.app.escapeHtml(p.name)}</span><span>${ok ? '✅' : '✍️'}</span></div>`;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  startLiarVoting() {
    this.stopAllTimers();
    this.app.roomStatus = 'LIAR_VOTE';
    this.liarVotes = {};
    this.liarChoices = buildLiarChoices({ fact: this.liarFact, liesByPlayer: this.liarLies });
    this.timeLeft = 25;
    sounds.playGo();

    this.renderHostLiarVote();
    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'LIAR_VOTE',
      module: 'LIAR',
      partyToken: `${this.matchToken}_r${this.roundIndex}`,
      liarPrompt: this.liarFact.prompt,
      liarChoices: this.liarChoices.map(c => ({ id: c.id, text: c.text, authorIds: c.authorIds }))
    });

    this.timer = setInterval(() => {
      this.timeLeft--;
      const el = document.getElementById('host-liar-timer');
      if (el) el.innerText = `${Math.max(0, this.timeLeft)}s`;
      if (this.timeLeft <= 0) this.revealLiarRound();
    }, 1000);
  }

  renderHostLiarVote() {
    const root = document.getElementById('host-party-root');
    if (!root) return;
    const totalPlayers = Object.keys(this.app.players).length;
    const votesCount = Object.keys(this.liarVotes).length;

    root.innerHTML = `
      <div class="flex flex-col gap-4 flex-1">
        <div class="glass-card rounded-3xl px-5 py-3 flex items-center justify-between">
          <span class="bg-gradient-to-r from-amber-400 to-rose-500 px-3.5 py-1.5 rounded-2xl font-display font-bold text-white">🗳️ ¡ENCUENTRA LA VERDAD!</span>
          <div class="flex items-center gap-3">
            <span class="text-xs font-black text-yellow-200">Votos: ${votesCount} / ${totalPlayers}</span>
            <div id="host-liar-timer" class="w-12 h-12 rounded-full border-4 border-amber-300 bg-indigo-950 flex items-center justify-center font-bold text-white">${this.timeLeft}s</div>
          </div>
        </div>
        <div class="glass-card rounded-3xl p-5 text-center">
          <h3 class="font-display font-bold text-xl sm:text-3xl text-white">${this.app.escapeHtml(this.liarFact.prompt)}</h3>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 content-start">
          ${this.liarChoices.map((c, idx) => `
            <div class="glass-card rounded-2xl p-4 border-2 border-cyan-300/40 flex items-center gap-3">
              <span class="w-9 h-9 rounded-xl bg-amber-300 text-slate-950 font-black flex items-center justify-center shrink-0">${idx + 1}</span>
              <span class="font-extrabold text-lg text-white">${this.app.escapeHtml(c.text)}</span>
            </div>
          `).join('')}
        </div>
        <button type="button" onclick="app.partyB.revealLiarRound()" class="btn-3d w-full py-3.5 bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-black rounded-2xl border-2 border-white">
          🎭 REVELAR LA VERDAD Y LOS MENTIROSOS
        </button>
      </div>
    `;
  }

  revealLiarRound() {
    if (this.app.roomStatus === 'LIAR_RESULT') return;
    this.stopAllTimers();
    this.app.roomStatus = 'LIAR_RESULT';
    sounds.playFanfare();
    if (window.confetti) window.confetti({ particleCount: 95, spread: 70, origin: { y: 0.6 } });

    const playerIds = Object.keys(this.app.players || {});
    const res = evaluateLiarRound({
      choices: this.liarChoices,
      votesByPlayer: this.liarVotes,
      playerIds
    });

    Object.entries(res.pointsByPlayer).forEach(([pid, pts]) => {
      const p = this.app.players[pid];
      if (!p) return;
      p.score = (p.score || 0) + pts;
      if (pts > 0) p.correctCount = (p.correctCount || 0) + 1;
      else p.incorrectCount = (p.incorrectCount || 0) + 1;
      p.lastPointsEarned = pts;
      p.matchId = this.app.matchId || p.matchId;
      p.statsVersion = (p.statsVersion || 0) + 1;
      roomSync.registerPlayer(this.app.roomPin, pid, p);
    });

    const isLast = this.roundIndex + 1 >= this.rounds;
    const root = document.getElementById('host-party-root');
    if (root) {
      root.innerHTML = `
        <div class="flex flex-col gap-4 flex-1">
          <div class="glass-card rounded-3xl p-5 text-center border-emerald-300/70">
            <div class="text-xs uppercase font-black text-emerald-300">✅ LA RESPUESTA VERDADERA ERA:</div>
            <h3 class="font-display font-bold text-3xl sm:text-5xl text-yellow-300 mt-1">${this.app.escapeHtml(this.liarFact.answer)}</h3>
            <p class="text-xs sm:text-sm text-indigo-100 mt-2 max-w-2xl mx-auto">${this.app.escapeHtml(this.liarFact.explanation)}</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 content-start">
            ${this.liarChoices.map(c => {
              const voters = (res.votersByChoice[c.id] || []).map(vid => this.app.players[vid]?.name || 'Jugador');
              const authors = c.authorIds.map(aid => this.app.players[aid]?.name || 'Jugador');
              return `
                <div class="rounded-2xl p-4 border-2 ${c.isTruth ? 'bg-emerald-500/30 border-emerald-300' : 'bg-white/10 border-white/25'} space-y-1.5">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-black text-lg text-white">${this.app.escapeHtml(c.text)}</span>
                    <span class="text-[10px] font-black px-2.5 py-0.5 rounded-full ${c.isTruth ? 'bg-emerald-400 text-slate-950' : 'bg-rose-500 text-white'}">
                      ${c.isTruth ? '✅ VERDAD (+500)' : `🎭 Mentira de ${this.app.escapeHtml(authors.join(', '))}`}
                    </span>
                  </div>
                  <div class="text-xs text-yellow-200 font-bold">
                    ${voters.length > 0 ? `${c.isTruth ? '🎯 Acertaron' : '😂 Cayeron'}: ${this.app.escapeHtml(voters.join(', '))}` : 'Nadie eligió esta opción'}
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="flex flex-wrap items-center justify-end gap-3">
            <button type="button" onclick="app.showLeaderboard()" class="btn-3d px-5 py-3 bg-white/20 text-white font-extrabold rounded-2xl border border-white/40">📊 Ver Posiciones</button>
            <button type="button" onclick="app.partyB.nextRoundOrPodium()" class="btn-3d px-7 py-3 bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-black rounded-2xl border-2 border-white glow-gold">
              ${isLast ? '🏆 Ver Gran Podio Final 👑' : `🎭 Siguiente Dato (${this.roundIndex + 2}/${this.rounds}) ➡️`}
            </button>
          </div>
        </div>
      `;
    }

    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'LIAR_RESULT',
      module: 'LIAR',
      partyToken: `${this.matchToken}_r${this.roundIndex}`,
      liarAnswer: this.liarFact.answer,
      liarPointsByPlayer: res.pointsByPlayer,
      liarFooledCounts: res.fooledCounts,
      leaderboard: this.app.getSortedLeaderboard()
    });
  }

  // =========================================================================
  // 5. 🧠 ¡MENTE COLECTIVA! (Rebaño & Pista Única / Just One) — HOST (TV)
  // =========================================================================

  startHiveMindMatch() {
    this.stopAllTimers();
    this.rounds = parseInt(document.getElementById('setup-partyb-rounds')?.value || this.rounds) || 8;
    this.matchToken = `hive_${this.app.matchId || this.app.roomPin}_${Date.now()}`;
    const bank = this.hiveSubMode === 'JUST_ONE' ? HIVE_JUST_ONE_WORDS : HIVE_HERD_QUESTIONS;
    this.deck = shuffleList(filterBankByTheme(bank, this.theme));
    this.roundIndex = 0;
    this.startHiveRound(0);
  }

  startHiveRound(idx) {
    this.stopAllTimers();
    if (idx >= this.rounds) {
      this.app.showFinalPodium();
      return;
    }
    this.roundIndex = idx;
    this.hiveItem = this.deck[idx % this.deck.length];
    this.hiveSubs = {};
    this.hiveCluesResult = null;
    this.timeLeft = 25;
    this.app.switchView('view-host-party');
    sounds.playGo();

    if (this.hiveSubMode === 'HERD') {
      this.app.roomStatus = 'HIVE_HERD_PLAY';
      this.renderHostHerdPlay();
      roomSync.createOrUpdateRoom(this.app.roomPin, {
        status: 'HIVE_HERD_PLAY',
        module: 'HIVE_MIND',
        partyToken: `${this.matchToken}_r${idx}`,
        hiveRound: idx + 1,
        hiveTotalRounds: this.rounds,
        hivePrompt: this.hiveItem.prompt
      });
      this.timer = setInterval(() => {
        this.timeLeft--;
        const tEl = document.getElementById('host-hive-timer');
        if (tEl) tEl.innerText = `${Math.max(0, this.timeLeft)}s`;
        if (this.timeLeft <= 0) this.revealHerdRound();
      }, 1000);
    } else {
      const ids = Object.keys(this.app.players || {});
      this.hiveGuesserId = ids.length > 0 ? ids[idx % ids.length] : null;
      this.app.roomStatus = 'HIVE_J1_CLUES';
      this.renderHostJustOneClues();
      roomSync.createOrUpdateRoom(this.app.roomPin, {
        status: 'HIVE_J1_CLUES',
        module: 'HIVE_MIND',
        partyToken: `${this.matchToken}_r${idx}`,
        hiveRound: idx + 1,
        hiveTotalRounds: this.rounds,
        hiveGuesserId: this.hiveGuesserId,
        hiveGuesserName: this.app.players[this.hiveGuesserId]?.name || 'Adivinador',
        hiveSecretWord: this.hiveItem.word
      });
      this.timer = setInterval(() => {
        this.timeLeft--;
        const tEl = document.getElementById('host-hive-timer');
        if (tEl) tEl.innerText = `${Math.max(0, this.timeLeft)}s`;
        if (this.timeLeft <= 0) this.revealJustOneCluesToGuesser();
      }, 1000);
    }
  }

  renderHostHerdPlay() {
    const root = document.getElementById('host-party-root');
    if (!root) return;
    const total = Object.keys(this.app.players).length;
    const done = Object.keys(this.hiveSubs).length;

    root.innerHTML = `
      <div class="flex flex-col gap-4 flex-1">
        <div class="glass-card rounded-3xl px-5 py-3 flex items-center justify-between">
          <span class="bg-gradient-to-r from-emerald-500 to-teal-600 px-3.5 py-1.5 rounded-2xl font-display font-bold text-white">🐑 REBAÑO • Ronda ${this.roundIndex + 1}/${this.rounds}</span>
          <div class="flex items-center gap-3">
            <span class="text-xs font-black text-yellow-200">Respuestas: ${done}/${total}</span>
            <div id="host-hive-timer" class="w-14 h-14 rounded-full border-4 border-emerald-300 bg-indigo-950 flex items-center justify-center font-bold text-white">${this.timeLeft}s</div>
          </div>
        </div>
        <div class="glass-card rounded-3xl p-8 flex-1 flex flex-col items-center justify-center text-center gap-4">
          <div class="text-6xl">🐑🧠</div>
          <span class="text-xs uppercase tracking-widest font-black text-emerald-300">Escribe lo que creas que responderá LA MAYORÍA:</span>
          <h3 class="font-display font-bold text-3xl sm:text-5xl text-white max-w-3xl">${this.app.escapeHtml(this.hiveItem.prompt)}</h3>
          <button type="button" onclick="app.partyB.revealHerdRound()" class="btn-3d mt-4 px-6 py-3 bg-yellow-300 text-slate-950 font-black text-sm rounded-2xl border-2 border-white">
            📊 Revelar Respuestas del Rebaño
          </button>
        </div>
      </div>
    `;
  }

  revealHerdRound() {
    if (this.app.roomStatus === 'HIVE_RESULT') return;
    this.stopAllTimers();
    this.app.roomStatus = 'HIVE_RESULT';
    sounds.playFanfare();

    const playerIds = Object.keys(this.app.players || {});
    const res = evaluateHerdRound(this.hiveSubs, playerIds);

    Object.entries(res.pointsByPlayer).forEach(([pid, pts]) => {
      const p = this.app.players[pid];
      if (!p) return;
      p.score = (p.score || 0) + pts;
      if (pts > 0) p.correctCount = (p.correctCount || 0) + 1;
      else p.incorrectCount = (p.incorrectCount || 0) + 1;
      p.lastPointsEarned = pts;
      p.statsVersion = (p.statsVersion || 0) + 1;
      roomSync.registerPlayer(this.app.roomPin, pid, p);
    });

    const isLast = this.roundIndex + 1 >= this.rounds;
    const root = document.getElementById('host-party-root');
    if (root) {
      root.innerHTML = `
        <div class="flex flex-col gap-4 flex-1">
          <div class="glass-card rounded-3xl p-5 text-center">
            <h3 class="font-display font-bold text-2xl sm:text-3xl text-yellow-300">${this.app.escapeHtml(this.hiveItem.prompt)}</h3>
            <p class="text-sm font-bold text-emerald-200 mt-1">${res.hasMajority ? `🐑 ¡Mayoría ganadora (+300 pts) con ${res.maxCount} coincidencias!` : '😅 ¡Todos pensaron distinto! Nadie coincidió esta ronda.'}</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 flex-1 content-start">
            ${res.groups.map(g => {
              const isWin = res.hasMajority && g.playerIds.length === res.maxCount;
              const names = g.playerIds.map(id => `${this.app.players[id]?.avatar || '🐑'} ${this.app.players[id]?.name || ''}`).join(', ');
              return `
                <div class="rounded-3xl p-4 border-2 ${isWin ? 'bg-emerald-500/35 border-yellow-300 shadow-xl' : 'bg-white/10 border-white/20'} space-y-2">
                  <div class="flex items-center justify-between">
                    <span class="font-display font-bold text-2xl text-white">${this.app.escapeHtml(g.displayWord)}</span>
                    <span class="text-xs font-black px-2.5 py-0.5 rounded-full ${isWin ? 'bg-yellow-300 text-slate-950' : 'bg-white/20 text-white'}">×${g.playerIds.length} ${isWin ? '+300' : ''}</span>
                  </div>
                  <div class="text-xs text-indigo-100">${this.app.escapeHtml(names)}</div>
                </div>
              `;
            }).join('') || '<div class="text-center text-indigo-200 col-span-full">Sin respuestas</div>'}
          </div>
          <div class="flex justify-end gap-3">
            <button type="button" onclick="app.showLeaderboard()" class="btn-3d px-5 py-3 bg-white/20 text-white font-extrabold rounded-2xl border border-white/40">📊 Posiciones</button>
            <button type="button" onclick="app.partyB.nextRoundOrPodium()" class="btn-3d px-7 py-3 bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-black rounded-2xl border-2 border-white">
              ${isLast ? '🏆 Gran Podio Final 👑' : `🐑 Siguiente (${this.roundIndex + 2}/${this.rounds}) ➡️`}
            </button>
          </div>
        </div>
      `;
    }

    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'HIVE_RESULT',
      module: 'HIVE_MIND',
      partyToken: `${this.matchToken}_r${this.roundIndex}`,
      hivePointsByPlayer: res.pointsByPlayer,
      hiveHeadline: res.hasMajority ? '🐑 ¡Pensaste igual que el Rebaño!' : '😅 ¡Sin mayoría esta ronda!',
      leaderboard: this.app.getSortedLeaderboard()
    });
  }

  renderHostJustOneClues() {
    const root = document.getElementById('host-party-root');
    if (!root) return;
    const guesser = this.app.players[this.hiveGuesserId] || { name: 'Adivinador', avatar: '✨' };
    const writersTotal = Math.max(0, Object.keys(this.app.players).length - 1);
    const done = Object.keys(this.hiveSubs).length;

    root.innerHTML = `
      <div class="flex flex-col gap-4 flex-1">
        <div class="glass-card rounded-3xl px-5 py-3 flex items-center justify-between">
          <span class="bg-gradient-to-r from-cyan-500 to-indigo-600 px-3.5 py-1.5 rounded-2xl font-display font-bold text-white">✨ PISTA ÚNICA (Just One) • ${this.roundIndex + 1}/${this.rounds}</span>
          <div id="host-hive-timer" class="w-14 h-14 rounded-full border-4 border-cyan-300 bg-indigo-950 flex items-center justify-center font-bold text-white">${this.timeLeft}s</div>
        </div>
        <div class="glass-card rounded-3xl p-8 flex-1 flex flex-col items-center justify-center text-center gap-4">
          <div class="text-6xl">${guesser.avatar || '✨'}</div>
          <h3 class="font-display font-bold text-3xl sm:text-4xl text-yellow-300">${this.app.escapeHtml(guesser.name)} va a adivinar</h3>
          <p class="text-sm sm:text-base text-indigo-100 max-w-xl">
            Los demás ya ven la palabra secreta en su celular y están escribiendo <strong>1 sola pista</strong>. ¡Cuidado: si dos personas repiten la misma pista, se borran automáticamente!
          </p>
          <div class="text-sm font-black text-cyan-200">Pistas listas: ${done} / ${writersTotal}</div>
          <button type="button" onclick="app.partyB.revealJustOneCluesToGuesser()" class="btn-3d px-6 py-3 bg-yellow-300 text-slate-950 font-black rounded-2xl border-2 border-white">
            ✨ Mostrar Pistas Sobrevivientes a ${this.app.escapeHtml(guesser.name)}
          </button>
        </div>
      </div>
    `;
  }

  revealJustOneCluesToGuesser() {
    this.stopAllTimers();
    this.app.roomStatus = 'HIVE_J1_GUESS';
    const filtered = filterJustOneClues(this.hiveSubs, this.hiveItem.word);
    this.hiveCluesResult = filtered;
    const guesser = this.app.players[this.hiveGuesserId] || { name: 'Adivinador', avatar: '✨' };
    sounds.playGo();

    const root = document.getElementById('host-party-root');
    if (root) {
      root.innerHTML = `
        <div class="flex flex-col gap-4 flex-1">
          <div class="glass-card rounded-3xl p-5 text-center">
            <h3 class="font-display font-bold text-2xl sm:text-3xl text-yellow-300">✨ Pistas para ${this.app.escapeHtml(guesser.name)}</h3>
            <p class="text-xs text-indigo-200 mt-1">${filtered.cancelled.length} pista(s) repetida(s) o prohibida(s) fueron eliminadas.</p>
          </div>
          <div class="flex flex-wrap items-center justify-center gap-3 flex-1 content-center">
            ${filtered.surviving.map(c => `
              <div class="bg-gradient-to-br from-emerald-400 to-cyan-400 text-slate-950 font-display font-bold text-3xl sm:text-4xl px-6 py-4 rounded-3xl border-4 border-white shadow-2xl">
                ${this.app.escapeHtml(c.text)}
              </div>
            `).join('') || '<div class="text-xl font-black text-rose-300">😱 ¡TODAS LAS PISTAS SE CANCELARON POR REPETIDAS!</div>'}
          </div>
          ${filtered.cancelled.length > 0 ? `
            <div class="glass-card rounded-2xl p-3 text-center text-xs text-rose-200">
              ❌ Canceladas: ${filtered.cancelled.map(c => `<span class="line-through mx-1">${this.app.escapeHtml(c.text)}</span>`).join(' ')}
            </div>
          ` : ''}
          <div class="text-center">
            <button type="button" onclick="app.partyB.finishJustOneRound('')" class="btn-3d px-6 py-3 bg-white/15 text-white font-bold text-xs rounded-xl border border-white/30">
              ⏭️ Revelar Palabra Secreta
            </button>
          </div>
        </div>
      `;
    }

    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'HIVE_J1_GUESS',
      module: 'HIVE_MIND',
      partyToken: `${this.matchToken}_r${this.roundIndex}`,
      hiveGuesserId: this.hiveGuesserId,
      hiveGuesserName: guesser.name,
      hiveSurvivingClues: filtered.surviving.map(c => c.text)
    });
  }

  finishJustOneRound(guessText) {
    if (this.app.roomStatus === 'HIVE_RESULT') return;
    this.stopAllTimers();
    this.app.roomStatus = 'HIVE_RESULT';

    const hit = Boolean(guessText && isWordMatch(guessText, this.hiveItem.word));
    if (hit) {
      sounds.playFanfare();
      if (window.confetti) window.confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
    } else {
      sounds.playWrong();
    }

    const ptsByPlayer = {};
    Object.entries(this.app.players || {}).forEach(([pid, p]) => {
      const earned = hit ? (pid === this.hiveGuesserId ? 400 : 200) : 0;
      ptsByPlayer[pid] = earned;
      p.score = (p.score || 0) + earned;
      if (earned > 0) p.correctCount = (p.correctCount || 0) + 1;
      else p.incorrectCount = (p.incorrectCount || 0) + 1;
      p.statsVersion = (p.statsVersion || 0) + 1;
      roomSync.registerPlayer(this.app.roomPin, pid, p);
    });

    const isLast = this.roundIndex + 1 >= this.rounds;
    const root = document.getElementById('host-party-root');
    if (root) {
      root.innerHTML = `
        <div class="glass-card rounded-3xl p-8 flex-1 flex flex-col items-center justify-center text-center gap-4">
          <div class="text-6xl">${hit ? '🎉' : '😅'}</div>
          <h3 class="font-display font-bold text-3xl sm:text-4xl text-yellow-300">${hit ? '¡PALABRA ADIVINADA EN EQUIPO!' : '¡CASI! NO LOGRÓ ADIVINARLA'}</h3>
          <div class="bg-white/15 border-2 border-emerald-300/70 rounded-2xl px-6 py-4">
            <div class="text-xs font-bold text-emerald-200 uppercase">La palabra secreta era:</div>
            <div class="font-display font-bold text-4xl text-white mt-1">${this.app.escapeHtml(this.hiveItem.word)}</div>
            ${guessText ? `<div class="text-xs text-yellow-200 mt-1">Respuesta dada: "${this.app.escapeHtml(guessText)}"</div>` : ''}
          </div>
          <div class="flex gap-3 pt-2">
            <button type="button" onclick="app.showLeaderboard()" class="btn-3d px-5 py-3 bg-white/20 text-white font-extrabold rounded-2xl border border-white/40">📊 Posiciones</button>
            <button type="button" onclick="app.partyB.nextRoundOrPodium()" class="btn-3d px-7 py-3 bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-black rounded-2xl border-2 border-white">
              ${isLast ? '🏆 Gran Podio Final 👑' : `✨ Siguiente Ronda (${this.roundIndex + 2}/${this.rounds}) ➡️`}
            </button>
          </div>
        </div>
      `;
    }

    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'HIVE_RESULT',
      module: 'HIVE_MIND',
      partyToken: `${this.matchToken}_r${this.roundIndex}`,
      hivePointsByPlayer: ptsByPlayer,
      hiveHeadline: hit ? `🎉 ¡Adivinaron "${this.hiveItem.word}"!` : `La palabra era "${this.hiveItem.word}"`,
      leaderboard: this.app.getSortedLeaderboard()
    });
  }

  // =========================================================================
  // 6. 🧭 ¡TERMÓMETRO MENTAL! (WAVELENGTH) — HOST (TV)
  // =========================================================================

  startWavelengthMatch() {
    this.stopAllTimers();
    this.rounds = parseInt(document.getElementById('setup-partyb-rounds')?.value || this.rounds) || 6;
    this.matchToken = `wl_${this.app.matchId || this.app.roomPin}_${Date.now()}`;
    this.deck = shuffleList(filterBankByTheme(WAVELENGTH_SPECTRUMS, this.theme));
    this.roundIndex = 0;
    this.startWavelengthRound(0);
  }

  startWavelengthRound(idx) {
    this.stopAllTimers();
    if (idx >= this.rounds) {
      this.app.showFinalPodium();
      return;
    }
    this.roundIndex = idx;
    this.wlSpectrum = this.deck[idx % this.deck.length] || WAVELENGTH_SPECTRUMS[0];
    const ids = Object.keys(this.app.players || {});
    this.wlPsychicId = ids.length > 0 ? ids[idx % ids.length] : null;
    this.wlTarget = 12 + Math.floor(Math.random() * 77); // 12..88 para que las zonas quepan en el arco
    this.wlClue = '';
    this.wlGuesses = {};

    this.app.roomStatus = 'WL_CLUE';
    this.app.switchView('view-host-party');
    sounds.playGo();

    const psychic = this.app.players[this.wlPsychicId] || { name: 'Psíquico', avatar: '🧭' };
    const root = document.getElementById('host-party-root');
    if (root) {
      root.innerHTML = `
        <div class="flex flex-col gap-4 flex-1">
          <div class="glass-card rounded-3xl px-5 py-3 flex items-center justify-between">
            <span class="bg-gradient-to-r from-cyan-500 to-violet-600 px-3.5 py-1.5 rounded-2xl font-display font-bold text-white">🧭 TERMÓMETRO MENTAL • ${idx + 1}/${this.rounds}</span>
            <span class="bg-yellow-300 text-slate-950 font-black text-xs px-3 py-1 rounded-xl">🧠 Psíquico: ${this.app.escapeHtml(psychic.name)}</span>
          </div>
          <div class="glass-card rounded-3xl p-6 sm:p-8 flex-1 flex flex-col items-center justify-center text-center gap-5">
            ${this.renderSpectrumSvg(null, [])}
            <div class="flex items-center justify-between w-full max-w-2xl font-display font-bold text-lg sm:text-2xl gap-4">
              <span class="bg-cyan-500/30 border-2 border-cyan-300 px-4 py-2 rounded-2xl text-cyan-100">⬅️ ${this.app.escapeHtml(this.wlSpectrum.left)}</span>
              <span class="bg-rose-500/30 border-2 border-rose-300 px-4 py-2 rounded-2xl text-rose-100">${this.app.escapeHtml(this.wlSpectrum.right)} ➡️</span>
            </div>
            <p class="text-sm text-indigo-100"><strong>${psychic.avatar} ${this.app.escapeHtml(psychic.name)}</strong> está viendo el punto secreto en su celular y escribiendo su pista...</p>
          </div>
        </div>
      `;
    }

    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'WL_CLUE',
      module: 'WAVELENGTH',
      partyToken: `${this.matchToken}_r${idx}`,
      wlRound: idx + 1,
      wlTotalRounds: this.rounds,
      wlPsychicId: this.wlPsychicId,
      wlPsychicName: psychic.name,
      wlLeft: this.wlSpectrum.left,
      wlRight: this.wlSpectrum.right,
      wlTarget: this.wlTarget
    });
  }

  renderSpectrumSvg(targetPct = null, playerPins = []) {
    // Arco semicircular SVG 0..100 (de 180° a 0°)
    const cx = 200;
    const cy = 195;
    const r = 160;

    const polar = (pct, radius = r) => {
      const deg = 180 - (Math.max(0, Math.min(100, pct)) * 1.8);
      const rad = (deg * Math.PI) / 180;
      return [cx + radius * Math.cos(rad), cy - radius * Math.sin(rad)];
    };

    const wedge = (p1, p2, fill) => {
      const a = Math.max(0, Math.min(100, p1));
      const b = Math.max(0, Math.min(100, p2));
      if (b <= a) return '';
      const [x1, y1] = polar(a);
      const [x2, y2] = polar(b);
      return `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}" />`;
    };

    const zones = targetPct !== null
      ? `
        ${wedge(targetPct - 20, targetPct + 20, '#38BDF8')}
        ${wedge(targetPct - 12, targetPct + 12, '#FB923C')}
        ${wedge(targetPct - 5, targetPct + 5, '#FACC15')}
      `
      : '';

    const needles = (playerPins || []).map(pin => {
      const [nx, ny] = polar(pin.guess, r + 6);
      return `
        <line x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="${pin.color || '#FFFFFF'}" stroke-width="4" stroke-linecap="round" />
        <circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="10" fill="${pin.color || '#FFFFFF'}" stroke="#0F172A" stroke-width="2" />
      `;
    }).join('');

    return `
      <svg viewBox="0 0 400 220" class="w-full max-w-md max-h-[135px] sm:max-h-[220px] mx-auto drop-shadow-xl">
        <path d="M 40 195 A 160 160 0 0 1 360 195 Z" fill="${targetPct !== null ? '#1E1B4B' : 'url(#wlGrad)'}" stroke="rgba(255,255,255,0.5)" stroke-width="4" />
        <defs>
          <linearGradient id="wlGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#06B6D4" />
            <stop offset="50%" stop-color="#8B5CF6" />
            <stop offset="100%" stop-color="#F43F5E" />
          </linearGradient>
        </defs>
        ${zones}
        ${needles}
        <circle cx="${cx}" cy="${cy}" r="14" fill="#FDE047" stroke="#0F172A" stroke-width="3" />
      </svg>
    `;
  }

  startWavelengthGuessPhase(clue) {
    if (this.app.roomStatus !== 'WL_CLUE') return;
    this.wlClue = clue;
    this.wlGuesses = {};
    this.app.roomStatus = 'WL_GUESS';
    this.timeLeft = 25;
    sounds.playGo();

    this.renderHostWavelengthGuess();
    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'WL_GUESS',
      module: 'WAVELENGTH',
      partyToken: `${this.matchToken}_r${this.roundIndex}`,
      wlPsychicId: this.wlPsychicId,
      wlClue: this.wlClue,
      wlLeft: this.wlSpectrum.left,
      wlRight: this.wlSpectrum.right
    });

    this.timer = setInterval(() => {
      this.timeLeft--;
      const tEl = document.getElementById('host-wl-timer');
      if (tEl) tEl.innerText = `${Math.max(0, this.timeLeft)}s`;
      if (this.timeLeft <= 0) this.revealWavelengthRound();
    }, 1000);
  }

  renderHostWavelengthGuess() {
    const root = document.getElementById('host-party-root');
    if (!root) return;
    const guessersTotal = Math.max(0, Object.keys(this.app.players).length - 1);
    const done = Object.keys(this.wlGuesses).length;

    root.innerHTML = `
      <div class="flex flex-col gap-4 flex-1">
        <div class="glass-card rounded-3xl px-5 py-3 flex items-center justify-between">
          <span class="bg-gradient-to-r from-cyan-500 to-violet-600 px-3.5 py-1.5 rounded-2xl font-display font-bold text-white">🧭 ¡AJUSTEN SU DIAL EN EL CELULAR!</span>
          <div class="flex items-center gap-3">
            <span class="text-xs font-black text-yellow-200">Listos: ${done}/${guessersTotal}</span>
            <div id="host-wl-timer" class="w-12 h-12 rounded-full border-4 border-cyan-300 bg-indigo-950 flex items-center justify-center font-bold text-white">${this.timeLeft}s</div>
          </div>
        </div>
        <div class="glass-card rounded-3xl p-6 flex-1 flex flex-col items-center justify-center text-center gap-4">
          <div class="text-xs uppercase font-black text-yellow-200">Pista del Psíquico:</div>
          <div class="font-display font-bold text-3xl sm:text-5xl text-yellow-300 bg-white/15 border-2 border-yellow-300 px-6 py-3 rounded-3xl">"${this.app.escapeHtml(this.wlClue)}"</div>
          ${this.renderSpectrumSvg(null, [])}
          <div class="flex items-center justify-between w-full max-w-2xl font-bold text-base sm:text-xl">
            <span class="text-cyan-200">⬅️ ${this.app.escapeHtml(this.wlSpectrum.left)}</span>
            <span class="text-rose-200">${this.app.escapeHtml(this.wlSpectrum.right)} ➡️</span>
          </div>
          <button type="button" onclick="app.partyB.revealWavelengthRound()" class="btn-3d px-6 py-3 bg-emerald-400 text-slate-950 font-black rounded-2xl border-2 border-white">
            🎯 Abrir Cortina y Revelar Punto Secreto
          </button>
        </div>
      </div>
    `;
  }

  revealWavelengthRound() {
    if (this.app.roomStatus === 'WL_RESULT') return;
    this.stopAllTimers();
    this.app.roomStatus = 'WL_RESULT';
    sounds.playFanfare();
    if (window.confetti) window.confetti({ particleCount: 95, spread: 70, origin: { y: 0.6 } });

    const playerIds = Object.keys(this.app.players || {});
    const res = evaluateWavelengthRound({
      target: this.wlTarget,
      guessesByPlayer: this.wlGuesses,
      psychicId: this.wlPsychicId,
      playerIds
    });

    const pinColors = ['#34D399', '#F472B6', '#38BDF8', '#FBBF24', '#A78BFA', '#FB7185'];
    const pins = [];
    let cIdx = 0;

    Object.entries(res.resultsByPlayer).forEach(([pid, r]) => {
      const p = this.app.players[pid];
      if (!p) return;
      p.score = (p.score || 0) + (r.points || 0);
      if (r.points > 0) p.correctCount = (p.correctCount || 0) + 1;
      else p.incorrectCount = (p.incorrectCount || 0) + 1;
      p.lastPointsEarned = r.points || 0;
      p.statsVersion = (p.statsVersion || 0) + 1;
      roomSync.registerPlayer(this.app.roomPin, pid, p);
      if (!r.isPsychic && r.guess !== null) {
        pins.push({ guess: r.guess, color: pinColors[cIdx++ % pinColors.length] });
      }
    });

    const isLast = this.roundIndex + 1 >= this.rounds;
    const root = document.getElementById('host-party-root');
    if (root) {
      root.innerHTML = `
        <div class="flex flex-col gap-4 flex-1">
          <div class="glass-card rounded-3xl p-5 text-center space-y-2">
            <div class="text-xs font-black uppercase text-yellow-200">Pista: "${this.app.escapeHtml(this.wlClue)}" • Punto Secreto: ${this.wlTarget}%</div>
            ${this.renderSpectrumSvg(this.wlTarget, pins)}
            <div class="flex items-center justify-between w-full max-w-xl mx-auto text-sm font-bold">
              <span class="text-cyan-200">⬅️ ${this.app.escapeHtml(this.wlSpectrum.left)}</span>
              <span class="text-rose-200">${this.app.escapeHtml(this.wlSpectrum.right)} ➡️</span>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            ${Object.entries(res.resultsByPlayer).map(([pid, r]) => {
              const p = this.app.players[pid] || { name: 'Jugador', avatar: '🧭' };
              return `
                <div class="glass-card rounded-2xl p-3 flex items-center justify-between gap-2">
                  <div class="min-w-0">
                    <div class="font-extrabold text-sm text-white truncate">${p.avatar || '🧭'} ${this.app.escapeHtml(p.name)}</div>
                    <div class="text-[11px] text-cyan-200">${r.label}${!r.isPsychic && r.guess !== null ? ` (${r.guess}%)` : ''}</div>
                  </div>
                  <span class="font-black text-base ${r.points > 0 ? 'text-emerald-300' : 'text-rose-300'}">+${r.points}</span>
                </div>
              `;
            }).join('')}
          </div>
          <div class="flex justify-end gap-3">
            <button type="button" onclick="app.showLeaderboard()" class="btn-3d px-5 py-3 bg-white/20 text-white font-extrabold rounded-2xl border border-white/40">📊 Posiciones</button>
            <button type="button" onclick="app.partyB.nextRoundOrPodium()" class="btn-3d px-7 py-3 bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-black rounded-2xl border-2 border-white">
              ${isLast ? '🏆 Gran Podio Final 👑' : `🧭 Siguiente Escala (${this.roundIndex + 2}/${this.rounds}) ➡️`}
            </button>
          </div>
        </div>
      `;
    }

    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'WL_RESULT',
      module: 'WAVELENGTH',
      partyToken: `${this.matchToken}_r${this.roundIndex}`,
      wlTarget: this.wlTarget,
      wlResultsByPlayer: res.resultsByPlayer,
      leaderboard: this.app.getSortedLeaderboard()
    });
  }

  // =========================================================================
  // 7. 💣 ¡BOMBA DE SÍLABAS! (BombParty) — HOST (TV)
  // =========================================================================

  async startBombSyllableMatch() {
    this.stopAllTimers();
    this.bombDifficulty = document.getElementById('setup-bomb-diff')?.value || this.bombDifficulty;
    this.bombLives = parseInt(document.getElementById('setup-bomb-lives')?.value || this.bombLives) || 3;
    this.matchToken = `bsyl_${this.app.matchId || this.app.roomPin}_${Date.now()}`;

    const ids = shuffleList(Object.keys(this.app.players || {}));
    if (ids.length === 0) {
      alert('Conecta al menos 1 celular con el PIN para jugar ¡Bomba de Sílabas!.');
      return;
    }

    this.app.roomStatus = 'BOMB_SYL_PLAY';
    this.app.switchView('view-host-party');
    const root = document.getElementById('host-party-root');
    if (!isSpanishDictionaryReady() && root) {
      root.innerHTML = `
        <div class="glass-card rounded-3xl p-10 flex-1 flex flex-col items-center justify-center text-center gap-3">
          <div class="text-5xl animate-bounce">📚</div>
          <div class="font-display font-bold text-2xl text-yellow-300">Cargando Diccionario Español (+636,700 palabras)...</div>
          <p class="text-xs text-indigo-100">Validación real para impedir palabras inventadas</p>
        </div>
      `;
    }
    await ensureSpanishDictionaryLoaded();

    this.bombPlayerOrder = ids;
    this.bombRoundQueue = [...ids];
    this.bombRoundNumber = 1;
    this.bombActiveId = null;
    this.bombNextUpId = null;
    this.bombTurnInRound = 0;
    this.bombTotalInRound = ids.length;
    this.bombSeq = 0;
    this.bombLivesByPlayer = {};
    ids.forEach(pid => { this.bombLivesByPlayer[pid] = this.bombLives; });
    this.bombUsedSyllables = [];
    this.bombUsedWords = new Set();
    this.bombHistory = [];
    this.bombIsExploded = false;

    this.startNextBombTurn(true);
  }

  getBombAliveIds() {
    return this.bombPlayerOrder.filter(pid => this.app.players[pid] && (this.bombLivesByPlayer[pid] || 0) > 0);
  }

  startNextBombTurn(newSyllable = true) {
    this.stopAllTimers();
    this.bombIsExploded = false;

    const alive = this.getBombAliveIds();
    if (alive.length === 0 || (this.bombPlayerOrder.length > 1 && alive.length === 1)) {
      const winnerId = alive[0];
      if (winnerId && this.app.players[winnerId]) {
        this.app.players[winnerId].score = (this.app.players[winnerId].score || 0) + 500;
        this.app.players[winnerId].statsVersion = (this.app.players[winnerId].statsVersion || 0) + 1;
        roomSync.registerPlayer(this.app.roomPin, winnerId, this.app.players[winnerId]);
      }
      this.app.showFinalPodium();
      return;
    }

    const turn = pickNextFairBombTurn({
      playerOrder: this.bombPlayerOrder,
      aliveIds: alive,
      roundQueue: this.bombRoundQueue,
      roundNumber: this.bombRoundNumber
    });
    this.bombActiveId = turn.activeId;
    this.bombNextUpId = turn.nextUpId;
    this.bombRoundQueue = turn.remainingQueue;
    this.bombRoundNumber = turn.roundNumber;
    this.bombTurnInRound = turn.turnInRound;
    this.bombTotalInRound = turn.totalInRound;

    if (newSyllable) {
      this.bombSyllable = pickRandomSyllable(this.bombDifficulty, this.bombUsedSyllables);
      this.bombUsedSyllables.push(this.bombSyllable);
      if (this.bombUsedSyllables.length > 40) this.bombUsedSyllables.shift();
    }

    this.bombSeq += 1;
    this.bombFuseTotal = this.bombDifficulty === 'EASY' ? 12 : (this.bombDifficulty === 'HARD' ? 8 : 10);
    this.bombFuseLeft = this.bombFuseTotal;
    this.renderHostBombSyllable(this.bombActiveId, false);
    this.syncBombSyllableState(this.bombActiveId, false);

    this.timer = setInterval(() => {
      this.bombFuseLeft--;
      sounds.playUrgentTick(this.bombFuseLeft <= 3);
      const tEl = document.getElementById('host-bsyl-timer');
      if (tEl) tEl.innerText = `${Math.max(0, this.bombFuseLeft)}s`;
      if (this.bombFuseLeft <= 0) {
        this.handleBombSyllableBoom(this.bombActiveId);
      }
    }, 1000);
  }

  handleBombSyllableBoom(victimId) {
    this.stopAllTimers();
    this.bombIsExploded = true;
    sounds.playBombExplosion();
    this.bombLivesByPlayer[victimId] = Math.max(0, (this.bombLivesByPlayer[victimId] || 1) - 1);
    const vName = this.app.players[victimId]?.name || 'Jugador';
    if (this.app.players[victimId]) {
      this.app.players[victimId].incorrectCount = (this.app.players[victimId].incorrectCount || 0) + 1;
      this.app.players[victimId].statsVersion = (this.app.players[victimId].statsVersion || 0) + 1;
      roomSync.registerPlayer(this.app.roomPin, victimId, this.app.players[victimId]);
    }
    this.bombHistory.unshift(`💥 ¡BOOM! ${vName} perdió 1 vida (quedan ${this.bombLivesByPlayer[victimId]} ❤️)`);
    if (this.bombHistory.length > 8) this.bombHistory.pop();

    this.renderHostBombSyllable(victimId, true);
    this.syncBombSyllableState(victimId, true);

    this.bombBoomTimeout = setTimeout(() => {
      if (this.app.roomStatus === 'BOMB_SYL_PLAY') {
        this.startNextBombTurn(true);
      }
    }, 2200);
  }

  renderHostBombSyllable(activeId, exploded = false) {
    const root = document.getElementById('host-party-root');
    if (!root) return;
    const activePlayer = this.app.players[activeId] || { name: 'Jugador', avatar: '💣' };
    const nextPlayer = this.app.players[this.bombNextUpId];
    const pendingSet = new Set(this.bombRoundQueue);

    root.innerHTML = `
      <div class="flex flex-col gap-4 flex-1">
        <div class="glass-card rounded-3xl px-5 py-3 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="bg-gradient-to-r from-red-500 to-orange-500 px-3.5 py-1.5 rounded-2xl font-display font-bold text-white">💣 BOMBA DE SÍLABAS</span>
            <span class="text-xs font-black bg-yellow-300 text-slate-950 px-3 py-1 rounded-full">🔄 Ronda ${this.bombRoundNumber} • Turno ${this.bombTurnInRound}/${this.bombTotalInRound}</span>
            <span class="text-[11px] font-bold bg-emerald-500/25 border border-emerald-300/60 text-emerald-100 px-2.5 py-1 rounded-full">📚 Diccionario Español Activo</span>
          </div>
          <button type="button" onclick="app.showFinalPodium()" class="px-3.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs border border-white/25">
            🏆 Terminar y Ver Podio
          </button>
        </div>

        <div class="glass-card rounded-3xl p-5 sm:p-7 text-center flex flex-col items-center gap-3 ${exploded ? 'border-red-400 bg-red-900/50' : ''}">
          <div class="text-sm font-black uppercase tracking-widest text-yellow-200">
            ${exploded ? `💥 ¡EXPLOTÓ EN LAS MANOS DE ${this.app.escapeHtml(activePlayer.name).toUpperCase()}!` : `🎯 Turno de: ${activePlayer.avatar} ${this.app.escapeHtml(activePlayer.name)}`}
          </div>
          <div class="relative flex items-center justify-center">
            <div class="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-br from-slate-900 via-red-950 to-orange-700 border-4 border-yellow-300 shadow-2xl flex flex-col items-center justify-center ${exploded ? 'animate-ping' : 'animate-pulse'}">
              <div class="text-3xl">${exploded ? '💥' : '💣'}</div>
              <div class="font-display font-bold text-5xl sm:text-6xl text-yellow-300 tracking-wider">${this.app.escapeHtml(this.bombSyllable)}</div>
            </div>
            <div id="host-bsyl-timer" class="absolute -right-4 -top-2 w-14 h-14 rounded-full bg-rose-600 border-4 border-white flex items-center justify-center font-black text-lg text-white shadow-xl">
              ${Math.max(0, this.bombFuseLeft)}s
            </div>
          </div>
          <p class="text-xs sm:text-sm text-indigo-100">
            ¡Escribe una palabra <strong>real en español</strong> con <strong>"${this.app.escapeHtml(this.bombSyllable)}"</strong>!
            ${nextPlayer && this.bombNextUpId !== activeId ? `<span class="ml-2 text-cyan-200 font-bold">⏭️ Siguiente: ${this.app.escapeHtml(nextPlayer.name)}</span>` : ''}
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
          <div class="lg:col-span-2 glass-card rounded-3xl p-4 grid grid-cols-2 sm:grid-cols-3 gap-2.5 content-start">
            ${this.bombPlayerOrder.map(pid => {
              const p = this.app.players[pid];
              if (!p) return '';
              const lives = this.bombLivesByPlayer[pid] || 0;
              const isTurn = pid === activeId && !exploded;
              const isNext = pid === this.bombNextUpId && pid !== activeId && lives > 0;
              const playedThisRound = lives > 0 && pid !== activeId && !pendingSet.has(pid);
              const hearts = lives > 0 ? '❤️'.repeat(lives) : '💀 Eliminado';
              const roundTag = lives <= 0
                ? ''
                : isTurn
                  ? '<span class="text-[10px] font-black bg-yellow-300 text-slate-950 px-1.5 py-0.5 rounded-md">🎯 Turno</span>'
                  : isNext
                    ? '<span class="text-[10px] font-black bg-cyan-300 text-slate-950 px-1.5 py-0.5 rounded-md">⏭️ Sigue</span>'
                    : playedThisRound
                      ? `<span class="text-[10px] font-bold bg-emerald-400/25 text-emerald-200 px-1.5 py-0.5 rounded-md">✅ R${this.bombRoundNumber}</span>`
                      : `<span class="text-[10px] font-bold bg-white/15 text-indigo-100 px-1.5 py-0.5 rounded-md">⏳ R${this.bombRoundNumber}</span>`;
              return `
                <div class="rounded-2xl p-3 border-2 ${isTurn ? 'bg-amber-400/35 border-yellow-300 ring-2 ring-yellow-300 scale-[1.02]' : lives > 0 ? 'bg-white/10 border-white/20' : 'bg-black/30 border-white/10 opacity-45'} text-white">
                  <div class="flex items-center justify-between gap-1">
                    <div class="font-extrabold text-sm truncate">${p.avatar || '🐑'} ${this.app.escapeHtml(p.name)}</div>
                    ${roundTag}
                  </div>
                  <div class="text-xs mt-1">${hearts}</div>
                  <div class="text-[11px] text-cyan-300 font-black mt-0.5">${(p.score || 0).toLocaleString()} pts</div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="glass-card rounded-3xl p-4 space-y-1.5">
            <div class="text-xs uppercase font-black text-yellow-200 mb-1">📜 Palabras Usadas (${this.bombUsedWords.size}):</div>
            ${this.bombHistory.map(h => `<div class="text-xs bg-white/10 rounded-xl px-3 py-1.5 text-white font-bold">${this.app.escapeHtml(h)}</div>`).join('') || '<div class="text-xs text-indigo-200/70 italic">Aún sin palabras...</div>'}
          </div>
        </div>
      </div>
    `;
  }

  syncBombSyllableState(activeId, exploded = false) {
    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'BOMB_SYL_PLAY',
      module: 'BOMB_SYLLABLE',
      partyToken: `${this.matchToken}_s${this.bombSeq}_${exploded ? 'boom' : 'go'}`,
      bsylSeq: this.bombSeq,
      bsylActiveId: activeId,
      bsylActiveName: this.app.players[activeId]?.name || 'Jugador',
      bsylNextUpName: this.app.players[this.bombNextUpId]?.name || '',
      bsylRoundNumber: this.bombRoundNumber,
      bsylTurnInRound: this.bombTurnInRound,
      bsylTotalInRound: this.bombTotalInRound,
      bsylSyllable: this.bombSyllable,
      bsylFuseTotal: this.bombFuseTotal,
      bsylExploded: exploded,
      bsylLives: this.bombLivesByPlayer,
      bsylUsedWords: Array.from(this.bombUsedWords).slice(-60),
      leaderboard: this.app.getSortedLeaderboard()
    });
  }

  // =========================================================================
  // 8. 🔤 ¡BOMBA DE PALABRAS! (Anagramas Explosivos) — HOST (TV)
  // =========================================================================

  startBombScrambleMatch() {
    this.stopAllTimers();
    this.bscrTimeLimit = parseInt(document.getElementById('setup-bscr-time')?.value || this.bscrTimeLimit) || 15;
    this.bscrLives = parseInt(document.getElementById('setup-bscr-lives')?.value || this.bscrLives) || 3;
    this.matchToken = `bscr_${this.app.matchId || this.app.roomPin}_${Date.now()}`;

    const ids = shuffleList(Object.keys(this.app.players || {}));
    if (ids.length === 0) {
      alert('Conecta al menos 1 celular con el PIN para jugar ¡Bomba de Palabras!.');
      return;
    }

    this.bscrPlayerOrder = ids;
    this.bscrRoundQueue = [...ids];
    this.bscrRoundNumber = 1;
    this.bscrActiveId = null;
    this.bscrNextUpId = null;
    this.bscrTurnInRound = 0;
    this.bscrTotalInRound = ids.length;
    this.bscrLivesByPlayer = {};
    ids.forEach(pid => { this.bscrLivesByPlayer[pid] = this.bscrLives; });
    this.bscrDeck = shuffleList(filterBankByTheme(BOMB_SCRAMBLE_WORDS, this.theme));
    this.bscrDeckIdx = 0;
    this.bscrSeq = 0;
    this.bscrSolvedCount = 0;
    this.bscrHistory = [];
    this.bscrIsExploded = false;

    this.app.roomStatus = 'BOMB_SCRAMBLE_PLAY';
    this.app.switchView('view-host-party');
    this.startNextBombScrambleTurn(false);
  }

  getBombScrambleAliveIds() {
    return this.bscrPlayerOrder.filter(pid => this.app.players[pid] && (this.bscrLivesByPlayer[pid] || 0) > 0);
  }

  startNextBombScrambleTurn(keepSamePlayer = false) {
    this.stopAllTimers();
    this.bscrIsExploded = false;

    const alive = this.getBombScrambleAliveIds();
    if (alive.length === 0 || (this.bscrPlayerOrder.length > 1 && alive.length === 1)) {
      const winnerId = alive[0];
      if (winnerId && this.app.players[winnerId]) {
        this.app.players[winnerId].score = (this.app.players[winnerId].score || 0) + 500;
        this.app.players[winnerId].statsVersion = (this.app.players[winnerId].statsVersion || 0) + 1;
        roomSync.registerPlayer(this.app.roomPin, winnerId, this.app.players[winnerId]);
      }
      this.app.showFinalPodium();
      return;
    }

    if (!keepSamePlayer || !this.bscrActiveId || !alive.includes(this.bscrActiveId)) {
      const turn = pickNextFairBombTurn({
        playerOrder: this.bscrPlayerOrder,
        aliveIds: alive,
        roundQueue: this.bscrRoundQueue,
        roundNumber: this.bscrRoundNumber
      });
      this.bscrActiveId = turn.activeId;
      this.bscrNextUpId = turn.nextUpId;
      this.bscrRoundQueue = turn.remainingQueue;
      this.bscrRoundNumber = turn.roundNumber;
      this.bscrTurnInRound = turn.turnInRound;
      this.bscrTotalInRound = turn.totalInRound;
    }

    const activeId = this.bscrActiveId;
    if (this.bscrDeckIdx >= this.bscrDeck.length) {
      this.bscrDeck = shuffleList(filterBankByTheme(BOMB_SCRAMBLE_WORDS, this.theme));
      this.bscrDeckIdx = 0;
    }

    this.bscrCurrentItem = this.bscrDeck[this.bscrDeckIdx++] || BOMB_SCRAMBLE_WORDS[0];
    this.bscrScrambled = scrambleBombWord(this.bscrCurrentItem.word);
    this.bscrSeq += 1;
    this.bscrFuseLeft = this.bscrTimeLimit;

    this.renderHostBombScramble(activeId, false);
    this.syncBombScrambleState(activeId, false);

    this.timer = setInterval(() => {
      this.bscrFuseLeft--;
      sounds.playUrgentTick(this.bscrFuseLeft <= 3);
      const tEl = document.getElementById('host-bscr-timer');
      if (tEl) tEl.innerText = `${Math.max(0, this.bscrFuseLeft)}s`;
      const barEl = document.getElementById('host-bscr-bar');
      if (barEl) {
        const pct = Math.max(0, Math.round((this.bscrFuseLeft / Math.max(1, this.bscrTimeLimit)) * 100));
        barEl.style.width = `${pct}%`;
      }
      if (this.bscrFuseLeft <= 0) {
        this.handleBombScrambleBoom(activeId);
      }
    }, 1000);
  }

  skipBombScrambleWord() {
    if (this.app.roomStatus !== 'BOMB_SCRAMBLE_PLAY' || this.bscrIsExploded) return;
    sounds.playClick();
    const skippedWord = this.bscrCurrentItem?.word || '';
    this.bscrHistory.unshift(`⏭️ Palabra saltada: "${skippedWord}"`);
    if (this.bscrHistory.length > 8) this.bscrHistory.pop();
    this.startNextBombScrambleTurn(true);
  }

  handleBombScrambleBoom(victimId) {
    this.stopAllTimers();
    this.bscrIsExploded = true;
    sounds.playBombExplosion();

    this.bscrLivesByPlayer[victimId] = Math.max(0, (this.bscrLivesByPlayer[victimId] || 1) - 1);
    const vName = this.app.players[victimId]?.name || 'Jugador';
    const wordText = this.bscrCurrentItem?.word || '';
    if (this.app.players[victimId]) {
      this.app.players[victimId].incorrectCount = (this.app.players[victimId].incorrectCount || 0) + 1;
      this.app.players[victimId].statsVersion = (this.app.players[victimId].statsVersion || 0) + 1;
      roomSync.registerPlayer(this.app.roomPin, victimId, this.app.players[victimId]);
    }
    this.bscrHistory.unshift(`💥 ¡BOOM! ${vName} no armó "${wordText}" (${this.bscrLivesByPlayer[victimId]} ❤️)`);
    if (this.bscrHistory.length > 8) this.bscrHistory.pop();

    this.renderHostBombScramble(victimId, true);
    this.syncBombScrambleState(victimId, true);

    this.bscrBoomTimeout = setTimeout(() => {
      if (this.app.roomStatus === 'BOMB_SCRAMBLE_PLAY') {
        this.startNextBombScrambleTurn(false);
      }
    }, 2500);
  }

  renderHostBombScramble(activeId, exploded = false) {
    const root = document.getElementById('host-party-root');
    if (!root) return;
    const activePlayer = this.app.players[activeId] || { name: 'Jugador', avatar: '💣' };
    const nextPlayer = this.app.players[this.bscrNextUpId];
    const pendingSet = new Set(this.bscrRoundQueue);
    const category = this.bscrCurrentItem?.category || 'Palabra Secreta';
    const letters = [...(exploded ? (this.bscrCurrentItem?.word || '') : this.bscrScrambled)];
    const fusePct = Math.max(0, Math.round((this.bscrFuseLeft / Math.max(1, this.bscrTimeLimit)) * 100));

    root.innerHTML = `
      <div class="flex flex-col gap-4 flex-1">
        <div class="glass-card rounded-3xl px-5 py-3 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="bg-gradient-to-r from-orange-500 via-rose-500 to-purple-600 px-3.5 py-1.5 rounded-2xl font-display font-bold text-white">🔤 BOMBA DE PALABRAS</span>
            <span class="text-xs font-black bg-yellow-300 text-slate-950 px-3 py-1 rounded-full">🔄 Ronda ${this.bscrRoundNumber} • Turno ${this.bscrTurnInRound}/${this.bscrTotalInRound}</span>
            <span class="text-xs font-black bg-white/15 px-3 py-1 rounded-full text-yellow-200 border border-white/20">🏷️ ${this.app.escapeHtml(category)}</span>
          </div>
          <div class="flex items-center gap-2">
            ${!exploded ? `<button type="button" onclick="app.partyB.skipBombScrambleWord()" class="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-yellow-200 font-bold text-xs border border-white/25">⏭️ Saltar</button>` : ''}
            <button type="button" onclick="app.showFinalPodium()" class="px-3.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs border border-white/25">
              🏆 Terminar y Ver Podio
            </button>
          </div>
        </div>

        <div class="glass-card rounded-3xl p-5 sm:p-7 text-center flex flex-col items-center gap-4 ${exploded ? 'border-red-400 bg-red-900/55' : ''}">
          <div class="flex items-center justify-center gap-3 flex-wrap">
            <span class="text-sm sm:text-base font-black uppercase tracking-wider text-yellow-200">
              ${exploded
                ? `💥 ¡EXPLOTÓ EN LAS MANOS DE ${this.app.escapeHtml(activePlayer.name).toUpperCase()}!`
                : `🎯 Turno de: ${activePlayer.avatar || '🐑'} ${this.app.escapeHtml(activePlayer.name)}`}
            </span>
            <span id="host-bscr-timer" class="px-3.5 py-1 rounded-full bg-rose-600 border-2 border-white font-black text-base text-white shadow-lg">
              ${Math.max(0, this.bscrFuseLeft)}s
            </span>
          </div>

          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/25 border border-yellow-300/70 text-yellow-200 font-extrabold text-xs sm:text-sm">
            <span>${exploded ? '✅ La palabra correcta era:' : `📖 Pista: ${this.app.escapeHtml(category)} • ${this.bscrScrambled.length} letras`}</span>
          </div>

          <div class="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 py-2">
            ${letters.map(ch => `
              <span class="w-11 h-12 sm:w-14 sm:h-16 rounded-2xl ${exploded ? 'bg-gradient-to-b from-emerald-300 to-green-500 text-slate-950 border-white' : 'bg-gradient-to-b from-yellow-200 via-amber-300 to-orange-400 text-slate-950 border-white animate-pulse'} border-2 shadow-xl flex items-center justify-center font-display font-bold text-2xl sm:text-4xl">
                ${this.app.escapeHtml(ch)}
              </span>
            `).join('')}
          </div>

          <div class="w-full max-w-xl h-3.5 bg-black/35 rounded-full overflow-hidden border border-white/25">
            <div id="host-bscr-bar" class="h-full bg-gradient-to-r from-emerald-400 via-yellow-300 to-rose-500 transition-all duration-700" style="width:${exploded ? 0 : fusePct}%"></div>
          </div>

          <p class="text-xs sm:text-sm text-indigo-100">
            ${exploded
              ? 'Preparando la siguiente palabra desordenada para el próximo jugador...'
              : '¡Ordénala y escríbela en tu celular antes de que explote la bomba!'}
            ${nextPlayer && this.bscrNextUpId !== activeId ? `<span class="ml-2 text-cyan-200 font-bold">⏭️ Siguiente: ${this.app.escapeHtml(nextPlayer.name)}</span>` : ''}
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
          <div class="lg:col-span-2 glass-card rounded-3xl p-4 grid grid-cols-2 sm:grid-cols-3 gap-2.5 content-start">
            ${this.bscrPlayerOrder.map(pid => {
              const p = this.app.players[pid];
              if (!p) return '';
              const lives = this.bscrLivesByPlayer[pid] || 0;
              const isTurn = pid === activeId && !exploded;
              const isNext = pid === this.bscrNextUpId && pid !== activeId && lives > 0;
              const playedThisRound = lives > 0 && pid !== activeId && !pendingSet.has(pid);
              const hearts = lives > 0 ? '❤️'.repeat(lives) : '💀 Eliminado';
              const roundTag = lives <= 0
                ? ''
                : isTurn
                  ? '<span class="text-[10px] font-black bg-yellow-300 text-slate-950 px-1.5 py-0.5 rounded-md">🎯 Turno</span>'
                  : isNext
                    ? '<span class="text-[10px] font-black bg-cyan-300 text-slate-950 px-1.5 py-0.5 rounded-md">⏭️ Sigue</span>'
                    : playedThisRound
                      ? `<span class="text-[10px] font-bold bg-emerald-400/25 text-emerald-200 px-1.5 py-0.5 rounded-md">✅ R${this.bscrRoundNumber}</span>`
                      : `<span class="text-[10px] font-bold bg-white/15 text-indigo-100 px-1.5 py-0.5 rounded-md">⏳ R${this.bscrRoundNumber}</span>`;
              return `
                <div class="rounded-2xl p-3 border-2 ${isTurn ? 'bg-amber-400/35 border-yellow-300 ring-2 ring-yellow-300 scale-[1.02]' : lives > 0 ? 'bg-white/10 border-white/20' : 'bg-black/30 border-white/10 opacity-45'} text-white">
                  <div class="flex items-center justify-between gap-1">
                    <div class="font-extrabold text-sm truncate">${p.avatar || '🐑'} ${this.app.escapeHtml(p.name)}</div>
                    ${roundTag}
                  </div>
                  <div class="text-xs mt-1">${hearts}</div>
                  <div class="text-[11px] text-cyan-300 font-black mt-0.5">${(p.score || 0).toLocaleString()} pts</div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="glass-card rounded-3xl p-4 space-y-1.5">
            <div class="text-xs uppercase font-black text-yellow-200 mb-1">📜 Palabras Armadas (${this.bscrSolvedCount}):</div>
            ${this.bscrHistory.map(h => `<div class="text-xs bg-white/10 rounded-xl px-3 py-1.5 text-white font-bold">${this.app.escapeHtml(h)}</div>`).join('') || '<div class="text-xs text-indigo-200/70 italic">Aún sin palabras armadas...</div>'}
          </div>
        </div>
      </div>
    `;
  }

  syncBombScrambleState(activeId, exploded = false) {
    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'BOMB_SCRAMBLE_PLAY',
      module: 'BOMB_SCRAMBLE',
      partyToken: `${this.matchToken}_s${this.bscrSeq}_${exploded ? 'boom' : 'go'}`,
      bscrSeq: this.bscrSeq,
      bscrActiveId: activeId,
      bscrActiveName: this.app.players[activeId]?.name || 'Jugador',
      bscrNextUpName: this.app.players[this.bscrNextUpId]?.name || '',
      bscrRoundNumber: this.bscrRoundNumber,
      bscrTurnInRound: this.bscrTurnInRound,
      bscrTotalInRound: this.bscrTotalInRound,
      bscrScrambled: this.bscrScrambled,
      bscrCategory: this.bscrCurrentItem?.category || 'Palabra Secreta',
      bscrAnswerHash: hashNormalizedWord(this.bscrCurrentItem?.word || ''),
      bscrFuseTotal: this.bscrTimeLimit,
      bscrLives: this.bscrLivesByPlayer,
      bscrExploded: exploded,
      bscrRevealedWord: exploded ? (this.bscrCurrentItem?.word || '') : '',
      leaderboard: this.app.getSortedLeaderboard()
    });
  }

  // =========================================================================
  // RECEPCIÓN DE EVENTOS EN HOST (LIAR / HIVE / WAVELENGTH / BOMB_SYLLABLE)
  // =========================================================================

  handleHostSubmission(playerId, data) {
    if (!this.app.isHost || !data) return;

    // 4. LIAR
    if (data.gameType === 'LIAR') {
      if (data.action === 'LIE' && this.app.roomStatus === 'LIAR_WRITE') {
        this.liarLies[playerId] = String(data.lie || '').trim().slice(0, 50);
        sounds.playClick();
        this.renderHostLiarWrite();
        if (Object.keys(this.liarLies).length >= Object.keys(this.app.players).length) {
          this.startLiarVoting();
        }
      } else if (data.action === 'VOTE' && this.app.roomStatus === 'LIAR_VOTE') {
        this.liarVotes[playerId] = data.choiceId;
        sounds.playClick();
        this.renderHostLiarVote();
        if (Object.keys(this.liarVotes).length >= Object.keys(this.app.players).length) {
          this.revealLiarRound();
        }
      }
      return;
    }

    // 5. HIVE_MIND
    if (data.gameType === 'HIVE_MIND') {
      if (data.action === 'HERD_WORD' && this.app.roomStatus === 'HIVE_HERD_PLAY') {
        this.hiveSubs[playerId] = String(data.word || '').trim().slice(0, 35);
        sounds.playClick();
        this.renderHostHerdPlay();
        if (Object.keys(this.hiveSubs).length >= Object.keys(this.app.players).length) {
          this.revealHerdRound();
        }
      } else if (data.action === 'J1_CLUE' && this.app.roomStatus === 'HIVE_J1_CLUES' && playerId !== this.hiveGuesserId) {
        this.hiveSubs[playerId] = String(data.clue || '').trim().slice(0, 28);
        sounds.playClick();
        this.renderHostJustOneClues();
        const writersTotal = Math.max(1, Object.keys(this.app.players).length - 1);
        if (Object.keys(this.hiveSubs).length >= writersTotal) {
          this.revealJustOneCluesToGuesser();
        }
      } else if (data.action === 'J1_GUESS' && this.app.roomStatus === 'HIVE_J1_GUESS' && playerId === this.hiveGuesserId) {
        this.finishJustOneRound(String(data.guess || '').trim());
      }
      return;
    }

    // 6. WAVELENGTH
    if (data.gameType === 'WAVELENGTH') {
      if (data.action === 'CLUE' && this.app.roomStatus === 'WL_CLUE' && playerId === this.wlPsychicId) {
        const clue = String(data.clue || '').trim().slice(0, 50);
        if (clue) this.startWavelengthGuessPhase(clue);
      } else if (data.action === 'GUESS' && this.app.roomStatus === 'WL_GUESS' && playerId !== this.wlPsychicId) {
        this.wlGuesses[playerId] = Math.max(0, Math.min(100, parseInt(data.guess) || 50));
        sounds.playClick();
        this.renderHostWavelengthGuess();
        const guessersTotal = Math.max(1, Object.keys(this.app.players).length - 1);
        if (Object.keys(this.wlGuesses).length >= guessersTotal) {
          this.revealWavelengthRound();
        }
      }
      return;
    }

    // 7. BOMB_SYLLABLE (con validación estricta de diccionario español)
    if (data.gameType === 'BOMB_SYLLABLE' && this.app.roomStatus === 'BOMB_SYL_PLAY' && !this.bombIsExploded) {
      if (playerId !== this.bombActiveId) return;
      if (data.seq !== undefined && data.seq !== this.bombSeq) return;

      const dictCheck = isSpanishDictionaryReady() ? isValidSpanishWord : null;
      const check = validateSyllableWord(data.word, this.bombSyllable, this.bombUsedWords, dictCheck);
      if (!check.valid) {
        sounds.playWrong();
        const pName = this.app.players[playerId]?.name || 'Jugador';
        if (check.notInDictionary) {
          this.bombHistory.unshift(`🚫 ${pName} intentó "${data.word}" (no existe en español)`);
          if (this.bombHistory.length > 8) this.bombHistory.pop();
          this.renderHostBombSyllable(this.bombActiveId, false);
        }
        return;
      }

      this.bombUsedWords.add(check.normalized);
      const p = this.app.players[playerId];
      if (p) {
        p.score = (p.score || 0) + 100;
        p.correctCount = (p.correctCount || 0) + 1;
        p.statsVersion = (p.statsVersion || 0) + 1;
        roomSync.registerPlayer(this.app.roomPin, playerId, p);
      }
      sounds.playCorrect();
      this.bombHistory.unshift(`✅ ${p?.name || 'Jugador'}: "${data.word}" (+100)`);
      if (this.bombHistory.length > 8) this.bombHistory.pop();

      this.startNextBombTurn(true);
      return;
    }

    // 8. BOMB_SCRAMBLE (Bomba de Palabras Desordenadas)
    if (data.gameType === 'BOMB_SCRAMBLE' && this.app.roomStatus === 'BOMB_SCRAMBLE_PLAY' && !this.bscrIsExploded) {
      if (playerId !== this.bscrActiveId) return;
      if (data.seq !== undefined && data.seq !== this.bscrSeq) return;

      const check = validateScrambledWordAnswer(data.word, this.bscrCurrentItem?.word || '');
      if (!check.valid) return;

      const pts = calculateBombScramblePoints(this.bscrFuseLeft, this.bscrTimeLimit);
      const p = this.app.players[playerId];
      if (p) {
        p.score = (p.score || 0) + pts;
        p.correctCount = (p.correctCount || 0) + 1;
        p.statsVersion = (p.statsVersion || 0) + 1;
        roomSync.registerPlayer(this.app.roomPin, playerId, p);
      }
      this.bscrSolvedCount += 1;
      sounds.playCorrect();
      this.bscrHistory.unshift(`✅ ${p?.name || 'Jugador'} armó "${this.bscrCurrentItem?.word || data.word}" (+${pts})`);
      if (this.bscrHistory.length > 8) this.bscrHistory.pop();

      this.startNextBombScrambleTurn(false);
    }
  }

  nextRoundOrPodium() {
    sounds.playClick();
    if (this.app.activeModule === 'LIAR') this.startLiarRound(this.roundIndex + 1);
    else if (this.app.activeModule === 'HIVE_MIND') this.startHiveRound(this.roundIndex + 1);
    else if (this.app.activeModule === 'WAVELENGTH') this.startWavelengthRound(this.roundIndex + 1);
    else if (this.app.activeModule === 'BOMB_SYLLABLE' || this.app.activeModule === 'BOMB_SCRAMBLE') this.app.showFinalPodium();
  }

  getLeaderboardLabels() {
    const isLast = this.roundIndex + 1 >= this.rounds;
    if (this.app.activeModule === 'LIAR') {
      return {
        title: `<span>🎭</span> POSICIONES MENTIROSO CREATIVO (${this.roundIndex + 1}/${this.rounds})`,
        subtitle: '+500 por acertar la verdad • +150 por cada amigo engañado',
        nextBtn: isLast ? '<span>🏆 Gran Podio Final</span> <span>👑</span>' : `<span>🎭 Siguiente Dato (${this.roundIndex + 2}/${this.rounds})</span> <span>➡️</span>`
      };
    }
    if (this.app.activeModule === 'HIVE_MIND') {
      return {
        title: `<span>🧠</span> POSICIONES MENTE COLECTIVA (${this.roundIndex + 1}/${this.rounds})`,
        subtitle: 'Conexión mental del grupo',
        nextBtn: isLast ? '<span>🏆 Gran Podio Final</span> <span>👑</span>' : `<span>🧠 Siguiente Ronda (${this.roundIndex + 2}/${this.rounds})</span> <span>➡️</span>`
      };
    }
    if (this.app.activeModule === 'WAVELENGTH') {
      return {
        title: `<span>🧭</span> POSICIONES TERMÓMETRO MENTAL (${this.roundIndex + 1}/${this.rounds})`,
        subtitle: '¡Qué tan bien se leen la mente!',
        nextBtn: isLast ? '<span>🏆 Gran Podio Final</span> <span>👑</span>' : `<span>🧭 Siguiente Escala (${this.roundIndex + 2}/${this.rounds})</span> <span>➡️</span>`
      };
    }
    if (this.app.activeModule === 'BOMB_SYLLABLE') {
      return {
        title: '<span>💣</span> POSICIONES BOMBA DE SÍLABAS',
        subtitle: 'Los sobrevivientes más rápidos con las palabras',
        nextBtn: '<span>🏆 Gran Podio Final</span> <span>👑</span>'
      };
    }
    if (this.app.activeModule === 'BOMB_SCRAMBLE') {
      return {
        title: '<span>🔤</span> POSICIONES BOMBA DE PALABRAS',
        subtitle: 'Los más ágiles armando palabras desordenadas antes del BOOM',
        nextBtn: '<span>🏆 Gran Podio Final</span> <span>👑</span>'
      };
    }
    return null;
  }

  // =========================================================================
  // 📱 CELULAR DEL JUGADOR (LIAR / HIVE / WAVELENGTH / BOMB_SYLLABLE / BOMB_SCRAMBLE)
  // =========================================================================

  handlePlayerRoomUpdate(roomData) {
    const st = roomData?.status;
    if (!st) return false;
    const handled = [
      'LIAR_WRITE', 'LIAR_VOTE', 'LIAR_RESULT',
      'HIVE_HERD_PLAY', 'HIVE_J1_CLUES', 'HIVE_J1_GUESS', 'HIVE_RESULT',
      'WL_CLUE', 'WL_GUESS', 'WL_RESULT',
      'BOMB_SYL_PLAY',
      'BOMB_SCRAMBLE_PLAY'
    ];
    if (!handled.includes(st)) return false;

    this.app.switchView('view-player-party');
    const root = document.getElementById('player-party-root');
    if (!root) return true;

    const myId = this.app.myPlayerId;
    const renderKey = `${st}_${roomData.partyToken || ''}`;
    if (this.playerRenderKey === renderKey) return true;
    this.playerRenderKey = renderKey;
    this.playerHasSubmitted = false;
    if (this.playerBombTimer) { clearInterval(this.playerBombTimer); this.playerBombTimer = null; }

    // ---- 4. LIAR ----
    if (st === 'LIAR_WRITE') {
      this._liarTruthNorm = roomData.liarTruthNorm || '';
      root.innerHTML = `
        <form onsubmit="event.preventDefault(); app.partyB.submitLiarLie();" class="glass-card rounded-2xl sm:rounded-3xl p-3 sm:p-5 flex-1 min-h-0 flex flex-col justify-start sm:justify-between gap-2.5 sm:gap-4 text-center">
          <div class="space-y-1.5 sm:space-y-2">
            <span class="inline-block text-[11px] sm:text-xs font-black bg-amber-300 text-slate-950 px-3 py-0.5 sm:py-1 rounded-full">🎭 Ronda ${roomData.liarRound}/${roomData.liarTotalRounds}</span>
            <h3 class="font-display font-bold text-base sm:text-xl text-white leading-snug">${this.app.escapeHtml(roomData.liarPrompt || '')}</h3>
            <p class="text-[11px] sm:text-xs text-amber-200">Inventa una mentira que parezca 100% real para engañar a todos:</p>
          </div>
          <div class="space-y-1.5 sm:space-y-2.5">
            <input type="text" id="p-liar-input" required maxlength="45" placeholder="Tu mentira convincente..." class="w-full bg-white text-slate-900 font-black text-center text-base sm:text-lg px-3.5 py-2.5 sm:px-4 sm:py-3.5 rounded-xl sm:rounded-2xl outline-none" />
            <div id="p-liar-warn" class="text-[11px] sm:text-xs font-bold text-rose-300 min-h-[14px]"></div>
            <button type="submit" class="btn-3d w-full py-2.5 sm:py-4 bg-gradient-to-r from-amber-300 to-orange-400 text-slate-950 font-black text-base sm:text-lg rounded-xl sm:rounded-2xl border-2 border-white">
              🎭 ENVIAR MENTIRA
            </button>
          </div>
        </form>
      `;
      return true;
    }

    if (st === 'LIAR_VOTE') {
      const choices = (roomData.liarChoices || []).filter(c => !(c.authorIds || []).includes(myId));
      root.innerHTML = `
        <div class="glass-card rounded-2xl sm:rounded-3xl p-3 sm:p-5 flex-1 min-h-0 flex flex-col gap-2 sm:gap-3">
          <div class="text-center shrink-0">
            <div class="text-[11px] sm:text-xs font-black text-emerald-300 uppercase">🗳️ ¿Cuál es la VERDADERA?</div>
            <h3 class="font-display font-bold text-sm sm:text-lg text-white mt-0.5 leading-snug">${this.app.escapeHtml(roomData.liarPrompt || '')}</h3>
          </div>
          <div id="p-liar-vote-list" class="space-y-1.5 sm:space-y-2.5 flex-1 min-h-0 overflow-y-auto pr-0.5">
            ${choices.map(c => `
              <button type="button" onclick="app.partyB.submitLiarVote('${c.id.replace(/'/g, "\\'")}')" class="btn-3d w-full py-2.5 sm:py-3.5 px-3 sm:px-4 bg-white/15 hover:bg-emerald-500/35 border-2 border-white/25 rounded-xl sm:rounded-2xl text-white font-extrabold text-sm sm:text-base text-center leading-snug">
                ${this.app.escapeHtml(c.text)}
              </button>
            `).join('')}
          </div>
        </div>
      `;
      return true;
    }

    if (st === 'LIAR_RESULT') {
      const pts = roomData.liarPointsByPlayer?.[myId] || 0;
      const fooled = roomData.liarFooledCounts?.[myId] || 0;
      if (pts > 0) sounds.playCorrect(); else sounds.playWrong();
      root.innerHTML = `
        <div class="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex-1 min-h-0 flex flex-col items-center justify-center text-center gap-2 sm:gap-3">
          <div class="text-4xl sm:text-6xl">${pts > 0 ? '🎭🏆' : '😂'}</div>
          <div class="text-xs uppercase font-black text-emerald-200">La verdad era:</div>
          <h3 class="font-display font-bold text-2xl sm:text-3xl text-yellow-300">${this.app.escapeHtml(roomData.liarAnswer || '')}</h3>
          <div class="font-display font-bold text-2xl sm:text-3xl text-emerald-300">+${pts} puntos</div>
          ${fooled > 0 ? `<div class="text-xs font-extrabold bg-rose-500/40 px-3 py-1 rounded-full text-white">😂 ¡Engañaste a ${fooled} ${fooled === 1 ? 'amigo' : 'amigos'}!</div>` : ''}
        </div>
      `;
      return true;
    }

    // ---- 5. HIVE_MIND ----
    if (st === 'HIVE_HERD_PLAY') {
      root.innerHTML = `
        <form onsubmit="event.preventDefault(); app.partyB.submitHerdWord();" class="glass-card rounded-2xl sm:rounded-3xl p-3 sm:p-5 flex-1 min-h-0 flex flex-col justify-start sm:justify-between gap-2.5 sm:gap-4 text-center">
          <div class="space-y-1.5 sm:space-y-2">
            <span class="inline-block text-[11px] sm:text-xs font-black bg-emerald-300 text-slate-950 px-3 py-0.5 sm:py-1 rounded-full">🐑 Rebaño • ${roomData.hiveRound}/${roomData.hiveTotalRounds}</span>
            <h3 class="font-display font-bold text-lg sm:text-2xl text-white leading-snug">${this.app.escapeHtml(roomData.hivePrompt || '')}</h3>
            <p class="text-[11px] sm:text-xs text-emerald-200">¡Piensa exactamente como la mayoría del grupo!</p>
          </div>
          <div class="space-y-2 sm:space-y-3">
            <input type="text" id="p-hive-input" required maxlength="35" placeholder="Tu respuesta..." class="w-full bg-white text-slate-900 font-black text-center text-lg sm:text-xl px-3.5 py-2.5 sm:px-4 sm:py-4 rounded-xl sm:rounded-2xl outline-none" />
            <button type="submit" class="btn-3d w-full py-3 sm:py-4 bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-black text-base sm:text-lg rounded-xl sm:rounded-2xl border-2 border-white">
              🐑 ENVIAR AL REBAÑO
            </button>
          </div>
        </form>
      `;
      return true;
    }

    if (st === 'HIVE_J1_CLUES') {
      if (roomData.hiveGuesserId === myId) {
        root.innerHTML = `
          <div class="glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex-1 min-h-0 flex flex-col items-center justify-center text-center gap-2 sm:gap-3">
            <div class="text-4xl sm:text-6xl animate-bounce-slow">🙈</div>
            <h3 class="font-display font-bold text-xl sm:text-2xl text-yellow-300">¡Te toca adivinar!</h3>
            <p class="text-xs sm:text-sm text-indigo-100">Los demás están escribiendo pistas de 1 palabra para ti. ¡Prepárate!</p>
          </div>
        `;
      } else {
        root.innerHTML = `
          <form onsubmit="event.preventDefault(); app.partyB.submitJ1Clue();" class="glass-card rounded-2xl sm:rounded-3xl p-3 sm:p-5 flex-1 min-h-0 flex flex-col justify-start sm:justify-between gap-2.5 sm:gap-4 text-center">
            <div class="space-y-1.5 sm:space-y-2">
              <span class="inline-block text-[11px] sm:text-xs font-black bg-cyan-300 text-slate-950 px-3 py-0.5 sm:py-1 rounded-full">✨ Ayuda a ${this.app.escapeHtml(roomData.hiveGuesserName || '')}</span>
              <div class="bg-white/15 border-2 border-yellow-300 rounded-xl sm:rounded-2xl p-2.5 sm:p-4">
                <div class="text-[11px] sm:text-xs text-yellow-200 font-bold">Palabra Secreta:</div>
                <div class="font-display font-bold text-2xl sm:text-3xl text-white">${this.app.escapeHtml(roomData.hiveSecretWord || '')}</div>
              </div>
              <p class="text-[11px] sm:text-xs text-indigo-100">Escribe <strong>1 sola palabra</strong> original (si otro escribe la misma, ¡se borran!).</p>
            </div>
            <div class="space-y-2 sm:space-y-3">
              <input type="text" id="p-hive-input" required maxlength="25" placeholder="1 palabra de pista..." class="w-full bg-white text-slate-900 font-black text-center text-lg sm:text-xl px-3.5 py-2.5 sm:px-4 sm:py-4 rounded-xl sm:rounded-2xl outline-none" />
              <button type="submit" class="btn-3d w-full py-3 sm:py-4 bg-gradient-to-r from-cyan-400 to-indigo-500 text-white font-black text-base sm:text-lg rounded-xl sm:rounded-2xl border-2 border-white">
                ✨ ENVIAR PISTA ÚNICA
              </button>
            </div>
          </form>
        `;
      }
      return true;
    }

    if (st === 'HIVE_J1_GUESS') {
      if (roomData.hiveGuesserId === myId) {
        const clues = roomData.hiveSurvivingClues || [];
        root.innerHTML = `
          <form onsubmit="event.preventDefault(); app.partyB.submitJ1Guess();" class="glass-card rounded-2xl sm:rounded-3xl p-3 sm:p-5 flex-1 min-h-0 flex flex-col justify-start sm:justify-between gap-2.5 sm:gap-4 text-center">
            <div class="space-y-2 sm:space-y-3 min-h-0">
              <h3 class="font-display font-bold text-xl sm:text-2xl text-yellow-300">✨ ¡Adivina la Palabra!</h3>
              <div class="flex flex-wrap justify-center gap-1.5 sm:gap-2 max-h-[24dvh] overflow-y-auto">
                ${clues.map(c => `<span class="bg-emerald-400 text-slate-950 font-black text-sm sm:text-lg px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-xl sm:rounded-2xl">${this.app.escapeHtml(c)}</span>`).join('') || '<span class="text-rose-300 font-bold text-xs sm:text-sm">¡Se cancelaron todas las pistas! Adivina a ciegas 😅</span>'}
              </div>
            </div>
            <div class="space-y-2 sm:space-y-3 shrink-0">
              <input type="text" id="p-hive-input" required maxlength="35" placeholder="¿Cuál es la palabra?" class="w-full bg-white text-slate-900 font-black text-center text-lg sm:text-xl px-3.5 py-2.5 sm:px-4 sm:py-4 rounded-xl sm:rounded-2xl outline-none" />
              <button type="submit" class="btn-3d w-full py-3 sm:py-4 bg-gradient-to-r from-yellow-300 to-amber-400 text-slate-950 font-black text-base sm:text-lg rounded-xl sm:rounded-2xl border-2 border-white">
                🎯 ¡ADIVINAR!
              </button>
            </div>
          </form>
        `;
      } else {
        root.innerHTML = `
          <div class="glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex-1 min-h-0 flex flex-col items-center justify-center text-center gap-2 sm:gap-3">
            <div class="text-4xl sm:text-6xl">🤞</div>
            <h3 class="font-display font-bold text-xl sm:text-2xl text-yellow-300">${this.app.escapeHtml(roomData.hiveGuesserName || '')} está adivinando...</h3>
            <p class="text-xs text-indigo-100">Mira la pantalla principal para ver qué pistas sobrevivieron.</p>
          </div>
        `;
      }
      return true;
    }

    if (st === 'HIVE_RESULT') {
      const pts = roomData.hivePointsByPlayer?.[myId] || 0;
      if (pts > 0) sounds.playCorrect(); else sounds.playWrong();
      root.innerHTML = `
        <div class="glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex-1 min-h-0 flex flex-col items-center justify-center text-center gap-2 sm:gap-3">
          <div class="text-4xl sm:text-6xl">${pts > 0 ? '🎉' : '🐑'}</div>
          <h3 class="font-display font-bold text-xl sm:text-2xl text-yellow-300">${this.app.escapeHtml(roomData.hiveHeadline || '')}</h3>
          <div class="font-display font-bold text-2xl sm:text-3xl ${pts > 0 ? 'text-emerald-300' : 'text-rose-300'}">+${pts} puntos</div>
        </div>
      `;
      return true;
    }

    // ---- 6. WAVELENGTH ----
    if (st === 'WL_CLUE') {
      if (roomData.wlPsychicId === myId) {
        root.innerHTML = `
          <form onsubmit="event.preventDefault(); app.partyB.submitWlClue();" class="glass-card rounded-2xl sm:rounded-3xl p-3 sm:p-5 flex-1 min-h-0 flex flex-col justify-start sm:justify-between gap-2 sm:gap-3 text-center">
            <div class="space-y-1 sm:space-y-2">
              <span class="inline-block text-[11px] sm:text-xs font-black bg-yellow-300 text-slate-950 px-3 py-0.5 sm:py-1 rounded-full">🧠 ¡Eres el Psíquico! (${roomData.wlTarget}%)</span>
              ${this.renderSpectrumSvg(roomData.wlTarget, [])}
              <div class="flex justify-between text-[11px] sm:text-xs font-extrabold gap-2">
                <span class="text-cyan-200 truncate">⬅️ ${this.app.escapeHtml(roomData.wlLeft || '')}</span>
                <span class="text-rose-200 truncate">${this.app.escapeHtml(roomData.wlRight || '')} ➡️</span>
              </div>
              <p class="text-[11px] sm:text-xs text-yellow-200">Da 1 pista que represente la zona dorada:</p>
            </div>
            <div class="space-y-2 sm:space-y-2.5">
              <input type="text" id="p-wl-clue-input" required maxlength="45" placeholder="Ej. Café recién hecho..." class="w-full bg-white text-slate-900 font-black text-center text-base sm:text-lg px-3.5 py-2.5 sm:px-4 sm:py-3.5 rounded-xl sm:rounded-2xl outline-none" />
              <button type="submit" class="btn-3d w-full py-2.5 sm:py-3.5 bg-gradient-to-r from-yellow-300 to-amber-400 text-slate-950 font-black text-sm sm:text-base rounded-xl sm:rounded-2xl border-2 border-white">
                🧭 ENVIAR PISTA
              </button>
            </div>
          </form>
        `;
      } else {
        root.innerHTML = `
          <div class="glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex-1 min-h-0 flex flex-col items-center justify-center text-center gap-2 sm:gap-3">
            <div class="text-4xl sm:text-6xl animate-pulse">🧭</div>
            <h3 class="font-display font-bold text-xl sm:text-2xl text-yellow-300">${this.app.escapeHtml(roomData.wlPsychicName || 'El Psíquico')} está pensando una pista...</h3>
            <p class="text-xs text-indigo-100">${this.app.escapeHtml(roomData.wlLeft || '')} ⟷ ${this.app.escapeHtml(roomData.wlRight || '')}</p>
          </div>
        `;
      }
      return true;
    }

    if (st === 'WL_GUESS') {
      if (roomData.wlPsychicId === myId) {
        root.innerHTML = `
          <div class="glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex-1 min-h-0 flex flex-col items-center justify-center text-center gap-2 sm:gap-3">
            <div class="text-4xl sm:text-6xl">🧠</div>
            <h3 class="font-display font-bold text-xl sm:text-2xl text-yellow-300">Pista: "${this.app.escapeHtml(roomData.wlClue || '')}"</h3>
            <p class="text-xs sm:text-sm text-indigo-100">¡Los demás están moviendo su dial! Ganarás puntos según qué tan cerca queden.</p>
          </div>
        `;
      } else {
        root.innerHTML = `
          <form onsubmit="event.preventDefault(); app.partyB.submitWlGuess();" class="glass-card rounded-2xl sm:rounded-3xl p-3 sm:p-5 flex-1 min-h-0 flex flex-col justify-center sm:justify-between gap-2 sm:gap-4 text-center">
            <div class="space-y-1.5 sm:space-y-2">
              <div class="text-[10px] sm:text-xs font-black uppercase text-cyan-200">Pista del Psíquico:</div>
              <div class="font-display font-bold text-lg sm:text-2xl text-yellow-300 bg-white/15 py-1.5 sm:py-2.5 px-3 sm:px-4 rounded-xl sm:rounded-2xl border border-yellow-300">"${this.app.escapeHtml(roomData.wlClue || '')}"</div>
              <div id="p-wl-dial-preview">${this.renderSpectrumSvg(null, [{ guess: 50, color: '#FDE047' }])}</div>
              <div class="flex justify-between text-[11px] sm:text-xs font-extrabold gap-2">
                <span class="text-cyan-200 truncate">⬅️ ${this.app.escapeHtml(roomData.wlLeft || '')}</span>
                <span id="p-wl-pct-label" class="text-yellow-300 font-black shrink-0">50%</span>
                <span class="text-rose-200 truncate">${this.app.escapeHtml(roomData.wlRight || '')} ➡️</span>
              </div>
            </div>
            <div class="space-y-2 sm:space-y-3">
              <input type="range" id="p-wl-slider" min="0" max="100" value="50" oninput="app.partyB.onPlayerWlSlide(this.value)" class="w-full h-4 accent-yellow-300 cursor-pointer" />
              <button type="submit" class="btn-3d w-full py-3 sm:py-4 bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-black text-base sm:text-lg rounded-xl sm:rounded-2xl border-2 border-white">
                🎯 FIJAR MI RESPUESTA
              </button>
            </div>
          </form>
        `;
      }
      return true;
    }

    if (st === 'WL_RESULT') {
      const r = roomData.wlResultsByPlayer?.[myId];
      const pts = r?.points || 0;
      if (pts > 0) sounds.playCorrect(); else sounds.playWrong();
      root.innerHTML = `
        <div class="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex-1 min-h-0 flex flex-col items-center justify-center text-center gap-2 sm:gap-3">
          <div class="text-4xl sm:text-6xl">${pts >= 500 ? '🎯' : (pts > 0 ? '🔥' : '❄️')}</div>
          <h3 class="font-display font-bold text-xl sm:text-2xl text-yellow-300">${this.app.escapeHtml(r?.label || 'Resultado')}</h3>
          <div class="text-xs sm:text-sm text-indigo-100">El punto secreto era <strong>${roomData.wlTarget}%</strong></div>
          <div class="font-display font-bold text-2xl sm:text-3xl ${pts > 0 ? 'text-emerald-300' : 'text-rose-300'}">+${pts} puntos</div>
        </div>
      `;
      return true;
    }

    // ---- 7. BOMB_SYLLABLE (Diseño Ultra-Compacto Sin Scroll en Celular + Diccionario Español) ----
    if (st === 'BOMB_SYL_PLAY') {
      this.preloadSpanishDictionary();
      const isMyTurn = roomData.bsylActiveId === myId;
      const myLives = roomData.bsylLives?.[myId] ?? 3;
      const exploded = Boolean(roomData.bsylExploded);
      const fuseTotal = parseInt(roomData.bsylFuseTotal) || 10;
      const rNum = roomData.bsylRoundNumber || 1;
      const nextName = roomData.bsylNextUpName || '';
      this._bsylSyllable = roomData.bsylSyllable || 'MAR';
      this._bsylUsedSet = new Set(roomData.bsylUsedWords || []);
      this._bsylSeq = roomData.bsylSeq || 0;

      if (exploded) {
        try { navigator.vibrate?.([120, 60, 180]); } catch (e) {}
        root.innerHTML = `
          <div class="glass-card rounded-2xl p-4 w-full flex flex-col items-center justify-center text-center gap-2 border-2 border-red-400 bg-red-900/55">
            <div class="text-4xl animate-bounce">💥</div>
            <div class="text-sm font-black uppercase text-yellow-200 leading-tight">
              ¡Explotó en las manos de ${this.app.escapeHtml(roomData.bsylActiveName || 'Jugador')}!
            </div>
            <div class="text-xs text-cyan-200 font-bold">Tus vidas: ${myLives > 0 ? '❤️'.repeat(myLives) : '💀 Eliminado'} • Ronda ${rNum}</div>
          </div>
        `;
        return true;
      }

      if (isMyTurn) {
        try { navigator.vibrate?.([40, 30, 40]); } catch (e) {}
        root.innerHTML = `
          <form onsubmit="event.preventDefault(); app.partyB.submitBombSyllableWord();" class="glass-card rounded-2xl p-3 w-full flex flex-col gap-2 text-center border-2 border-yellow-300 bg-rose-700/45 shadow-xl">
            <div class="flex items-center justify-between text-xs font-black">
              <span class="text-yellow-200 animate-pulse truncate">💣 ¡TU TURNO! ${'❤️'.repeat(Math.max(0, myLives))}</span>
              <div class="flex items-center gap-1.5 shrink-0">
                <span class="bg-white/15 text-indigo-100 px-2 py-0.5 rounded-full text-[10px]">R${rNum}</span>
                <span id="p-bsyl-timer" class="bg-rose-600 text-white px-2 py-0.5 rounded-full border border-white/70">${fuseTotal}s</span>
              </div>
            </div>

            <div class="w-full h-1.5 bg-black/35 rounded-full overflow-hidden border border-white/20">
              <div id="p-bsyl-bar" class="h-full bg-gradient-to-r from-emerald-400 via-yellow-300 to-rose-500 transition-all duration-700" style="width:100%"></div>
            </div>

            <div class="flex items-center justify-center gap-3 bg-black/25 rounded-2xl py-2 px-3 border border-yellow-300/40">
              <span class="font-display font-bold text-3xl sm:text-4xl text-yellow-300 tracking-wider leading-none">${this.app.escapeHtml(this._bsylSyllable)}</span>
              <div class="text-left leading-tight">
                <div class="text-[11px] font-extrabold text-white">Palabra real en español</div>
                <div class="text-[10px] text-amber-200 font-bold">que contenga <strong>"${this.app.escapeHtml(this._bsylSyllable)}"</strong></div>
              </div>
            </div>

            <input
              type="text"
              id="p-bsyl-input"
              autocomplete="off"
              autocorrect="off"
              autocapitalize="characters"
              spellcheck="false"
              required
              maxlength="30"
              placeholder="Escribe una palabra real..."
              class="w-full bg-white text-slate-900 font-black uppercase text-center text-lg sm:text-xl px-3 py-2.5 rounded-xl outline-none shadow-lg"
            />
            <div id="p-bsyl-err" class="text-[11px] font-black text-yellow-200 leading-tight min-h-[15px]"></div>
            <button type="submit" class="btn-3d w-full py-2.5 bg-gradient-to-r from-yellow-300 to-orange-400 text-slate-950 font-black text-base rounded-xl border-2 border-white">
              💣➡️ ¡PASAR LA BOMBA!
            </button>
          </form>
        `;
        setTimeout(() => {
          const inp = document.getElementById('p-bsyl-input');
          if (inp) { inp.focus(); window.scrollTo(0, 0); }
        }, 60);

        let localLeft = fuseTotal;
        this.playerBombTimer = setInterval(() => {
          localLeft = Math.max(0, localLeft - 1);
          const tEl = document.getElementById('p-bsyl-timer');
          if (tEl) tEl.innerText = `${localLeft}s`;
          const bEl = document.getElementById('p-bsyl-bar');
          if (bEl) bEl.style.width = `${Math.round((localLeft / Math.max(1, fuseTotal)) * 100)}%`;
          if (localLeft <= 0 && this.playerBombTimer) {
            clearInterval(this.playerBombTimer);
            this.playerBombTimer = null;
          }
        }, 1000);
      } else {
        root.innerHTML = `
          <div class="glass-card rounded-2xl p-4 w-full flex flex-col items-center justify-center text-center gap-2">
            <div class="flex items-center justify-between w-full text-[11px] font-black">
              <span class="text-cyan-200">Vidas: ${myLives > 0 ? '❤️'.repeat(myLives) : '💀 Eliminado'}</span>
              <span class="bg-white/15 text-yellow-200 px-2.5 py-0.5 rounded-full">🔄 Ronda ${rNum}</span>
            </div>
            <div class="flex items-center justify-center gap-3 py-1">
              <span class="text-3xl">💣</span>
              <div class="text-3xl font-display font-bold text-yellow-300 bg-white/15 px-4 py-1 rounded-xl">${this.app.escapeHtml(this._bsylSyllable)}</div>
            </div>
            <h3 class="font-display font-bold text-lg text-white leading-tight">Turno de <span class="text-yellow-300">${this.app.escapeHtml(roomData.bsylActiveName || '')}</span></h3>
            ${nextName ? `<div class="text-xs font-extrabold text-cyan-200 bg-cyan-500/20 px-3 py-1 rounded-full border border-cyan-300/40">⏭️ Siguiente: ${this.app.escapeHtml(nextName)}</div>` : ''}
          </div>
        `;
      }
      return true;
    }

    // ---- 8. BOMB_SCRAMBLE (Diseño Ultra-Compacto Sin Scroll en Celular) ----
    if (st === 'BOMB_SCRAMBLE_PLAY') {
      const isMyTurn = roomData.bscrActiveId === myId;
      const myLives = roomData.bscrLives?.[myId] ?? 3;
      const exploded = Boolean(roomData.bscrExploded);
      const rNum = roomData.bscrRoundNumber || 1;
      const nextName = roomData.bscrNextUpName || '';
      this._bscrScrambled = String(roomData.bscrScrambled || '');
      this._bscrLocalLetters = [...this._bscrScrambled];
      this._bscrAnswerHash = String(roomData.bscrAnswerHash || '');
      this._bscrSeq = roomData.bscrSeq || 0;
      const category = roomData.bscrCategory || 'Palabra Secreta';
      const fuseTotal = parseInt(roomData.bscrFuseTotal) || 15;

      if (exploded) {
        try { navigator.vibrate?.([120, 60, 180]); } catch (e) {}
        root.innerHTML = `
          <div class="glass-card rounded-2xl p-4 w-full flex flex-col items-center justify-center text-center gap-2 border-2 border-red-400 bg-red-900/55">
            <div class="text-4xl animate-bounce">💥</div>
            <div class="text-xs font-black uppercase text-yellow-200">
              ¡Explotó en las manos de ${this.app.escapeHtml(roomData.bscrActiveName || 'Jugador')}!
            </div>
            <div class="text-[11px] text-indigo-100">La palabra correcta era:</div>
            <div class="font-display font-bold text-2xl sm:text-3xl text-emerald-300 bg-black/30 px-4 py-1.5 rounded-xl border-2 border-emerald-300/70">
              ${this.app.escapeHtml(roomData.bscrRevealedWord || '')}
            </div>
            <div class="text-xs text-cyan-200 font-bold">Vidas: ${myLives > 0 ? '❤️'.repeat(myLives) : '💀 Eliminado'} • Ronda ${rNum}</div>
          </div>
        `;
        return true;
      }

      if (isMyTurn) {
        try { navigator.vibrate?.([50, 35, 50]); } catch (e) {}
        root.innerHTML = `
          <form onsubmit="event.preventDefault(); app.partyB.submitBombScrambleWord();" class="glass-card rounded-2xl p-2.5 sm:p-3 w-full flex flex-col gap-1.5 text-center border-2 border-yellow-300 bg-rose-700/45 shadow-xl">
            <div class="flex items-center justify-between text-xs font-black">
              <span class="text-yellow-200 animate-pulse truncate">💣 ¡TU TURNO! ${'❤️'.repeat(Math.max(0, myLives))}</span>
              <div class="flex items-center gap-1.5 shrink-0">
                <span class="bg-white/15 text-indigo-100 px-2 py-0.5 rounded-full text-[10px]">R${rNum}</span>
                <span id="p-bscr-timer" class="bg-rose-600 text-white px-2 py-0.5 rounded-full border border-white/70">${fuseTotal}s</span>
              </div>
            </div>

            <div class="w-full h-1.5 bg-black/35 rounded-full overflow-hidden border border-white/20">
              <div id="p-bscr-bar" class="h-full bg-gradient-to-r from-emerald-400 via-yellow-300 to-rose-500 transition-all duration-700" style="width:100%"></div>
            </div>

            <div class="flex items-center justify-between gap-1.5">
              <span class="text-[11px] font-black bg-amber-300 text-slate-950 px-2.5 py-0.5 rounded-full truncate">
                🏷️ ${this.app.escapeHtml(category)} (${this._bscrScrambled.length})
              </span>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" onclick="app.partyB.reshuffleLocalScramble()" class="text-[11px] font-extrabold bg-white/15 hover:bg-white/25 text-yellow-200 px-2 py-0.5 rounded-full border border-white/25" title="Mezclar fichas">
                  🔀
                </button>
                <button type="button" onclick="app.partyB.clearScrambleInput()" class="text-[11px] font-extrabold bg-white/15 hover:bg-white/25 text-rose-200 px-2 py-0.5 rounded-full border border-white/25" title="Limpiar texto">
                  ⌫
                </button>
              </div>
            </div>

            <div id="p-bscr-tiles" class="flex flex-wrap items-center justify-center gap-1 py-0.5">
              ${this._renderPlayerScrambleTilesHtml()}
            </div>

            <input
              type="text"
              id="p-bscr-input"
              autocomplete="off"
              autocorrect="off"
              autocapitalize="characters"
              spellcheck="false"
              required
              maxlength="24"
              placeholder="Escribe la palabra ordenada..."
              class="w-full bg-white text-slate-900 font-black uppercase tracking-wider text-center text-lg sm:text-xl px-3 py-2 rounded-xl outline-none shadow-lg"
            />
            <div id="p-bscr-err" class="text-[11px] font-black text-yellow-200 leading-tight min-h-[14px]"></div>
            <button type="submit" class="btn-3d w-full py-2.5 bg-gradient-to-r from-yellow-300 to-orange-400 text-slate-950 font-black text-base rounded-xl border-2 border-white">
              💣➡️ ¡DESACTIVAR Y PASAR!
            </button>
          </form>
        `;
        setTimeout(() => {
          const inp = document.getElementById('p-bscr-input');
          if (inp) { inp.focus(); window.scrollTo(0, 0); }
        }, 60);

        let localLeft = fuseTotal;
        this.playerBombTimer = setInterval(() => {
          localLeft = Math.max(0, localLeft - 1);
          const tEl = document.getElementById('p-bscr-timer');
          if (tEl) tEl.innerText = `${localLeft}s`;
          const bEl = document.getElementById('p-bscr-bar');
          if (bEl) bEl.style.width = `${Math.round((localLeft / Math.max(1, fuseTotal)) * 100)}%`;
          if (localLeft <= 0 && this.playerBombTimer) {
            clearInterval(this.playerBombTimer);
            this.playerBombTimer = null;
          }
        }, 1000);
      } else {
        root.innerHTML = `
          <div class="glass-card rounded-2xl p-4 w-full flex flex-col items-center justify-center text-center gap-2">
            <div class="flex items-center justify-between w-full text-[11px] font-black">
              <span class="text-cyan-200">Vidas: ${myLives > 0 ? '❤️'.repeat(myLives) : '💀 Eliminado'}</span>
              <span class="bg-white/15 text-yellow-200 px-2.5 py-0.5 rounded-full">🔄 Ronda ${rNum}</span>
            </div>
            <h3 class="font-display font-bold text-lg text-white leading-tight">💣 Turno de <span class="text-yellow-300">${this.app.escapeHtml(roomData.bscrActiveName || '')}</span></h3>
            <span class="text-[11px] font-black bg-white/15 px-2.5 py-0.5 rounded-full text-amber-200 border border-white/20">🏷️ ${this.app.escapeHtml(category)}</span>
            <div class="flex flex-wrap items-center justify-center gap-1 py-0.5">
              ${[...this._bscrScrambled].map(ch => `
                <span class="w-8 h-9 rounded-lg bg-white/15 border border-white/30 flex items-center justify-center font-display font-bold text-lg text-white">${this.app.escapeHtml(ch)}</span>
              `).join('')}
            </div>
            ${nextName ? `<div class="text-xs font-extrabold text-cyan-200 bg-cyan-500/20 px-3 py-1 rounded-full border border-cyan-300/40">⏭️ Siguiente: ${this.app.escapeHtml(nextName)}</div>` : ''}
          </div>
        `;
      }
      return true;
    }

    return false;
  }

  // ---- Acciones del celular ----

  submitLiarLie() {
    const val = (document.getElementById('p-liar-input')?.value || '').trim();
    if (!val || this.playerHasSubmitted) return;
    if (this._liarTruthNorm && normalizeStopWord(val) === this._liarTruthNorm) {
      sounds.playWrong();
      const warn = document.getElementById('p-liar-warn');
      if (warn) warn.innerText = '😮 ¡Esa es la respuesta REAL! Inventa una mentira diferente.';
      return;
    }
    this.playerHasSubmitted = true;
    sounds.playClick();
    const root = document.getElementById('player-party-root');
    if (root) root.innerHTML = '<div class="glass-card rounded-3xl p-8 flex-1 flex flex-col items-center justify-center text-center gap-2"><div class="text-5xl">🎭</div><div class="font-display font-bold text-2xl text-yellow-300">¡Mentira Enviada!</div><div class="text-xs text-indigo-100">Esperando a los demás mentirosos...</div></div>';
    roomSync.submitAnswer(this.app.roomPin, this.app.myPlayerId, { gameType: 'LIAR', action: 'LIE', lie: val });
  }

  submitLiarVote(choiceId) {
    if (this.playerHasSubmitted) return;
    this.playerHasSubmitted = true;
    sounds.playClick();
    const list = document.getElementById('p-liar-vote-list');
    if (list) list.innerHTML = '<div class="glass-soft rounded-2xl p-6 text-center font-extrabold text-yellow-200">🗳️ ¡Elección enviada! Mira la pantalla principal...</div>';
    roomSync.submitAnswer(this.app.roomPin, this.app.myPlayerId, { gameType: 'LIAR', action: 'VOTE', choiceId });
  }

  submitHerdWord() {
    const val = (document.getElementById('p-hive-input')?.value || '').trim();
    if (!val || this.playerHasSubmitted) return;
    this.playerHasSubmitted = true;
    sounds.playClick();
    const root = document.getElementById('player-party-root');
    if (root) root.innerHTML = '<div class="glass-card rounded-3xl p-8 flex-1 flex flex-col items-center justify-center text-center gap-2"><div class="text-5xl">🐑</div><div class="font-display font-bold text-2xl text-yellow-300">¡Respuesta Enviada!</div><div class="text-xs text-indigo-100">¿Pensaste igual que el rebaño?</div></div>';
    roomSync.submitAnswer(this.app.roomPin, this.app.myPlayerId, { gameType: 'HIVE_MIND', action: 'HERD_WORD', word: val });
  }

  submitJ1Clue() {
    const val = (document.getElementById('p-hive-input')?.value || '').trim().split(/\s+/)[0] || '';
    if (!val || this.playerHasSubmitted) return;
    this.playerHasSubmitted = true;
    sounds.playClick();
    const root = document.getElementById('player-party-root');
    if (root) root.innerHTML = '<div class="glass-card rounded-3xl p-8 flex-1 flex flex-col items-center justify-center text-center gap-2"><div class="text-5xl">✨</div><div class="font-display font-bold text-2xl text-yellow-300">¡Pista Enviada!</div><div class="text-xs text-indigo-100">¡Ojalá nadie haya escrito la misma!</div></div>';
    roomSync.submitAnswer(this.app.roomPin, this.app.myPlayerId, { gameType: 'HIVE_MIND', action: 'J1_CLUE', clue: val });
  }

  submitJ1Guess() {
    const val = (document.getElementById('p-hive-input')?.value || '').trim();
    if (!val || this.playerHasSubmitted) return;
    this.playerHasSubmitted = true;
    sounds.playClick();
    roomSync.submitAnswer(this.app.roomPin, this.app.myPlayerId, { gameType: 'HIVE_MIND', action: 'J1_GUESS', guess: val });
  }

  submitWlClue() {
    const val = (document.getElementById('p-wl-clue-input')?.value || '').trim();
    if (!val || this.playerHasSubmitted) return;
    this.playerHasSubmitted = true;
    sounds.playClick();
    roomSync.submitAnswer(this.app.roomPin, this.app.myPlayerId, { gameType: 'WAVELENGTH', action: 'CLUE', clue: val });
  }

  onPlayerWlSlide(val) {
    const num = Math.max(0, Math.min(100, parseInt(val) || 50));
    const lbl = document.getElementById('p-wl-pct-label');
    if (lbl) lbl.innerText = `${num}%`;
    const prev = document.getElementById('p-wl-dial-preview');
    if (prev) prev.innerHTML = this.renderSpectrumSvg(null, [{ guess: num, color: '#FDE047' }]);
  }

  submitWlGuess() {
    if (this.playerHasSubmitted) return;
    const val = parseInt(document.getElementById('p-wl-slider')?.value || '50') || 50;
    this.playerHasSubmitted = true;
    sounds.playClick();
    const root = document.getElementById('player-party-root');
    if (root) root.innerHTML = `<div class="glass-card rounded-3xl p-8 flex-1 flex flex-col items-center justify-center text-center gap-2"><div class="text-5xl">🎯</div><div class="font-display font-bold text-2xl text-yellow-300">Dial fijado en ${val}%</div><div class="text-xs text-indigo-100">Mira la TV para ver qué tan cerca quedaste...</div></div>`;
    roomSync.submitAnswer(this.app.roomPin, this.app.myPlayerId, { gameType: 'WAVELENGTH', action: 'GUESS', guess: val });
  }

  async submitBombSyllableWord() {
    if (this.playerHasSubmitted) return;
    const input = document.getElementById('p-bsyl-input');
    const errEl = document.getElementById('p-bsyl-err');
    const word = (input?.value || '').trim();

    if (!isSpanishDictionaryReady()) {
      if (errEl) errEl.innerText = '📚 Verificando en diccionario español...';
      await ensureSpanishDictionaryLoaded();
    }

    const dictCheck = isSpanishDictionaryReady() ? isValidSpanishWord : null;
    const check = validateSyllableWord(word, this._bsylSyllable, this._bsylUsedSet, dictCheck);
    if (!check.valid) {
      sounds.playWrong();
      if (errEl) errEl.innerText = check.notInDictionary ? check.reason : `⚠️ ${check.reason}`;
      input?.select();
      return;
    }

    this.playerHasSubmitted = true;
    if (this.playerBombTimer) { clearInterval(this.playerBombTimer); this.playerBombTimer = null; }
    sounds.playCorrect();
    const root = document.getElementById('player-party-root');
    if (root) {
      root.innerHTML = `
        <div class="glass-card rounded-2xl p-5 w-full flex flex-col items-center justify-center text-center gap-1.5 border-2 border-emerald-300 bg-emerald-700/35">
          <div class="text-4xl">✅</div>
          <div class="font-display font-bold text-2xl text-yellow-300">¡ACEPTADA!</div>
          <div class="text-sm text-white font-extrabold">${this.app.escapeHtml(word.toUpperCase())}</div>
          <div class="text-xs text-emerald-100">Pasando la bomba al siguiente jugador...</div>
        </div>
      `;
    }
    roomSync.submitAnswer(this.app.roomPin, this.app.myPlayerId, {
      gameType: 'BOMB_SYLLABLE',
      word,
      seq: this._bsylSeq,
      nonce: Date.now()
    });
  }

  _renderPlayerScrambleTilesHtml() {
    const letters = this._bscrLocalLetters || [];
    const tileCls = letters.length >= 10
      ? 'w-7 h-8 sm:w-9 sm:h-10 text-base sm:text-xl rounded-lg'
      : 'w-8 h-9 sm:w-10 sm:h-11 text-lg sm:text-2xl rounded-xl';
    return letters.map(ch => `
      <button type="button" onclick="app.partyB.appendScrambleLetter('${this.app.escapeHtml(ch)}')" class="${tileCls} bg-gradient-to-b from-yellow-200 to-amber-400 active:scale-90 text-slate-950 font-display font-bold border-2 border-white shadow transition">
        ${this.app.escapeHtml(ch)}
      </button>
    `).join('');
  }

  appendScrambleLetter(ch) {
    const input = document.getElementById('p-bscr-input');
    if (!input || this.playerHasSubmitted) return;
    sounds.playClick();
    input.value = (input.value || '') + ch;
    input.focus();
  }

  clearScrambleInput() {
    const input = document.getElementById('p-bscr-input');
    if (!input || this.playerHasSubmitted) return;
    sounds.playClick();
    input.value = '';
    const errEl = document.getElementById('p-bscr-err');
    if (errEl) errEl.innerText = '';
    input.focus();
  }

  reshuffleLocalScramble() {
    if (!this._bscrLocalLetters || this._bscrLocalLetters.length < 2) return;
    sounds.playClick();
    this._bscrLocalLetters = shuffleList(this._bscrLocalLetters);
    const wrap = document.getElementById('p-bscr-tiles');
    if (wrap) wrap.innerHTML = this._renderPlayerScrambleTilesHtml();
  }

  submitBombScrambleWord() {
    if (this.playerHasSubmitted) return;
    const input = document.getElementById('p-bscr-input');
    const errEl = document.getElementById('p-bscr-err');
    const word = (input?.value || '').trim();
    const norm = normalizeStopWord(word).replace(/\s+/g, '');

    if (!norm) {
      sounds.playWrong();
      if (errEl) errEl.innerText = '⚠️ Escribe la palabra ordenada.';
      return;
    }

    const expectedLen = (this._bscrScrambled || '').length;
    if (expectedLen > 0 && norm.length !== expectedLen) {
      sounds.playWrong();
      if (errEl) errEl.innerText = `⚠️ Debe tener ${expectedLen} letras (escribiste ${norm.length}).`;
      input?.focus();
      return;
    }

    if (this._bscrAnswerHash && hashNormalizedWord(norm) !== this._bscrAnswerHash) {
      sounds.playWrong();
      if (errEl) errEl.innerText = '❌ ¡Casi! Revisa el orden de las letras e intenta otra vez.';
      input?.select();
      return;
    }

    this.playerHasSubmitted = true;
    if (this.playerBombTimer) { clearInterval(this.playerBombTimer); this.playerBombTimer = null; }
    sounds.playCorrect();
    const root = document.getElementById('player-party-root');
    if (root) {
      root.innerHTML = `
        <div class="glass-card rounded-2xl p-5 w-full flex flex-col items-center justify-center text-center gap-1.5 border-2 border-emerald-300 bg-emerald-700/35">
          <div class="text-4xl">✅</div>
          <div class="font-display font-bold text-2xl text-yellow-300">¡DESACTIVADA!</div>
          <div class="text-sm text-white font-extrabold">${this.app.escapeHtml(word.toUpperCase())}</div>
          <div class="text-xs text-emerald-100">Pasando la bomba al siguiente jugador...</div>
        </div>
      `;
    }
    roomSync.submitAnswer(this.app.roomPin, this.app.myPlayerId, {
      gameType: 'BOMB_SCRAMBLE',
      word,
      seq: this._bscrSeq,
      nonce: Date.now()
    });
  }
}
