// WISE SHEEP - Main Application Engine
import { QUESTIONS_DATABASE, QUESTION_LEVELS, QUESTION_TYPES, shuffleArray } from './data/questions.js';
import { VENEZUELA_QUESTIONS_DATABASE, VENEZUELA_LEVELS } from './data/venezuelaQuestions.js';
import { CHILE_QUESTIONS_DATABASE, CHILE_LEVELS } from './data/chileQuestions.js';
import {
  VERSE_ORDER_DATABASE,
  VERSE_ORDER_LEVELS,
  scrambleVerseChunks,
  isVerseOrderCorrect
} from './data/verseOrderData.js';
import { sounds } from './services/sound.js';
import { roomSync, DEFAULT_FIREBASE_CONFIG } from './services/firebase.js';
import { CharadesGame } from './services/charades.js';
import { StopGamesController } from './services/stopGames.js';
import { MezclaGameController } from './services/mezclaGames.js';
import { PartyGamesAController } from './services/partyGamesA.js';
import { PartyGamesBController } from './services/partyGamesB.js';
import { MEZCLA_MODES } from './services/mezclaEngine.js';
import { STOP_CATEGORIES, WORD_BLITZ_PROMPTS } from './data/stopGamesData.js';
import { BOMB_SCRAMBLE_WORDS } from './data/partyGamesData.js';
import { evaluateQuestionAnswers, formatResponseTime } from './services/scoring.js';

const PARTY_A_MODULES = ['IMPOSTOR', 'DRAW_GUESS', 'GARTIC_PHONE'];
const PARTY_B_MODULES = ['LIAR', 'HIVE_MIND', 'WAVELENGTH', 'BOMB_SYLLABLE', 'BOMB_SCRAMBLE'];
const ALL_VALID_MODULES = ['MEZCLA', 'STOP', 'WORD_BLITZ', ...PARTY_A_MODULES, ...PARTY_B_MODULES, 'BIBLE', 'VERSE_ORDER', 'VENEZUELA', 'CHILE'];

const PARTY_MODULE_META = {
  IMPOSTOR: { icon: '🕵️', name: '¡El Impostor!', desc: 'Palabra secreta en celulares + pistas + votación + último intento del Impostor.', gradient: 'from-rose-500 via-purple-600 to-indigo-600' },
  DRAW_GUESS: { icon: '🖌️', name: '¡Dibuja y Adivina!', desc: 'Dibuja con el dedo en tu celular, proyecta en vivo en TV y adivinen rápido.', gradient: 'from-sky-500 via-indigo-600 to-fuchsia-600' },
  GARTIC_PHONE: { icon: '📞', name: '¡Teléfono Dibujado!', desc: 'Frase → Dibujo → Descripción en cadena y gran galería final en TV.', gradient: 'from-fuchsia-500 via-purple-600 to-amber-500' },
  LIAR: { icon: '🎭', name: '¡Mentiroso Creativo!', desc: 'Inventa mentiras convincentes para engañar a tus amigos y encuentra el dato real.', gradient: 'from-amber-500 via-orange-500 to-rose-600' },
  HIVE_MIND: { icon: '🧠', name: '¡Mente Colectiva!', desc: 'Modo Rebaño (coincide con la mayoría) o Pista Única (las repetidas se borran).', gradient: 'from-emerald-500 via-teal-500 to-cyan-600' },
  WAVELENGTH: { icon: '🧭', name: '¡Termómetro Mental!', desc: 'El Psíquico da una pista y todos mueven su dial 0–100 para atinarle al arco.', gradient: 'from-cyan-500 via-blue-600 to-violet-600' },
  BOMB_SYLLABLE: { icon: '💣', name: '¡Bomba de Sílabas!', desc: 'Escribe una palabra que contenga las letras de la bomba antes del ¡BOOM!.', gradient: 'from-red-500 via-orange-500 to-amber-500' },
  BOMB_SCRAMBLE: { icon: '🔤', name: '¡Bomba de Palabras!', desc: 'Arma la palabra desordenada (ej. NISEGES → GÉNESIS) en tu celular antes de que explote la bomba.', gradient: 'from-orange-500 via-rose-500 to-purple-600' }
};

export const DEFAULT_TEAMS = [
  { id: 'T1', name: 'Hombres', icon: '🦁', color: 'from-blue-600 to-indigo-700', border: 'border-blue-500', bg: 'bg-blue-600/30', text: 'text-blue-200', barBg: 'bg-blue-500' },
  { id: 'T2', name: 'Mujeres', icon: '👑', color: 'from-pink-600 to-rose-700', border: 'border-pink-500', bg: 'bg-pink-600/30', text: 'text-pink-200', barBg: 'bg-pink-500' },
  { id: 'T3', name: 'Águilas', icon: '🦅', color: 'from-amber-500 to-yellow-600', border: 'border-amber-500', bg: 'bg-amber-600/30', text: 'text-amber-200', barBg: 'bg-amber-500' },
  { id: 'T4', name: 'Corderos', icon: '🐑', color: 'from-emerald-500 to-teal-600', border: 'border-emerald-500', bg: 'bg-emerald-600/30', text: 'text-emerald-200', barBg: 'bg-emerald-500' },
  { id: 'T5', name: 'Valientes', icon: '🔥', color: 'from-red-600 to-orange-600', border: 'border-red-500', bg: 'bg-red-600/30', text: 'text-red-200', barBg: 'bg-red-500' },
  { id: 'T6', name: 'Vencedores', icon: '⚓', color: 'from-purple-600 to-indigo-600', border: 'border-purple-500', bg: 'bg-purple-600/30', text: 'text-purple-200', barBg: 'bg-purple-500' },
  { id: 'T7', name: 'Mensajeros', icon: '🕊️', color: 'from-cyan-500 to-teal-600', border: 'border-cyan-500', bg: 'bg-cyan-600/30', text: 'text-cyan-200', barBg: 'bg-cyan-500' }
];

class WiseSheepApp {
  constructor() {
    this.currentView = 'view-home';
    this.selectedDifficulty = 'ALL';
    this.gameMode = 'TEAMS'; // 'TEAMS' | 'INDIVIDUAL'
    this.totalRounds = 3;
    this.questionsPerRound = 20;
    this.teams = DEFAULT_TEAMS.slice(0, 2).map(t => ({ ...t })); // 2 a 7 equipos configurables
    this.myCorrectCount = 0;
    this.myIncorrectCount = 0;
    this.timeLimit = 20;
    this.autoCloseOnAllAnswered = true;
    this.leaderboardMode = 'MANUAL'; // 'MANUAL' | 'EVERY_ROUND' | 'END_ONLY'

    // Estado del Anfitrión (Host)
    this.isHost = false;
    this.roomPin = null;
    this.roomStatus = 'IDLE'; // 'LOBBY' | 'QUESTION' | 'TIMES_UP' | 'LEADERBOARD' | 'PODIUM' | 'VOTING' | 'VOTING_RESULTS'
    this.players = {}; // { [id]: { name, avatar, team, score, streak } }
    this.activeQuestions = [];
    this.currentQIndex = 0;
    this.questionTimer = null;
    this.timeLeft = 20;
    this.qStartTime = 0;
    this.qStartPerf = 0;
    this.currentQuestionToken = null;
    this.answerArrivalSeq = 0;
    this.matchId = 0;
    this.receivedAnswers = {}; // { [playerId]: { answerIndex, hostElapsedMs, hostElapsed, serverTimeMs, clientTimeTaken, arrivalOrder } }
    this.lastQuestionResults = {};
    this.lastFastestCorrect = [];

    // Estado de Votaciones / Premios Grupales (Soporte Múltiples Preguntas)
    this.votingTimer = null;
    this.votingTimeLeft = 30;
    this.pollQueue = ['¿Quién es el compañero más espiritual del grupo?'];
    this.currentPollIndex = 0;
    this.currentPollQuestion = '';
    this.pollCandidates = []; // array of { id, name, avatar, team }
    this.receivedVotes = {}; // { [voterId]: candidateId }
    this.pollBonusPoints = 0;
    this.pollTimeLimit = 30;
    this.previousStateBeforeVoting = 'LOBBY';

    // Cuestionarios Personales con Clasificación Propia
    this.customQuestionnaires = [];
    this.selectedCustomQuizId = null;
    this.activeEditingQuizId = null;

    // Búsqueda y Filtros del Banco de Preguntas
    this.currentQuestionFilter = 'ALL';
    this.questionSearchQuery = '';

    // Módulo Activo Independiente: 'BIBLE' (Trivia Bíblica) | 'VERSE_ORDER' (Ordena el Versículo) | 'VENEZUELA' | 'CHILE'
    this.activeModule = 'BIBLE';
    this.modalBankModule = 'BIBLE';
    this.currentRoomModule = 'BIBLE';
    this.showVerseRefHint = true;

    // Historial separado por módulo para no repetir preguntas/versículos entre partidas seguidas
    this.recentlyUsedByModule = {
      BIBLE: new Set(),
      VENEZUELA: new Set(),
      CHILE: new Set(),
      VERSE_ORDER: new Set()
    };

    // Estado del Jugador (Player)
    this.myPlayerId = roomSync.playerId;
    this.myPlayerName = '';
    this.myAvatar = '🐑';
    this.myTeam = 'T1';
    this.myScore = 0;
    this.myStreak = 0;
    this.maxStreak = 0;
    this.myJoinedAt = 0;
    this.hasAnsweredCurrent = false;
    this.hasVotedCurrent = false;
    this.playerQStartPerf = 0;
    this.playerQuestionToken = null;
    this.lastFeedbackQuestionToken = null;
    this.playerVerseShuffledChunks = [];
    this.playerVerseSelectedIndices = [];
    this.playerVerseHintRef = null;
    this.playerVerseShowHint = true;

    // Avatares disponibles
    this.availableAvatars = ['🐑', '🕊️', '👑', '🐟', '🔥', '🛡️', '🦁', '⛵'];

    // Modalidad grupal por tiempo: ¡Adivina la Palabra o Acción! (Mímica y Pistas)
    this.charades = new CharadesGame(this);

    // Juegos Multijugador estilo StopotS: 🛑 ¡STOP! (Tutti Frutti) y ⚡ ¡Basta Relámpago!
    this.stopGames = new StopGamesController(this);

    // Juego Multijugador de Tablero Compartido en Celulares: 🎨 ¡MEZCLA! (estilo mescla.com)
    this.mezcla = new MezclaGameController(this);

    // 7 Nuevos Juegos de Fiesta Multijugador (Impostor, Dibuja, Teléfono, Mentiroso, Mente Colectiva, Termómetro, Bomba Sílabas)
    this.partyA = new PartyGamesAController(this);
    this.partyB = new PartyGamesBController(this);
  }

  init() {
    console.log(`Iniciando WISE SHEEP App: MEZCLA (5 modos) + STOP (${STOP_CATEGORIES.length} cats) + Basta Relámpago (${WORD_BLITZ_PROMPTS.length} retos) + Biblia (${QUESTIONS_DATABASE.length}) + Ordena el Versículo (${VERSE_ORDER_DATABASE.length}) + Venezuela (${VENEZUELA_QUESTIONS_DATABASE.length}) + Chile (${CHILE_QUESTIONS_DATABASE.length})...`);
    this.renderAvatarSelector();
    this.setupPhoneVisibilityResume();
    this.loadCustomQuestionnaires();
    this.populateCustomQuizSelect();
    this.updateRoundsSummary();
    this.renderSetupTeamsList();
    this.renderPlayerTeamsList();
    this.stopGames.renderStopSetupUI();
    this.stopGames.renderBlitzSetupUI();
    this.mezcla.renderSetupUI();
    this.updateQuestionCountBadges();
    this.selectGameModule('STOP', true);
    this.checkSavedSession();
    this.checkUrlForPin();

    const savedApiKey = localStorage.getItem('ws_fb_apiKey');
    if (savedApiKey) {
      roomSync.initFirebase({
        ...DEFAULT_FIREBASE_CONFIG,
        apiKey: savedApiKey
      });
    }
  }

  getModuleDatabase(mod = this.activeModule) {
    if (mod === 'VENEZUELA') return VENEZUELA_QUESTIONS_DATABASE;
    if (mod === 'CHILE') return CHILE_QUESTIONS_DATABASE;
    if (mod === 'VERSE_ORDER') return VERSE_ORDER_DATABASE;
    return QUESTIONS_DATABASE;
  }

  getModuleLevels(mod = this.activeModule) {
    if (mod === 'VENEZUELA') return VENEZUELA_LEVELS;
    if (mod === 'CHILE') return CHILE_LEVELS;
    if (mod === 'VERSE_ORDER') return VERSE_ORDER_LEVELS;
    return QUESTION_LEVELS;
  }

  selectGameModule(mod, silent = false) {
    if (!silent) sounds.playClick();
    const prevModule = this.activeModule;
    this.activeModule = ALL_VALID_MODULES.includes(mod) ? mod : 'BIBLE';

    const noteEl = document.getElementById('setup-module-note');
    const diffGrid = document.getElementById('setup-diff-grid');
    const emojiBtn = document.getElementById('diff-btn-EMOJI');
    const customWrap = document.getElementById('setup-custom-quiz-wrapper');
    const verseOpts = document.getElementById('setup-verse-order-options');
    const triviaSections = document.getElementById('setup-trivia-only-sections');
    const stopOpts = document.getElementById('setup-stop-options');
    const blitzOpts = document.getElementById('setup-blitz-options');
    const mezclaOpts = document.getElementById('setup-mezcla-options');
    const partyOpts = document.getElementById('setup-party-options');
    const timeLimitEl = document.getElementById('setup-time-limit');

    const inactiveCls = 'cursor-pointer border-2 border-white/15 bg-white/10 hover:bg-white/15 hover:border-white/35 rounded-2xl p-3 flex items-center gap-2.5 text-left transition';
    ALL_VALID_MODULES.forEach(mKey => {
      const btn = document.getElementById(`module-btn-${mKey}`);
      if (btn) btn.className = inactiveCls;
    });

    const isPartyA = PARTY_A_MODULES.includes(this.activeModule);
    const isPartyB = PARTY_B_MODULES.includes(this.activeModule);
    const isCustomPartyGame = this.activeModule === 'MEZCLA' || this.activeModule === 'STOP' || this.activeModule === 'WORD_BLITZ' || isPartyA || isPartyB;
    if (triviaSections) triviaSections.classList.toggle('hidden', isCustomPartyGame);
    if (stopOpts) stopOpts.classList.toggle('hidden', this.activeModule !== 'STOP');
    if (blitzOpts) blitzOpts.classList.toggle('hidden', this.activeModule !== 'WORD_BLITZ');
    if (mezclaOpts) mezclaOpts.classList.toggle('hidden', this.activeModule !== 'MEZCLA');
    if (partyOpts) partyOpts.classList.toggle('hidden', !(isPartyA || isPartyB));

    const btnMezcla = document.getElementById('module-btn-MEZCLA');
    const btnStop = document.getElementById('module-btn-STOP');
    const btnBlitz = document.getElementById('module-btn-WORD_BLITZ');
    const btnBible = document.getElementById('module-btn-BIBLE');
    const btnVerse = document.getElementById('module-btn-VERSE_ORDER');
    const btnVzla = document.getElementById('module-btn-VENEZUELA');
    const btnChile = document.getElementById('module-btn-CHILE');

    if (isPartyA || isPartyB) {
      const meta = PARTY_MODULE_META[this.activeModule];
      const activeBtn = document.getElementById(`module-btn-${this.activeModule}`);
      if (activeBtn && meta) {
        activeBtn.className = `cursor-pointer border-2 border-yellow-300 bg-gradient-to-r ${meta.gradient} rounded-2xl p-3 flex items-center gap-2.5 text-left transition shadow-xl scale-[1.01]`;
      }
      if (noteEl && meta) {
        noteEl.className = 'mt-2 text-[11px] text-amber-50 bg-white/15 border border-yellow-300/60 rounded-xl px-3 py-2 flex items-center gap-2 font-semibold';
        noteEl.innerHTML = `<span>${meta.icon}</span><span>Módulo activo: <strong>${meta.name}</strong> — ${meta.desc}</span>`;
      }
      if (isPartyA) this.partyA.renderSetupUI(this.activeModule);
      else this.partyB.renderSetupUI(this.activeModule);
      return;
    } else if (this.activeModule === 'MEZCLA') {
      if (btnMezcla) btnMezcla.className = 'cursor-pointer border-2 border-yellow-300 bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-amber-500 rounded-2xl p-3.5 flex items-center gap-3 text-left transition shadow-xl scale-[1.01]';
      if (noteEl) {
        noteEl.className = 'mt-2 text-[11px] text-cyan-50 bg-fuchsia-600/35 border border-cyan-300/70 rounded-xl px-3 py-2 flex items-center gap-2 font-semibold';
        noteEl.innerHTML = '<span>🎨</span><span>Módulo activo: <strong>¡MEZCLA! (Tablero Compartido en Celulares)</strong> — Coloquen todos los teléfonos boca arriba en la mesa. Cada jugador recibe un color e ícono único (5 modos: Rush, Last, Bomba, Hold y Duel).</span>';
      }
      this.mezcla.renderSetupUI();
      return;
    } else if (this.activeModule === 'STOP') {
      if (btnStop) btnStop.className = 'cursor-pointer border-2 border-yellow-300 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 rounded-2xl p-3.5 flex items-center gap-3 text-left transition shadow-xl scale-[1.01]';
      if (noteEl) {
        noteEl.className = 'mt-2 text-[11px] text-amber-100 bg-orange-500/25 border border-yellow-300/60 rounded-xl px-3 py-2 flex items-center gap-2 font-semibold';
        noteEl.innerHTML = '<span>🛑</span><span>Módulo activo: <strong>¡STOP! (Tutti Frutti en Vivo)</strong> — Ruleta de letras + categorías en celular + botón <strong>¡STOP!</strong> + validación en vivo (Única +100 • Repetida +50 • Bono STOP +50).</span>';
      }
      this.stopGames.renderStopSetupUI();
      return;
    } else if (this.activeModule === 'WORD_BLITZ') {
      if (btnBlitz) btnBlitz.className = 'cursor-pointer border-2 border-amber-300 bg-gradient-to-r from-amber-500 via-fuchsia-600 to-purple-600 rounded-2xl p-3.5 flex items-center gap-3 text-left transition shadow-xl scale-[1.01]';
      if (noteEl) {
        noteEl.className = 'mt-2 text-[11px] text-amber-100 bg-fuchsia-600/30 border border-amber-300/60 rounded-xl px-3 py-2 flex items-center gap-2 font-semibold';
        noteEl.innerHTML = '<span>⚡</span><span>Módulo activo: <strong>¡Basta Relámpago!</strong> — 1 reto creativo + 1 letra por ronda. Palabra única rápida gana hasta <strong>1,000 pts</strong> • Palabra repetida (💥 Choque de Mentes) suma <strong>250 pts</strong>.</span>';
      }
      this.stopGames.renderBlitzSetupUI();
      return;
    } else if (this.activeModule === 'VENEZUELA') {
      if (btnVzla) btnVzla.className = 'cursor-pointer border-2 border-yellow-300 bg-gradient-to-r from-yellow-500/50 via-blue-600/60 to-red-600/50 rounded-2xl p-3.5 flex items-center gap-3 text-left transition shadow-xl';
      if (noteEl) {
        noteEl.className = 'mt-2 text-[11px] text-amber-100 bg-yellow-500/20 border border-yellow-300/60 rounded-xl px-3 py-2 flex items-center gap-2';
        noteEl.innerHTML = '<span>🇻🇪</span><span>Módulo activo: <strong>Trivia Venezuela</strong> (solo modismos, jerga, comida, cultura y emojis de Venezuela — <strong>100% aparte de la Biblia y Chile</strong>).</span>';
      }
      emojiBtn?.classList.remove('hidden');
      customWrap?.classList.remove('hidden');
      verseOpts?.classList.add('hidden');
      if (diffGrid) diffGrid.className = 'grid grid-cols-2 sm:grid-cols-5 gap-2';
      if (!silent && prevModule === 'VERSE_ORDER' && timeLimitEl && parseInt(timeLimitEl.value) >= 45) {
        timeLimitEl.value = '20';
      }
    } else if (this.activeModule === 'CHILE') {
      if (btnChile) btnChile.className = 'cursor-pointer border-2 border-sky-300 bg-gradient-to-r from-blue-600/70 via-sky-600/55 to-red-600/60 rounded-2xl p-3.5 flex items-center gap-3 text-left transition shadow-xl';
      if (noteEl) {
        noteEl.className = 'mt-2 text-[11px] text-sky-100 bg-sky-500/25 border border-sky-300/60 rounded-xl px-3 py-2 flex items-center gap-2';
        noteEl.innerHTML = '<span>🇨🇱</span><span>Módulo activo: <strong>Trivia Chile</strong> (solo chilenismos, comida, geografía, historia, cultura pop y emojis de Chile — <strong>100% aparte de la Biblia y Venezuela</strong>).</span>';
      }
      emojiBtn?.classList.remove('hidden');
      customWrap?.classList.remove('hidden');
      verseOpts?.classList.add('hidden');
      if (diffGrid) diffGrid.className = 'grid grid-cols-2 sm:grid-cols-5 gap-2';
      if (!silent && prevModule === 'VERSE_ORDER' && timeLimitEl && parseInt(timeLimitEl.value) >= 45) {
        timeLimitEl.value = '20';
      }
    } else if (this.activeModule === 'VERSE_ORDER') {
      if (btnVerse) btnVerse.className = 'cursor-pointer border-2 border-emerald-300 bg-gradient-to-r from-emerald-500/60 via-teal-500/60 to-cyan-500/50 rounded-2xl p-3.5 flex items-center gap-3 text-left transition shadow-xl';
      if (noteEl) {
        noteEl.className = 'mt-2 text-[11px] text-emerald-100 bg-emerald-500/25 border border-emerald-300/60 rounded-xl px-3 py-2 flex items-center gap-2';
        noteEl.innerHTML = '<span>🧩</span><span>Módulo activo: <strong>¡Ordena el Versículo!</strong> (versículos bíblicos RVR1960 desordenados para armar en el teléfono — <strong>quien arme más rápido gana más puntos</strong>).</span>';
      }
      emojiBtn?.classList.add('hidden');
      customWrap?.classList.add('hidden');
      verseOpts?.classList.remove('hidden');
      if (diffGrid) diffGrid.className = 'grid grid-cols-2 sm:grid-cols-4 gap-2';
      if (timeLimitEl && (prevModule !== 'VERSE_ORDER' || parseInt(timeLimitEl.value) <= 20)) {
        timeLimitEl.value = '45';
      }
    } else {
      if (btnBible) btnBible.className = 'cursor-pointer border-2 border-amber-300 bg-gradient-to-r from-indigo-500/70 via-violet-600/70 to-purple-600/70 rounded-2xl p-3.5 flex items-center gap-3 text-left transition shadow-xl';
      if (noteEl) {
        noteEl.className = 'mt-2 text-[11px] text-indigo-100 bg-indigo-500/25 border border-indigo-300/50 rounded-xl px-3 py-2 flex items-center gap-2';
        noteEl.innerHTML = '<span>🔒</span><span>Módulo activo: <strong>Trivia Bíblica</strong> (solo preguntas de la Biblia, nunca mezcladas con Venezuela ni Chile).</span>';
      }
      emojiBtn?.classList.remove('hidden');
      customWrap?.classList.remove('hidden');
      verseOpts?.classList.add('hidden');
      if (diffGrid) diffGrid.className = 'grid grid-cols-2 sm:grid-cols-5 gap-2';
      if (!silent && prevModule === 'VERSE_ORDER' && timeLimitEl && parseInt(timeLimitEl.value) >= 45) {
        timeLimitEl.value = '20';
      }
    }

    // Actualizar etiquetas y contadores de dificultad en la configuración según el módulo activo
    const db = this.getModuleDatabase(this.activeModule);
    const easy = db.filter(q => q.level === 'EASY').length;
    const med = db.filter(q => q.level === 'MEDIUM').length;
    const hard = db.filter(q => q.level === 'HARD').length;
    const emoji = db.filter(q => q.type === QUESTION_TYPES.EMOJI_GUESS).length;

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.innerText = val;
    };

    if (this.activeModule === 'VENEZUELA') {
      setText('setup-label-easy', '🫓 Panita');
      setText('setup-label-medium', '🥁 Criollo');
      setText('setup-label-hard', '🇻🇪 Puro');
      setText('setup-label-emoji', '😎 Emojis 🇻🇪');
    } else if (this.activeModule === 'CHILE') {
      setText('setup-label-easy', '🥟 Cachai');
      setText('setup-label-medium', '🎸 Dieciochero');
      setText('setup-label-hard', '🇨🇱 Puro');
      setText('setup-label-emoji', '😎 Emojis 🇨🇱');
    } else if (this.activeModule === 'VERSE_ORDER') {
      setText('setup-label-easy', '🌱 Semilla');
      setText('setup-label-medium', '📜 Discípulo');
      setText('setup-label-hard', '👑 Maestro');
    } else {
      setText('setup-label-easy', '🌱 Corderito');
      setText('setup-label-medium', '📜 Discípulo');
      setText('setup-label-hard', '👑 Maestro');
      setText('setup-label-emoji', '😎 Emojis');
    }

    setText('setup-count-easy', `${easy}`);
    setText('setup-count-medium', `${med}`);
    setText('setup-count-hard', `${hard}`);
    setText('setup-count-emoji', `${emoji}`);

    // Si estaba seleccionado CUSTOM o EMOJI al cambiar a un módulo que no lo usa, regresar a Progresivo
    if (this.activeModule === 'VERSE_ORDER' && (this.selectedDifficulty === 'CUSTOM' || this.selectedDifficulty === 'EMOJI')) {
      this.selectDifficulty('ALL');
    } else if (!silent && this.selectedDifficulty === 'CUSTOM') {
      this.selectDifficulty('ALL');
    }

    this.updateRoundsSummary();
  }

  updateQuestionCountBadges() {
    const bibleTotal = QUESTIONS_DATABASE.length;
    const vzlaTotal = VENEZUELA_QUESTIONS_DATABASE.length;
    const chileTotal = CHILE_QUESTIONS_DATABASE.length;
    const verseTotal = VERSE_ORDER_DATABASE.length;

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.innerText = val;
    };

    setText('header-q-count', `${bibleTotal + vzlaTotal + chileTotal + verseTotal}`);
    setText('home-stop-cats-count', `${STOP_CATEGORIES.length}`);
    setText('home-blitz-prompts-count', `${WORD_BLITZ_PROMPTS.length}`);
    setText('home-bomb-scramble-count', `${BOMB_SCRAMBLE_WORDS.length}`);
    setText('home-vzla-count', `${vzlaTotal}`);
    setText('home-chile-count', `${chileTotal}`);
    setText('home-verse-order-count', `${verseTotal}`);
    setText('home-charades-count', `${this.charades.getTotalCardsCount()}`);
    setText('setup-mod-bible-count', `${bibleTotal}`);
    setText('setup-mod-verse-count', `${verseTotal}`);
    setText('setup-mod-vzla-count', `${vzlaTotal}`);
    setText('setup-mod-chile-count', `${chileTotal}`);
    setText('bank-mod-bible-count', `${bibleTotal}`);
    setText('bank-mod-verse-count', `${verseTotal}`);
    setText('bank-mod-vzla-count', `${vzlaTotal}`);
    setText('bank-mod-chile-count', `${chileTotal}`);

    // Refrescar contadores de los botones según módulos activos
    this.updateBankModalCounts();
  }

  updateBankModalCounts() {
    const db = this.getModuleDatabase(this.modalBankModule);
    const total = db.length;
    const easy = db.filter(q => q.level === 'EASY').length;
    const med = db.filter(q => q.level === 'MEDIUM').length;
    const hard = db.filter(q => q.level === 'HARD').length;
    const emoji = db.filter(q => q.type === QUESTION_TYPES.EMOJI_GUESS).length;

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.innerText = val;
    };

    if (this.modalBankModule === 'VENEZUELA') {
      setText('modal-q-title-icon', '🇻🇪');
      setText('modal-q-title-text', 'Banco Módulo Venezuela');
      setText('qtab-label-easy', '🫓 Panita');
      setText('qtab-label-medium', '🥁 Criollo');
      setText('qtab-label-hard', '🇻🇪 Venezolano Puro');
      document.getElementById('qfilter-EMOJI')?.classList.remove('hidden');
      document.getElementById('qfilter-CUSTOM')?.classList.remove('hidden');
    } else if (this.modalBankModule === 'CHILE') {
      setText('modal-q-title-icon', '🇨🇱');
      setText('modal-q-title-text', 'Banco Módulo Chile');
      setText('qtab-label-easy', '🥟 Cachai');
      setText('qtab-label-medium', '🎸 Dieciochero');
      setText('qtab-label-hard', '🇨🇱 Chileno Puro');
      document.getElementById('qfilter-EMOJI')?.classList.remove('hidden');
      document.getElementById('qfilter-CUSTOM')?.classList.remove('hidden');
    } else if (this.modalBankModule === 'VERSE_ORDER') {
      setText('modal-q-title-icon', '🧩');
      setText('modal-q-title-text', 'Banco ¡Ordena el Versículo!');
      setText('qtab-label-easy', '🌱 Semilla');
      setText('qtab-label-medium', '📜 Discípulo');
      setText('qtab-label-hard', '👑 Maestro');
      document.getElementById('qfilter-EMOJI')?.classList.add('hidden');
      document.getElementById('qfilter-CUSTOM')?.classList.add('hidden');
    } else {
      setText('modal-q-title-icon', '📖');
      setText('modal-q-title-text', 'Banco de Preguntas Bíblicas');
      setText('qtab-label-easy', '🌱 Corderito');
      setText('qtab-label-medium', '📜 Discípulo');
      setText('qtab-label-hard', '👑 Maestro');
      document.getElementById('qfilter-EMOJI')?.classList.remove('hidden');
      document.getElementById('qfilter-CUSTOM')?.classList.remove('hidden');
    }

    setText('qtab-count-all', `${total}`);
    setText('qtab-count-easy', `${easy}`);
    setText('qtab-count-medium', `${med}`);
    setText('qtab-count-hard', `${hard}`);
    setText('qtab-count-emoji', `${emoji}`);
  }

  setupPhoneVisibilityResume() {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        console.log('📱 Teléfono desbloqueado / Pestaña activa: Sincronizando estado...');
        this.resumeActiveGame();
      }
    });

    window.addEventListener('focus', () => {
      this.resumeActiveGame();
    });
  }

  checkSavedSession() {
    try {
      const saved = localStorage.getItem('ws_player_session');
      if (saved) {
        const session = JSON.parse(saved);
        if (session && session.pin && session.name) {
          const banner = document.getElementById('banner-reconnect');
          const nameEl = document.getElementById('reconnect-player-name');
          const pinEl = document.getElementById('reconnect-room-pin');
          if (banner && nameEl && pinEl) {
            nameEl.innerText = session.name;
            pinEl.innerText = session.pin;
            banner.classList.remove('hidden');
          }
        }
      }
    } catch (e) {
      console.warn('Error leyendo sesión previa:', e);
    }
  }

  dismissReconnect() {
    const banner = document.getElementById('banner-reconnect');
    if (banner) banner.classList.add('hidden');
    localStorage.removeItem('ws_player_session');
  }

  reconnectActiveSession() {
    sounds.playClick();
    try {
      const saved = JSON.parse(localStorage.getItem('ws_player_session') || '{}');
      if (saved && saved.pin && saved.name) {
        this.roomPin = saved.pin;
        this.myPlayerName = saved.name;
        this.myAvatar = saved.avatar || '🐑';
        this.myTeam = saved.team || 'T1';
        this.myScore = saved.score || 0;
        this.myStreak = saved.streak || 0;
        this.maxStreak = saved.maxStreak || 0;
        this.myJoinedAt = saved.joinedAt || Date.now();
        this.playerQStartPerf = 0;
        this.playerQuestionToken = null;
        this.lastFeedbackQuestionToken = null;
        this.isHost = false;
        roomSync.currentPin = saved.pin;

        const banner = document.getElementById('banner-reconnect');
        if (banner) banner.classList.add('hidden');
        document.getElementById('banner-kicked')?.classList.add('hidden');

        this.startListeningAsPlayer(this.roomPin);

        roomSync.registerPlayer(this.roomPin, this.myPlayerId, {
          name: this.myPlayerName,
          avatar: this.myAvatar,
          team: this.myTeam,
          score: this.myScore,
          streak: this.myStreak
        });

        this.switchView('view-player-lobby');
        document.getElementById('player-my-name').innerText = this.myPlayerName;
        document.getElementById('player-my-avatar').innerText = this.myAvatar;
        const myTeamObj = this.getTeamById(this.myTeam);
        document.getElementById('player-my-team-badge').innerText = `Equipo ${myTeamObj.name} ${myTeamObj.icon}`;
      }
    } catch (e) {
      console.error('Error reconectando:', e);
    }
  }

  resumeActiveGame() {
    if (this.roomPin && !this.isHost) {
      this.startListeningAsPlayer(this.roomPin);
    }
  }

  checkUrlForPin() {
    const params = new URLSearchParams(window.location.search);
    const pin = params.get('pin');
    if (pin) {
      this.startPlayerJoin();
      const pinInput = document.getElementById('player-input-pin');
      if (pinInput) pinInput.value = pin;
    }
  }

  toggleSound() {
    const isMuted = sounds.toggleMute();
    const icon = document.getElementById('sound-icon');
    if (icon) icon.innerText = isMuted ? '🔇' : '🔊';
  }

  switchView(viewId) {
    const views = [
      'view-home',
      'view-host-setup',
      'view-host-lobby',
      'view-host-game',
      'view-host-stop',
      'view-host-blitz',
      'view-host-mezcla',
      'view-host-party',
      'view-host-leaderboard',
      'view-host-podium',
      'view-host-voting',
      'view-player-join',
      'view-player-lobby',
      'view-player-game',
      'view-player-stop',
      'view-player-blitz',
      'view-player-mezcla',
      'view-player-party',
      'view-player-voting',
      'view-player-podium',
      'view-charades-setup',
      'view-charades-ready',
      'view-charades-play',
      'view-charades-summary',
      'view-charades-podium'
    ];
    views.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.add('hidden');
    });

    const target = document.getElementById(viewId);
    if (target) target.classList.remove('hidden');
    this.currentView = viewId;
    if (typeof document !== 'undefined' && document.body) {
      const phoneFitViews = new Set([
        'view-player-lobby',
        'view-player-game',
        'view-player-stop',
        'view-player-blitz',
        'view-player-mezcla',
        'view-player-party',
        'view-player-voting',
        'view-player-podium',
        'view-charades-ready',
        'view-charades-play',
        'view-charades-summary',
        'view-charades-podium'
      ]);
      const isPhoneFit = phoneFitViews.has(viewId);
      document.body.classList.toggle('compact-phone-header', isPhoneFit || viewId === 'view-player-join');
      document.body.classList.toggle('phone-fit-game', isPhoneFit);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  showHome() {
    sounds.playClick();
    if (this.questionTimer) clearInterval(this.questionTimer);
    if (this.votingTimer) clearInterval(this.votingTimer);
    if (this.charades) this.charades.stopAllTimers();
    if (this.stopGames) this.stopGames.stopAllTimers();
    if (this.mezcla) this.mezcla.stopAllTimers();
    if (this.partyA) this.partyA.stopAllTimers();
    if (this.partyB) this.partyB.stopAllTimers();
    sounds.stopTensionMusic();
    document.getElementById('header-btn-poll')?.classList.add('hidden');
    document.getElementById('header-btn-players')?.classList.add('hidden');
    this.myScore = 0;
    this.myStreak = 0;
    this.maxStreak = 0;
    this.playerQStartPerf = 0;
    this.playerQuestionToken = null;
    this.lastFeedbackQuestionToken = null;
    this.switchView('view-home');
  }

  quickJoinFromHome() {
    const rawPin = (document.getElementById('home-quick-pin')?.value || '').trim();
    this.startPlayerJoin();
    if (rawPin) {
      const pinInput = document.getElementById('player-input-pin');
      if (pinInput) pinInput.value = rawPin;
      const nameInput = document.getElementById('player-input-name');
      if (nameInput) setTimeout(() => nameInput.focus(), 80);
    }
  }

  openCharadesSetup() {
    this.charades.openSetup();
  }

  // ==============================================================
  // FLUJO DEL ANFITRIÓN (HOST)
  // ==============================================================

  startHostSetup(moduleOverride = null) {
    sounds.playClick();
    this.isHost = true;
    this.switchView('view-host-setup');
    if (ALL_VALID_MODULES.includes(moduleOverride)) {
      this.selectGameModule(moduleOverride, true);
    } else {
      this.selectGameModule(this.activeModule, true);
    }
    this.populateCustomQuizSelect();
    this.renderSetupTeamsList();
    this.updateRoundsSummary();
  }

  updateModeSelection(val) {
    sounds.playClick();
    this.gameMode = val;
    const optTeams = document.getElementById('mode-opt-teams');
    const optIndiv = document.getElementById('mode-opt-indiv');
    const teamsPanel = document.getElementById('setup-teams-panel');
    const activeModeCls = 'cursor-pointer border-2 border-cyan-300 bg-gradient-to-r from-cyan-500/30 to-indigo-500/40 rounded-2xl p-4 flex items-center gap-3 transition shadow-lg';
    const inactiveModeCls = 'cursor-pointer border-2 border-white/15 bg-white/10 hover:bg-white/15 rounded-2xl p-4 flex items-center gap-3 transition';
    if (val === 'TEAMS') {
      if (optTeams) optTeams.className = activeModeCls;
      if (optIndiv) optIndiv.className = inactiveModeCls;
      if (teamsPanel) teamsPanel.classList.remove('hidden');
    } else {
      if (optIndiv) optIndiv.className = activeModeCls;
      if (optTeams) optTeams.className = inactiveModeCls;
      if (teamsPanel) teamsPanel.classList.add('hidden');
    }
  }

  // ==============================================================
  // GESTOR DE EQUIPOS (HASTA 7 EQUIPOS PERSONALIZABLES)
  // ==============================================================
  renderSetupTeamsList() {
    const list = document.getElementById('setup-teams-list');
    const countLabel = document.getElementById('setup-teams-count-label');
    const btnAdd = document.getElementById('btn-add-team');
    if (countLabel) countLabel.innerText = this.teams.length;
    if (btnAdd) {
      if (this.teams.length >= 7) {
        btnAdd.classList.add('opacity-50', 'cursor-not-allowed');
        btnAdd.disabled = true;
      } else {
        btnAdd.classList.remove('opacity-50', 'cursor-not-allowed');
        btnAdd.disabled = false;
      }
    }

    if (!list) return;
    list.innerHTML = this.teams.map((team, idx) => `
      <div class="bg-white/10 border-2 ${team.border || 'border-white/25'} rounded-2xl p-3 flex items-center justify-between gap-3 shadow-md">
        <div class="flex items-center gap-2 flex-1 min-w-0">
          <span class="text-2xl w-8 text-center shrink-0">${team.icon}</span>
          <div class="flex-1 min-w-0">
            <label class="text-[10px] text-indigo-100/80 uppercase font-bold block">Equipo ${idx + 1}:</label>
            <input type="text" value="${team.name}" maxlength="20" placeholder="Nombre del equipo" oninput="app.updateTeamName('${team.id}', this.value)" class="w-full bg-white text-slate-900 border-2 border-transparent focus:border-amber-400 rounded-xl px-2.5 py-1 text-xs font-extrabold outline-none shadow-inner" />
          </div>
        </div>
        ${this.teams.length > 2 ? `
          <button type="button" onclick="app.removeTeam('${team.id}')" class="text-white/60 hover:text-rose-300 text-sm p-1 transition shrink-0" title="Eliminar equipo">
            ✕
          </button>
        ` : ''}
      </div>
    `).join('');
  }

  addTeam() {
    if (this.teams.length >= 7) {
      alert('Has alcanzado el límite máximo de 7 equipos.');
      return;
    }
    sounds.playClick();
    const nextIdx = this.teams.length;
    const defaultData = DEFAULT_TEAMS[nextIdx] || {
      id: 'T' + (nextIdx + 1),
      name: 'Equipo ' + (nextIdx + 1),
      icon: '🛡️',
      color: 'from-slate-600 to-slate-800',
      border: 'border-slate-500',
      bg: 'bg-slate-800/40',
      text: 'text-slate-200',
      barBg: 'bg-slate-500'
    };
    this.teams.push({ ...defaultData });
    this.renderSetupTeamsList();
  }

  removeTeam(teamId) {
    if (this.teams.length <= 2) {
      alert('Debe haber al menos 2 equipos para jugar en modalidad de equipos.');
      return;
    }
    sounds.playClick();
    this.teams = this.teams.filter(t => t.id !== teamId);
    this.renderSetupTeamsList();
  }

  setTeamsPreset(count) {
    sounds.playClick();
    const clamped = Math.max(2, Math.min(7, count));
    this.teams = DEFAULT_TEAMS.slice(0, clamped).map(t => ({ ...t }));
    this.renderSetupTeamsList();
  }

  updateTeamName(teamId, newName) {
    const t = this.teams.find(item => item.id === teamId);
    if (t) {
      t.name = (newName || '').trim() || ('Equipo ' + teamId);
    }
  }

  getTeamById(teamId) {
    return this.teams.find(t => t.id === teamId) || {
      id: teamId,
      name: 'Equipo ' + teamId,
      icon: '🐑',
      color: 'from-slate-600 to-slate-800',
      border: 'border-slate-700',
      bg: 'bg-slate-800/40',
      text: 'text-slate-200',
      barBg: 'bg-slate-500'
    };
  }

  renderPlayerTeamsList() {
    const list = document.getElementById('player-teams-list');
    if (!list) return;

    if (!this.myTeam || !this.teams.some(t => t.id === this.myTeam)) {
      this.myTeam = this.teams[0]?.id || 'T1';
    }

    list.innerHTML = this.teams.map(team => {
      const isSelected = this.myTeam === team.id;
      const borderClass = isSelected ? 'border-amber-400 ring-2 ring-amber-400 bg-amber-500/20' : (team.border || 'border-slate-700');
      return `
        <button type="button" onclick="app.selectPlayerTeam('${team.id}')" id="btn-player-team-${team.id}" class="p-3 rounded-2xl border-2 ${borderClass} ${team.bg || 'bg-slate-800'} ${team.text || 'text-white'} font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition shadow-md">
          <span class="text-xl">${team.icon}</span>
          <span class="truncate">${team.name}</span>
          ${isSelected ? '<span class="text-amber-400">✓</span>' : ''}
        </button>
      `;
    }).join('');

    const badge = document.getElementById('player-my-team-badge');
    const myTeamObj = this.getTeamById(this.myTeam);
    if (badge && myTeamObj) {
      badge.innerText = `Equipo ${myTeamObj.name} ${myTeamObj.icon}`;
    }
  }

  selectPlayerTeam(teamId) {
    sounds.playClick();
    this.myTeam = teamId;
    this.renderPlayerTeamsList();
    const teamObj = this.getTeamById(teamId);
    const badge = document.getElementById('player-my-team-badge');
    if (badge && teamObj) {
      badge.innerText = `Equipo ${teamObj.name} ${teamObj.icon}`;
    }
  }

  selectDifficulty(diff) {
    sounds.playClick();
    this.selectedDifficulty = diff;
    const diffs = ['ALL', 'EASY', 'MEDIUM', 'HARD', 'EMOJI'];
    diffs.forEach(d => {
      const btn = document.getElementById(`diff-btn-${d}`);
      if (btn) {
        const extraCol = d === 'EMOJI' ? ' col-span-2 sm:col-span-1' : '';
        if (d === diff) {
          btn.className = `p-3 rounded-xl border-2 border-amber-300 bg-gradient-to-b from-amber-400/35 to-orange-500/35 text-white font-extrabold text-xs text-center shadow-lg transition${extraCol}`;
        } else {
          btn.className = `p-3 rounded-xl border-2 border-white/15 bg-white/10 text-indigo-100 font-bold text-xs text-center hover:bg-white/15 transition${extraCol}`;
        }
      }
    });

    const customBtn = document.getElementById('diff-btn-CUSTOM');
    const customContainer = document.getElementById('setup-custom-quiz-container');
    const customBadge = document.getElementById('diff-custom-badge');

    if (diff === 'CUSTOM') {
      if (customBtn) customBtn.className = 'w-full p-3 rounded-2xl border-2 border-purple-400 bg-purple-950/60 text-white font-bold text-xs text-left shadow-lg glow-blue transition flex items-center justify-between';
      if (customContainer) customContainer.classList.remove('hidden');
      if (customBadge) {
        customBadge.innerText = '✓ ACTIVO';
        customBadge.className = 'text-xs bg-purple-600 text-white px-3 py-1 rounded-xl font-black border border-purple-300';
      }
      this.populateCustomQuizSelect();
    } else {
      if (customBtn) customBtn.className = 'w-full p-3 rounded-2xl border border-purple-500/40 bg-purple-950/20 text-purple-200 font-bold text-xs text-left hover:border-purple-400 transition flex items-center justify-between';
      if (customContainer) customContainer.classList.add('hidden');
      if (customBadge) {
        customBadge.innerText = 'Seleccionar';
        customBadge.className = 'text-xs bg-purple-900/80 px-3 py-1 rounded-xl border border-purple-500/50 font-bold';
      }
    }
  }

  handleRoundsCountChange(val) {
    const customBox = document.getElementById('setup-custom-rounds-box');
    if (val === 'CUSTOM') {
      if (customBox) customBox.classList.remove('hidden');
    } else {
      if (customBox) customBox.classList.add('hidden');
    }
    this.updateRoundsSummary();
  }

  handleQuestionsPerRoundChange(val) {
    const customBox = document.getElementById('setup-custom-questions-box');
    if (val === 'CUSTOM') {
      if (customBox) customBox.classList.remove('hidden');
    } else {
      if (customBox) customBox.classList.add('hidden');
    }
    this.updateRoundsSummary();
  }

  getRoundsCount() {
    const sel = document.getElementById('setup-rounds-count')?.value || '3';
    if (sel === 'CUSTOM') {
      const customVal = document.getElementById('setup-custom-rounds-input')?.value;
      return Math.max(1, parseInt(customVal) || 3);
    }
    return Math.max(1, parseInt(sel) || 3);
  }

  getQuestionsPerRound() {
    const sel = document.getElementById('setup-questions-per-round')?.value || '20';
    if (sel === 'CUSTOM') {
      const customVal = document.getElementById('setup-custom-questions-input')?.value;
      return Math.max(1, parseInt(customVal) || 20);
    }
    return Math.max(1, parseInt(sel) || 20);
  }

  updateRoundsSummary() {
    this.totalRounds = this.getRoundsCount();
    this.questionsPerRound = this.getQuestionsPerRound();
    const totalQuestions = this.totalRounds * this.questionsPerRound;

    const rBadge = document.getElementById('rounds-count-badge');
    if (rBadge) rBadge.innerText = `${this.totalRounds} ${this.totalRounds === 1 ? 'Ronda' : 'Rondas'}`;

    const isVerseMod = this.activeModule === 'VERSE_ORDER';
    const itemSingular = isVerseMod ? 'Versículo' : 'Pregunta';
    const itemPlural = isVerseMod ? 'Versículos' : 'Preguntas';
    const itemLowerPlural = isVerseMod ? 'versículos' : 'preguntas';

    const qBadge = document.getElementById('questions-per-round-badge');
    if (qBadge) qBadge.innerText = `${this.questionsPerRound} ${this.questionsPerRound === 1 ? itemSingular : itemPlural}`;

    const summaryText = document.getElementById('setup-rounds-summary-text');
    if (summaryText) {
      summaryText.innerHTML = `Partida de <strong>${this.totalRounds} ${this.totalRounds === 1 ? 'ronda' : 'rondas'}</strong> con <strong>${this.questionsPerRound} ${itemLowerPlural}</strong> cada una (Total: <strong class="text-amber-400 font-bold">${totalQuestions} ${itemLowerPlural}</strong>). Los puntos se acumularán durante las ${this.totalRounds} ${this.totalRounds === 1 ? 'ronda' : 'rondas'} y se reiniciarán a 0 automáticamente al terminar la partida.`;
    }
  }

  createRoom() {
    sounds.playClick();
    this.roomPin = roomSync.generatePin();
    roomSync.currentPin = this.roomPin;

    this.totalRounds = this.getRoundsCount();
    this.questionsPerRound = this.getQuestionsPerRound();
    this.updateRoundsSummary();

    this.timeLimit = parseInt(document.getElementById('setup-time-limit')?.value || (this.activeModule === 'VERSE_ORDER' ? '45' : '20'));
    this.autoCloseOnAllAnswered = document.getElementById('setup-auto-close')?.checked ?? true;
    this.leaderboardMode = document.getElementById('setup-leaderboard-mode')?.value || 'MANUAL';
    this.showVerseRefHint = document.getElementById('setup-verse-show-ref')?.checked ?? true;

    const isStopOrBlitz = this.activeModule === 'STOP' || this.activeModule === 'WORD_BLITZ';
    const isPartyNew = PARTY_A_MODULES.includes(this.activeModule) || PARTY_B_MODULES.includes(this.activeModule);
    if (this.activeModule === 'MEZCLA') {
      this.mezcla.readSetupConfigFromDom();
      this.activeQuestions = [];
      this.totalRounds = 1;
      this.questionsPerRound = 1;
    } else if (isPartyNew) {
      this.activeQuestions = [];
      this.totalRounds = PARTY_A_MODULES.includes(this.activeModule) ? (this.partyA.rounds || 5) : (this.partyB.rounds || 6);
      this.questionsPerRound = 1;
    } else if (isStopOrBlitz) {
      this.stopGames.readSetupConfigFromDom();
      this.activeQuestions = [];
      this.totalRounds = this.activeModule === 'STOP' ? this.stopGames.stopTotalRounds : this.stopGames.blitzTotalRounds;
      this.questionsPerRound = 1;
    } else {
      // Preparar preguntas aleatorias para todas las rondas
      this.prepareQuestions();
    }
    this.players = {};
    this.currentQIndex = 0;
    this.roomStatus = 'LOBBY';

    // Mostrar botones de Votación y Gestión de Sala en el header para el anfitrión
    document.getElementById('header-btn-poll')?.classList.remove('hidden');
    document.getElementById('header-btn-players')?.classList.remove('hidden');

    this.switchView('view-host-lobby');
    const pinDisplay = document.getElementById('lobby-pin-display');
    if (pinDisplay) pinDisplay.innerText = this.roomPin;

    const lobbyModBadge = document.getElementById('lobby-module-badge');
    if (lobbyModBadge) {
      if (PARTY_MODULE_META[this.activeModule]) {
        const meta = PARTY_MODULE_META[this.activeModule];
        lobbyModBadge.innerText = `${meta.icon} ${meta.name}`;
        lobbyModBadge.className = `inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-gradient-to-r ${meta.gradient} border border-yellow-200 text-white shadow`;
      } else if (this.activeModule === 'MEZCLA') {
        const mInfo = MEZCLA_MODES[this.mezcla.selectedMode] || MEZCLA_MODES.RUSH;
        lobbyModBadge.innerText = `🎨 ¡MEZCLA! — ${mInfo.icon} ${mInfo.name}`;
        lobbyModBadge.className = 'inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-amber-500 border border-yellow-200 text-white shadow';
      } else if (this.activeModule === 'STOP') {
        lobbyModBadge.innerText = `🛑 ¡STOP! (Tutti Frutti) — ${this.stopGames.selectedStopCategoryIds.length} categorías • ${this.stopGames.stopTotalRounds} letras`;
        lobbyModBadge.className = 'inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 border border-yellow-300 text-white shadow';
      } else if (this.activeModule === 'WORD_BLITZ') {
        lobbyModBadge.innerText = `⚡ ¡Basta Relámpago! — ${this.stopGames.blitzTotalRounds} retos de palabra única`;
        lobbyModBadge.className = 'inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 via-fuchsia-600 to-purple-600 border border-amber-300 text-white shadow';
      } else if (this.activeModule === 'VENEZUELA') {
        lobbyModBadge.innerText = '🇻🇪 Módulo Venezuela — Cultura, Jerga y Modismos';
        lobbyModBadge.className = 'inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-gradient-to-r from-yellow-500/35 via-blue-600/50 to-red-600/40 border border-yellow-300/80 text-yellow-100';
      } else if (this.activeModule === 'CHILE') {
        lobbyModBadge.innerText = '🇨🇱 Módulo Chile — Cultura, Chilenismos y Tradiciones';
        lobbyModBadge.className = 'inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-gradient-to-r from-blue-600/60 via-sky-500/45 to-red-600/50 border border-sky-300/80 text-sky-100';
      } else if (this.activeModule === 'VERSE_ORDER') {
        lobbyModBadge.innerText = '🧩 ¡Ordena el Versículo! — Citas Bíblicas RVR1960';
        lobbyModBadge.className = 'inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-gradient-to-r from-emerald-500/40 via-teal-500/45 to-cyan-500/40 border border-emerald-300/80 text-emerald-100';
      } else {
        lobbyModBadge.innerText = '📖 Módulo Bíblico';
        lobbyModBadge.className = 'inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-600/70 border border-indigo-300/60 text-indigo-100';
      }
    }

    const teamsCont = document.getElementById('lobby-teams-container');
    const indivCont = document.getElementById('lobby-indiv-container');
    if (this.gameMode === 'TEAMS') {
      teamsCont.classList.remove('hidden');
      indivCont.classList.add('hidden');
      this.updateLobbyPlayersList();
    } else {
      teamsCont.classList.add('hidden');
      indivCont.classList.remove('hidden');
    }

    this.generateLobbyQRCode();

    // 1. Guardar estado inicial en Firestore con equipos completos y módulo independiente
    roomSync.createOrUpdateRoom(this.roomPin, {
      status: 'LOBBY',
      module: this.activeModule,
      showVerseRefHint: this.showVerseRefHint,
      mode: this.gameMode,
      teams: this.teams,
      timeLimit: this.timeLimit,
      totalQuestions: this.activeQuestions.length,
      totalRounds: this.totalRounds,
      questionsPerRound: this.questionsPerRound,
      currentQuestionIndex: 0,
      currentRound: 1,
      leaderboardMode: this.leaderboardMode,
      kickedPlayers: {},
      leaderboard: []
    });

    // 2. Escuchar jugadores (preservando puntajes autoritativos del anfitrión durante partida activa y eliminando expulsados)
    roomSync.listenToPlayers(this.roomPin, (playersData) => {
      const incoming = playersData || {};
      const merged = {};
      Object.entries(incoming).forEach(([pid, pData]) => {
        const prev = this.players[pid];
        if (prev && this.roomStatus !== 'LOBBY') {
          const sameMatch = Boolean(this.matchId) && prev.matchId === this.matchId;
          const prevIsAuthoritative = sameMatch && (
            pData.matchId !== this.matchId ||
            (prev.statsVersion || 0) >= (pData.statsVersion || 0)
          );
          if (prevIsAuthoritative) {
            merged[pid] = {
              ...pData,
              score: prev.score || 0,
              streak: prev.streak || 0,
              correctCount: prev.correctCount || 0,
              incorrectCount: prev.incorrectCount || 0,
              totalCorrectTime: prev.totalCorrectTime || 0,
              lastPointsEarned: prev.lastPointsEarned || 0,
              lastResponseTime: prev.lastResponseTime ?? null,
              lastSpeedRank: prev.lastSpeedRank ?? null,
              matchId: prev.matchId,
              statsVersion: prev.statsVersion || 0
            };
          } else {
            merged[pid] = {
              ...pData,
              score: Math.max(prev.score || 0, pData.score || 0),
              streak: (prev.score || 0) > (pData.score || 0) ? (prev.streak || 0) : (pData.streak || 0),
              correctCount: Math.max(prev.correctCount || 0, pData.correctCount || 0),
              incorrectCount: Math.max(prev.incorrectCount || 0, pData.incorrectCount || 0),
              totalCorrectTime: Math.max(prev.totalCorrectTime || 0, pData.totalCorrectTime || 0)
            };
          }
        } else {
          merged[pid] = pData;
        }
      });
      this.players = merged;
      this.syncHostPlayerCounters();
      this.updateLobbyPlayersList();
      this.renderManagePlayersModal();
      if (this.mezcla && this.roomStatus === 'MEZCLA_PREP') {
        this.mezcla.handlePlayersUpdatedInPrep();
      }
    });

    // 3. Escuchar respuestas de trivia
    roomSync.listenToAnswers(this.roomPin, (playerId, answerData) => {
      this.handleHostAnswerReceived(playerId, answerData);
    });

    // 4. Escuchar votos de dinámicas/premios
    roomSync.listenToVotes(this.roomPin, (playerId, voteData) => {
      this.handleHostVoteReceived(playerId, voteData);
    });
  }

  syncHostPlayerCounters() {
    const count = Object.keys(this.players).length;
    const setEl = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.innerText = val;
    };
    setEl('lobby-player-count', count);
    setEl('header-players-count', count);
    setEl('host-total-players-count', count);
    setEl('voting-total-count', count);
    setEl('manage-players-total', count);
  }

  // Barajar opciones de cada pregunta de 4 opciones equilibrando los 4 colores (Rojo, Azul, Amarillo, Verde)
  balanceAndShuffleQuestionOptions(questionsList) {
    let colorBag = [];
    let lastColor = -1;

    const nextBalancedColor = () => {
      if (colorBag.length === 0) {
        colorBag = shuffleArray([0, 1, 2, 3]);
        // Evitar que el primer color del nuevo bloque repita el último del anterior
        if (colorBag[0] === lastColor) {
          const swapIdx = 1 + Math.floor(Math.random() * 3);
          [colorBag[0], colorBag[swapIdx]] = [colorBag[swapIdx], colorBag[0]];
        }
      }
      const chosen = colorBag.shift();
      lastColor = chosen;
      return chosen;
    };

    return questionsList.map(orig => {
      const q = { ...orig, options: [...(orig.options || [])] };
      // Para preguntas de 4 opciones, mezclar distractores y ubicar la correcta en un color equilibrado
      if (q.options.length === 4) {
        const correctIdx = Math.max(0, Math.min(3, q.correctAnswer ?? 0));
        const correctText = q.options[correctIdx];
        const distractors = shuffleArray(q.options.filter((_, i) => i !== correctIdx));
        const targetIdx = nextBalancedColor();
        const newOptions = [];
        let dPtr = 0;
        for (let i = 0; i < 4; i++) {
          if (i === targetIdx) {
            newOptions.push(correctText);
          } else {
            newOptions.push(distractors[dPtr++]);
          }
        }
        q.options = newOptions;
        q.correctAnswer = targetIdx;
      } else if (q.options.length === 3) {
        const correctIdx = Math.max(0, Math.min(2, q.correctAnswer ?? 0));
        const correctText = q.options[correctIdx];
        const distractors = shuffleArray(q.options.filter((_, i) => i !== correctIdx));
        const targetIdx = Math.floor(Math.random() * 3);
        const newOptions = [];
        let dPtr = 0;
        for (let i = 0; i < 3; i++) {
          newOptions.push(i === targetIdx ? correctText : distractors[dPtr++]);
        }
        q.options = newOptions;
        q.correctAnswer = targetIdx;
      }
      // Para Verdadero / Falso (2 opciones), se mantiene Verdadero=0 y Falso=1 para no confundir
      return q;
    });
  }

  // Tomar preguntas frescas priorizando las que no salieron en partidas anteriores de la misma sesión
  pickFreshQuestions(pool, count, usedSet) {
    const fresh = shuffleArray(pool.filter(q => !usedSet.has(q.id)));
    if (fresh.length >= count) {
      return fresh.slice(0, count);
    }
    const used = shuffleArray(pool.filter(q => usedSet.has(q.id)));
    return [...fresh, ...used].slice(0, count);
  }

  prepareQuestions() {
    const totalNeeded = this.totalRounds * this.questionsPerRound;
    let selected = [];

    // Garantizar aislamiento total: solo usar la base del módulo seleccionado ('BIBLE' o 'VENEZUELA')
    const moduleDb = this.getModuleDatabase(this.activeModule);
    const usedSet = this.recentlyUsedByModule[this.activeModule] || new Set();
    this.recentlyUsedByModule[this.activeModule] = usedSet;

    if (this.selectedDifficulty === 'CUSTOM') {
      let pool = [];
      const quiz = this.customQuestionnaires.find(q => q.id === this.selectedCustomQuizId);
      if (quiz && quiz.questions && quiz.questions.length > 0) {
        pool = [...quiz.questions];
      } else if (this.customQuestionnaires.length > 0 && this.customQuestionnaires[0].questions.length > 0) {
        pool = [...this.customQuestionnaires[0].questions];
      } else {
        const modLabel = this.activeModule === 'VENEZUELA'
          ? 'del Módulo Venezuela'
          : (this.activeModule === 'CHILE' ? 'del Módulo Chile' : 'bíblicas generales');
        alert(`No se encontraron preguntas en tu cuestionario personal. Usaremos preguntas ${modLabel}.`);
        pool = [...moduleDb];
      }
      selected = shuffleArray(pool).slice(0, totalNeeded);
      if (selected.length < totalNeeded && pool.length > 0) {
        while (selected.length < totalNeeded) {
          selected.push(...shuffleArray([...pool]));
        }
        selected = selected.slice(0, totalNeeded);
      }
      this.activeQuestions = this.balanceAndShuffleQuestionOptions(selected);
      return;
    }

    const all = [...moduleDb];

    // Si ya se usó casi todo el banco de este módulo en la sesión, reiniciar su historial
    if (usedSet.size > Math.max(0, all.length - totalNeeded)) {
      usedSet.clear();
    }

    if (this.selectedDifficulty === 'ALL') {
      // MODO PROGRESIVO REAL: De menos a más (Fácil -> Intermedio -> Difícil), 100% aleatorio en cada juego
      const easyPool = all.filter(q => q.level === 'EASY');
      const medPool = all.filter(q => q.level === 'MEDIUM');
      const hardPool = all.filter(q => q.level === 'HARD');

      let countEasy = Math.max(1, Math.round(totalNeeded * 0.35));
      let countMed = Math.max(1, Math.round(totalNeeded * 0.35));
      let countHard = Math.max(0, totalNeeded - countEasy - countMed);
      if (totalNeeded >= 3 && countHard === 0) {
        countHard = 1;
        if (countMed > 1) countMed--;
        else if (countEasy > 1) countEasy--;
      }

      const selectedEasy = this.pickFreshQuestions(easyPool, countEasy, usedSet);
      const selectedMed = this.pickFreshQuestions(medPool, countMed, usedSet);
      const selectedHard = this.pickFreshQuestions(hardPool, countHard, usedSet);

      // Orden estricto de menos a más (Fácil -> Intermedio -> Difícil)
      selected = [...selectedEasy, ...selectedMed, ...selectedHard].slice(0, totalNeeded);
    } else if (this.selectedDifficulty === 'EMOJI') {
      // MODO SOLO EMOJIS del módulo activo: progresivo de Fácil -> Intermedio -> Difícil
      const emojiAll = all.filter(q => q.type === QUESTION_TYPES.EMOJI_GUESS);
      const eEasy = emojiAll.filter(q => q.level === 'EASY');
      const eMed = emojiAll.filter(q => q.level === 'MEDIUM');
      const eHard = emojiAll.filter(q => q.level === 'HARD');

      const cEasy = Math.max(1, Math.round(totalNeeded * 0.35));
      const cMed = Math.max(1, Math.round(totalNeeded * 0.35));
      const cHard = Math.max(0, totalNeeded - cEasy - cMed);

      selected = [
        ...this.pickFreshQuestions(eEasy, cEasy, usedSet),
        ...this.pickFreshQuestions(eMed, cMed, usedSet),
        ...this.pickFreshQuestions(eHard, cHard, usedSet)
      ].slice(0, totalNeeded);

      if (selected.length < totalNeeded) {
        const extraEmoji = shuffleArray(emojiAll.filter(q => !selected.some(s => s.id === q.id)));
        selected = [...selected, ...extraEmoji].slice(0, totalNeeded);
      }
    } else {
      const filtered = all.filter(q => q.level === this.selectedDifficulty);
      selected = this.pickFreshQuestions(filtered, totalNeeded, usedSet);
    }

    if (selected.length < totalNeeded) {
      const remaining = shuffleArray(all.filter(q => !selected.some(aq => aq.id === q.id)));
      selected = [...selected, ...remaining].slice(0, totalNeeded);
    }

    // Registrar como usadas para la próxima partida de este módulo
    selected.forEach(q => usedSet.add(q.id));

    if (this.activeModule === 'VERSE_ORDER') {
      // Preparar versículos desordenados con verificación de que nunca salgan ya ordenados
      this.activeQuestions = selected.map(orig => ({
        ...orig,
        questionType: 'VERSE_ORDER',
        chunks: [...(orig.chunks || [])],
        shuffledChunks: scrambleVerseChunks(orig.chunks || [])
      }));
      return;
    }

    // Aplicar aleatorización balanceada de los 4 colores (Rojo, Azul, Amarillo, Verde)
    this.activeQuestions = this.balanceAndShuffleQuestionOptions(selected);
  }

  generateLobbyQRCode() {
    const container = document.getElementById('lobby-qr-container');
    if (!container) return;
    container.innerHTML = '';

    const currentUrl = window.location.origin + window.location.pathname + `?pin=${this.roomPin}`;
    if (window.QRCode) {
      new window.QRCode(container, {
        text: currentUrl,
        width: 110,
        height: 110,
        colorDark: '#0B0F19',
        colorLight: '#FFFFFF',
        correctLevel: window.QRCode.CorrectLevel.M
      });
    }
  }

  copyRoomLink() {
    sounds.playClick();
    const currentUrl = window.location.origin + window.location.pathname + `?pin=${this.roomPin}`;
    navigator.clipboard.writeText(currentUrl).then(() => {
      alert(`¡Enlace copiado al portapapeles!\n${currentUrl}`);
    }).catch(() => {
      alert(`PIN de la sala: ${this.roomPin}`);
    });
  }

  escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  updateLobbyPlayersList() {
    this.syncHostPlayerCounters();
    const playerIds = Object.keys(this.players);

    if (this.gameMode === 'TEAMS') {
      const teamsCont = document.getElementById('lobby-teams-container');
      if (teamsCont) {
        teamsCont.innerHTML = this.teams.map(team => {
          const members = playerIds.filter(id => this.players[id].team === team.id);
          const membersHtml = members.map(id => {
            const safeName = this.escapeHtml(this.players[id].name);
            const safeId = id.replace(/'/g, "\\'");
            return `
              <div class="${team.bg || 'bg-slate-800'} ${team.text || 'text-slate-100'} pl-3 pr-1.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border ${team.border || 'border-slate-700'} shadow-sm group">
                <span>${this.players[id].avatar || '🐑'}</span>
                <span class="truncate max-w-[110px]">${safeName}</span>
                <button type="button" onclick="app.kickPlayer('${safeId}')" class="ml-1 w-5 h-5 rounded-lg bg-slate-950/60 hover:bg-red-600 text-slate-300 hover:text-white flex items-center justify-center text-[10px] font-black transition" title="Sacar de la sala">✕</button>
              </div>
            `;
          }).join('') || `<span class="text-xs ${team.text || 'text-slate-400'} opacity-60 italic">Esperando miembros...</span>`;

          return `
            <div class="${team.bg || 'bg-slate-900'} border-2 ${team.border || 'border-slate-700'} rounded-3xl p-5 flex flex-col shadow-lg">
              <div class="flex items-center justify-between border-b border-slate-700/50 pb-3 mb-4">
                <h4 class="font-extrabold text-lg ${team.text || 'text-white'} flex items-center gap-2 truncate">
                  <span>${team.icon}</span> ${this.escapeHtml(team.name)}
                </h4>
                <span class="text-xs bg-slate-900/80 px-2.5 py-1 rounded-full font-bold ${team.text || 'text-white'} border border-slate-700">
                  ${members.length} miembros
                </span>
              </div>
              <div class="flex-1 flex flex-wrap gap-2 content-start min-h-[90px]">
                ${membersHtml}
              </div>
            </div>
          `;
        }).join('');
      }
    } else {
      const indivListEl = document.getElementById('indiv-players-list');
      if (indivListEl) {
        indivListEl.innerHTML = playerIds.map(id => {
          const safeName = this.escapeHtml(this.players[id].name);
          const safeId = id.replace(/'/g, "\\'");
          return `
            <div class="bg-slate-800 text-slate-100 pl-3.5 pr-2 py-2 rounded-xl text-sm font-bold flex items-center gap-2 border border-slate-700 shadow-md">
              <span>${this.players[id].avatar || '🐑'}</span>
              <span>${safeName}</span>
              <button type="button" onclick="app.kickPlayer('${safeId}')" class="ml-1 w-6 h-6 rounded-lg bg-slate-900 hover:bg-red-600 text-slate-400 hover:text-white flex items-center justify-center text-xs font-black transition" title="Sacar de la sala">✕</button>
            </div>
          `;
        }).join('') || '<span class="text-xs text-slate-400 italic">Esperando a que se unan jugadores...</span>';
      }
    }
  }

  // ==============================================================
  // GESTIÓN Y EXPULSIÓN DE JUGADORES EN LA SALA (ANFITRIÓN)
  // ==============================================================

  openManagePlayersModal() {
    sounds.playClick();
    document.getElementById('modal-manage-players')?.classList.remove('hidden');
    this.renderManagePlayersModal();
  }

  closeManagePlayersModal() {
    sounds.playClick();
    document.getElementById('modal-manage-players')?.classList.add('hidden');
  }

  renderManagePlayersModal() {
    const modal = document.getElementById('modal-manage-players');
    const listEl = document.getElementById('manage-players-list');
    const totalEl = document.getElementById('manage-players-total');
    const entries = Object.entries(this.players);

    if (totalEl) totalEl.innerText = entries.length;
    if (!listEl || (modal && modal.classList.contains('hidden'))) return;

    if (entries.length === 0) {
      listEl.innerHTML = `
        <div class="text-center py-8 text-slate-400 text-xs">
          <span class="text-3xl block mb-2">👥</span>
          No hay jugadores conectados en esta sala todavía.
        </div>
      `;
      return;
    }

    const sorted = entries.sort((a, b) => (b[1].score || 0) - (a[1].score || 0));

    listEl.innerHTML = sorted.map(([id, p]) => {
      const safeName = this.escapeHtml(p.name);
      const safeId = id.replace(/'/g, "\\'");
      const tObj = this.gameMode === 'TEAMS' ? this.getTeamById(p.team) : null;
      const teamChip = tObj
        ? `<span class="text-[10px] ${tObj.text || 'text-slate-300'} bg-slate-900 px-2 py-0.5 rounded-md border border-slate-700">${tObj.icon} ${this.escapeHtml(tObj.name)}</span>`
        : '';

      let statusChip = '';
      if (this.roomStatus === 'QUESTION') {
        statusChip = this.receivedAnswers[id]
          ? '<span class="text-[10px] bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-md font-bold">✅ Respondió</span>'
          : '<span class="text-[10px] bg-amber-950/80 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-md font-bold">⏳ Esperando</span>';
      } else if (this.roomStatus === 'VOTING') {
        statusChip = this.receivedVotes[id]
          ? '<span class="text-[10px] bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-md font-bold">🗳️ Votó</span>'
          : '<span class="text-[10px] bg-amber-950/80 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-md font-bold">⏳ Sin votar</span>';
      }

      return `
        <div class="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-3 flex items-center justify-between gap-2">
          <div class="flex items-center gap-2.5 min-w-0">
            <span class="text-2xl shrink-0">${p.avatar || '🐑'}</span>
            <div class="min-w-0">
              <div class="font-bold text-sm text-white flex items-center gap-1.5 flex-wrap">
                <span class="truncate max-w-[140px]">${safeName}</span>
                ${teamChip}
              </div>
              <div class="flex items-center gap-2 mt-0.5">
                <span class="text-[11px] text-cyan-400 font-bold">${(p.score || 0).toLocaleString()} pts</span>
                ${statusChip}
              </div>
            </div>
          </div>
          <button type="button" onclick="app.kickPlayer('${safeId}')" class="btn-3d shrink-0 px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl flex items-center gap-1 transition">
            <span>🚫</span> Sacar
          </button>
        </div>
      `;
    }).join('');
  }

  async kickPlayer(playerId) {
    if (!this.isHost || !this.roomPin || !playerId) return;
    const target = this.players[playerId];
    const name = target?.name || 'este participante';

    if (!confirm(`¿Seguro que deseas sacar a "${name}" de la sala?`)) {
      return;
    }

    sounds.playClick();

    // Eliminar de Firestore y notificar expulsión
    await roomSync.removePlayer(this.roomPin, playerId);

    // Actualizar estado local inmediatamente
    delete this.players[playerId];
    delete this.receivedAnswers[playerId];
    delete this.receivedVotes[playerId];

    this.syncHostPlayerCounters();
    this.updateLobbyPlayersList();
    this.renderManagePlayersModal();

    const hostAnswersCountEl = document.getElementById('host-answers-count');
    if (hostAnswersCountEl) hostAnswersCountEl.innerText = Object.keys(this.receivedAnswers).length;
    const voteCountEl = document.getElementById('voting-votes-count');
    if (voteCountEl) voteCountEl.innerText = Object.keys(this.receivedVotes).length;

    // Si estamos en tabla de posiciones, refrescarla
    if (this.roomStatus === 'LEADERBOARD') {
      this.showLeaderboard();
      return;
    }

    // Si estamos en una pregunta activa y ahora ya respondieron todos los restantes, cerrar tiempo automáticamente
    const remainingPlayers = Object.keys(this.players).length;
    if (this.roomStatus === 'QUESTION' && this.autoCloseOnAllAnswered && remainingPlayers > 0) {
      const answeredCount = Object.keys(this.receivedAnswers).length;
      if (answeredCount >= remainingPlayers) {
        console.log('⚡ Todos los jugadores restantes ya respondieron tras retirar participante. Cerrando pregunta...');
        this.closeQuestionAndReveal();
      }
    }

    // Si estamos en votación activa y ya votaron todos los restantes, revelar ganador
    if (this.roomStatus === 'VOTING' && remainingPlayers > 0) {
      const votesCount = Object.keys(this.receivedVotes).length;
      if (votesCount >= remainingPlayers) {
        this.closeVotingAndReveal();
      }
    }

    // Actualizar juegos estilo StopotS y Mezcla si están en curso
    if (this.stopGames) {
      this.stopGames.handlePlayerKicked(playerId);
    }
    if (this.mezcla) {
      this.mezcla.handlePlayerKicked(playerId);
    }
  }

  startGameCountdown() {
    if (Object.keys(this.players).length === 0) {
      if (!confirm('No hay jugadores conectados aún. ¿Deseas iniciar de prueba igualmente?')) {
        return;
      }
    }

    sounds.playClick();

    // Re-asegurar que las rondas y preguntas se lean directamente de la configuración
    this.totalRounds = this.getRoundsCount();
    this.questionsPerRound = this.getQuestionsPerRound();

    // 1. REINICIAR PUNTOS, RACHAS Y ESTADÍSTICAS DE ACIERTOS/FALLOS
    this.matchId = Date.now();
    this.lastQuestionResults = {};
    this.lastFastestCorrect = [];
    Object.keys(this.players).forEach(id => {
      if (this.players[id]) {
        this.players[id].score = 0;
        this.players[id].streak = 0;
        this.players[id].correctCount = 0;
        this.players[id].incorrectCount = 0;
        this.players[id].totalCorrectTime = 0;
        this.players[id].lastPointsEarned = 0;
        this.players[id].lastResponseTime = null;
        this.players[id].lastSpeedRank = null;
        this.players[id].matchId = this.matchId;
        this.players[id].statsVersion = 1;
        roomSync.registerPlayer(this.roomPin, id, this.players[id]);
      }
    });

    // 1B. Delegar a los juegos estilo StopotS / Mezcla / Fiesta si son el módulo activo
    if (this.activeModule === 'IMPOSTOR') { this.partyA.startImpostorMatch(); return; }
    if (this.activeModule === 'DRAW_GUESS') { this.partyA.startDrawGuessMatch(); return; }
    if (this.activeModule === 'GARTIC_PHONE') { this.partyA.startGarticPhoneMatch(); return; }
    if (this.activeModule === 'LIAR') { this.partyB.startLiarMatch(); return; }
    if (this.activeModule === 'HIVE_MIND') { this.partyB.startHiveMindMatch(); return; }
    if (this.activeModule === 'WAVELENGTH') { this.partyB.startWavelengthMatch(); return; }
    if (this.activeModule === 'BOMB_SYLLABLE') { this.partyB.startBombSyllableMatch(); return; }
    if (this.activeModule === 'BOMB_SCRAMBLE') { this.partyB.startBombScrambleMatch(); return; }
    if (this.activeModule === 'MEZCLA') {
      this.mezcla.startMezclaMatch();
      return;
    }
    if (this.activeModule === 'STOP') {
      this.stopGames.startStopMatch();
      return;
    }
    if (this.activeModule === 'WORD_BLITZ') {
      this.stopGames.startBlitzMatch();
      return;
    }

    // 2. Barajar y asegurar preguntas completamente aleatorias en cada nueva partida
    this.prepareQuestions();

    this.currentQIndex = 0;
    this.startQuestion(this.currentQIndex);
  }

  startQuestion(index) {
    if (index >= this.activeQuestions.length) {
      this.showFinalPodium();
      return;
    }

    this.currentQIndex = index;
    const q = this.activeQuestions[index];
    this.receivedAnswers = {};
    this.lastQuestionResults = {};
    this.lastFastestCorrect = [];
    this.answerArrivalSeq = 0;
    this.timeLeft = this.timeLimit;
    this.qStartTime = Date.now();
    this.qStartPerf = performance.now();
    this.currentQuestionToken = `${this.matchId || this.roomPin}_${index}_${this.qStartTime}`;
    this.roomStatus = 'QUESTION';

    this.switchView('view-host-game');

    const timerBar = document.getElementById('host-timer-bar');
    if (timerBar) timerBar.style.width = '100%';

    const currentRound = Math.floor(index / this.questionsPerRound) + 1;
    const questionInRound = (index % this.questionsPerRound) + 1;
    const isVerseOrder = this.activeModule === 'VERSE_ORDER' || q.questionType === 'VERSE_ORDER';

    document.getElementById('game-q-counter').innerText = `Ronda ${currentRound} de ${this.totalRounds} • ${isVerseOrder ? 'Versículo' : 'Pregunta'} ${questionInRound}/${this.questionsPerRound}`;
    const defaultCat = this.activeModule === 'VENEZUELA'
      ? '🇻🇪 Trivia Venezuela'
      : (this.activeModule === 'CHILE'
        ? '🇨🇱 Trivia Chile'
        : (isVerseOrder ? '🧩 Ordena el Versículo' : 'Trivia Bíblica'));
    document.getElementById('game-q-category').innerText = `${q.category || q.customCategory || defaultCat} (${isVerseOrder ? 'V' : 'P'}${index + 1}/${this.activeQuestions.length})`;
    document.getElementById('host-answers-count').innerText = '0';
    document.getElementById('host-total-players-count').innerText = Object.keys(this.players).length;
    document.getElementById('host-timer-circle').innerText = this.timeLeft;

    const badgeEl = document.getElementById('game-q-badge');
    if (q.level === 'CUSTOM') {
      badgeEl.innerText = `⭐ ${q.customCategory || 'Personal'}`;
      badgeEl.className = 'bg-purple-900/80 text-purple-200 border border-purple-500/50 px-3 py-1 rounded-xl text-xs font-bold';
    } else {
      const levelsMap = this.getModuleLevels(this.activeModule);
      const lvlInfo = levelsMap[q.level] || levelsMap.EASY;
      if (this.activeModule === 'VENEZUELA') {
        badgeEl.innerText = `🇻🇪 ${lvlInfo.badge} ${lvlInfo.name}`;
        badgeEl.className = 'bg-yellow-500/20 text-yellow-200 border border-yellow-400/50 px-3 py-1 rounded-xl text-xs font-bold';
      } else if (this.activeModule === 'CHILE') {
        badgeEl.innerText = `🇨🇱 ${lvlInfo.badge} ${lvlInfo.name}`;
        badgeEl.className = 'bg-sky-500/20 text-sky-200 border border-red-400/50 px-3 py-1 rounded-xl text-xs font-bold';
      } else if (isVerseOrder) {
        badgeEl.innerText = `🧩 ${lvlInfo.badge} ${lvlInfo.name}`;
        badgeEl.className = 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/50 px-3 py-1 rounded-xl text-xs font-bold';
      } else {
        badgeEl.innerText = `${lvlInfo.badge} ${lvlInfo.name}`;
        badgeEl.className = 'bg-amber-500/20 text-amber-300 border border-amber-500/40 px-3 py-1 rounded-xl text-xs font-bold';
      }
    }

    const optionsGrid = document.getElementById('host-options-grid');
    const verseBoard = document.getElementById('host-verse-board');
    const verseRefBadge = document.getElementById('game-verse-ref-badge');

    if (isVerseOrder) {
      q.shuffledChunks = scrambleVerseChunks(q.chunks || []);
      document.getElementById('game-q-text').innerText = '🧩 ¡Ordena este Versículo Bíblico!';

      if (verseRefBadge) {
        verseRefBadge.classList.remove('hidden');
        if (this.showVerseRefHint) {
          verseRefBadge.innerText = `📖 ${q.verse}`;
          verseRefBadge.className = 'mt-3 inline-flex items-center gap-2 bg-emerald-500/20 border-2 border-emerald-400/60 text-emerald-200 px-4 py-1.5 rounded-2xl text-sm md:text-lg font-black tracking-wide shadow-lg';
        } else {
          verseRefBadge.innerText = '🔒 Cita oculta (se revelará al finalizar)';
          verseRefBadge.className = 'mt-3 inline-flex items-center gap-2 bg-slate-800/90 border border-slate-600 text-slate-300 px-4 py-1.5 rounded-2xl text-xs md:text-sm font-bold';
        }
      }

      optionsGrid?.classList.add('hidden');
      verseBoard?.classList.remove('hidden');
      this.renderHostVerseBoard(q.shuffledChunks, false);
    } else {
      document.getElementById('game-q-text').innerText = q.question;
      verseRefBadge?.classList.add('hidden');
      verseBoard?.classList.add('hidden');
      optionsGrid?.classList.remove('hidden');

      for (let i = 0; i < 4; i++) {
        const optCard = document.getElementById(`host-opt-${i}`);
        const optText = document.getElementById(`host-opt-text-${i}`);
        if (optCard && optText) {
          if (i < q.options.length) {
            optCard.classList.remove('hidden');
            optText.innerText = q.options[i];
            optCard.className = this.getOptionColorClass(i, false);
          } else {
            optCard.classList.add('hidden');
          }
        }
      }
    }

    document.getElementById('host-explanation-box').classList.add('hidden');
    document.getElementById('host-fastest-box')?.classList.add('hidden');
    document.getElementById('host-game-controls').classList.add('hidden');

    // Notificar a Firestore / jugadores (sin revelar la solución en VERSE_ORDER)
    const roomPayload = {
      status: 'QUESTION',
      module: this.activeModule,
      questionType: isVerseOrder ? 'VERSE_ORDER' : 'TRIVIA',
      currentQuestionIndex: index,
      questionToken: this.currentQuestionToken,
      totalQuestions: this.activeQuestions.length,
      currentRound: currentRound,
      totalRounds: this.totalRounds,
      questionInRound: questionInRound,
      questionsPerRound: this.questionsPerRound,
      qStartTime: this.qStartTime,
      timeLimit: this.timeLimit,
      category: q.category || q.customCategory || defaultCat
    };

    if (isVerseOrder) {
      roomPayload.question = '¡Ordena este Versículo Bíblico!';
      roomPayload.shuffledChunks = q.shuffledChunks;
      roomPayload.chunksCount = q.chunks.length;
      roomPayload.showVerseRefHint = this.showVerseRefHint;
      roomPayload.verseHint = this.showVerseRefHint ? q.verse : null;
      roomPayload.options = [];
    } else {
      roomPayload.question = q.question;
      roomPayload.options = q.options;
      roomPayload.shuffledChunks = [];
      roomPayload.verseHint = null;
    }

    roomSync.createOrUpdateRoom(this.roomPin, roomPayload);

    sounds.startTensionMusic();
    this.runQuestionTimer();
  }

  renderHostVerseBoard(chunks = [], isRevealed = false) {
    const labelEl = document.getElementById('host-verse-board-label');
    const countEl = document.getElementById('host-verse-pieces-count');
    const chipsEl = document.getElementById('host-verse-chips');
    if (!chipsEl) return;

    if (countEl) {
      countEl.innerText = `${chunks.length} ${chunks.length === 1 ? 'pieza' : 'piezas'}`;
    }

    if (labelEl) {
      labelEl.innerHTML = isRevealed
        ? '<span>✅</span> ¡Versículo Bíblico en Orden Correcto!'
        : '<span>🧩</span> Fragmentos desordenados — ¡Ármalo en tu teléfono!';
    }

    if (isRevealed) {
      chipsEl.innerHTML = chunks.map((chunk, idx) => `
        <div class="inline-flex items-center gap-2 bg-emerald-600/30 border-2 border-emerald-400 text-white font-extrabold text-base md:text-xl px-3.5 py-2 rounded-2xl shadow-lg">
          <span class="w-6 h-6 rounded-lg bg-emerald-400 text-slate-950 font-black text-xs flex items-center justify-center shrink-0">${idx + 1}</span>
          <span>${this.escapeHtml(chunk)}</span>
        </div>
      `).join('');
    } else {
      const palette = [
        'bg-indigo-950/90 border-indigo-400/50 text-indigo-100',
        'bg-cyan-950/90 border-cyan-400/50 text-cyan-100',
        'bg-purple-950/90 border-purple-400/50 text-purple-100',
        'bg-amber-950/80 border-amber-400/50 text-amber-100',
        'bg-teal-950/90 border-teal-400/50 text-teal-100'
      ];
      chipsEl.innerHTML = chunks.map((chunk, idx) => `
        <div class="border-2 ${palette[idx % palette.length]} font-bold text-base md:text-xl px-4 py-2.5 rounded-2xl shadow-md">
          ${this.escapeHtml(chunk)}
        </div>
      `).join('');
    }
  }

  getOptionColorClass(idx, isHighlighted = false) {
    const baseColors = [
      'bg-red-600 border border-red-400/40',
      'bg-blue-600 border border-blue-400/40',
      'bg-amber-500 border border-amber-300/40',
      'bg-emerald-600 border border-emerald-400/40'
    ];
    let cls = 'btn-3d p-4 sm:p-5 rounded-2xl flex items-center gap-3 sm:gap-4 text-left shadow-lg ' + (baseColors[idx] || 'bg-slate-700');
    if (isHighlighted) {
      cls += ' ring-4 ring-white scale-[1.02] shadow-2xl';
    }
    return cls;
  }

  runQuestionTimer() {
    if (this.questionTimer) clearInterval(this.questionTimer);

    const timerBar = document.getElementById('host-timer-bar');
    const timerCircle = document.getElementById('host-timer-circle');

    this.questionTimer = setInterval(() => {
      this.timeLeft--;
      if (timerCircle) timerCircle.innerText = this.timeLeft;

      if (timerBar) {
        const pct = Math.max(0, (this.timeLeft / this.timeLimit) * 100);
        timerBar.style.width = `${pct}%`;
      }

      sounds.playTick();

      const totalPlayers = Object.keys(this.players).length;
      const totalAnswers = Object.keys(this.receivedAnswers).length;

      if (this.timeLeft <= 0 || (this.autoCloseOnAllAnswered && totalPlayers > 0 && totalAnswers >= totalPlayers)) {
        this.closeQuestionAndReveal();
      }
    }, 1000);
  }

  getSortedLeaderboard() {
    return Object.entries(this.players).map(([id, p]) => {
      const correctCount = p.correctCount || 0;
      const totalCorrectTime = p.totalCorrectTime || 0;
      const avgResponseTime = correctCount > 0
        ? Number((totalCorrectTime / correctCount).toFixed(2))
        : null;

      return {
        id,
        name: p.name,
        avatar: p.avatar,
        team: p.team,
        score: p.score || 0,
        streak: p.streak || 0,
        correctCount,
        incorrectCount: p.incorrectCount || 0,
        totalCorrectTime,
        avgResponseTime,
        lastPointsEarned: p.lastPointsEarned || 0,
        lastResponseTime: p.lastResponseTime ?? null,
        lastSpeedRank: p.lastSpeedRank ?? null
      };
    }).sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (b.correctCount !== a.correctCount) return b.correctCount - a.correctCount;
      const avgA = a.avgResponseTime ?? Infinity;
      const avgB = b.avgResponseTime ?? Infinity;
      return avgA - avgB;
    });
  }

  renderHostFastestSummary(fastestSummary) {
    const box = document.getElementById('host-fastest-box');
    const listEl = document.getElementById('host-fastest-list');
    const summaryEl = document.getElementById('host-fastest-summary');
    if (!box || !listEl) return;

    const totalPlayers = Object.keys(this.players).length;
    if (totalPlayers === 0 && fastestSummary.length === 0) {
      box.classList.add('hidden');
      return;
    }

    box.classList.remove('hidden');

    if (fastestSummary.length === 0) {
      if (summaryEl) summaryEl.innerText = '0 aciertos';
      listEl.innerHTML = `
        <div class="col-span-full text-center text-xs text-slate-400 py-1.5 italic">
          Ningún participante acertó esta pregunta (0 puntos asignados).
        </div>
      `;
      return;
    }

    if (summaryEl) {
      summaryEl.innerText = `${fastestSummary.length} ${fastestSummary.length === 1 ? 'acierto' : 'aciertos'} • Más rápido gana más puntos`;
    }

    const top3 = fastestSummary.slice(0, 3);
    const styles = [
      'bg-amber-500/15 border-amber-400/70 text-amber-200',
      'bg-slate-800/90 border-slate-500/60 text-slate-200',
      'bg-orange-950/60 border-orange-500/50 text-orange-200'
    ];
    const medals = ['🥇', '🥈', '🥉'];

    listEl.innerHTML = top3.map((item, idx) => {
      const bonusChip = item.speedBonus > 0
        ? `<span class="text-[10px] bg-amber-400/20 text-amber-300 border border-amber-400/40 px-1.5 py-0.5 rounded font-bold">+${item.speedBonus} ⚡</span>`
        : '';
      return `
        <div class="border rounded-xl px-3 py-2 flex items-center justify-between gap-2 ${styles[idx] || styles[2]}">
          <div class="flex items-center gap-2 min-w-0">
            <span class="text-lg shrink-0">${medals[idx] || `${idx + 1}°`}</span>
            <span class="text-lg shrink-0">${item.avatar || '🐑'}</span>
            <div class="min-w-0">
              <div class="font-extrabold text-xs sm:text-sm text-white truncate">${this.escapeHtml(item.name)}</div>
              <div class="text-[10px] text-slate-300 font-semibold flex items-center gap-1.5">
                <span>⏱️ ${formatResponseTime(item.responseTime)}</span>
                ${bonusChip}
              </div>
            </div>
          </div>
          <div class="font-black text-sm text-emerald-300 shrink-0">
            +${item.pointsEarned.toLocaleString()}
          </div>
        </div>
      `;
    }).join('');
  }

  handleHostAnswerReceived(playerId, answerData) {
    if (!this.isHost) return;

    // Enrutar respuestas de juegos estilo StopotS, Mezcla y Fiesta
    if (PARTY_A_MODULES.includes(answerData?.gameType)) {
      this.partyA.handleHostSubmission(playerId, answerData);
      return;
    }
    if (PARTY_B_MODULES.includes(answerData?.gameType)) {
      this.partyB.handleHostSubmission(playerId, answerData);
      return;
    }
    if (answerData?.gameType === 'MEZCLA' || this.roomStatus === 'MEZCLA_PLAYING') {
      this.mezcla.handleHostEvent(playerId, answerData);
      return;
    }
    if (answerData?.gameType === 'STOP' || this.roomStatus === 'STOP_PLAYING' || this.roomStatus === 'STOP_COLLECTING') {
      this.stopGames.handleHostStopSubmission(playerId, answerData);
      return;
    }
    if (answerData?.gameType === 'WORD_BLITZ' || this.roomStatus === 'BLITZ_PLAYING' || this.roomStatus === 'BLITZ_COLLECTING') {
      this.stopGames.handleHostBlitzSubmission(playerId, answerData);
      return;
    }

    if (this.roomStatus !== 'QUESTION') return;
    if (!answerData || answerData.questionIndex !== this.currentQIndex) return;
    if (answerData.questionToken && this.currentQuestionToken && answerData.questionToken !== this.currentQuestionToken) return;

    const serverTimeMs = (answerData.serverTime && typeof answerData.serverTime.toMillis === 'function')
      ? answerData.serverTime.toMillis()
      : null;

    if (this.receivedAnswers[playerId]) {
      // Si el primer snapshot llegó sin marca del servidor y luego se completó, actualizar solo serverTimeMs
      if (this.receivedAnswers[playerId].serverTimeMs === null && serverTimeMs !== null) {
        this.receivedAnswers[playerId].serverTimeMs = serverTimeMs;
      }
      return;
    }

    const q = this.activeQuestions[this.currentQIndex];
    if (!q) return;

    // Medir tiempo con el reloj monotónico del anfitrión (cero desfase entre dispositivos)
    const hostElapsedMs = Math.max(0, performance.now() - this.qStartPerf);
    const clientTimeTaken = Number.isFinite(answerData.clientTimeTaken) && answerData.clientTimeTaken > 0
      ? answerData.clientTimeTaken
      : null;

    this.answerArrivalSeq += 1;
    this.receivedAnswers[playerId] = {
      answerIndex: answerData.answerIndex,
      orderedIndices: Array.isArray(answerData.orderedIndices) ? answerData.orderedIndices : null,
      orderedText: answerData.orderedText || null,
      hostElapsedMs,
      hostElapsed: hostElapsedMs / 1000,
      serverTimeMs,
      clientTimeTaken,
      arrivalOrder: this.answerArrivalSeq
    };

    const hostAnswersCountEl = document.getElementById('host-answers-count');
    if (hostAnswersCountEl) hostAnswersCountEl.innerText = Object.keys(this.receivedAnswers).length;
    this.renderManagePlayersModal();

    const totalPlayers = Object.keys(this.players).length;
    const totalAnswers = Object.keys(this.receivedAnswers).length;

    if (this.autoCloseOnAllAnswered && totalPlayers > 0 && totalAnswers >= totalPlayers) {
      console.log('⚡ ¡Todos los jugadores respondieron! Cerrando pregunta...');
      this.closeQuestionAndReveal();
    }
  }

  closeQuestionAndReveal() {
    if (this.roomStatus !== 'QUESTION') return;
    this.roomStatus = 'TIMES_UP';
    clearInterval(this.questionTimer);
    sounds.stopTensionMusic();
    sounds.playFanfare();

    const q = this.activeQuestions[this.currentQIndex];
    if (!q) return;

    const isVerseOrder = this.activeModule === 'VERSE_ORDER' || q.questionType === 'VERSE_ORDER';

    // Evaluar todas las respuestas de la pregunta en conjunto por acierto y velocidad real
    const correctMatcher = isVerseOrder
      ? (entry) => isVerseOrderCorrect(entry.orderedIndices, q.shuffledChunks, q.chunks)
      : q.correctAnswer;

    const { resultsByPlayer, fastestCorrect } = evaluateQuestionAnswers(
      this.receivedAnswers,
      correctMatcher,
      this.timeLimit
    );
    this.lastQuestionResults = resultsByPlayer;

    Object.entries(this.players).forEach(([id, p]) => {
      const res = resultsByPlayer[id];
      if (res && res.isCorrect) {
        p.score = (p.score || 0) + res.pointsEarned;
        p.streak = (p.streak || 0) + 1;
        p.correctCount = (p.correctCount || 0) + 1;
        p.totalCorrectTime = Number(((p.totalCorrectTime || 0) + res.responseTime).toFixed(2));
        p.lastPointsEarned = res.pointsEarned;
        p.lastResponseTime = res.responseTime;
        p.lastSpeedRank = res.speedRank;
      } else {
        p.streak = 0;
        p.incorrectCount = (p.incorrectCount || 0) + 1;
        p.lastPointsEarned = 0;
        p.lastResponseTime = res ? res.responseTime : null;
        p.lastSpeedRank = null;
      }
      p.matchId = this.matchId || p.matchId;
      p.statsVersion = (p.statsVersion || 0) + 1;
      roomSync.registerPlayer(this.roomPin, id, p);
    });

    const fastestSummary = fastestCorrect.map(r => {
      const p = this.players[r.playerId] || {};
      return {
        id: r.playerId,
        name: p.name || 'Jugador',
        avatar: p.avatar || '🐑',
        team: p.team || 'T1',
        responseTime: r.responseTime,
        timeScore: r.timeScore,
        speedBonus: r.speedBonus,
        pointsEarned: r.pointsEarned,
        speedRank: r.speedRank
      };
    });
    this.lastFastestCorrect = fastestSummary;

    const roundResults = {};
    Object.keys(this.players).forEach(id => {
      const res = resultsByPlayer[id];
      if (res) {
        roundResults[id] = {
          answered: true,
          isCorrect: res.isCorrect,
          pointsEarned: res.pointsEarned,
          timeScore: res.timeScore,
          speedBonus: res.speedBonus,
          responseTime: res.responseTime,
          speedRank: res.speedRank
        };
      } else {
        roundResults[id] = {
          answered: false,
          isCorrect: false,
          pointsEarned: 0,
          timeScore: 0,
          speedBonus: 0,
          responseTime: null,
          speedRank: null
        };
      }
    });

    if (isVerseOrder) {
      const verseRefBadge = document.getElementById('game-verse-ref-badge');
      if (verseRefBadge) {
        verseRefBadge.classList.remove('hidden');
        verseRefBadge.innerText = `📖 ${q.verse}`;
        verseRefBadge.className = 'mt-3 inline-flex items-center gap-2 bg-emerald-500/25 border-2 border-emerald-400 text-emerald-100 px-4 py-1.5 rounded-2xl text-sm md:text-lg font-black tracking-wide shadow-lg';
      }
      this.renderHostVerseBoard(q.chunks || [], true);
    } else {
      for (let i = 0; i < q.options.length; i++) {
        const optCard = document.getElementById(`host-opt-${i}`);
        if (optCard) {
          if (i === q.correctAnswer) {
            optCard.className = 'btn-3d p-4 sm:p-5 rounded-2xl flex items-center gap-4 text-left bg-emerald-600 border-4 border-white shadow-2xl ring-4 ring-emerald-400 scale-[1.02]';
          } else {
            optCard.className = 'p-4 sm:p-5 rounded-2xl flex items-center gap-4 text-left bg-slate-800/40 border border-slate-700/40 opacity-40 grayscale';
          }
        }
      }
    }

    const explBox = document.getElementById('host-explanation-box');
    const explIcon = document.getElementById('host-explanation-icon');
    const explVerse = document.getElementById('host-explanation-verse');
    const explText = document.getElementById('host-explanation-text');
    if (explBox && explVerse && explText) {
      const isVzla = this.activeModule === 'VENEZUELA' || q.module === 'VENEZUELA';
      const isChile = this.activeModule === 'CHILE' || q.module === 'CHILE';
      if (explIcon) explIcon.innerText = isVerseOrder ? '🧩' : (isVzla ? '🇻🇪' : (isChile ? '🇨🇱' : '📖'));
      explVerse.innerText = q.verse || (isVzla ? 'Dato Venezolano' : (isChile ? 'Dato Chileno' : 'Cita Bíblica'));
      explText.innerText = isVerseOrder
        ? `"${q.fullText}" — ${q.explanation || 'Versículo bíblico Reina-Valera 1960.'}`
        : (q.explanation || (isVzla ? 'Dato cultural de Venezuela.' : (isChile ? 'Dato cultural de Chile.' : 'Respuesta verificada en las Escrituras.')));
      explBox.classList.remove('hidden');
    }

    this.renderHostFastestSummary(fastestSummary);

    const controls = document.getElementById('host-game-controls');
    if (controls) controls.classList.remove('hidden');

    const currentRound = Math.floor(this.currentQIndex / this.questionsPerRound) + 1;
    const questionInRound = (this.currentQIndex % this.questionsPerRound) + 1;
    const isLastQuestionOfRound = (questionInRound === this.questionsPerRound) || (this.currentQIndex + 1 >= this.activeQuestions.length);
    const isLastQuestionOfGame = (this.currentQIndex + 1 >= this.activeQuestions.length);

    const nextBtn = document.getElementById('btn-direct-next-q');
    if (nextBtn) {
      if (isLastQuestionOfGame) {
        nextBtn.innerHTML = '<span>🏆 Ver Gran Podio Final (Fin del Juego)</span>';
      } else if (isLastQuestionOfRound) {
        nextBtn.innerHTML = `<span>🏁 Fin de Ronda ${currentRound} (Ver Posiciones)</span> <span>➡️</span>`;
      } else {
        const nextLabel = isVerseOrder ? 'Siguiente Versículo' : 'Siguiente Pregunta';
        nextBtn.innerHTML = `<span>${nextLabel} (${questionInRound + 1}/${this.questionsPerRound})</span> <span>➡️</span>`;
      }
    }

    const sorted = this.getSortedLeaderboard();

    roomSync.createOrUpdateRoom(this.roomPin, {
      status: 'TIMES_UP',
      questionType: isVerseOrder ? 'VERSE_ORDER' : 'TRIVIA',
      currentQuestionIndex: this.currentQIndex,
      questionToken: this.currentQuestionToken,
      correctAnswer: isVerseOrder ? null : q.correctAnswer,
      correctVerseText: isVerseOrder ? q.fullText : null,
      correctVerseChunks: isVerseOrder ? q.chunks : null,
      verse: q.verse,
      explanation: q.explanation,
      leaderboard: sorted,
      roundResults,
      fastestCorrect: fastestSummary.slice(0, 3),
      currentRound,
      totalRounds: this.totalRounds,
      questionInRound,
      questionsPerRound: this.questionsPerRound,
      isLastQuestionOfRound,
      isLastQuestionOfGame
    });

    if (this.leaderboardMode === 'EVERY_ROUND' && !isLastQuestionOfGame) {
      setTimeout(() => {
        if (this.roomStatus === 'TIMES_UP') {
          this.showLeaderboard();
        }
      }, 3500);
    }
  }

  showLeaderboard() {
    sounds.playClick();
    this.roomStatus = 'LEADERBOARD';
    this.switchView('view-host-leaderboard');

    const currentRound = Math.floor(this.currentQIndex / this.questionsPerRound) + 1;
    const questionInRound = (this.currentQIndex % this.questionsPerRound) + 1;
    const isLastQuestionOfRound = (questionInRound === this.questionsPerRound) || (this.currentQIndex + 1 >= this.activeQuestions.length);
    const isLastQuestionOfGame = (this.currentQIndex + 1 >= this.activeQuestions.length);

    const titleEl = document.getElementById('leaderboard-title');
    const subtitleEl = document.getElementById('leaderboard-subtitle');
    const nextBtn = document.getElementById('btn-next-question');
    const stopLabels = this.stopGames ? this.stopGames.getLeaderboardLabels() : null;
    const partyALabels = this.partyA ? this.partyA.getLeaderboardLabels() : null;
    const partyBLabels = this.partyB ? this.partyB.getLeaderboardLabels() : null;

    if (partyALabels || partyBLabels) {
      const lbl = partyALabels || partyBLabels;
      if (titleEl) titleEl.innerHTML = lbl.title;
      if (subtitleEl) subtitleEl.innerText = lbl.subtitle;
      if (nextBtn) nextBtn.innerHTML = lbl.nextBtn;
    } else if (this.activeModule === 'MEZCLA') {
      if (titleEl) titleEl.innerHTML = '<span>🎨</span> TABLA DE POSICIONES ¡MEZCLA!';
      if (subtitleEl) subtitleEl.innerText = 'Puntajes totales acumulados sobre la mesa';
      if (nextBtn) nextBtn.innerHTML = '<span>🏆 Ver Gran Podio Final</span> <span>👑</span>';
    } else if (stopLabels) {
      if (titleEl) titleEl.innerHTML = stopLabels.title;
      if (subtitleEl) subtitleEl.innerText = stopLabels.subtitle;
      if (nextBtn) nextBtn.innerHTML = stopLabels.nextBtn;
    } else {
      if (titleEl && subtitleEl) {
        const isVerseMod = this.activeModule === 'VERSE_ORDER';
        if (isLastQuestionOfGame) {
          const modQuestionsLabel = this.selectedDifficulty === 'CUSTOM'
            ? 'preguntas personalizadas'
            : (this.activeModule === 'VENEZUELA'
              ? 'preguntas de Venezuela'
              : (this.activeModule === 'CHILE'
                ? 'preguntas de Chile'
                : (isVerseMod ? 'versículos bíblicos ordenados' : 'preguntas bíblicas')));
          titleEl.innerHTML = `<span>🏆</span> TABLA FINAL (Completadas ${this.totalRounds} Rondas)`;
          subtitleEl.innerText = `¡Se han jugado todas las ${this.totalRounds} rondas seleccionadas (${this.activeQuestions.length} ${modQuestionsLabel} en total)!`;
        } else if (isLastQuestionOfRound) {
          titleEl.innerHTML = `<span>🏁</span> ¡FIN DE LA RONDA ${currentRound} DE ${this.totalRounds}!`;
          subtitleEl.innerText = `¡Puntajes acumulados hasta la Ronda ${currentRound}! Todos los puntos se conservan para la Ronda ${currentRound + 1}.`;
        } else {
          titleEl.innerHTML = `<span>🏆</span> TABLA DE POSICIONES (Ronda ${currentRound} de ${this.totalRounds})`;
          subtitleEl.innerText = `Puntajes acumulados tras ${isVerseMod ? 'el versículo' : 'la pregunta'} ${questionInRound} de ${this.questionsPerRound}`;
        }
      }

      if (nextBtn) {
        const isVerseMod = this.activeModule === 'VERSE_ORDER';
        if (isLastQuestionOfGame) {
          nextBtn.innerHTML = '<span>🏆 Ver Gran Podio Final</span> <span>👑</span>';
        } else if (isLastQuestionOfRound) {
          nextBtn.innerHTML = `<span>▶️ Iniciar Ronda ${currentRound + 1} de ${this.totalRounds} (${this.questionsPerRound} ${isVerseMod ? 'versículos' : 'preguntas'})</span> <span>🚀</span>`;
        } else {
          nextBtn.innerHTML = `<span>${isVerseMod ? 'Siguiente Versículo' : 'Siguiente Pregunta'}</span> <span>➡️</span>`;
        }
      }
    }

    const teamBanner = document.getElementById('leaderboard-teams-banner');
    const teamsListEl = document.getElementById('leaderboard-teams-list');

    // Calcular estadísticas para cada equipo configurado
    const teamStats = this.teams.map(team => {
      let score = 0;
      let correct = 0;
      let members = 0;
      Object.values(this.players).forEach(p => {
        if (p.team === team.id) {
          score += p.score || 0;
          correct += p.correctCount || 0;
          members++;
        }
      });
      return {
        ...team,
        score,
        correct,
        members
      };
    }).sort((a, b) => b.score - a.score);

    if (this.gameMode === 'TEAMS') {
      if (teamBanner) teamBanner.classList.remove('hidden');
      if (teamsListEl) {
        const maxScore = Math.max(1, ...teamStats.map(t => t.score));
        teamsListEl.innerHTML = teamStats.map((team, idx) => {
          const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `${idx + 1}°`;
          const pct = Math.max(8, Math.round((team.score / maxScore) * 100));
          return `
            <div class="bg-slate-950/70 border ${team.border || 'border-slate-800'} rounded-2xl p-3.5 shadow-md">
              <div class="flex items-center justify-between mb-2">
                <div class="flex items-center gap-2">
                  <span class="font-extrabold text-base w-7 text-center text-amber-400">${medal}</span>
                  <span class="text-xl">${team.icon}</span>
                  <span class="font-bold text-sm text-white">${this.escapeHtml(team.name)}</span>
                  <span class="text-[10px] text-slate-400">(${team.members} jug)</span>
                </div>
                <div class="flex items-center gap-3">
                  <span class="text-xs text-emerald-400 font-semibold">✅ ${team.correct} aciertos</span>
                  <span class="font-black text-lg text-cyan-400">${team.score.toLocaleString()} <span class="text-xs text-slate-400">pts</span></span>
                </div>
              </div>
              <div class="w-full bg-slate-800 h-3 rounded-full overflow-hidden flex">
                <div class="${team.barBg || 'bg-cyan-500'} h-full transition-all duration-700 rounded-full" style="width: ${pct}%;"></div>
              </div>
            </div>
          `;
        }).join('');
      }
    } else {
      if (teamBanner) teamBanner.classList.add('hidden');
    }

    const sorted = this.getSortedLeaderboard();

    const lbList = document.getElementById('leaderboard-players-list');
    if (lbList) {
      lbList.innerHTML = sorted.map((p, idx) => {
        const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `${idx + 1}°`;
        const streakBadge = (p.streak && p.streak >= 2) ? `<span class="text-xs bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full font-bold">🔥 Racha ${p.streak}</span>` : '';
        const tObj = this.getTeamById(p.team);
        const teamBadge = this.gameMode === 'TEAMS' && tObj ? `<span class="text-xs ${tObj.text || 'text-cyan-300'} bg-slate-800 px-2 py-0.5 rounded-lg border border-slate-700">${tObj.icon} ${this.escapeHtml(tObj.name)}</span>` : '';
        const accuracyStats = `<span class="text-[11px] text-slate-400">✅ ${p.correctCount || 0} | ❌ ${p.incorrectCount || 0}</span>`;
        const avgTimeBadge = p.avgResponseTime !== null ? `<span class="text-[11px] text-cyan-300/90 font-semibold">⏱️ ${formatResponseTime(p.avgResponseTime)} prom.</span>` : '';
        const lastGainBadge = (p.lastPointsEarned > 0 && p.lastResponseTime !== null)
          ? `<span class="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full font-bold">+${p.lastPointsEarned.toLocaleString()} (${formatResponseTime(p.lastResponseTime)})</span>`
          : '';
        const safeId = p.id.replace(/'/g, "\\'");

        return `
          <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between shadow-lg gap-2">
            <div class="flex items-center gap-3 min-w-0">
              <span class="font-black text-xl w-8 text-center text-amber-400 shrink-0">${medal}</span>
              <span class="text-2xl shrink-0">${p.avatar}</span>
              <div class="min-w-0">
                <div class="font-bold text-white flex items-center gap-2 flex-wrap">
                  <span class="truncate">${this.escapeHtml(p.name)}</span> ${teamBadge}
                </div>
                <div class="flex items-center gap-2 mt-0.5 flex-wrap">
                  ${streakBadge}
                  ${accuracyStats}
                  ${avgTimeBadge}
                  ${lastGainBadge}
                </div>
              </div>
            </div>
            <div class="flex items-center gap-3 shrink-0">
              <div class="font-extrabold text-xl text-cyan-400">
                ${(p.score || 0).toLocaleString()} <span class="text-xs text-slate-400">pts</span>
              </div>
              <button type="button" onclick="app.kickPlayer('${safeId}')" class="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-400 hover:text-white text-xs transition" title="Sacar de la sala">
                🚫
              </button>
            </div>
          </div>
        `;
      }).join('') || '<div class="text-center text-slate-400 py-6">Sin puntajes aún</div>';
    }

    roomSync.createOrUpdateRoom(this.roomPin, {
      status: 'LEADERBOARD',
      leaderboard: sorted,
      teamStats
    });
  }

  nextQuestionOrPodium() {
    if (PARTY_A_MODULES.includes(this.activeModule)) {
      this.partyA.nextRoundOrPodium();
      return;
    }
    if (PARTY_B_MODULES.includes(this.activeModule)) {
      this.partyB.nextRoundOrPodium();
      return;
    }
    if (this.activeModule === 'MEZCLA') {
      this.showFinalPodium();
      return;
    }
    if (this.activeModule === 'STOP' || this.activeModule === 'WORD_BLITZ') {
      this.stopGames.nextRoundOrPodium();
      return;
    }

    sounds.playClick();
    const currentRound = Math.floor(this.currentQIndex / this.questionsPerRound) + 1;
    const questionInRound = (this.currentQIndex % this.questionsPerRound) + 1;
    const isLastQuestionOfRound = (questionInRound === this.questionsPerRound) || (this.currentQIndex + 1 >= this.activeQuestions.length);
    const isLastQuestionOfGame = (this.currentQIndex + 1 >= this.activeQuestions.length);

    if (isLastQuestionOfGame) {
      this.showFinalPodium();
      return;
    }

    // Si estamos en la vista de juego y acaba de terminar la última pregunta de la ronda,
    // mostrar el resumen intermedio de posiciones de equipos
    if (this.currentView === 'view-host-game' && isLastQuestionOfRound) {
      this.showLeaderboard();
      return;
    }

    // Si ya estamos en el resumen o es una pregunta intermedia, avanzar a la siguiente pregunta
    if (this.currentQIndex + 1 < this.activeQuestions.length) {
      this.startQuestion(this.currentQIndex + 1);
    } else {
      this.showFinalPodium();
    }
  }

  showFinalPodium() {
    sounds.playFanfare();
    this.roomStatus = 'PODIUM';
    this.switchView('view-host-podium');

    const mainTitle = document.getElementById('podium-main-title');
    if (mainTitle) {
      const pMeta = PARTY_MODULE_META[this.activeModule];
      mainTitle.innerText = pMeta
        ? `¡CAMPEONES DE ${pMeta.name.toUpperCase()}! ${pMeta.icon}🎉`
        : (this.activeModule === 'MEZCLA'
          ? '¡CAMPEONES DE ¡MEZCLA!! 🎨⚡🎉'
          : (this.activeModule === 'STOP'
            ? `¡CAMPEONES DE ¡STOP! TRAS ${this.totalRounds} LETRAS! 🛑🎉`
            : (this.activeModule === 'WORD_BLITZ'
              ? `¡MENTES MÁS RÁPIDAS EN BASTA RELÁMPAGO! ⚡🎉`
              : (this.activeModule === 'VENEZUELA'
                ? `¡VICTORIA CRIOLLA TRAS ${this.totalRounds} RONDAS! 🇻🇪🎉`
                : (this.activeModule === 'CHILE'
                  ? `¡VICTORIA CHILENA TRAS ${this.totalRounds} RONDAS! 🇨🇱🎉`
                  : (this.activeModule === 'VERSE_ORDER'
                    ? `¡MAESTROS DE LA PALABRA TRAS ${this.totalRounds} RONDAS! 🧩🎉`
                    : `¡VICTORIA TRAS ${this.totalRounds} RONDAS! 🎉`))))));
    }

    if (window.confetti) {
      window.confetti({ particleCount: 160, spread: 90, origin: { y: 0.6 } });
      setTimeout(() => {
        window.confetti({ particleCount: 110, angle: 60, spread: 55, origin: { x: 0 } });
        window.confetti({ particleCount: 110, angle: 120, spread: 55, origin: { x: 1 } });
      }, 700);
    }

    const teamStats = this.teams.map(team => {
      let score = 0;
      let correct = 0;
      let members = 0;
      Object.values(this.players).forEach(p => {
        if (p.team === team.id) {
          score += p.score || 0;
          correct += p.correctCount || 0;
          members++;
        }
      });
      return {
        ...team,
        score,
        correct,
        members
      };
    }).sort((a, b) => b.score - a.score);

    let winningTeam = teamStats[0]?.id || 'T1';
    const isTie = teamStats.length > 1 && teamStats[0].score === teamStats[1].score && teamStats[0].score > 0;

    const winText = document.getElementById('podium-winning-team-text');
    if (this.gameMode === 'TEAMS') {
      if (winText) {
        if (isTie) {
          winText.innerText = `¡EMPATE HISTÓRICO ENTRE ${teamStats[0].icon} ${teamStats[0].name} y ${teamStats[1].icon} ${teamStats[1].name} (${teamStats[0].score.toLocaleString()} pts)!`;
          winText.className = 'text-amber-300 font-black text-xl md:text-2xl mb-6';
        } else {
          winText.innerText = `¡El Equipo Campeón es: ${teamStats[0].icon} ${teamStats[0].name.toUpperCase()} (${teamStats[0].score.toLocaleString()} pts)!`;
          winText.className = 'text-amber-300 font-black text-xl md:text-2xl mb-6';
        }
      }

      // Mostrar resumen de todos los equipos en el podio
      const teamsSummaryEl = document.getElementById('podium-teams-summary');
      if (teamsSummaryEl) {
        teamsSummaryEl.innerHTML = `
          <h4 class="text-xs uppercase tracking-widest text-slate-400 font-bold mb-2">Clasificación Final por Equipos:</h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left">
            ${teamStats.map((team, idx) => `
              <div class="bg-slate-900/90 border ${team.border || 'border-slate-800'} rounded-xl p-3 flex items-center justify-between text-xs">
                <div class="flex items-center gap-2">
                  <span class="font-bold text-amber-400 w-5">${idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `${idx + 1}°`}</span>
                  <span class="text-base">${team.icon}</span>
                  <span class="font-bold text-white truncate max-w-[90px]">${team.name}</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-emerald-400 font-semibold">✅ ${team.correct}</span>
                  <span class="font-bold text-cyan-300">${team.score.toLocaleString()} pts</span>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      }
    } else {
      if (winText) {
        const pMeta = PARTY_MODULE_META[this.activeModule];
        winText.innerText = pMeta
          ? `¡Increíble partida de ${pMeta.name} con todo el grupo! ${pMeta.icon}🏆`
          : (this.activeModule === 'MEZCLA'
            ? '¡Qué reflejos increíbles sobre la mesa en ¡MEZCLA!! 🎨🏆'
            : (this.activeModule === 'STOP'
              ? '¡Felicitaciones a los reyes de las palabras en ¡STOP!! 🛑🏆'
              : (this.activeModule === 'WORD_BLITZ'
                ? '¡Qué rapidez y creatividad en ¡Basta Relámpago!! ⚡🏆'
                : (this.activeModule === 'VENEZUELA'
                  ? '¡Felicitaciones a los más criollos y conocedores de Venezuela! 🇻🇪'
                  : (this.activeModule === 'CHILE'
                    ? '¡Felicitaciones a los más chilenos y conocedores de Chile! 🇨🇱'
                    : '¡Felicitaciones a los más sabios de las Escrituras!')))));
      }
    }

    const sorted = this.getSortedLeaderboard();

    const p1 = sorted[0] || { name: '---', score: 0, avatar: '👑', correctCount: 0, incorrectCount: 0 };
    document.getElementById('podium-1st-name').innerText = `${p1.avatar} ${p1.name}`;
    document.getElementById('podium-1st-score').innerText = `${p1.score || 0} pts`;
    const s1 = document.getElementById('podium-1st-stats');
    if (s1) s1.innerText = `✅ ${p1.correctCount || 0} | ❌ ${p1.incorrectCount || 0}`;

    const p2 = sorted[1] || { name: '---', score: 0, avatar: '🥈', correctCount: 0, incorrectCount: 0 };
    document.getElementById('podium-2nd-name').innerText = `${p2.avatar} ${p2.name}`;
    document.getElementById('podium-2nd-score').innerText = `${p2.score || 0} pts`;
    const s2 = document.getElementById('podium-2nd-stats');
    if (s2) s2.innerText = `✅ ${p2.correctCount || 0} | ❌ ${p2.incorrectCount || 0}`;

    const p3 = sorted[2] || { name: '---', score: 0, avatar: '🥉', correctCount: 0, incorrectCount: 0 };
    document.getElementById('podium-3rd-name').innerText = `${p3.avatar} ${p3.name}`;
    document.getElementById('podium-3rd-score').innerText = `${p3.score || 0} pts`;
    const s3 = document.getElementById('podium-3rd-stats');
    if (s3) s3.innerText = `✅ ${p3.correctCount || 0} | ❌ ${p3.incorrectCount || 0}`;

    // Limpiar sesión local del jugador para que no arrastre puntos a futuras partidas
    try {
      localStorage.removeItem('ws_player_session');
    } catch (e) {}

    roomSync.createOrUpdateRoom(this.roomPin, {
      status: 'PODIUM',
      module: this.activeModule,
      podium: sorted.slice(0, 3),
      leaderboard: sorted,
      winningTeam,
      teamStats
    });
  }

  // ==============================================================
  // MODALIDAD: VOTACIÓN / PREMIOS GRUPALES CON MÚLTIPLES PREGUNTAS
  // ==============================================================

  renderPollQueueList() {
    const listEl = document.getElementById('poll-queue-list');
    const countEl = document.getElementById('poll-queue-count');
    const launchBtnText = document.getElementById('btn-launch-poll-text');
    if (countEl) countEl.innerText = this.pollQueue.length;
    if (launchBtnText) {
      launchBtnText.innerText = this.pollQueue.length > 1
        ? `¡LANZAR SESIÓN DE VOTACIÓN (${this.pollQueue.length} PREGUNTAS)!`
        : '¡LANZAR VOTACIÓN EN LA SALA!';
    }
    if (!listEl) return;

    if (this.pollQueue.length === 0) {
      listEl.innerHTML = '<span class="text-slate-400 italic text-[11px]">No hay preguntas en la lista. Agrega una arriba.</span>';
      return;
    }

    listEl.innerHTML = this.pollQueue.map((q, idx) => `
      <div class="bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-2 flex items-center justify-between text-xs text-white">
        <span class="truncate pr-2"><strong class="text-amber-400">#${idx + 1}.</strong> ${q}</span>
        <button onclick="app.removePollFromQueue(${idx})" class="text-slate-400 hover:text-red-400 font-bold px-1.5 py-0.5" title="Eliminar">✕</button>
      </div>
    `).join('');
  }

  addPresetToPollQueue() {
    const sel = document.getElementById('poll-preset-select');
    if (!sel || !sel.value) return;
    this.pollQueue.push(sel.value);
    sounds.playClick();
    this.renderPollQueueList();
  }

  addCustomToPollQueue() {
    const input = document.getElementById('poll-custom-question-input');
    const val = input?.value.trim();
    if (!val) {
      alert('Por favor escribe tu pregunta personalizada.');
      return;
    }
    this.pollQueue.push(val);
    input.value = '';
    sounds.playClick();
    this.renderPollQueueList();
  }

  removePollFromQueue(idx) {
    sounds.playClick();
    this.pollQueue.splice(idx, 1);
    this.renderPollQueueList();
  }

  clearPollQueue() {
    sounds.playClick();
    this.pollQueue = [];
    this.renderPollQueueList();
  }

  openLaunchPollModal() {
    sounds.playClick();
    document.getElementById('modal-launch-poll')?.classList.remove('hidden');
    const bibleDefault = '¿Quién es el compañero más espiritual del grupo?';
    const vzlaDefault = '🇻🇪 ¿Quién es el más criollo / venezolano de todo el grupo?';
    const chileDefault = '🇨🇱 ¿Quién es el más chileno / dieciochero de todo el grupo?';
    const defaultSet = new Set([bibleDefault, vzlaDefault, chileDefault]);
    const isDefaultQueue = this.pollQueue.length === 0 || (this.pollQueue.length === 1 && defaultSet.has(this.pollQueue[0]));
    if (isDefaultQueue) {
      if (this.activeModule === 'VENEZUELA') this.pollQueue = [vzlaDefault];
      else if (this.activeModule === 'CHILE') this.pollQueue = [chileDefault];
      else this.pollQueue = [bibleDefault];
    }
    this.renderPollQueueList();
  }

  closeLaunchPollModal() {
    sounds.playClick();
    document.getElementById('modal-launch-poll')?.classList.add('hidden');
  }

  handleCandidateModeChange(mode) {
    const customBox = document.getElementById('poll-custom-candidates-box');
    if (mode === 'CUSTOM_LIST') {
      customBox?.classList.remove('hidden');
    } else {
      customBox?.classList.add('hidden');
    }
  }

  launchPollFromModal() {
    const customVal = document.getElementById('poll-custom-question-input')?.value.trim();
    if (customVal && this.pollQueue.length === 0) {
      this.pollQueue.push(customVal);
    }

    if (this.pollQueue.length === 0) {
      alert('Por favor agrega al menos una pregunta a la lista de votación.');
      return;
    }

    const candidateMode = document.querySelector('input[name="poll-candidates-mode"]:checked')?.value || 'ALL_PLAYERS';
    let candidates = [];

    if (candidateMode === 'ALL_PLAYERS') {
      const playerIds = Object.keys(this.players);
      if (playerIds.length === 0) {
        candidates = [
          { id: 'c1', name: 'Hermano Juan', avatar: '🐑', team: 'A' },
          { id: 'c2', name: 'Hermana María', avatar: '👑', team: 'B' },
          { id: 'c3', name: 'Hermano Pedro', avatar: '🦁', team: 'A' },
          { id: 'c4', name: 'Hermana Sara', avatar: '🕊️', team: 'B' }
        ];
      } else {
        candidates = playerIds.map(id => ({
          id,
          name: this.players[id].name,
          avatar: this.players[id].avatar,
          team: this.players[id].team
        }));
      }
    } else {
      const customRaw = document.getElementById('poll-custom-candidates-input')?.value.trim();
      if (!customRaw) {
        alert('Por favor escribe al menos 2 candidatos separados por comas.');
        return;
      }
      const names = customRaw.split(',').map(s => s.trim()).filter(Boolean);
      if (names.length < 2) {
        alert('Por favor escribe al menos 2 candidatos.');
        return;
      }
      const defaultAvatars = ['🐑', '👑', '🦁', '🕊️', '🔥', '🛡️', '🐟', '⛵'];
      candidates = names.map((name, idx) => ({
        id: `custom_${idx}_` + Math.random().toString(36).substring(2, 6),
        name,
        avatar: defaultAvatars[idx % defaultAvatars.length],
        team: 'A'
      }));
    }

    this.pollCandidates = candidates;
    this.pollTimeLimit = parseInt(document.getElementById('poll-time-limit')?.value || '30');
    this.pollBonusPoints = parseInt(document.getElementById('poll-bonus-points')?.value || '0');

    this.currentPollIndex = 0;
    this.closeLaunchPollModal();
    this.startVotingRound(this.pollQueue[0], candidates, this.pollTimeLimit, this.pollBonusPoints);
  }

  startVotingRound(questionText, candidates, timeLimit, bonusPoints) {
    sounds.playFanfare();
    this.previousStateBeforeVoting = (this.roomStatus === 'VOTING' || this.roomStatus === 'VOTING_RESULTS')
      ? this.previousStateBeforeVoting
      : this.roomStatus;

    this.roomStatus = 'VOTING';
    this.currentPollQuestion = questionText;
    this.pollCandidates = candidates;
    this.pollBonusPoints = bonusPoints;
    this.receivedVotes = {};
    this.votingTimeLeft = timeLimit;

    // Cambiar vista del Host
    this.switchView('view-host-voting');

    const counterEl = document.getElementById('voting-q-counter');
    if (counterEl) {
      counterEl.innerText = `Pregunta ${this.currentPollIndex + 1} de ${this.pollQueue.length}`;
    }

    document.getElementById('voting-q-text').innerText = questionText;
    document.getElementById('voting-votes-count').innerText = '0';
    document.getElementById('voting-total-count').innerText = Object.keys(this.players).length;
    document.getElementById('voting-timer-circle').innerText = this.votingTimeLeft;
    document.getElementById('voting-status-desc').innerText = 'Esperando que todos los participantes elijan en su celular...';

    // Ocultar card de ganador previo y botones
    document.getElementById('voting-winner-card').classList.add('hidden');
    document.getElementById('btn-voting-reveal').classList.remove('hidden');
    document.getElementById('btn-voting-next-q').classList.add('hidden');
    document.getElementById('btn-voting-continue').classList.add('hidden');

    this.renderHostVotingCandidates();

    // Actualizar en Firestore para sincronizar celulares
    roomSync.createOrUpdateRoom(this.roomPin, {
      status: 'VOTING',
      pollQuestion: questionText,
      pollIndex: this.currentPollIndex,
      pollTotal: this.pollQueue.length,
      candidates,
      timeLimit,
      bonusPoints,
      pollStartTime: Date.now()
    });

    sounds.startTensionMusic();
    this.runVotingTimer(timeLimit);
  }

  nextVotingQuestion() {
    sounds.playClick();
    this.currentPollIndex++;
    if (this.currentPollIndex < this.pollQueue.length) {
      const nextQ = this.pollQueue[this.currentPollIndex];
      this.startVotingRound(nextQ, this.pollCandidates, this.pollTimeLimit, this.pollBonusPoints);
    } else {
      this.returnToGameAfterVoting();
    }
  }

  renderHostVotingCandidates() {
    const grid = document.getElementById('voting-candidates-grid');
    if (!grid) return;

    const voteCounts = {};
    this.pollCandidates.forEach(c => voteCounts[c.id] = 0);
    Object.values(this.receivedVotes).forEach(candId => {
      if (voteCounts[candId] !== undefined) voteCounts[candId]++;
    });

    const totalVotes = Object.keys(this.receivedVotes).length;

    grid.innerHTML = this.pollCandidates.map(c => {
      const count = voteCounts[c.id] || 0;
      const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;

      return `
        <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between shadow-lg relative overflow-hidden" id="host-cand-card-${c.id}">
          <div class="flex items-center gap-3 mb-3">
            <span class="text-3xl">${c.avatar}</span>
            <div class="truncate">
              <div class="font-extrabold text-base text-white truncate">${c.name}</div>
              <div class="text-[11px] text-slate-400 font-semibold">${count} voto(s)</div>
            </div>
          </div>
          <div class="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div class="bg-gradient-to-r from-amber-500 to-yellow-400 h-full transition-all duration-300" style="width: ${pct}%;"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  runVotingTimer(limit) {
    if (this.votingTimer) clearInterval(this.votingTimer);

    const circle = document.getElementById('voting-timer-circle');

    this.votingTimer = setInterval(() => {
      this.votingTimeLeft--;
      if (circle) circle.innerText = this.votingTimeLeft;
      sounds.playTick();

      const totalPlayers = Object.keys(this.players).length;
      const totalVotes = Object.keys(this.receivedVotes).length;

      if (this.votingTimeLeft <= 0 || (totalPlayers > 0 && totalVotes >= totalPlayers)) {
        this.closeVotingAndReveal();
      }
    }, 1000);
  }

  handleHostVoteReceived(playerId, voteData) {
    if (!this.isHost || this.roomStatus !== 'VOTING') return;
    if (!voteData || !voteData.candidateId) return;

    this.receivedVotes[playerId] = voteData.candidateId;

    const countEl = document.getElementById('voting-votes-count');
    if (countEl) countEl.innerText = Object.keys(this.receivedVotes).length;

    this.renderHostVotingCandidates();

    const totalPlayers = Object.keys(this.players).length;
    const totalVotes = Object.keys(this.receivedVotes).length;
    if (totalPlayers > 0 && totalVotes >= totalPlayers) {
      console.log('⚡ ¡Todos han votado en la dinámica!');
      this.closeVotingAndReveal();
    }
  }

  closeVotingAndReveal() {
    clearInterval(this.votingTimer);
    sounds.stopTensionMusic();
    sounds.playFanfare();
    this.roomStatus = 'VOTING_RESULTS';

    if (window.confetti) {
      window.confetti({ particleCount: 130, spread: 80, origin: { y: 0.5 } });
    }

    const voteCounts = {};
    this.pollCandidates.forEach(c => voteCounts[c.id] = 0);
    Object.values(this.receivedVotes).forEach(candId => {
      if (voteCounts[candId] !== undefined) voteCounts[candId]++;
    });

    let maxVotes = -1;
    let winner = this.pollCandidates[0];

    this.pollCandidates.forEach(c => {
      const count = voteCounts[c.id] || 0;
      if (count > maxVotes) {
        maxVotes = count;
        winner = c;
      }
    });

    if (this.pollBonusPoints > 0 && this.players[winner.id]) {
      this.players[winner.id].score = (this.players[winner.id].score || 0) + this.pollBonusPoints;
      this.players[winner.id].statsVersion = (this.players[winner.id].statsVersion || 0) + 1;
      roomSync.registerPlayer(this.roomPin, winner.id, this.players[winner.id]);
    }

    const winnerCard = document.getElementById('voting-winner-card');
    const winnerName = document.getElementById('voting-winner-name');
    const winnerVotes = document.getElementById('voting-winner-votes');

    winnerName.innerText = `${winner.avatar} ${winner.name}`;
    winnerVotes.innerText = `¡Con ${maxVotes} votos a favor! ${this.pollBonusPoints > 0 ? `(+ ${this.pollBonusPoints} pts acumulados)` : ''}`;
    winnerCard.classList.remove('hidden');

    document.getElementById('voting-status-desc').innerText = '¡Votación finalizada con éxito!';
    document.getElementById('btn-voting-reveal').classList.add('hidden');

    const nextBtn = document.getElementById('btn-voting-next-q');
    const continueBtn = document.getElementById('btn-voting-continue');

    if (this.currentPollIndex + 1 < this.pollQueue.length) {
      if (nextBtn) {
        nextBtn.classList.remove('hidden');
        nextBtn.innerHTML = `<span>Siguiente Votación (${this.currentPollIndex + 2} de ${this.pollQueue.length})</span> <span>➡️</span>`;
      }
      if (continueBtn) continueBtn.classList.add('hidden');
    } else {
      if (nextBtn) nextBtn.classList.add('hidden');
      if (continueBtn) {
        continueBtn.classList.remove('hidden');
        continueBtn.innerHTML = '<span>➡️</span> Finalizar y Continuar Trivia';
      }
    }

    roomSync.createOrUpdateRoom(this.roomPin, {
      status: 'VOTING_RESULTS',
      winner,
      maxVotes,
      pollIndex: this.currentPollIndex,
      pollTotal: this.pollQueue.length,
      pollQuestion: this.currentPollQuestion
    });
  }

  returnToGameAfterVoting() {
    sounds.playClick();
    if (this.previousStateBeforeVoting === 'QUESTION') {
      this.startQuestion(this.currentQIndex);
    } else if (this.previousStateBeforeVoting === 'LEADERBOARD') {
      this.showLeaderboard();
    } else if (PARTY_A_MODULES.includes(this.activeModule) || PARTY_B_MODULES.includes(this.activeModule)) {
      this.switchView('view-host-party');
    } else if (this.activeModule === 'MEZCLA' && (this.previousStateBeforeVoting || '').startsWith('MEZCLA_')) {
      this.switchView('view-host-mezcla');
    } else if (this.activeModule === 'STOP' && (this.previousStateBeforeVoting || '').startsWith('STOP_')) {
      this.switchView('view-host-stop');
    } else if (this.activeModule === 'WORD_BLITZ' && (this.previousStateBeforeVoting || '').startsWith('BLITZ_')) {
      this.switchView('view-host-blitz');
    } else {
      this.switchView('view-host-lobby');
      roomSync.createOrUpdateRoom(this.roomPin, { status: 'LOBBY' });
    }
  }

  // ==============================================================
  // CUESTIONARIOS PERSONALES CON CLASIFICACIÓN PROPIA
  // ==============================================================

  loadCustomQuestionnaires() {
    try {
      const raw = localStorage.getItem('ws_custom_questionnaires');
      if (raw) {
        this.customQuestionnaires = JSON.parse(raw);
      } else {
        this.customQuestionnaires = [
          {
            id: 'quiz_jovenes_demo',
            title: 'Cuestionario Jóvenes Valientes',
            classification: 'Jóvenes',
            description: 'Preguntas preparadas especialmente para la juventud',
            createdAt: Date.now(),
            questions: [
              {
                id: 'cq_1',
                level: 'CUSTOM',
                category: 'Jóvenes',
                customCategory: 'Jóvenes',
                question: '¿Con qué arma venció el joven David a Goliat en el valle de Ela?',
                options: ['Una espada de bronce', 'Una honda y una piedra lisa', 'Un arco con flechas de fuego', 'Una lanza con punta de hierro'],
                correctAnswer: 1,
                verse: '1 Samuel 17:50',
                explanation: 'Así venció David al filisteo con honda y piedra en el nombre de Jehová de los ejércitos.'
              },
              {
                id: 'cq_2',
                level: 'CUSTOM',
                category: 'Jóvenes',
                customCategory: 'Jóvenes',
                question: '¿Qué joven profeta respondió a Dios en la noche: "Habla, porque tu siervo oye"?',
                options: ['Samuel', 'Jeremías', 'Daniel', 'Josías'],
                correctAnswer: 0,
                verse: '1 Samuel 3:10',
                explanation: 'Samuel escuchó el llamado de Dios en el santuario de Silo.'
              },
              {
                id: 'cq_3',
                level: 'CUSTOM',
                category: 'Jóvenes',
                customCategory: 'Jóvenes',
                question: '¿A qué joven apóstol le escribió Pablo: "Ninguno tenga en poco tu juventud, sino sé ejemplo"?',
                options: ['Tito', 'Timoteo', 'Lucas', 'Onésimo'],
                correctAnswer: 1,
                verse: '1 Timoteo 4:12',
                explanation: 'Pablo aconsejó a Timoteo a ser ejemplo en palabra, conducta, amor, fe y pureza.'
              }
            ]
          }
        ];
        this.saveCustomQuestionnaires();
      }

      if (this.customQuestionnaires.length > 0) {
        this.selectedCustomQuizId = this.customQuestionnaires[0].id;
      }
    } catch (e) {
      console.warn('Error cargando cuestionarios personales:', e);
      this.customQuestionnaires = [];
    }
  }

  saveCustomQuestionnaires() {
    try {
      localStorage.setItem('ws_custom_questionnaires', JSON.stringify(this.customQuestionnaires));
    } catch (e) {
      console.error('Error guardando cuestionarios personales:', e);
    }
  }

  openCustomQuizModal() {
    sounds.playClick();
    document.getElementById('modal-custom-quiz')?.classList.remove('hidden');
    this.switchCustomQuizTab('LIST');
    this.renderCustomQuizList();
  }

  closeCustomQuizModal() {
    sounds.playClick();
    document.getElementById('modal-custom-quiz')?.classList.add('hidden');
    this.populateCustomQuizSelect();
  }

  switchCustomQuizTab(tab) {
    sounds.playClick();
    ['LIST', 'CREATE', 'ADD_Q'].forEach(t => {
      const btn = document.getElementById(`cqtab-${t}`);
      const view = document.getElementById(`cq-view-${t === 'LIST' ? 'list' : t === 'CREATE' ? 'create' : 'add-q'}`);
      if (btn) {
        if (t === tab) {
          btn.className = 'px-3.5 py-1.5 rounded-xl bg-purple-600 text-white font-bold transition';
        } else {
          btn.className = 'px-3.5 py-1.5 rounded-xl bg-slate-800 text-slate-300 font-semibold hover:bg-slate-700 transition';
        }
      }
      if (view) {
        if (t === tab) view.classList.remove('hidden');
        else view.classList.add('hidden');
      }
    });

    if (tab === 'LIST') this.renderCustomQuizList();
  }

  renderCustomQuizList() {
    const container = document.getElementById('cq-list-container');
    if (!container) return;

    if (this.customQuestionnaires.length === 0) {
      container.innerHTML = `
        <div class="text-center py-10 bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6">
          <span class="text-4xl block mb-2">⭐</span>
          <h4 class="font-bold text-white text-base">Aún no has creado ningún cuestionario personal</h4>
          <p class="text-xs text-slate-400 mt-1 max-w-sm mx-auto">Crea cuestionarios temáticos con tu propia clasificación (ej. Jóvenes, Retiro, Campamento, etc.).</p>
          <button onclick="app.switchCustomQuizTab('CREATE')" class="btn-3d mt-4 px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl">
            ➕ Crear mi primer cuestionario
          </button>
        </div>
      `;
      return;
    }

    container.innerHTML = this.customQuestionnaires.map((quiz, idx) => `
      <div class="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-lg">
        <div class="flex-1">
          <div class="flex items-center gap-2 mb-1">
            <span class="bg-purple-900/80 text-purple-200 border border-purple-500/50 px-2.5 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-wider">
              ⭐ ${quiz.classification || 'Personal'}
            </span>
            <span class="text-xs text-slate-400 font-medium">${(quiz.questions || []).length} preguntas</span>
          </div>
          <h4 class="font-black text-white text-base">${quiz.title}</h4>
          ${quiz.description ? `<p class="text-xs text-slate-300 mt-0.5">${quiz.description}</p>` : ''}
        </div>
        <div class="flex items-center gap-2 w-full sm:w-auto justify-end shrink-0">
          <button onclick="app.editCustomQuiz('${quiz.id}')" class="btn-3d px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded-xl text-xs font-bold flex items-center gap-1" title="Ver y agregar preguntas">
            <span>✏️</span> Preguntas (${(quiz.questions || []).length})
          </button>
          <button onclick="app.selectCustomQuizForGame('${quiz.id}')" class="btn-3d px-3.5 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 text-white rounded-xl text-xs font-black glow-gold flex items-center gap-1" title="Jugar con este cuestionario">
            <span>▶️</span> Jugar
          </button>
          <button onclick="app.deleteCustomQuiz('${quiz.id}')" class="p-1.5 text-slate-400 hover:text-red-400 rounded-lg text-sm" title="Eliminar cuestionario">
            🗑️
          </button>
        </div>
      </div>
    `).join('');
  }

  saveNewCustomQuiz() {
    const title = document.getElementById('cq-input-title')?.value.trim();
    const classification = document.getElementById('cq-input-classification')?.value.trim();
    const desc = document.getElementById('cq-input-desc')?.value.trim();

    if (!title || !classification) {
      alert('Por favor escribe el título y tu clasificación personal.');
      return;
    }

    const newQuiz = {
      id: 'quiz_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
      title,
      classification,
      description: desc,
      createdAt: Date.now(),
      questions: []
    };

    this.customQuestionnaires.unshift(newQuiz);
    this.saveCustomQuestionnaires();
    this.populateCustomQuizSelect();

    document.getElementById('cq-input-title').value = '';
    document.getElementById('cq-input-classification').value = '';
    document.getElementById('cq-input-desc').value = '';

    this.editCustomQuiz(newQuiz.id);
  }

  editCustomQuiz(id) {
    const quiz = this.customQuestionnaires.find(q => q.id === id);
    if (!quiz) return;

    this.activeEditingQuizId = id;
    const addQTab = document.getElementById('cqtab-ADD_Q');
    if (addQTab) addQTab.classList.remove('hidden');

    document.getElementById('cq-active-title').innerText = quiz.title;
    document.getElementById('cq-active-classification').innerText = `⭐ Clasificación Propia: ${quiz.classification}`;

    this.switchCustomQuizTab('ADD_Q');
    this.renderActiveQuizQuestions();
  }

  saveQuestionToActiveQuiz() {
    const quiz = this.customQuestionnaires.find(q => q.id === this.activeEditingQuizId);
    if (!quiz) return;

    const qText = document.getElementById('cq-q-text')?.value.trim();
    const opt0 = document.getElementById('cq-opt-0')?.value.trim();
    const opt1 = document.getElementById('cq-opt-1')?.value.trim();
    const opt2 = document.getElementById('cq-opt-2')?.value.trim();
    const opt3 = document.getElementById('cq-opt-3')?.value.trim();
    const correctVal = document.querySelector('input[name="cq-correct-opt"]:checked')?.value || '0';
    const verse = document.getElementById('cq-q-verse')?.value.trim() || 'Cuestionario Personal';
    const explanation = document.getElementById('cq-q-explanation')?.value.trim() || 'Pregunta personalizada del anfitrión.';

    if (!qText || !opt0 || !opt1) {
      alert('Por favor escribe la pregunta y al menos dos opciones.');
      return;
    }

    const options = [opt0, opt1];
    if (opt2) options.push(opt2);
    if (opt3) options.push(opt3);

    const newQ = {
      id: `cq_${Date.now()}_` + Math.random().toString(36).substring(2, 6),
      level: 'CUSTOM',
      category: quiz.classification || 'Personal',
      customCategory: quiz.classification || 'Personal',
      type: options.length === 2 ? 'TRUE_FALSE' : 'MULTIPLE_CHOICE',
      question: qText,
      options,
      correctAnswer: Math.min(options.length - 1, parseInt(correctVal) || 0),
      verse,
      explanation
    };

    if (!quiz.questions) quiz.questions = [];
    quiz.questions.push(newQ);
    this.saveCustomQuestionnaires();

    document.getElementById('cq-q-text').value = '';
    document.getElementById('cq-opt-0').value = '';
    document.getElementById('cq-opt-1').value = '';
    document.getElementById('cq-opt-2').value = '';
    document.getElementById('cq-opt-3').value = '';
    document.getElementById('cq-q-verse').value = '';
    document.getElementById('cq-q-explanation').value = '';

    sounds.playCorrect();
    this.renderActiveQuizQuestions();
    this.populateCustomQuizSelect();
  }

  renderActiveQuizQuestions() {
    const list = document.getElementById('cq-active-questions-list');
    const quiz = this.customQuestionnaires.find(q => q.id === this.activeEditingQuizId);
    if (!list || !quiz) return;

    if (!quiz.questions || quiz.questions.length === 0) {
      list.innerHTML = '<span class="text-slate-400 italic text-[11px]">Aún no hay preguntas agregadas a este cuestionario.</span>';
      return;
    }

    list.innerHTML = quiz.questions.map((q, idx) => `
      <div class="bg-slate-800/90 border border-slate-700 rounded-xl p-3 text-xs space-y-1 relative">
        <div class="flex items-center justify-between">
          <span class="font-bold text-amber-300">#${idx + 1}. ${q.question}</span>
          <button onclick="app.deleteQuestionFromQuiz('${q.id}')" class="text-slate-400 hover:text-red-400 p-1 text-sm leading-none" title="Eliminar pregunta">✕</button>
        </div>
        <div class="grid grid-cols-2 gap-1 text-[11px] pt-1">
          ${q.options.map((opt, oIdx) => `
            <span class="${oIdx === q.correctAnswer ? 'text-emerald-300 font-bold' : 'text-slate-400'}">
              ${oIdx === q.correctAnswer ? '✓ ' : '• '}${opt}
            </span>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  deleteQuestionFromQuiz(qId) {
    const quiz = this.customQuestionnaires.find(q => q.id === this.activeEditingQuizId);
    if (!quiz) return;
    quiz.questions = quiz.questions.filter(q => q.id !== qId);
    this.saveCustomQuestionnaires();
    this.renderActiveQuizQuestions();
    this.populateCustomQuizSelect();
  }

  deleteCustomQuiz(id) {
    if (!confirm('¿Estás seguro de que deseas eliminar este cuestionario personal?')) return;
    this.customQuestionnaires = this.customQuestionnaires.filter(q => q.id !== id);
    this.saveCustomQuestionnaires();
    this.renderCustomQuizList();
    this.populateCustomQuizSelect();
  }

  populateCustomQuizSelect() {
    const select = document.getElementById('setup-custom-quiz-select');
    const info = document.getElementById('setup-custom-quiz-info');
    if (!select) return;

    if (this.customQuestionnaires.length === 0) {
      select.innerHTML = '<option value="">(No has creado cuestionarios aún)</option>';
      if (info) info.innerText = 'Crea uno con el botón "➕ Crear / Gestionar"';
      return;
    }

    select.innerHTML = this.customQuestionnaires.map(q => `
      <option value="${q.id}" ${q.id === this.selectedCustomQuizId ? 'selected' : ''}>
        ⭐ [${q.classification}] ${q.title} (${(q.questions || []).length} preguntas)
      </option>
    `).join('');

    const current = this.customQuestionnaires.find(q => q.id === this.selectedCustomQuizId) || this.customQuestionnaires[0];
    if (current && info) {
      this.selectedCustomQuizId = current.id;
      info.innerText = `Clasificación propia: "${current.classification}" • ${(current.questions || []).length} preguntas disponibles`;
    }
  }

  handleCustomQuizSelect(quizId) {
    this.selectedCustomQuizId = quizId;
    const current = this.customQuestionnaires.find(q => q.id === quizId);
    const info = document.getElementById('setup-custom-quiz-info');
    if (current && info) {
      info.innerText = `Clasificación propia: "${current.classification}" • ${(current.questions || []).length} preguntas disponibles`;
    }
  }

  selectCustomQuizForGame(quizId) {
    this.selectedCustomQuizId = quizId;
    this.closeCustomQuizModal();
    this.startHostSetup();
    this.selectDifficulty('CUSTOM');
    this.handleCustomQuizSelect(quizId);
  }

  // ==============================================================
  // FLUJO DEL JUGADOR (MÓVIL / SMARTPHONE)
  // ==============================================================

  startPlayerJoin() {
    sounds.playClick();
    this.isHost = false;
    this.myScore = 0;
    this.myStreak = 0;
    this.maxStreak = 0;
    this.switchView('view-player-join');
    this.renderPlayerTeamsList();
  }

  renderAvatarSelector() {
    const cont = document.getElementById('avatar-selector');
    if (!cont) return;
    cont.innerHTML = this.availableAvatars.map((av, idx) => `
      <button type="button" onclick="app.selectAvatar('${av}')" class="w-11 h-11 rounded-2xl text-2xl flex items-center justify-center transition border-2 ${this.myAvatar === av ? 'border-amber-300 bg-amber-400/35 scale-110 shadow-lg ring-2 ring-amber-300/60' : 'border-white/20 bg-white/15 hover:bg-white/25'}" id="av-opt-${idx}">
        ${av}
      </button>
    `).join('');
  }

  selectAvatar(av) {
    sounds.playClick();
    this.myAvatar = av;
    this.renderAvatarSelector();
  }



  joinRoomAsPlayer() {
    const pin = document.getElementById('player-input-pin')?.value.trim();
    const name = document.getElementById('player-input-name')?.value.trim();
    if (!pin || !name) {
      alert('Por favor escribe el PIN y tu Nombre.');
      return;
    }

    sounds.playClick();
    document.getElementById('banner-kicked')?.classList.add('hidden');
    this.roomPin = pin;
    this.myPlayerName = name;
    this.myScore = 0;
    this.myStreak = 0;
    this.maxStreak = 0;
    this.myCorrectCount = 0;
    this.myIncorrectCount = 0;
    this.myJoinedAt = Date.now();
    this.playerQStartPerf = 0;
    this.playerQuestionToken = null;
    this.lastFeedbackQuestionToken = null;
    roomSync.currentPin = pin;

    this.savePlayerSession();

    this.switchView('view-player-lobby');
    document.getElementById('player-my-name').innerText = name;
    document.getElementById('player-my-avatar').innerText = this.myAvatar;
    const myTeamObj = this.getTeamById(this.myTeam);
    document.getElementById('player-my-team-badge').innerText = `Equipo ${myTeamObj.name} ${myTeamObj.icon}`;

    roomSync.registerPlayer(this.roomPin, this.myPlayerId, {
      name: this.myPlayerName,
      avatar: this.myAvatar,
      team: this.myTeam,
      score: 0,
      streak: 0,
      correctCount: 0,
      incorrectCount: 0
    });

    this.startListeningAsPlayer(this.roomPin);
  }

  savePlayerSession() {
    try {
      localStorage.setItem('ws_player_session', JSON.stringify({
        pin: this.roomPin,
        name: this.myPlayerName,
        avatar: this.myAvatar,
        team: this.myTeam,
        playerId: this.myPlayerId,
        score: this.myScore,
        streak: this.myStreak,
        maxStreak: this.maxStreak,
        joinedAt: this.myJoinedAt || Date.now(),
        updatedAt: Date.now()
      }));
    } catch (e) {}
  }

  startListeningAsPlayer(pin) {
    roomSync.listenToRoomState(pin, (roomData) => {
      if (roomData) {
        if (roomData.teams && Array.isArray(roomData.teams)) {
          this.teams = roomData.teams;
          this.renderPlayerTeamsList();
        }
        if (roomData.mode === 'INDIVIDUAL') {
          const tSection = document.getElementById('player-team-selection-block');
          if (tSection) tSection.classList.add('hidden');
        }
      }
      this.handlePlayerRoomUpdate(roomData);
    });
  }

  handleKickedFromRoom() {
    sounds.playWrong();
    roomSync.leaveRoom();
    this.roomPin = null;
    this.myScore = 0;
    this.myStreak = 0;
    this.maxStreak = 0;
    this.hasAnsweredCurrent = false;
    this.hasVotedCurrent = false;
    this.playerQStartPerf = 0;
    this.playerQuestionToken = null;
    this.lastFeedbackQuestionToken = null;
    try {
      localStorage.removeItem('ws_player_session');
    } catch (e) {}
    document.getElementById('banner-reconnect')?.classList.add('hidden');
    const kickedBanner = document.getElementById('banner-kicked');
    const kickedMsg = document.getElementById('banner-kicked-msg');
    if (kickedMsg) {
      kickedMsg.innerText = 'El anfitrión te ha retirado de la sala. Puedes volver a unirte si te lo indica.';
    }
    if (kickedBanner) kickedBanner.classList.remove('hidden');
    this.switchView('view-home');
  }

  openCharadesSetup() {
    this.charades.openSetup();
  }

  handlePlayerRoomUpdate(roomData) {
    if (this.isHost || !roomData || !roomData.status) return;

    // 0. Verificar si el anfitrión expulsó a este participante
    if (roomData.kickedPlayers && roomData.kickedPlayers[this.myPlayerId]) {
      const kickedAt = roomData.kickedPlayers[this.myPlayerId];
      if (kickedAt >= (this.myJoinedAt || 0)) {
        console.log('🚫 Detectada expulsión por el anfitrión. Saliendo de la sala...');
        this.handleKickedFromRoom();
        return;
      }
    }

    // Actualizar indicador del módulo en el celular del jugador
    if (roomData.module) {
      this.currentRoomModule = roomData.module;
      const pLobbyBadge = document.getElementById('player-lobby-module-badge');
      if (pLobbyBadge) {
        if (PARTY_MODULE_META[roomData.module]) {
          const meta = PARTY_MODULE_META[roomData.module];
          pLobbyBadge.innerText = `${meta.icon} ${meta.name}`;
          pLobbyBadge.className = `inline-flex items-center gap-1 text-[11px] font-extrabold px-3 py-1 rounded-full bg-gradient-to-r ${meta.gradient} border border-yellow-200 text-white shadow`;
        } else if (roomData.module === 'MEZCLA') {
          pLobbyBadge.innerText = '🎨 ¡MEZCLA! (Tablero en Mesa)';
          pLobbyBadge.className = 'inline-flex items-center gap-1 text-[11px] font-extrabold px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-amber-500 border border-yellow-200 text-white shadow';
        } else if (roomData.module === 'STOP') {
          pLobbyBadge.innerText = '🛑 ¡STOP! (Tutti Frutti)';
          pLobbyBadge.className = 'inline-flex items-center gap-1 text-[11px] font-extrabold px-3 py-1 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 border border-yellow-300 text-white shadow';
        } else if (roomData.module === 'WORD_BLITZ') {
          pLobbyBadge.innerText = '⚡ ¡Basta Relámpago!';
          pLobbyBadge.className = 'inline-flex items-center gap-1 text-[11px] font-extrabold px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-fuchsia-600 border border-amber-200 text-white shadow';
        } else if (roomData.module === 'VENEZUELA') {
          pLobbyBadge.innerText = '🇻🇪 Módulo Venezuela';
          pLobbyBadge.className = 'inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-yellow-500/30 border border-yellow-300/70 text-yellow-100';
        } else if (roomData.module === 'CHILE') {
          pLobbyBadge.innerText = '🇨🇱 Módulo Chile';
          pLobbyBadge.className = 'inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-blue-600/35 border border-sky-300/70 text-sky-100';
        } else if (roomData.module === 'VERSE_ORDER') {
          pLobbyBadge.innerText = '🧩 ¡Ordena el Versículo!';
          pLobbyBadge.className = 'inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500/30 border border-emerald-300/70 text-emerald-100';
        } else {
          pLobbyBadge.innerText = '📖 Módulo Bíblico';
          pLobbyBadge.className = 'inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-indigo-600/70 border border-indigo-300/60 text-indigo-100';
        }
      }
    }

    console.log('📱 Actualización recibida en celular:', roomData.status);

    // Precargar diccionario español en segundo plano desde la sala de espera si es Bomba de Sílabas
    if (roomData.module === 'BOMB_SYLLABLE' && this.partyB) {
      this.partyB.preloadSpanishDictionary();
    }

    // 0B. Delegar estados de los 7 Juegos de Fiesta, 🎨 ¡MEZCLA!, 🛑 ¡STOP! y ⚡ ¡Basta Relámpago!
    if (this.partyA && this.partyA.handlePlayerRoomUpdate(roomData)) {
      return;
    }
    if (this.partyB && this.partyB.handlePlayerRoomUpdate(roomData)) {
      return;
    }
    if (this.mezcla && this.mezcla.handlePlayerRoomUpdate(roomData)) {
      return;
    }
    if (this.stopGames && this.stopGames.handlePlayerRoomUpdate(roomData)) {
      return;
    }

    // 1. Estado: PREGUNTA DE TRIVIA O VERSÍCULO ACTIVO
    if (roomData.status === 'QUESTION') {
      const qIndex = roomData.currentQuestionIndex ?? 0;
      const qToken = roomData.questionToken || `q_${qIndex}_${roomData.qStartTime || 0}`;
      const isNewQuestion = this.playerQuestionToken !== qToken;
      const isVerseOrder = roomData.questionType === 'VERSE_ORDER' || roomData.module === 'VERSE_ORDER';

      // Al iniciar la primera pregunta de una nueva partida, forzar puntaje y estadísticas en 0
      if (qIndex === 0 && isNewQuestion) {
        this.myScore = 0;
        this.myStreak = 0;
        this.maxStreak = 0;
        this.myCorrectCount = 0;
        this.myIncorrectCount = 0;
        this.lastFeedbackQuestionToken = null;
        const scoreEl = document.getElementById('player-game-score');
        if (scoreEl) scoreEl.innerText = '0';
        this.savePlayerSession();
      }

      if (roomData.teams && Array.isArray(roomData.teams) && roomData.teams.length > 0) {
        this.teams = roomData.teams;
      }

      if (isNewQuestion || this.currentView !== 'view-player-game') {
        this.currentQIndex = qIndex;
        this.playerQuestionToken = qToken;
        if (isNewQuestion) {
          this.hasAnsweredCurrent = false;
          // Reloj monotónico local del dispositivo (sin depender del reloj de pared del anfitrión)
          this.playerQStartPerf = performance.now();
          this.playerVerseShuffledChunks = isVerseOrder && Array.isArray(roomData.shuffledChunks)
            ? [...roomData.shuffledChunks]
            : [];
          this.playerVerseSelectedIndices = [];
          this.playerVerseShowHint = roomData.showVerseRefHint !== false;
          this.playerVerseHintRef = roomData.verseHint || null;
        }
        this.qStartTime = roomData.qStartTime || Date.now();

        this.switchView('view-player-game');

        document.getElementById('player-game-name').innerText = this.myPlayerName;
        document.getElementById('player-game-avatar').innerText = this.myAvatar;
        document.getElementById('player-game-score').innerText = this.myScore.toLocaleString();

        const roundBadge = document.getElementById('player-game-round-badge');
        if (roundBadge) {
          const r = roomData.currentRound || 1;
          const tr = roomData.totalRounds || 1;
          const qR = roomData.questionInRound || 1;
          const qTot = roomData.questionsPerRound || 20;
          roundBadge.innerText = `Ronda ${r}/${tr} • ${isVerseOrder ? 'V' : 'P'}${qR}/${qTot}`;
        }

        const btnsGrid = document.getElementById('player-buttons-grid');
        const verseBuilder = document.getElementById('player-verse-builder');

        if (!this.hasAnsweredCurrent) {
          document.getElementById('player-waiting-state')?.classList.add('hidden');
          document.getElementById('player-feedback-panel')?.classList.add('hidden');
          if (isVerseOrder) {
            btnsGrid?.classList.add('hidden');
            verseBuilder?.classList.remove('hidden');
            this.renderPlayerVerseBuilder();
          } else {
            verseBuilder?.classList.add('hidden');
            btnsGrid?.classList.remove('hidden');
          }
        }

        if (!isVerseOrder) {
          if (roomData.options && roomData.options.length === 2) {
            document.getElementById('btn-answer-2')?.classList.add('hidden');
            document.getElementById('btn-answer-3')?.classList.add('hidden');
            document.getElementById('player-btn-label-0').innerText = 'Verdadero';
            document.getElementById('player-btn-label-1').innerText = 'Falso';
          } else {
            document.getElementById('btn-answer-2')?.classList.remove('hidden');
            document.getElementById('btn-answer-3')?.classList.remove('hidden');
            document.getElementById('player-btn-label-0').innerText = 'Rojo';
            document.getElementById('player-btn-label-1').innerText = 'Azul';
            document.getElementById('player-btn-label-2').innerText = 'Amarillo';
            document.getElementById('player-btn-label-3').innerText = 'Verde';
          }
        }
      }
    }

    // 2. Estado: TIEMPO AGOTADO / REVELACIÓN DE TRIVIA O VERSÍCULO
    if (roomData.status === 'TIMES_UP') {
      const resultToken = roomData.questionToken || `q_${roomData.currentQuestionIndex ?? this.currentQIndex}`;
      const isFirstRevealForQuestion = this.lastFeedbackQuestionToken !== resultToken;
      const isVerseOrder = roomData.questionType === 'VERSE_ORDER' || this.currentRoomModule === 'VERSE_ORDER';
      const myEntry = Array.isArray(roomData.leaderboard)
        ? roomData.leaderboard.find(p => p.id === this.myPlayerId)
        : null;
      const myRoundResult = roomData.roundResults && roomData.roundResults[this.myPlayerId]
        ? roomData.roundResults[this.myPlayerId]
        : null;

      document.getElementById('player-buttons-grid')?.classList.add('hidden');
      document.getElementById('player-verse-builder')?.classList.add('hidden');

      if (myEntry) {
        this.myScore = myEntry.score || 0;
        this.myStreak = myEntry.streak || 0;
        if (this.myStreak > this.maxStreak) this.maxStreak = this.myStreak;
        if (typeof myEntry.correctCount === 'number') this.myCorrectCount = myEntry.correctCount;
        if (typeof myEntry.incorrectCount === 'number') this.myIncorrectCount = myEntry.incorrectCount;

        const scoreEl = document.getElementById('player-game-score');
        if (scoreEl) scoreEl.innerText = this.myScore.toLocaleString();
        this.savePlayerSession();
      }

      const answered = myRoundResult ? myRoundResult.answered : this.hasAnsweredCurrent;
      const pointsEarned = myRoundResult
        ? (myRoundResult.pointsEarned || 0)
        : (myEntry ? (myEntry.lastPointsEarned || 0) : 0);
      const isCorrect = myRoundResult ? Boolean(myRoundResult.isCorrect) : (pointsEarned > 0);
      const responseTime = myRoundResult
        ? myRoundResult.responseTime
        : (myEntry ? myEntry.lastResponseTime : null);
      const speedRank = myRoundResult
        ? myRoundResult.speedRank
        : (myEntry ? myEntry.lastSpeedRank : null);
      const speedBonus = myRoundResult ? (myRoundResult.speedBonus || 0) : 0;

      if (answered) {
        const feedback = document.getElementById('player-feedback-panel');
        const title = document.getElementById('player-feedback-title');
        const points = document.getElementById('player-feedback-points');
        const meta = document.getElementById('player-feedback-meta');
        const verseReveal = document.getElementById('player-feedback-verse');

        if (feedback && title && points) {
          feedback.classList.remove('hidden');

          if (isCorrect && pointsEarned > 0) {
            if (isFirstRevealForQuestion) sounds.playCorrect();
            feedback.className = 'mt-1.5 sm:mt-3 p-3 sm:p-4 rounded-2xl text-center border-2 border-emerald-500 bg-emerald-950/80 text-emerald-200 shrink-0';

            if (speedRank === 1) {
              title.innerText = '⚡ ¡CORRECTO Y EL MÁS RÁPIDO! 🥇';
            } else if (speedRank === 2) {
              title.innerText = '¡CORRECTO! 🥈 2° Más Rápido';
            } else if (speedRank === 3) {
              title.innerText = '¡CORRECTO! 🥉 3° Más Rápido';
            } else {
              title.innerText = '¡CORRECTO! 🎉';
            }

            points.innerText = `+${pointsEarned.toLocaleString()} puntos`;

            if (meta) {
              const parts = [];
              if (responseTime !== null && responseTime !== undefined) {
                parts.push(`⏱️ ${formatResponseTime(responseTime)}`);
              }
              if (speedRank) {
                parts.push(`${speedRank}° en velocidad`);
              }
              if (speedBonus > 0) {
                parts.push(`incluye +${speedBonus} bono ⚡`);
              }
              meta.innerText = parts.join(' • ');
            }
          } else {
            if (isFirstRevealForQuestion) sounds.playWrong();
            feedback.className = 'mt-1.5 sm:mt-3 p-3 sm:p-4 rounded-2xl text-center border-2 border-red-500 bg-red-950/80 text-red-200 shrink-0';
            title.innerText = isVerseOrder ? '¡ORDEN INCORRECTO! 😅' : '¡CASI! 😅';
            points.innerText = isVerseOrder ? '0 puntos en este versículo' : '0 puntos en esta pregunta';
            if (meta) {
              meta.innerText = (responseTime !== null && responseTime !== undefined)
                ? `Respondiste en ${formatResponseTime(responseTime)}`
                : '';
            }
          }

          if (verseReveal) {
            if (isVerseOrder && roomData.correctVerseText) {
              verseReveal.classList.remove('hidden');
              verseReveal.innerHTML = `<span class="text-amber-300 font-bold">📖 ${this.escapeHtml(roomData.verse || '')}:</span> "${this.escapeHtml(roomData.correctVerseText)}"`;
            } else {
              verseReveal.classList.add('hidden');
            }
          }
        }
      } else {
        document.getElementById('player-feedback-panel')?.classList.add('hidden');
        const waitingState = document.getElementById('player-waiting-state');
        waitingState?.classList.remove('hidden');
        document.getElementById('player-state-title').innerText = '¡Tiempo Agotado!';
        if (isVerseOrder && roomData.correctVerseText) {
          document.getElementById('player-state-desc').innerText = `0 puntos • ${roomData.verse || ''}: "${roomData.correctVerseText}"`;
        } else {
          const activeMod = roomData.module || this.currentRoomModule;
          document.getElementById('player-state-desc').innerText = activeMod === 'VENEZUELA'
            ? '0 puntos • Mira la pantalla principal para ver la respuesta correcta y el dato venezolano 🇻🇪.'
            : (activeMod === 'CHILE'
              ? '0 puntos • Mira la pantalla principal para ver la respuesta correcta y el dato chileno 🇨🇱.'
              : '0 puntos • Mira la pantalla principal para ver la respuesta correcta y la cita bíblica.');
        }
      }

      if (isFirstRevealForQuestion) {
        this.lastFeedbackQuestionToken = resultToken;
      }
    }

    // 3. Estado: VOTACIÓN GRUPAL / PREMIO ACTIVO
    if (roomData.status === 'VOTING') {
      this.switchView('view-player-voting');
      document.getElementById('player-voting-question').innerText = roomData.pollQuestion || '¿Quién es el compañero más espiritual?';

      this.hasVotedCurrent = false;
      document.getElementById('player-vote-done-box').classList.add('hidden');
      const listEl = document.getElementById('player-candidates-list');
      listEl.classList.remove('hidden');

      const candidates = roomData.candidates || [];
      listEl.innerHTML = candidates.map(c => `
        <button onclick="app.submitPlayerVote('${c.id}', '${c.name.replace(/'/g, "\\'")}')" class="btn-3d w-full p-2.5 sm:p-3.5 bg-slate-900 hover:bg-slate-800 active:bg-amber-600 border border-slate-700 active:border-amber-400 rounded-xl sm:rounded-2xl flex items-center gap-2 sm:gap-3 text-left shadow-md transition">
          <span class="text-2xl sm:text-3xl shrink-0">${c.avatar}</span>
          <div class="truncate min-w-0">
            <div class="font-extrabold text-sm sm:text-base text-white truncate">${this.escapeHtml(c.name)}</div>
            <div class="text-[10px] sm:text-[11px] text-slate-400 font-medium truncate">Toca para votar</div>
          </div>
        </button>
      `).join('');
    }

    // 4. Estado: RESULTADOS DE LA VOTACIÓN
    if (roomData.status === 'VOTING_RESULTS') {
      sounds.playFanfare();
      if (window.confetti) window.confetti();

      const doneBox = document.getElementById('player-vote-done-box');
      const choiceText = document.getElementById('player-vote-choice-text');
      const listEl = document.getElementById('player-candidates-list');

      listEl.classList.add('hidden');
      doneBox.classList.remove('hidden');

      const winner = roomData.winner;
      if (winner) {
        choiceText.innerHTML = `👑 ¡El más votado por el grupo fue:<br><strong class="text-lg text-white">${winner.avatar} ${this.escapeHtml(winner.name)}</strong> (${roomData.maxVotes} votos)!`;
      }
    }

    // 5. Estado: GRAN PODIO FINAL
    if (roomData.status === 'PODIUM') {
      this.showPlayerPodium(roomData);
    }
  }

  async submitPlayerVote(candidateId, candidateName) {
    if (this.hasVotedCurrent) return;
    this.hasVotedCurrent = true;
    sounds.playClick();

    document.getElementById('player-candidates-list').classList.add('hidden');
    const doneBox = document.getElementById('player-vote-done-box');
    doneBox.classList.remove('hidden');
    document.getElementById('player-vote-choice-text').innerText = `Tu voto fue registrado por: ${candidateName}`;

    await roomSync.submitVote(this.roomPin, this.myPlayerId, {
      candidateId,
      candidateName,
      timestamp: Date.now()
    });
  }

  showPlayerPodium(roomData) {
    sounds.playFanfare();
    if (window.confetti) {
      window.confetti({ particleCount: 120, spread: 80, origin: { y: 0.5 } });
    }

    this.switchView('view-player-podium');

    const podSubtitle = document.getElementById('player-podium-subtitle');
    if (podSubtitle) {
      const activeMod = roomData.module || this.currentRoomModule;
      const pMeta = PARTY_MODULE_META[activeMod];
      podSubtitle.innerText = pMeta
        ? `¡Gracias por disfrutar ${pMeta.name} con tus amigos! ${pMeta.icon}🎉`
        : (activeMod === 'MEZCLA'
          ? '¡Gracias por encender la mesa jugando ¡MEZCLA!! 🎨⚡'
          : (activeMod === 'STOP'
            ? '¡Gracias por jugar ¡STOP! (Tutti Frutti) en vivo! 🛑🎉'
            : (activeMod === 'WORD_BLITZ'
              ? '¡Qué rapidez mental en ¡Basta Relámpago!! ⚡🎉'
              : (activeMod === 'VENEZUELA'
                ? '¡Gracias por disfrutar el Módulo Venezuela con tus panas! 🇻🇪'
                : (activeMod === 'CHILE'
                  ? '¡Gracias por disfrutar el Módulo Chile con los cabros! 🇨🇱'
                  : (activeMod === 'VERSE_ORDER'
                    ? '¡Gracias por ordenar y atesorar la Palabra de Dios! 🧩📖'
                    : 'Gracias por jugar y aprender de las Escrituras'))))));
    }

    const leaderboard = roomData.leaderboard || [];
    const myIndex = leaderboard.findIndex(p => p.id === this.myPlayerId);
    const myRank = myIndex !== -1 ? (myIndex + 1) : '-';
    const myFinalEntry = myIndex !== -1 ? leaderboard[myIndex] : null;
    if (myFinalEntry) {
      if (typeof myFinalEntry.score === 'number') this.myScore = myFinalEntry.score;
      if (typeof myFinalEntry.correctCount === 'number') this.myCorrectCount = myFinalEntry.correctCount;
      if (typeof myFinalEntry.incorrectCount === 'number') this.myIncorrectCount = myFinalEntry.incorrectCount;
    }

    const rankEl = document.getElementById('player-final-rank');
    const scoreEl = document.getElementById('player-final-score');
    const iconEl = document.getElementById('player-final-icon');
    const streakEl = document.getElementById('player-final-streak');

    scoreEl.innerText = `${(this.myScore || 0).toLocaleString()} puntos totales`;
    streakEl.innerText = `Mejor racha de aciertos: ${this.maxStreak || this.myStreak || 0} seguidas`;

    if (myRank === 1) {
      iconEl.innerText = '👑';
      rankEl.innerText = '¡Quedaste en el 1er Lugar! 🥇 CAMPEÓN';
      rankEl.className = 'text-2xl md:text-3xl font-black text-amber-400';
    } else if (myRank === 2) {
      iconEl.innerText = '🥈';
      rankEl.innerText = '¡Quedaste en el 2do Lugar! 🥈';
      rankEl.className = 'text-2xl md:text-3xl font-black text-slate-200';
    } else if (myRank === 3) {
      iconEl.innerText = '🥉';
      rankEl.innerText = '¡Quedaste en el 3er Lugar! 🥉';
      rankEl.className = 'text-2xl md:text-3xl font-black text-amber-600';
    } else if (myRank > 3) {
      iconEl.innerText = '🌟';
      rankEl.innerText = `¡Quedaste en el puesto ${myRank}°! ⭐`;
      rankEl.className = 'text-xl md:text-2xl font-black text-cyan-300';
    } else {
      iconEl.innerText = '🐑';
      rankEl.innerText = '¡Gran esfuerzo en la trivia!';
    }

    // Mostrar estadísticas de aciertos vs fallos personales
    const correctEl = document.getElementById('player-stat-correct');
    const incorrectEl = document.getElementById('player-stat-incorrect');
    const accEl = document.getElementById('player-stat-accuracy');

    const cCount = this.myCorrectCount || 0;
    const iCount = this.myIncorrectCount || 0;
    const totalCount = cCount + iCount;
    const pct = totalCount > 0 ? Math.round((cCount / totalCount) * 100) : 0;

    if (correctEl) correctEl.innerText = cCount;
    if (incorrectEl) incorrectEl.innerText = iCount;
    if (accEl) accEl.innerText = `${pct}% (${cCount} de ${totalCount})`;

    const teamBanner = document.getElementById('player-final-team-banner');
    if (roomData.mode === 'TEAMS' && teamBanner) {
      teamBanner.classList.remove('hidden');
      const winningTeam = roomData.winningTeam;
      const myTeamObj = this.getTeamById(this.myTeam);
      const winTeamObj = this.getTeamById(winningTeam);

      if (winningTeam === this.myTeam) {
        teamBanner.className = 'p-3.5 rounded-2xl text-xs font-bold mb-4 border border-emerald-500 bg-emerald-950/80 text-emerald-200';
        teamBanner.innerHTML = `🎉 ¡Tu equipo (${myTeamObj.icon} ${this.escapeHtml(myTeamObj.name)}) fue el GANADOR DE LA PARTIDA!`;
      } else {
        teamBanner.className = 'p-3.5 rounded-2xl text-xs font-bold mb-4 border border-slate-700 bg-slate-800 text-slate-300';
        teamBanner.innerHTML = `👏 ¡Gran batalla de equipos! Tu equipo fue ${myTeamObj.icon} ${this.escapeHtml(myTeamObj.name)}. El equipo campeón fue ${winTeamObj.icon} ${this.escapeHtml(winTeamObj.name)}.`;
      }
    } else if (teamBanner) {
      teamBanner.classList.add('hidden');
    }

    // Limpiar sesión guardada para que en el próximo juego empiece desde cero
    try {
      localStorage.removeItem('ws_player_session');
    } catch (e) {}
  }

  async submitPlayerAnswer(answerIndex) {
    if (this.hasAnsweredCurrent) return;
    this.hasAnsweredCurrent = true;
    sounds.playClick();

    // Medir tiempo transcurrido en el dispositivo con reloj monotónico (inmune a desfase horario)
    const clientTimeTaken = this.playerQStartPerf > 0
      ? Number(Math.max(0.1, (performance.now() - this.playerQStartPerf) / 1000).toFixed(3))
      : null;

    document.getElementById('player-buttons-grid').classList.add('hidden');
    const waitingState = document.getElementById('player-waiting-state');
    waitingState.classList.remove('hidden');
    document.getElementById('player-state-title').innerText = '¡Respuesta Enviada!';
    document.getElementById('player-state-desc').innerText = clientTimeTaken
      ? `Enviada en ${formatResponseTime(clientTimeTaken)} • Esperando a los demás o que termine el tiempo...`
      : 'Esperando a los demás o que termine el tiempo...';

    await roomSync.submitAnswer(this.roomPin, this.myPlayerId, {
      questionIndex: this.currentQIndex,
      questionToken: this.playerQuestionToken,
      answerIndex,
      clientTimeTaken
    });
  }

  // ==============================================================
  // CONSTRUCTOR TÁCTIL DEL JUGADOR: ¡ORDENA EL VERSÍCULO!
  // ==============================================================

  renderPlayerVerseBuilder() {
    const chunks = this.playerVerseShuffledChunks || [];
    const selected = this.playerVerseSelectedIndices || [];
    const usedSet = new Set(selected);

    const refEl = document.getElementById('player-verse-ref');
    const progEl = document.getElementById('player-verse-progress');
    const selEl = document.getElementById('player-verse-selected');
    const poolEl = document.getElementById('player-verse-pool');
    const undoBtn = document.getElementById('btn-verse-undo');
    const clearBtn = document.getElementById('btn-verse-clear');
    const submitBtn = document.getElementById('btn-submit-verse-order');
    const submitLabel = document.getElementById('btn-submit-verse-label');

    if (refEl) {
      refEl.innerText = (this.playerVerseShowHint && this.playerVerseHintRef)
        ? `📖 ${this.playerVerseHintRef}`
        : '🔒 Cita oculta — ¡Descubre y ordena el versículo!';
    }
    if (progEl) {
      progEl.innerText = `${selected.length} / ${chunks.length}`;
    }
    if (undoBtn) undoBtn.disabled = selected.length === 0;
    if (clearBtn) clearBtn.disabled = selected.length === 0;

    if (selEl) {
      if (selected.length === 0) {
        selEl.innerHTML = '<span class="text-[11px] sm:text-xs text-slate-500 italic py-1 sm:py-2">Toca los fragmentos de abajo para armar el versículo aquí...</span>';
      } else {
        selEl.innerHTML = selected.map((chunkIdx, pos) => `
          <button type="button" onclick="app.removeVerseSelectedPiece(${pos})" class="inline-flex items-center gap-1 bg-emerald-600/30 hover:bg-rose-600/40 active:scale-95 border border-emerald-400/70 text-white font-bold text-[11px] sm:text-sm px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg sm:rounded-xl shadow transition">
            <span class="w-4 h-4 rounded bg-emerald-400 text-slate-950 font-black text-[9px] sm:text-[10px] flex items-center justify-center shrink-0">${pos + 1}</span>
            <span>${this.escapeHtml(chunks[chunkIdx])}</span>
          </button>
        `).join('');
      }
    }

    if (poolEl) {
      poolEl.innerHTML = chunks.map((chunk, idx) => {
        const isUsed = usedSet.has(idx);
        if (isUsed) {
          return `
            <button type="button" disabled class="border border-dashed border-slate-700 bg-slate-900/40 text-slate-600 font-semibold text-[11px] sm:text-sm px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg sm:rounded-xl opacity-30 line-through pointer-events-none select-none">
              ${this.escapeHtml(chunk)}
            </button>
          `;
        }
        return `
          <button type="button" onclick="app.tapVersePoolPiece(${idx})" class="btn-3d bg-slate-800 hover:bg-indigo-700 active:bg-emerald-600 border-2 border-indigo-400/50 text-white font-bold text-[11px] sm:text-sm px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-lg sm:rounded-xl shadow-md transition">
            ${this.escapeHtml(chunk)}
          </button>
        `;
      }).join('');
    }

    const remaining = Math.max(0, chunks.length - selected.length);
    const isReady = chunks.length > 0 && remaining === 0;
    if (submitBtn && submitLabel) {
      submitBtn.disabled = !isReady;
      if (isReady) {
        submitBtn.className = 'btn-3d w-full py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl font-black text-xs sm:text-base transition flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white glow-gold shrink-0';
        submitLabel.innerText = '¡ENVIAR VERSÍCULO AHORA! 🚀';
      } else {
        submitBtn.className = 'btn-3d w-full py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl font-black text-xs sm:text-base transition flex items-center justify-center gap-2 bg-slate-800 text-slate-400 border border-slate-700 cursor-not-allowed shrink-0';
        submitLabel.innerText = remaining === 1
          ? 'Te falta 1 pieza...'
          : `Te faltan ${remaining} piezas...`;
      }
    }
  }

  tapVersePoolPiece(chunkIdx) {
    if (this.hasAnsweredCurrent) return;
    if (chunkIdx < 0 || chunkIdx >= this.playerVerseShuffledChunks.length) return;
    if (this.playerVerseSelectedIndices.includes(chunkIdx)) return;

    sounds.playClick();
    this.playerVerseSelectedIndices.push(chunkIdx);
    this.renderPlayerVerseBuilder();
  }

  removeVerseSelectedPiece(selectedPos) {
    if (this.hasAnsweredCurrent) return;
    if (selectedPos < 0 || selectedPos >= this.playerVerseSelectedIndices.length) return;

    sounds.playClick();
    this.playerVerseSelectedIndices.splice(selectedPos, 1);
    this.renderPlayerVerseBuilder();
  }

  undoLastVersePiece() {
    if (this.hasAnsweredCurrent || this.playerVerseSelectedIndices.length === 0) return;
    sounds.playClick();
    this.playerVerseSelectedIndices.pop();
    this.renderPlayerVerseBuilder();
  }

  clearVerseSelection() {
    if (this.hasAnsweredCurrent || this.playerVerseSelectedIndices.length === 0) return;
    sounds.playClick();
    this.playerVerseSelectedIndices = [];
    this.renderPlayerVerseBuilder();
  }

  async submitPlayerVerseOrder() {
    if (this.hasAnsweredCurrent) return;
    const chunks = this.playerVerseShuffledChunks || [];
    const selected = this.playerVerseSelectedIndices || [];
    if (chunks.length === 0 || selected.length !== chunks.length) return;

    this.hasAnsweredCurrent = true;
    sounds.playClick();

    const clientTimeTaken = this.playerQStartPerf > 0
      ? Number(Math.max(0.1, (performance.now() - this.playerQStartPerf) / 1000).toFixed(3))
      : null;

    const orderedText = selected.map(i => chunks[i]).join(' ');

    document.getElementById('player-verse-builder')?.classList.add('hidden');
    const waitingState = document.getElementById('player-waiting-state');
    waitingState?.classList.remove('hidden');
    document.getElementById('player-state-title').innerText = '¡Versículo Enviado! 🧩';
    document.getElementById('player-state-desc').innerText = clientTimeTaken
      ? `Enviado en ${formatResponseTime(clientTimeTaken)} • Esperando a los demás o que termine el tiempo...`
      : 'Esperando a los demás o que termine el tiempo...';

    await roomSync.submitAnswer(this.roomPin, this.myPlayerId, {
      questionIndex: this.currentQIndex,
      questionToken: this.playerQuestionToken,
      orderedIndices: [...selected],
      orderedText,
      clientTimeTaken
    });
  }

  // ==============================================================
  // MODALES: BANCO DE PREGUNTAS Y FIREBASE
  // ==============================================================

  showQuestionsModal(moduleOverride = null) {
    sounds.playClick();
    document.getElementById('modal-questions')?.classList.remove('hidden');
    this.questionSearchQuery = '';
    this.questionsRenderLimit = 80;
    const searchInput = document.getElementById('qsearch-input');
    if (searchInput) searchInput.value = '';
    const targetMod = (moduleOverride === 'BIBLE' || moduleOverride === 'VENEZUELA' || moduleOverride === 'CHILE' || moduleOverride === 'VERSE_ORDER')
      ? moduleOverride
      : ((this.activeModule === 'BIBLE' || this.activeModule === 'VENEZUELA' || this.activeModule === 'CHILE' || this.activeModule === 'VERSE_ORDER') ? this.activeModule : 'BIBLE');
    this.selectBankModule(targetMod, true);
  }

  selectBankModule(mod, silent = false) {
    if (!silent) sounds.playClick();
    this.modalBankModule = (mod === 'VENEZUELA' || mod === 'CHILE' || mod === 'VERSE_ORDER') ? mod : 'BIBLE';

    const btnBible = document.getElementById('bank-mod-BIBLE');
    const btnVerse = document.getElementById('bank-mod-VERSE_ORDER');
    const btnVzla = document.getElementById('bank-mod-VENEZUELA');
    const btnChile = document.getElementById('bank-mod-CHILE');
    const inactiveBank = 'px-2.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-extrabold flex items-center justify-center gap-1 border border-slate-700 transition';
    if (btnBible) btnBible.className = inactiveBank;
    if (btnVerse) btnVerse.className = inactiveBank;
    if (btnVzla) btnVzla.className = inactiveBank;
    if (btnChile) btnChile.className = inactiveBank;

    if (this.modalBankModule === 'VENEZUELA') {
      if (btnVzla) btnVzla.className = 'px-2.5 py-2 rounded-xl bg-gradient-to-r from-yellow-500 via-blue-600 to-red-600 text-white font-extrabold flex items-center justify-center gap-1 border border-yellow-300/70 shadow transition';
    } else if (this.modalBankModule === 'CHILE') {
      if (btnChile) btnChile.className = 'px-2.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 via-sky-600 to-red-600 text-white font-extrabold flex items-center justify-center gap-1 border border-sky-300/70 shadow transition';
    } else if (this.modalBankModule === 'VERSE_ORDER') {
      if (btnVerse) btnVerse.className = 'px-2.5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-extrabold flex items-center justify-center gap-1 border border-emerald-300/70 shadow transition';
    } else {
      if (btnBible) btnBible.className = 'px-2.5 py-2 rounded-xl bg-indigo-600 text-white font-extrabold flex items-center justify-center gap-1 border border-indigo-400/60 shadow transition';
    }

    this.updateBankModalCounts();
    this.filterQuestionsList('ALL');
  }

  closeQuestionsModal() {
    sounds.playClick();
    document.getElementById('modal-questions')?.classList.add('hidden');
  }

  searchQuestionsList(query) {
    this.questionSearchQuery = (query || '').toLowerCase().trim();
    this.questionsRenderLimit = 80;
    this.renderQuestionsScroll();
  }

  loadMoreQuestionsInModal() {
    this.questionsRenderLimit = (this.questionsRenderLimit || 80) + 100;
    this.renderQuestionsScroll();
  }

  filterQuestionsList(filter) {
    this.currentQuestionFilter = filter;
    this.questionsRenderLimit = 80;

    ['ALL', 'EASY', 'MEDIUM', 'HARD', 'EMOJI', 'CUSTOM'].forEach(f => {
      const btn = document.getElementById(`qfilter-${f}`);
      if (btn) {
        if (f === filter) {
          if (f === 'CUSTOM') btn.className = 'px-3 py-1.5 rounded-xl bg-purple-600 text-white font-bold transition shrink-0';
          else if (f === 'EMOJI') btn.className = 'px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-black transition shrink-0';
          else btn.className = 'px-3 py-1.5 rounded-xl bg-cyan-600 text-white font-bold transition shrink-0';
        } else {
          if (f === 'CUSTOM') btn.className = 'px-3 py-1.5 rounded-xl bg-purple-950/80 border border-purple-500/50 text-purple-200 font-bold hover:bg-purple-900 transition shrink-0';
          else if (f === 'EMOJI') btn.className = 'px-3 py-1.5 rounded-xl bg-amber-950/70 border border-amber-500/40 text-amber-200 font-bold hover:bg-amber-900 transition shrink-0';
          else btn.className = 'px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 font-semibold hover:bg-slate-700 transition shrink-0';
        }
      }
    });

    this.renderQuestionsScroll();
  }

  renderQuestionsScroll() {
    const listEl = document.getElementById('modal-questions-scroll');
    const totalEl = document.getElementById('modal-q-total');
    if (!listEl) return;

    const activeBankDb = this.getModuleDatabase(this.modalBankModule);
    const activeBankLevels = this.getModuleLevels(this.modalBankModule);
    const isVzlaBank = this.modalBankModule === 'VENEZUELA';
    const isChileBank = this.modalBankModule === 'CHILE';
    const isVerseBank = this.modalBankModule === 'VERSE_ORDER';

    let baseItems = [];
    if (this.currentQuestionFilter === 'CUSTOM') {
      this.customQuestionnaires.forEach(quiz => {
        (quiz.questions || []).forEach(q => {
          baseItems.push({
            ...q,
            customQuizTitle: quiz.title,
            customCategory: quiz.classification || 'Personal'
          });
        });
      });
    } else if (this.currentQuestionFilter === 'ALL') {
      baseItems = activeBankDb;
    } else if (this.currentQuestionFilter === 'EMOJI') {
      baseItems = activeBankDb.filter(q => q.type === QUESTION_TYPES.EMOJI_GUESS);
    } else {
      baseItems = activeBankDb.filter(q => q.level === this.currentQuestionFilter);
    }

    let items = baseItems;
    if (this.questionSearchQuery) {
      items = items.filter(q =>
        (q.question && q.question.toLowerCase().includes(this.questionSearchQuery)) ||
        (q.fullText && q.fullText.toLowerCase().includes(this.questionSearchQuery)) ||
        (q.category && q.category.toLowerCase().includes(this.questionSearchQuery)) ||
        (q.verse && q.verse.toLowerCase().includes(this.questionSearchQuery)) ||
        (q.explanation && q.explanation.toLowerCase().includes(this.questionSearchQuery)) ||
        (q.customCategory && q.customCategory.toLowerCase().includes(this.questionSearchQuery))
      );
    }

    if (totalEl) totalEl.innerText = items.length;

    if (items.length === 0) {
      listEl.innerHTML = `
        <div class="text-center py-12 text-slate-400">
          <span class="text-3xl block mb-2">🔍</span>
          <p class="font-bold">No se encontraron preguntas que coincidan con la búsqueda.</p>
          ${this.currentQuestionFilter === 'CUSTOM' ? '<button onclick="app.openCustomQuizModal()" class="mt-3 px-4 py-2 bg-purple-600 text-white rounded-xl text-xs font-bold">➕ Crear preguntas en Cuestionarios Personales</button>' : ''}
        </div>
      `;
      return;
    }

    const limit = this.questionsRenderLimit || 80;
    const visibleItems = items.slice(0, limit);
    const hasMore = items.length > visibleItems.length;

    listEl.innerHTML = visibleItems.map((q, idx) => {
      if (isVerseBank) {
        const lvl = activeBankLevels[q.level] || activeBankLevels.EASY;
        return `
          <div class="bg-slate-800/80 border border-emerald-500/35 rounded-2xl p-4 text-xs shadow">
            <div class="flex items-center justify-between mb-2 gap-2">
              <span class="bg-emerald-950/90 text-emerald-300 border border-emerald-500/40 font-bold px-2 py-0.5 rounded">
                #${idx + 1} - 🧩 ${this.escapeHtml(q.verse)} • ${this.escapeHtml(q.category)}
              </span>
              <span class="text-emerald-300 font-semibold shrink-0">
                ${lvl.badge} ${lvl.name} (${(q.chunks || []).length} piezas)
              </span>
            </div>
            <p class="font-bold text-sm text-white mb-2 leading-snug">"${this.escapeHtml(q.fullText)}"</p>
            <div class="flex flex-wrap gap-1.5 mb-2">
              ${(q.chunks || []).map((c, cIdx) => `
                <span class="px-2 py-1 rounded-lg bg-slate-900/90 border border-emerald-500/30 text-emerald-200 text-[11px] font-semibold">
                  <strong class="text-emerald-400">${cIdx + 1}.</strong> ${this.escapeHtml(c)}
                </span>
              `).join('')}
            </div>
            <div class="text-[11px] text-amber-200/90 bg-amber-950/40 border border-amber-800/40 p-2 rounded-lg">
              📖 <strong>${this.escapeHtml(q.verse)}:</strong> ${this.escapeHtml(q.explanation)}
            </div>
          </div>
        `;
      }

      const isCustom = q.level === 'CUSTOM';
      const isEmoji = q.type === QUESTION_TYPES.EMOJI_GUESS;
      const lvl = isCustom
        ? { name: `⭐ ${q.customCategory || 'Personal'}`, badge: '⭐' }
        : (activeBankLevels[q.level] || activeBankLevels.EASY);
      const infoIcon = isCustom ? '⭐' : (isVzlaBank ? '🇻🇪' : (isChileBank ? '🇨🇱' : '📖'));

      return `
        <div class="bg-slate-800/80 border ${isCustom ? 'border-purple-500/40' : isEmoji ? 'border-amber-500/40' : isVzlaBank ? 'border-yellow-500/30' : isChileBank ? 'border-sky-500/35' : 'border-slate-700/80'} rounded-2xl p-4 text-xs shadow">
          <div class="flex items-center justify-between mb-2 gap-2">
            <span class="${isCustom ? 'bg-purple-900/80 text-purple-200' : isEmoji ? 'bg-amber-900/70 text-amber-200' : isVzlaBank ? 'bg-blue-950/90 text-yellow-300 border border-yellow-500/30' : isChileBank ? 'bg-blue-950/90 text-sky-200 border border-red-400/40' : 'bg-slate-700 text-cyan-300'} font-bold px-2 py-0.5 rounded">
              #${idx + 1} - ${isEmoji ? '😎 ' : ''}${q.category || q.customCategory}
            </span>
            <span class="${isCustom ? 'text-purple-300 font-bold' : 'text-amber-300 font-semibold'} shrink-0">
              ${lvl.badge} ${lvl.name}
            </span>
          </div>
          <p class="font-bold text-sm text-white mb-2 leading-snug">${q.question}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-2">
            ${q.options.map((opt, oIdx) => `
              <div class="p-1.5 rounded-lg ${oIdx === q.correctAnswer ? 'bg-emerald-900/60 border border-emerald-500 text-emerald-200 font-bold' : 'bg-slate-900/60 text-slate-400'}">
                ${oIdx === q.correctAnswer ? '✓ ' : ''}${opt}
              </div>
            `).join('')}
          </div>
          <div class="text-[11px] text-amber-200/90 bg-amber-950/40 border border-amber-800/40 p-2 rounded-lg">
            ${infoIcon} <strong>${q.verse}:</strong> ${q.explanation}
          </div>
        </div>
      `;
    }).join('') + (hasMore ? `
      <div class="text-center pt-2 pb-4">
        <button onclick="app.loadMoreQuestionsInModal()" class="btn-3d px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl">
          ⬇️ Mostrar más preguntas (${visibleItems.length} de ${items.length})
        </button>
      </div>
    ` : '');
  }

  showSettingsModal() {
    sounds.playClick();
    document.getElementById('modal-settings')?.classList.remove('hidden');
    const apiKey = localStorage.getItem('ws_fb_apiKey') || DEFAULT_FIREBASE_CONFIG.apiKey;
    const appId = localStorage.getItem('ws_fb_appId') || DEFAULT_FIREBASE_CONFIG.appId;
    document.getElementById('cfg-api-key').value = apiKey;
    document.getElementById('cfg-app-id').value = appId;
  }

  closeSettingsModal() {
    sounds.playClick();
    document.getElementById('modal-settings')?.classList.add('hidden');
  }

  saveFirebaseSettings() {
    sounds.playClick();
    const apiKey = document.getElementById('cfg-api-key')?.value.trim();
    const appId = document.getElementById('cfg-app-id')?.value.trim();

    if (apiKey) localStorage.setItem('ws_fb_apiKey', apiKey);
    if (appId) localStorage.setItem('ws_fb_appId', appId);

    roomSync.initFirebase({
      ...DEFAULT_FIREBASE_CONFIG,
      apiKey,
      appId
    });

    alert('¡Configuración guardada exitosamente!');
    this.closeSettingsModal();
  }
}

// Inicialización global
export const app = new WiseSheepApp();
window.app = app;
document.addEventListener('DOMContentLoaded', () => {
  app.init();
});
