// WISE SHEEP - Controlador Multijugador en Vivo para Juegos Estilo StopotS
// 1) 🛑 ¡STOP! (Tutti Frutti / Basta en Vivo)
// 2) ⚡ ¡Basta Relámpago! (Palabra Única Express)

import {
  STOP_CATEGORIES,
  STOP_PRESETS,
  STOP_STANDARD_LETTERS,
  STOP_ALL_LETTERS,
  WORD_BLITZ_THEMES,
  WORD_BLITZ_PROMPTS
} from '../data/stopGamesData.js';
import {
  normalizeStopWord,
  startsWithLetter,
  pickRandomLetter,
  evaluateStopRound,
  evaluateWordBlitzRound,
  STOP_SCORING,
  BLITZ_SCORING
} from './stopEngine.js';
import {
  validateBlitzAnswer,
  getBlitzPromptExamples,
  pickSmartLetterForBlitzPrompt
} from './blitzValidator.js';
import { ensureSpanishDictionaryLoaded } from './spanishDictionary.js';
import { shuffleArray } from '../data/questions.js';
import { sounds } from './sound.js';
import { roomSync } from './firebase.js';
import { formatResponseTime } from './scoring.js';

export class StopGamesController {
  constructor(app) {
    this.app = app;

    // Configuración de 🛑 ¡STOP!
    this.selectedStopCategoryIds = [...STOP_PRESETS.CLASSIC.categoryIds];
    this.customStopCategories = []; // [{ id, name, icon, placeholder }]
    this.stopTotalRounds = 5;
    this.stopTimeLimit = 90;
    this.stopIncludeHardLetters = false;

    // Configuración de ⚡ ¡Basta Relámpago!
    this.blitzTheme = 'MIXED';
    this.blitzTotalRounds = 8;
    this.blitzTimeLimit = 20;
    this.blitzIncludeHardLetters = false;

    // Estado activo del Host (STOP)
    this.stopRoundIndex = 0;
    this.stopUsedLetters = [];
    this.stopCurrentLetter = 'A';
    this.stopActiveCategories = [];
    this.stopRoundToken = null;
    this.stopSubmissions = {};
    this.stopOverrides = {};
    this.stopCallerId = null;
    this.stopCallerName = null;
    this.stopReviewFilterCat = 'ALL'; // 'ALL' | number
    this.stopLastEval = null;
    this.stopPointsCommitted = false;

    // Estado activo del Host (BLITZ)
    this.blitzRoundIndex = 0;
    this.blitzDeck = [];
    this.blitzUsedLetters = [];
    this.blitzCurrentPrompt = null;
    this.blitzCurrentLetter = 'A';
    this.blitzRoundToken = null;
    this.blitzSubmissions = {};
    this.blitzOverrides = {};
    this.blitzLastEval = null;
    this.blitzPointsCommitted = false;
    this.blitzArrivalSeq = 0;

    // Timers compartidos
    this.roundTimer = null;
    this.collectTimer = null;
    this.spinInterval = null;
    this.roundTimeLeft = 0;
    this.roundStartPerf = 0;

    // Estado del Jugador (Celular)
    this.playerStopRoundToken = null;
    this.playerStopSubmitted = false;
    this.playerStopLetter = 'A';
    this.playerStopCategories = [];
    this.playerStopResultToken = null;

    this.playerBlitzRoundToken = null;
    this.playerBlitzSubmitted = false;
    this.playerBlitzLetter = 'A';
    this.playerBlitzStartPerf = 0;
    this.playerBlitzResultToken = null;
  }

  stopAllTimers() {
    if (this.roundTimer) {
      clearInterval(this.roundTimer);
      this.roundTimer = null;
    }
    if (this.collectTimer) {
      clearInterval(this.collectTimer);
      this.collectTimer = null;
    }
    if (this.spinInterval) {
      clearInterval(this.spinInterval);
      this.spinInterval = null;
    }
  }

  // =========================================================================
  // CONFIGURACIÓN EN VIEW-HOST-SETUP
  // =========================================================================

  getAllStopCategories() {
    return [...STOP_CATEGORIES, ...this.customStopCategories];
  }

  getSelectedStopCategories() {
    const all = this.getAllStopCategories();
    const byId = new Map(all.map(c => [c.id, c]));
    return this.selectedStopCategoryIds.map(id => byId.get(id)).filter(Boolean);
  }

  applyStopPreset(presetKey) {
    sounds.playClick();
    const preset = STOP_PRESETS[presetKey];
    if (!preset) return;
    this.selectedStopCategoryIds = [...preset.categoryIds];
    this.renderStopSetupUI();
  }

  toggleStopCategory(catId) {
    sounds.playClick();
    const idx = this.selectedStopCategoryIds.indexOf(catId);
    if (idx !== -1) {
      if (this.selectedStopCategoryIds.length <= 2) {
        alert('Debes mantener al menos 2 categorías activas para jugar ¡STOP!');
        return;
      }
      this.selectedStopCategoryIds.splice(idx, 1);
    } else {
      if (this.selectedStopCategoryIds.length >= 10) {
        alert('Recomendamos máximo 10 categorías por ronda para mantener el juego ágil.');
        return;
      }
      this.selectedStopCategoryIds.push(catId);
    }
    this.renderStopSetupUI();
  }

  addCustomStopCategory() {
    const input = document.getElementById('setup-stop-custom-cat-input');
    const raw = (input?.value || '').trim();
    if (!raw) return;
    if (raw.length > 28) {
      alert('Usa un nombre corto de máximo 28 caracteres para la categoría.');
      return;
    }
    if (this.selectedStopCategoryIds.length >= 10) {
      alert('Ya tienes 10 categorías seleccionadas. Desmarca alguna para agregar una nueva.');
      return;
    }

    sounds.playClick();
    const id = 'CUSTOM_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5);
    this.customStopCategories.push({
      id,
      name: raw,
      icon: '✨',
      placeholder: `Escribe ${raw.toLowerCase()}...`,
      color: 'from-pink-500 to-violet-600',
      badgeBg: 'bg-pink-500/25 text-pink-100 border-pink-300/60',
      packs: []
    });
    this.selectedStopCategoryIds.push(id);
    if (input) input.value = '';
    this.renderStopSetupUI();
  }

  renderStopSetupUI() {
    const grid = document.getElementById('setup-stop-categories-grid');
    const badge = document.getElementById('setup-stop-cat-count-badge');
    const selectedSet = new Set(this.selectedStopCategoryIds);
    const allCats = this.getAllStopCategories();

    if (badge) {
      badge.innerText = `${this.selectedStopCategoryIds.length} categorías elegidas`;
    }

    if (grid) {
      grid.innerHTML = allCats.map(cat => {
        const active = selectedSet.has(cat.id);
        const safeId = cat.id.replace(/'/g, "\\'");
        return `
          <button type="button" onclick="app.stopGames.toggleStopCategory('${safeId}')" class="px-3 py-2 rounded-xl border-2 text-left transition flex items-center justify-between gap-2 text-xs font-bold ${
            active
              ? `bg-gradient-to-r ${cat.color || 'from-orange-500 to-rose-500'} border-white/80 text-white shadow-md scale-[1.01]`
              : 'bg-white/10 hover:bg-white/15 border-white/15 text-indigo-100/80'
          }">
            <span class="flex items-center gap-1.5 truncate">
              <span class="text-base shrink-0">${cat.icon || '🏷️'}</span>
              <span class="truncate">${this.app.escapeHtml(cat.name)}</span>
            </span>
            <span class="shrink-0 text-[11px] font-black">${active ? '✓' : '+'}</span>
          </button>
        `;
      }).join('');
    }
  }

  selectBlitzTheme(themeKey) {
    sounds.playClick();
    if (!WORD_BLITZ_THEMES[themeKey]) return;
    this.blitzTheme = themeKey;
    this.renderBlitzSetupUI();
  }

  renderBlitzSetupUI() {
    Object.keys(WORD_BLITZ_THEMES).forEach(key => {
      const btn = document.getElementById(`blitz-theme-btn-${key}`);
      if (!btn) return;
      if (key === this.blitzTheme) {
        btn.className = 'p-3 rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-500/40 via-fuchsia-600/40 to-purple-700/50 text-white font-bold text-xs text-left shadow-lg scale-[1.01] transition';
      } else {
        btn.className = 'p-3 rounded-2xl border-2 border-white/15 bg-white/10 hover:bg-white/15 text-indigo-100 font-bold text-xs text-left transition';
      }
    });
  }

  readSetupConfigFromDom() {
    this.stopTotalRounds = Math.max(1, Math.min(20, parseInt(document.getElementById('setup-stop-rounds')?.value || '5') || 5));
    this.stopTimeLimit = Math.max(30, Math.min(240, parseInt(document.getElementById('setup-stop-time')?.value || '90') || 90));
    this.stopIncludeHardLetters = Boolean(document.getElementById('setup-stop-hard-letters')?.checked);

    this.blitzTotalRounds = Math.max(1, Math.min(30, parseInt(document.getElementById('setup-blitz-rounds')?.value || '8') || 8));
    this.blitzTimeLimit = Math.max(10, Math.min(60, parseInt(document.getElementById('setup-blitz-time')?.value || '20') || 20));
    this.blitzIncludeHardLetters = Boolean(document.getElementById('setup-blitz-hard-letters')?.checked);
  }

  // =========================================================================
  // 🛑 ¡STOP! (TUTTI FRUTTI) — FLUJO DEL ANFITRIÓN (TV)
  // =========================================================================

  startStopMatch() {
    this.stopAllTimers();
    this.readSetupConfigFromDom();
    this.stopActiveCategories = this.getSelectedStopCategories().map(c => ({
      id: c.id,
      name: c.name,
      icon: c.icon || '🏷️',
      placeholder: c.placeholder || ''
    }));
    if (this.stopActiveCategories.length < 2) {
      this.stopActiveCategories = STOP_PRESETS.CLASSIC.categoryIds
        .map(id => STOP_CATEGORIES.find(c => c.id === id))
        .filter(Boolean)
        .map(c => ({ id: c.id, name: c.name, icon: c.icon, placeholder: c.placeholder }));
    }

    this.stopRoundIndex = 0;
    this.stopUsedLetters = [];
    this.app.totalRounds = this.stopTotalRounds;
    this.app.questionsPerRound = 1;
    this.startStopRound(0);
  }

  startStopRound(roundIndex) {
    this.stopAllTimers();
    if (roundIndex >= this.stopTotalRounds) {
      this.app.showFinalPodium();
      return;
    }

    this.stopRoundIndex = roundIndex;
    this.stopSubmissions = {};
    this.stopOverrides = {};
    this.stopCallerId = null;
    this.stopCallerName = null;
    this.stopReviewFilterCat = 'ALL';
    this.stopLastEval = null;
    this.stopPointsCommitted = false;

    const chosenLetter = pickRandomLetter(this.stopUsedLetters, this.stopIncludeHardLetters);
    this.stopCurrentLetter = chosenLetter;
    this.stopUsedLetters.push(chosenLetter);
    this.stopRoundToken = `stop_${this.app.matchId || this.app.roomPin}_${roundIndex}_${Date.now()}`;

    this.app.roomStatus = 'STOP_SPINNING';
    this.app.switchView('view-host-stop');

    // Mostrar vista de ruleta / juego y ocultar revisión
    document.getElementById('host-stop-play-panel')?.classList.remove('hidden');
    document.getElementById('host-stop-review-panel')?.classList.add('hidden');
    document.getElementById('host-stop-alert-banner')?.classList.add('hidden');
    document.getElementById('host-stop-post-commit-controls')?.classList.add('hidden');

    const roundBadge = document.getElementById('host-stop-round-badge');
    if (roundBadge) roundBadge.innerText = `Letra ${roundIndex + 1} de ${this.stopTotalRounds}`;

    const timerCircle = document.getElementById('host-stop-timer-circle');
    if (timerCircle) timerCircle.innerText = this.stopTimeLimit;
    const timerBar = document.getElementById('host-stop-timer-bar');
    if (timerBar) timerBar.style.width = '100%';

    // Renderizar chips de categorías activas en TV
    const catsEl = document.getElementById('host-stop-categories-list');
    if (catsEl) {
      catsEl.innerHTML = this.stopActiveCategories.map((c, idx) => `
        <div class="bg-white/15 border-2 border-white/30 rounded-2xl px-3.5 py-2.5 flex items-center gap-2 text-white font-extrabold text-sm sm:text-base shadow-lg">
          <span class="text-xl">${c.icon}</span>
          <span>${this.app.escapeHtml(c.name)}</span>
        </div>
      `).join('');
    }

    this.renderHostStopLivePlayers();

    // Avisar a los teléfonos que la ruleta está girando
    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'STOP_SPINNING',
      module: 'STOP',
      stopRoundToken: this.stopRoundToken,
      stopRoundIndex: roundIndex,
      stopTotalRounds: this.stopTotalRounds,
      stopCategories: this.stopActiveCategories,
      stopTimeLimit: this.stopTimeLimit,
      stopCallerId: null,
      stopCallerName: null
    });

    // Animación rápida de ruleta de letras en TV (~1.6s)
    const wheelEl = document.getElementById('host-stop-letter-display');
    const wheelHint = document.getElementById('host-stop-wheel-hint');
    const spinPool = this.stopIncludeHardLetters ? STOP_ALL_LETTERS : STOP_STANDARD_LETTERS;
    let ticks = 0;
    const totalTicks = 14;

    if (wheelHint) wheelHint.innerText = '🎲 Girando la ruleta de letras...';

    this.spinInterval = setInterval(() => {
      ticks++;
      sounds.playTick();
      if (wheelEl) {
        if (ticks < totalTicks) {
          wheelEl.innerText = spinPool[Math.floor(Math.random() * spinPool.length)];
        } else {
          wheelEl.innerText = chosenLetter;
        }
      }
      if (ticks >= totalTicks) {
        clearInterval(this.spinInterval);
        this.spinInterval = null;
        this.beginStopPlayingPhase();
      }
    }, 115);
  }

  beginStopPlayingPhase() {
    if (!this.app.isHost) return;
    sounds.playFanfare();
    this.app.roomStatus = 'STOP_PLAYING';
    this.roundTimeLeft = this.stopTimeLimit;
    this.roundStartPerf = performance.now();

    const wheelEl = document.getElementById('host-stop-letter-display');
    if (wheelEl) wheelEl.innerText = this.stopCurrentLetter;
    const wheelHint = document.getElementById('host-stop-wheel-hint');
    if (wheelHint) {
      wheelHint.innerText = `¡Escriban rápido en sus celulares palabras con la letra "${this.stopCurrentLetter}" y presionen 🛑 STOP!`;
    }

    document.getElementById('btn-host-stop-force-end')?.classList.remove('hidden');

    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'STOP_PLAYING',
      module: 'STOP',
      stopRoundToken: this.stopRoundToken,
      stopRoundIndex: this.stopRoundIndex,
      stopTotalRounds: this.stopTotalRounds,
      stopLetter: this.stopCurrentLetter,
      stopCategories: this.stopActiveCategories,
      stopTimeLimit: this.stopTimeLimit,
      stopStartTime: Date.now(),
      stopCallerId: null,
      stopCallerName: null
    });

    sounds.startTensionMusic();
    this.runStopRoundTimer();
  }

  runStopRoundTimer() {
    if (this.roundTimer) clearInterval(this.roundTimer);
    const timerCircle = document.getElementById('host-stop-timer-circle');
    const timerBar = document.getElementById('host-stop-timer-bar');

    this.roundTimer = setInterval(() => {
      this.roundTimeLeft--;
      if (timerCircle) timerCircle.innerText = Math.max(0, this.roundTimeLeft);
      if (timerBar) {
        const pct = Math.max(0, (this.roundTimeLeft / this.stopTimeLimit) * 100);
        timerBar.style.width = `${pct}%`;
      }
      if (this.roundTimeLeft <= 10 && this.roundTimeLeft > 0) {
        sounds.playTick();
      }
      if (this.roundTimeLeft <= 0) {
        this.triggerStopCollect('TIME_UP', null, null);
      }
    }, 1000);
  }

  renderHostStopLivePlayers() {
    const listEl = document.getElementById('host-stop-live-players');
    const countEl = document.getElementById('host-stop-submitted-count');
    const totalEl = document.getElementById('host-stop-total-players');
    const playerEntries = Object.entries(this.app.players || {});
    const submittedCount = Object.keys(this.stopSubmissions).filter(pid => this.app.players[pid]).length;

    if (countEl) countEl.innerText = submittedCount;
    if (totalEl) totalEl.innerText = playerEntries.length;
    if (!listEl) return;

    if (playerEntries.length === 0) {
      listEl.innerHTML = '<div class="text-xs text-indigo-100/70 italic">Esperando jugadores conectados...</div>';
      return;
    }

    listEl.innerHTML = playerEntries.map(([pid, p]) => {
      const sub = this.stopSubmissions[pid];
      const isCaller = pid === this.stopCallerId;
      let statusBadge = '<span class="text-[10px] bg-white/15 text-amber-200 px-2 py-0.5 rounded-full font-bold">✍️ Escribiendo...</span>';
      let cardStyle = 'bg-white/10 border-white/20';

      if (isCaller) {
        statusBadge = '<span class="text-[10px] bg-red-500 text-white px-2 py-0.5 rounded-full font-black animate-pulse">🛑 ¡GRITÓ STOP!</span>';
        cardStyle = 'bg-red-500/30 border-red-300 ring-2 ring-red-300';
      } else if (sub) {
        statusBadge = '<span class="text-[10px] bg-emerald-400 text-slate-950 px-2 py-0.5 rounded-full font-black">✅ Listo</span>';
        cardStyle = 'bg-emerald-500/25 border-emerald-300/70';
      }

      return `
        <div class="border-2 ${cardStyle} rounded-2xl px-3 py-2 flex items-center justify-between gap-2 text-white shadow">
          <div class="flex items-center gap-2 min-w-0">
            <span class="text-xl shrink-0">${p.avatar || '🐑'}</span>
            <span class="font-bold text-xs sm:text-sm truncate">${this.app.escapeHtml(p.name)}</span>
          </div>
          ${statusBadge}
        </div>
      `;
    }).join('');
  }

  handleHostStopSubmission(playerId, answerData) {
    if (!this.app.isHost) return;
    if (this.app.roomStatus !== 'STOP_PLAYING' && this.app.roomStatus !== 'STOP_COLLECTING') return;
    if (!answerData || answerData.roundToken !== this.stopRoundToken) return;

    const answers = Array.isArray(answerData.answers)
      ? answerData.answers.map(a => String(a || '').trim())
      : [];

    const alreadyHad = Boolean(this.stopSubmissions[playerId]);
    this.stopSubmissions[playerId] = {
      answers,
      calledStop: Boolean(answerData.calledStop),
      autoSubmitted: Boolean(answerData.autoSubmitted),
      clientTimeTaken: Number.isFinite(answerData.clientTimeTaken) ? answerData.clientTimeTaken : null
    };

    if (!alreadyHad) {
      sounds.playClick();
    }

    const player = this.app.players[playerId];
    const playerName = player?.name || 'Un jugador';

    // Si alguien gritó ¡STOP! durante STOP_PLAYING, activar cuenta regresiva de recolección de 3s para los demás
    if (answerData.calledStop && this.app.roomStatus === 'STOP_PLAYING' && !this.stopCallerId) {
      this.triggerStopCollect('STOP_CALLED', playerId, playerName);
      return;
    }

    this.renderHostStopLivePlayers();

    // Si ya enviaron todos los jugadores conectados, abrir revisión de inmediato
    const totalPlayers = Object.keys(this.app.players).length;
    const submittedPlayers = Object.keys(this.app.players).filter(pid => Boolean(this.stopSubmissions[pid])).length;
    if (totalPlayers > 0 && submittedPlayers >= totalPlayers) {
      this.openStopReview();
    }
  }

  forceEndStopRound() {
    if (!this.app.isHost) return;
    sounds.playClick();
    this.triggerStopCollect('HOST_CLOSED', null, null);
  }

  triggerStopCollect(reason, callerId, callerName) {
    if (this.app.roomStatus !== 'STOP_PLAYING') return;
    if (this.roundTimer) {
      clearInterval(this.roundTimer);
      this.roundTimer = null;
    }
    sounds.stopTensionMusic();
    sounds.playFanfare();

    this.app.roomStatus = 'STOP_COLLECTING';
    this.stopCallerId = callerId || null;
    this.stopCallerName = callerName || null;

    const alertBanner = document.getElementById('host-stop-alert-banner');
    const alertText = document.getElementById('host-stop-alert-text');
    if (alertBanner && alertText) {
      alertBanner.classList.remove('hidden');
      if (reason === 'STOP_CALLED' && callerName) {
        alertText.innerText = `🛑 ¡${callerName.toUpperCase()} GRITÓ ¡STOP!! Recolectando palabras de todos los teléfonos...`;
      } else if (reason === 'HOST_CLOSED') {
        alertText.innerText = '🛑 ¡Ronda cerrada por el anfitrión! Recolectando respuestas...';
      } else {
        alertText.innerText = '⏰ ¡TIEMPO AGOTADO! Recolectando palabras de todos los teléfonos...';
      }
    }

    this.renderHostStopLivePlayers();

    // Notificar a los celulares para que envíen automáticamente lo que llevan escrito
    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'STOP_COLLECTING',
      module: 'STOP',
      stopRoundToken: this.stopRoundToken,
      stopLetter: this.stopCurrentLetter,
      stopCallerId: this.stopCallerId,
      stopCallerName: this.stopCallerName,
      collectReason: reason
    });

    // Verificar si ya todos enviaron
    const totalPlayers = Object.keys(this.app.players).length;
    const submittedPlayers = Object.keys(this.app.players).filter(pid => Boolean(this.stopSubmissions[pid])).length;
    if (totalPlayers === 0 || submittedPlayers >= totalPlayers) {
      setTimeout(() => {
        if (this.app.roomStatus === 'STOP_COLLECTING') {
          this.openStopReview();
        }
      }, 900);
      return;
    }

    // Ventana de gracia de 3 segundos para que los celulares envíen su auto-submit
    let graceLeft = 3;
    const timerCircle = document.getElementById('host-stop-timer-circle');
    if (timerCircle) timerCircle.innerText = `${graceLeft}s`;

    this.collectTimer = setInterval(() => {
      graceLeft--;
      if (timerCircle) timerCircle.innerText = `${Math.max(0, graceLeft)}s`;
      const nowSubmitted = Object.keys(this.app.players).filter(pid => Boolean(this.stopSubmissions[pid])).length;
      if (graceLeft <= 0 || (totalPlayers > 0 && nowSubmitted >= totalPlayers)) {
        clearInterval(this.collectTimer);
        this.collectTimer = null;
        this.openStopReview();
      }
    }, 1000);
  }

  openStopReview() {
    if (this.app.roomStatus === 'STOP_REVIEW') return;
    this.stopAllTimers();
    sounds.stopTensionMusic();
    this.app.roomStatus = 'STOP_REVIEW';

    document.getElementById('host-stop-play-panel')?.classList.add('hidden');
    document.getElementById('host-stop-review-panel')?.classList.remove('hidden');
    document.getElementById('host-stop-post-commit-controls')?.classList.add('hidden');
    document.getElementById('btn-host-stop-commit')?.classList.remove('hidden');

    const revLetter = document.getElementById('host-stop-review-letter');
    if (revLetter) revLetter.innerText = this.stopCurrentLetter;

    const revSubtitle = document.getElementById('host-stop-review-subtitle');
    if (revSubtitle) {
      revSubtitle.innerText = this.stopCallerName
        ? `🛑 ¡${this.stopCallerName} gritó STOP! Toca cualquier palabra para aprobar ✅ o anular ❌ antes de sumar los puntos.`
        : 'Toca cualquier palabra para aprobar ✅ o anular ❌ antes de sumar los puntos (Única: +100 • Repetida: +50 • Inválida: 0).';
    }

    this.renderStopReviewBoard();

    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'STOP_REVIEW',
      module: 'STOP',
      stopRoundToken: this.stopRoundToken,
      stopLetter: this.stopCurrentLetter,
      stopCallerId: this.stopCallerId,
      stopCallerName: this.stopCallerName
    });
  }

  setStopReviewCategoryFilter(filterVal) {
    sounds.playClick();
    this.stopReviewFilterCat = filterVal;
    this.renderStopReviewBoard();
  }

  toggleStopCellValidity(playerId, catIndex) {
    if (!this.app.isHost || this.stopPointsCommitted) return;
    const evalNow = this.stopLastEval;
    const cell = evalNow?.cellsByCategory?.[catIndex]?.[playerId];
    if (!cell || !cell.rawText) return; // No se puede aprobar una celda vacía

    sounds.playClick();
    if (!this.stopOverrides[playerId]) this.stopOverrides[playerId] = {};
    this.stopOverrides[playerId][catIndex] = !cell.isValid;
    this.renderStopReviewBoard();
  }

  renderStopReviewBoard() {
    const playerIds = Object.keys(this.app.players || {});
    this.stopLastEval = evaluateStopRound({
      submissions: this.stopSubmissions,
      categories: this.stopActiveCategories,
      letter: this.stopCurrentLetter,
      overrides: this.stopOverrides,
      stopCallerId: this.stopCallerId,
      playerIds
    });

    // 1. Pestañas de filtro por categoría
    const tabsEl = document.getElementById('host-stop-review-tabs');
    if (tabsEl) {
      const allActive = this.stopReviewFilterCat === 'ALL';
      tabsEl.innerHTML = `
        <button type="button" onclick="app.stopGames.setStopReviewCategoryFilter('ALL')" class="px-3.5 py-1.5 rounded-xl font-extrabold text-xs shrink-0 transition ${
          allActive ? 'bg-amber-400 text-slate-950 shadow-md' : 'bg-white/15 hover:bg-white/25 text-white'
        }">
          📋 Todas (${this.stopActiveCategories.length})
        </button>
        ${this.stopActiveCategories.map((cat, idx) => {
          const isActive = this.stopReviewFilterCat === idx;
          return `
            <button type="button" onclick="app.stopGames.setStopReviewCategoryFilter(${idx})" class="px-3 py-1.5 rounded-xl font-bold text-xs shrink-0 transition flex items-center gap-1 ${
              isActive ? 'bg-cyan-400 text-slate-950 shadow-md' : 'bg-white/15 hover:bg-white/25 text-white'
            }">
              <span>${cat.icon}</span>
              <span>${this.app.escapeHtml(cat.name)}</span>
            </button>
          `;
        }).join('')}
      `;
    }

    // 2. Resumen provisional de puntos de la ronda
    const miniRankEl = document.getElementById('host-stop-review-ranking');
    if (miniRankEl) {
      const rankList = this.stopLastEval.ranking;
      if (rankList.length === 0) {
        miniRankEl.innerHTML = '<div class="text-xs text-indigo-100/80 italic">No hubo participantes en esta ronda.</div>';
      } else {
        miniRankEl.innerHTML = rankList.map((row, idx) => {
          const p = this.app.players[row.playerId] || { name: 'Jugador', avatar: '🐑' };
          const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `${idx + 1}°`;
          const stopTag = row.stopBonus > 0
            ? `<span class="text-[10px] bg-amber-400 text-slate-950 font-black px-1.5 py-0.5 rounded-md">🛑 +${row.stopBonus}</span>`
            : (row.calledStop ? '<span class="text-[10px] bg-red-500/40 text-red-100 px-1.5 py-0.5 rounded-md font-bold">🛑 STOP</span>' : '');
          return `
            <div class="bg-white/15 border border-white/25 rounded-2xl px-3 py-2 flex items-center justify-between gap-2 text-white shadow">
              <div class="flex items-center gap-2 min-w-0">
                <span class="font-black text-amber-300 text-sm shrink-0">${medal}</span>
                <span class="text-lg shrink-0">${p.avatar || '🐑'}</span>
                <div class="min-w-0">
                  <div class="font-extrabold text-xs sm:text-sm truncate flex items-center gap-1">
                    <span class="truncate">${this.app.escapeHtml(p.name)}</span>
                    ${stopTag}
                  </div>
                  <div class="text-[10px] text-indigo-100/80">
                    🟢 ${row.uniqueCount} única${row.uniqueCount === 1 ? '' : 's'} • 🟡 ${row.repeatedCount} rep.
                  </div>
                </div>
              </div>
              <div class="font-black text-base text-emerald-300 shrink-0">+${row.totalPoints}</div>
            </div>
          `;
        }).join('');
      }
    }

    // 3. Tarjetas interactivas por categoría
    const boardEl = document.getElementById('host-stop-review-grid');
    if (!boardEl) return;

    const visibleIndices = this.stopReviewFilterCat === 'ALL'
      ? this.stopActiveCategories.map((_, i) => i)
      : [this.stopReviewFilterCat];

    const sortedPlayerIds = this.stopLastEval.ranking.map(r => r.playerId);

    boardEl.innerHTML = visibleIndices.map(cIdx => {
      const cat = this.stopActiveCategories[cIdx];
      if (!cat) return '';
      const cellsMap = this.stopLastEval.cellsByCategory[cIdx] || {};

      const rowsHtml = sortedPlayerIds.map(pid => {
        const p = this.app.players[pid] || { name: 'Jugador', avatar: '🐑' };
        const cell = cellsMap[pid];
        if (!cell) return '';

        let chipClass = 'bg-slate-900/50 border-white/10 text-indigo-200/60';
        let badgeHtml = '<span class="text-[11px] font-black px-2 py-0.5 rounded-lg bg-slate-800 text-slate-400">0</span>';
        let statusHint = 'Sin respuesta';

        if (cell.status === 'UNIQUE') {
          chipClass = 'bg-emerald-500/25 hover:bg-emerald-500/35 border-emerald-300/80 text-white';
          badgeHtml = '<span class="text-[11px] font-black px-2 py-0.5 rounded-lg bg-emerald-400 text-slate-950">+100 ✨</span>';
          statusHint = 'Única';
        } else if (cell.status === 'REPEATED') {
          chipClass = 'bg-amber-500/25 hover:bg-amber-500/35 border-amber-300/80 text-white';
          badgeHtml = `<span class="text-[11px] font-black px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950">+50 🔁×${cell.duplicateCount}</span>`;
          statusHint = 'Repetida';
        } else if (cell.status === 'REJECTED' || cell.status === 'INVALID') {
          chipClass = 'bg-rose-500/25 hover:bg-rose-500/35 border-rose-400/70 text-rose-100';
          badgeHtml = '<span class="text-[11px] font-black px-2 py-0.5 rounded-lg bg-rose-500 text-white">0 ❌</span>';
          statusHint = cell.status === 'REJECTED' ? 'Anulada' : `No inicia con ${this.stopCurrentLetter}`;
        }

        const safePid = pid.replace(/'/g, "\\'");
        const clickable = Boolean(cell.rawText) && !this.stopPointsCommitted;
        const clickAttr = clickable ? `onclick="app.stopGames.toggleStopCellValidity('${safePid}', ${cIdx})"` : '';
        const wordDisplay = cell.rawText
          ? `<span class="font-extrabold text-sm sm:text-base ${cell.isValid ? 'text-white' : 'line-through opacity-80'}">${this.app.escapeHtml(cell.rawText)}</span>`
          : '<span class="text-xs italic opacity-60">— vacío —</span>';

        return `
          <button type="button" ${clickAttr} ${clickable ? '' : 'disabled'} class="w-full text-left border-2 ${chipClass} rounded-2xl px-3 py-2.5 flex items-center justify-between gap-2 transition ${clickable ? 'cursor-pointer active:scale-[0.98]' : 'cursor-default'}">
            <div class="min-w-0">
              <div class="flex items-center gap-1.5 text-[11px] text-indigo-100/90 font-bold">
                <span>${p.avatar || '🐑'}</span>
                <span class="truncate">${this.app.escapeHtml(p.name)}</span>
                <span class="opacity-70">• ${statusHint}</span>
              </div>
              <div class="truncate mt-0.5">${wordDisplay}</div>
            </div>
            <div class="shrink-0 flex items-center gap-1.5">
              ${badgeHtml}
            </div>
          </button>
        `;
      }).join('') || '<div class="text-xs text-indigo-100/70 italic py-2">Sin participantes conectados.</div>';

      return `
        <div class="bg-indigo-950/75 border-2 border-white/20 rounded-3xl p-4 shadow-xl space-y-2.5">
          <div class="flex items-center justify-between border-b border-white/15 pb-2">
            <div class="font-black text-base text-white flex items-center gap-2">
              <span class="text-2xl">${cat.icon}</span>
              <span>${this.app.escapeHtml(cat.name)}</span>
            </div>
            <span class="text-[11px] font-black bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-full">
              Letra ${this.stopCurrentLetter}
            </span>
          </div>
          <div class="space-y-2">
            ${rowsHtml}
          </div>
        </div>
      `;
    }).join('');
  }

  commitStopRoundPoints() {
    if (!this.app.isHost || this.stopPointsCommitted) return;
    this.stopPointsCommitted = true;
    sounds.playFanfare();
    if (window.confetti) {
      window.confetti({ particleCount: 90, spread: 70, origin: { y: 0.65 } });
    }

    const evalRes = this.stopLastEval || evaluateStopRound({
      submissions: this.stopSubmissions,
      categories: this.stopActiveCategories,
      letter: this.stopCurrentLetter,
      overrides: this.stopOverrides,
      stopCallerId: this.stopCallerId,
      playerIds: Object.keys(this.app.players)
    });

    const roundSummaryByPlayer = {};

    Object.entries(this.app.players).forEach(([pid, p]) => {
      const row = evalRes.playerTotals[pid];
      const earned = row ? row.totalPoints : 0;
      const validCount = row ? row.validCount : 0;
      const badCount = row ? (row.invalidCount + row.emptyCount) : this.stopActiveCategories.length;

      p.score = (p.score || 0) + earned;
      p.correctCount = (p.correctCount || 0) + validCount;
      p.incorrectCount = (p.incorrectCount || 0) + badCount;
      p.streak = earned > 0 ? (p.streak || 0) + 1 : 0;
      p.lastPointsEarned = earned;
      p.lastResponseTime = null;
      p.lastSpeedRank = null;
      p.matchId = this.app.matchId || p.matchId;
      p.statsVersion = (p.statsVersion || 0) + 1;
      roomSync.registerPlayer(this.app.roomPin, pid, p);

      roundSummaryByPlayer[pid] = {
        totalPoints: earned,
        uniqueCount: row?.uniqueCount || 0,
        repeatedCount: row?.repeatedCount || 0,
        validCount,
        invalidCount: badCount,
        stopBonus: row?.stopBonus || 0,
        calledStop: Boolean(row?.calledStop),
        items: (row?.cells || []).map((c, idx) => ({
          category: this.stopActiveCategories[idx]?.name || '',
          icon: this.stopActiveCategories[idx]?.icon || '🏷️',
          word: c.rawText,
          status: c.status,
          points: c.points
        }))
      };
    });

    const sorted = this.app.getSortedLeaderboard();
    const isLastRound = this.stopRoundIndex + 1 >= this.stopTotalRounds;

    document.getElementById('btn-host-stop-commit')?.classList.add('hidden');
    document.getElementById('host-stop-post-commit-controls')?.classList.remove('hidden');

    const nextBtn = document.getElementById('btn-host-stop-next');
    if (nextBtn) {
      nextBtn.innerHTML = isLastRound
        ? '<span>🏆 Ver Gran Podio Final</span> <span>👑</span>'
        : `<span>🎲 Siguiente Letra (${this.stopRoundIndex + 2}/${this.stopTotalRounds})</span> <span>➡️</span>`;
    }

    this.renderStopReviewBoard();

    this.app.roomStatus = 'STOP_ROUND_RESULT';
    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'STOP_ROUND_RESULT',
      module: 'STOP',
      stopRoundToken: this.stopRoundToken,
      stopLetter: this.stopCurrentLetter,
      stopRoundIndex: this.stopRoundIndex,
      stopTotalRounds: this.stopTotalRounds,
      stopRoundSummary: roundSummaryByPlayer,
      leaderboard: sorted
    });
  }

  // =========================================================================
  // ⚡ ¡BASTA RELÁMPAGO! — FLUJO DEL ANFITRIÓN (TV)
  // =========================================================================

  startBlitzMatch() {
    this.stopAllTimers();
    this.readSetupConfigFromDom();
    ensureSpanishDictionaryLoaded();

    let pool = this.blitzTheme === 'MIXED'
      ? [...WORD_BLITZ_PROMPTS]
      : WORD_BLITZ_PROMPTS.filter(p => p.theme === this.blitzTheme);

    if (pool.length === 0) pool = [...WORD_BLITZ_PROMPTS];
    const shuffled = shuffleArray(pool);
    this.blitzDeck = [];
    while (this.blitzDeck.length < this.blitzTotalRounds) {
      this.blitzDeck.push(...shuffleArray(shuffled));
    }
    this.blitzDeck = this.blitzDeck.slice(0, this.blitzTotalRounds);

    this.blitzRoundIndex = 0;
    this.blitzUsedLetters = [];
    this.app.totalRounds = this.blitzTotalRounds;
    this.app.questionsPerRound = 1;
    this.startBlitzRound(0);
  }

  startBlitzRound(roundIndex) {
    this.stopAllTimers();
    if (roundIndex >= this.blitzTotalRounds) {
      this.app.showFinalPodium();
      return;
    }

    this.blitzRoundIndex = roundIndex;
    this.blitzSubmissions = {};
    this.blitzOverrides = {};
    this.blitzLastEval = null;
    this.blitzPointsCommitted = false;
    this.blitzArrivalSeq = 0;

    const promptObj = this.blitzDeck[roundIndex] || WORD_BLITZ_PROMPTS[0];
    const letter = pickSmartLetterForBlitzPrompt(promptObj.id, this.blitzUsedLetters, this.blitzIncludeHardLetters);
    this.blitzCurrentPrompt = promptObj;
    this.blitzCurrentLetter = letter;
    this.blitzUsedLetters.push(letter);
    this.blitzRoundToken = `blitz_${this.app.matchId || this.app.roomPin}_${roundIndex}_${Date.now()}`;

    this.app.roomStatus = 'BLITZ_PLAYING';
    this.roundTimeLeft = this.blitzTimeLimit;
    this.roundStartPerf = performance.now();
    this.app.switchView('view-host-blitz');

    document.getElementById('host-blitz-play-panel')?.classList.remove('hidden');
    document.getElementById('host-blitz-review-panel')?.classList.add('hidden');
    document.getElementById('host-blitz-post-commit-controls')?.classList.add('hidden');

    const roundBadge = document.getElementById('host-blitz-round-badge');
    if (roundBadge) roundBadge.innerText = `Reto ${roundIndex + 1} de ${this.blitzTotalRounds}`;

    const promptIconEl = document.getElementById('host-blitz-prompt-icon');
    const promptTextEl = document.getElementById('host-blitz-prompt-text');
    const letterEl = document.getElementById('host-blitz-letter-display');
    const timerCircle = document.getElementById('host-blitz-timer-circle');
    const timerBar = document.getElementById('host-blitz-timer-bar');

    if (promptIconEl) promptIconEl.innerText = promptObj.icon || '⚡';
    if (promptTextEl) promptTextEl.innerText = promptObj.prompt;
    if (letterEl) letterEl.innerText = letter;
    if (timerCircle) timerCircle.innerText = this.blitzTimeLimit;
    if (timerBar) timerBar.style.width = '100%';

    this.renderHostBlitzLivePlayers();

    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'BLITZ_PLAYING',
      module: 'WORD_BLITZ',
      blitzRoundToken: this.blitzRoundToken,
      blitzRoundIndex: roundIndex,
      blitzTotalRounds: this.blitzTotalRounds,
      blitzLetter: letter,
      blitzPrompt: promptObj.prompt,
      blitzPromptIcon: promptObj.icon || '⚡',
      blitzTimeLimit: this.blitzTimeLimit,
      blitzStartTime: Date.now()
    });

    sounds.playFanfare();
    sounds.startTensionMusic();
    this.runBlitzRoundTimer();
  }

  runBlitzRoundTimer() {
    if (this.roundTimer) clearInterval(this.roundTimer);
    const timerCircle = document.getElementById('host-blitz-timer-circle');
    const timerBar = document.getElementById('host-blitz-timer-bar');

    this.roundTimer = setInterval(() => {
      this.roundTimeLeft--;
      if (timerCircle) timerCircle.innerText = Math.max(0, this.roundTimeLeft);
      if (timerBar) {
        const pct = Math.max(0, (this.roundTimeLeft / this.blitzTimeLimit) * 100);
        timerBar.style.width = `${pct}%`;
      }
      sounds.playTick();

      const totalPlayers = Object.keys(this.app.players).length;
      const answeredCount = Object.keys(this.app.players).filter(pid => Boolean(this.blitzSubmissions[pid])).length;
      if (this.roundTimeLeft <= 0) {
        this.triggerBlitzCollect();
      } else if (this.app.autoCloseOnAllAnswered && totalPlayers > 0 && answeredCount >= totalPlayers) {
        this.openBlitzReview();
      }
    }, 1000);
  }

  renderHostBlitzLivePlayers() {
    const listEl = document.getElementById('host-blitz-live-players');
    const countEl = document.getElementById('host-blitz-submitted-count');
    const totalEl = document.getElementById('host-blitz-total-players');
    const playerEntries = Object.entries(this.app.players || {});
    const submittedCount = Object.keys(this.app.players).filter(pid => Boolean(this.blitzSubmissions[pid])).length;

    if (countEl) countEl.innerText = submittedCount;
    if (totalEl) totalEl.innerText = playerEntries.length;
    if (!listEl) return;

    if (playerEntries.length === 0) {
      listEl.innerHTML = '<div class="text-xs text-indigo-100/70 italic">Esperando jugadores conectados...</div>';
      return;
    }

    listEl.innerHTML = playerEntries.map(([pid, p]) => {
      const sub = this.blitzSubmissions[pid];
      return `
        <div class="border-2 ${sub ? 'bg-emerald-500/25 border-emerald-300' : 'bg-white/10 border-white/20'} rounded-2xl px-3 py-2 flex items-center justify-between gap-2 text-white shadow">
          <div class="flex items-center gap-2 min-w-0">
            <span class="text-xl shrink-0">${p.avatar || '🐑'}</span>
            <span class="font-bold text-xs sm:text-sm truncate">${this.app.escapeHtml(p.name)}</span>
          </div>
          ${sub
            ? '<span class="text-[10px] bg-emerald-400 text-slate-950 px-2 py-0.5 rounded-full font-black">⚡ Enviada</span>'
            : '<span class="text-[10px] bg-white/15 text-amber-200 px-2 py-0.5 rounded-full font-bold">💭 Pensando...</span>'
          }
        </div>
      `;
    }).join('');
  }

  handleHostBlitzSubmission(playerId, answerData) {
    if (!this.app.isHost) return;
    if (this.app.roomStatus !== 'BLITZ_PLAYING' && this.app.roomStatus !== 'BLITZ_COLLECTING') return;
    if (!answerData || answerData.roundToken !== this.blitzRoundToken) return;

    const serverTimeMs = (answerData.serverTime && typeof answerData.serverTime.toMillis === 'function')
      ? answerData.serverTime.toMillis()
      : null;

    if (this.blitzSubmissions[playerId]) {
      if (this.blitzSubmissions[playerId].serverTimeMs === null && serverTimeMs !== null) {
        this.blitzSubmissions[playerId].serverTimeMs = serverTimeMs;
      }
      return;
    }

    const hostElapsedMs = Math.max(0, performance.now() - this.roundStartPerf);
    this.blitzArrivalSeq += 1;

    this.blitzSubmissions[playerId] = {
      word: String(answerData.word || '').trim(),
      hostElapsedMs,
      serverTimeMs,
      clientTimeTaken: Number.isFinite(answerData.clientTimeTaken) && answerData.clientTimeTaken > 0
        ? answerData.clientTimeTaken
        : null,
      arrivalOrder: this.blitzArrivalSeq
    };

    sounds.playClick();
    this.renderHostBlitzLivePlayers();

    const totalPlayers = Object.keys(this.app.players).length;
    const submittedCount = Object.keys(this.app.players).filter(pid => Boolean(this.blitzSubmissions[pid])).length;
    if (this.app.autoCloseOnAllAnswered && totalPlayers > 0 && submittedCount >= totalPlayers) {
      this.openBlitzReview();
    }
  }

  triggerBlitzCollect() {
    if (this.app.roomStatus !== 'BLITZ_PLAYING') return;
    if (this.roundTimer) {
      clearInterval(this.roundTimer);
      this.roundTimer = null;
    }
    sounds.stopTensionMusic();
    this.app.roomStatus = 'BLITZ_COLLECTING';

    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'BLITZ_COLLECTING',
      module: 'WORD_BLITZ',
      blitzRoundToken: this.blitzRoundToken,
      blitzLetter: this.blitzCurrentLetter
    });

    let grace = 2;
    this.collectTimer = setInterval(() => {
      grace--;
      const totalPlayers = Object.keys(this.app.players).length;
      const submittedCount = Object.keys(this.app.players).filter(pid => Boolean(this.blitzSubmissions[pid])).length;
      if (grace <= 0 || totalPlayers === 0 || submittedCount >= totalPlayers) {
        clearInterval(this.collectTimer);
        this.collectTimer = null;
        this.openBlitzReview();
      }
    }, 900);
  }

  forceEndBlitzRound() {
    if (!this.app.isHost) return;
    sounds.playClick();
    this.triggerBlitzCollect();
  }

  openBlitzReview() {
    if (this.app.roomStatus === 'BLITZ_REVIEW') return;
    this.stopAllTimers();
    sounds.stopTensionMusic();
    sounds.playFanfare();
    this.app.roomStatus = 'BLITZ_REVIEW';

    document.getElementById('host-blitz-play-panel')?.classList.add('hidden');
    document.getElementById('host-blitz-review-panel')?.classList.remove('hidden');
    document.getElementById('host-blitz-post-commit-controls')?.classList.add('hidden');
    document.getElementById('btn-host-blitz-commit')?.classList.remove('hidden');

    const titleEl = document.getElementById('host-blitz-review-prompt');
    const letterEl = document.getElementById('host-blitz-review-letter');
    if (titleEl && this.blitzCurrentPrompt) {
      titleEl.innerText = `${this.blitzCurrentPrompt.icon || '⚡'} ${this.blitzCurrentPrompt.prompt}`;
    }
    if (letterEl) letterEl.innerText = this.blitzCurrentLetter;

    this.renderBlitzReviewBoard();

    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'BLITZ_REVIEW',
      module: 'WORD_BLITZ',
      blitzRoundToken: this.blitzRoundToken,
      blitzLetter: this.blitzCurrentLetter,
      blitzPrompt: this.blitzCurrentPrompt?.prompt || ''
    });
  }

  toggleBlitzPlayerValidity(playerId) {
    if (!this.app.isHost || this.blitzPointsCommitted) return;
    const entry = this.blitzLastEval?.resultsByPlayer?.[playerId];
    if (!entry || !entry.word) return;
    sounds.playClick();
    this.blitzOverrides[playerId] = !entry.isValid;
    this.renderBlitzReviewBoard();
  }

  setBlitzPlayerValidity(playerId, isValid) {
    if (!this.app.isHost || this.blitzPointsCommitted) return;
    const entry = this.blitzLastEval?.resultsByPlayer?.[playerId];
    if (!entry || !entry.word) return;
    sounds.playClick();
    this.blitzOverrides[playerId] = Boolean(isValid);
    this.renderBlitzReviewBoard();
  }

  approveAllBlitzSuspects() {
    if (!this.app.isHost || this.blitzPointsCommitted) return;
    const suspects = this.blitzLastEval?.suspectList || [];
    if (suspects.length === 0) return;
    sounds.playClick();
    suspects.forEach(r => {
      if (r.word) this.blitzOverrides[r.playerId] = true;
    });
    this.renderBlitzReviewBoard();
  }

  renderBlitzReviewBoard() {
    const playerIds = Object.keys(this.app.players || {});
    const promptId = this.blitzCurrentPrompt?.id || null;
    this.blitzLastEval = evaluateWordBlitzRound({
      submissions: this.blitzSubmissions,
      letter: this.blitzCurrentLetter,
      timeLimit: this.blitzTimeLimit,
      overrides: this.blitzOverrides,
      playerIds,
      validateAnswer: (word, letter) => validateBlitzAnswer(word, promptId, letter)
    });

    const examplesBar = document.getElementById('host-blitz-examples-bar');
    if (examplesBar) {
      const examples = getBlitzPromptExamples(promptId, this.blitzCurrentLetter, 6);
      if (examples.length > 0) {
        examplesBar.classList.remove('hidden');
        examplesBar.innerText = `💡 Ejemplos con "${this.blitzCurrentLetter}": ${examples.join(', ')}`;
      } else {
        examplesBar.classList.add('hidden');
        examplesBar.innerText = '';
      }
    }

    const suspectPanel = document.getElementById('host-blitz-suspect-panel');
    const suspectListEl = document.getElementById('host-blitz-suspect-list');
    const suspectCountEl = document.getElementById('host-blitz-suspect-count');
    const approveAllBtn = document.getElementById('btn-host-blitz-approve-all-suspects');
    const uniqueEl = document.getElementById('host-blitz-unique-list');
    const clashEl = document.getElementById('host-blitz-clash-list');
    const invalidEl = document.getElementById('host-blitz-invalid-list');

    const suspects = this.blitzLastEval.suspectList || [];
    if (suspectPanel && suspectListEl) {
      if (suspects.length === 0) {
        suspectPanel.classList.add('hidden');
        suspectListEl.innerHTML = '';
      } else {
        suspectPanel.classList.remove('hidden');
        if (suspectCountEl) suspectCountEl.innerText = String(suspects.length);
        if (approveAllBtn) {
          approveAllBtn.classList.toggle('hidden', this.blitzPointsCommitted || suspects.length < 2);
        }
        suspectListEl.innerHTML = suspects.map(r => {
          const p = this.app.players[r.playerId] || { name: 'Jugador', avatar: '🐑' };
          const safePid = r.playerId.replace(/'/g, "\\'");
          const canAct = !this.blitzPointsCommitted;
          return `
            <div class="bg-rose-600/40 border-2 border-rose-300 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-white shadow-lg">
              <div class="flex items-start gap-2.5 min-w-0">
                <span class="text-2xl shrink-0">🔴</span>
                <div class="min-w-0">
                  <div class="font-black text-base sm:text-lg text-white break-words">"${this.app.escapeHtml(r.word)}"</div>
                  <div class="text-xs text-rose-100 flex items-center gap-1.5 flex-wrap">
                    <span>${p.avatar || '🐑'}</span>
                    <span class="font-bold">${this.app.escapeHtml(p.name)}</span>
                    ${r.responseTime !== null ? `<span>• ⏱️ ${formatResponseTime(r.responseTime)}</span>` : ''}
                  </div>
                  <div class="mt-1 inline-block text-[11px] font-bold bg-rose-950/75 border border-rose-300/60 text-rose-200 px-2 py-0.5 rounded-lg">
                    ⚠️ ${this.app.escapeHtml(r.kbReason || 'No coincide con la base de este reto')}
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                ${canAct ? `
                  <button type="button" onclick="app.stopGames.setBlitzPlayerValidity('${safePid}', true)" class="btn-3d px-3 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs border border-white">
                    ✅ Validar
                  </button>
                  <button type="button" onclick="app.stopGames.setBlitzPlayerValidity('${safePid}', false)" class="btn-3d px-3 py-2 rounded-xl bg-rose-950/90 hover:bg-rose-900 text-rose-100 font-black text-xs border border-rose-300/70">
                    ❌ Anular
                  </button>
                ` : '<span class="text-xs font-black text-rose-200 bg-rose-950/70 px-2.5 py-1 rounded-lg">0 pts</span>'}
              </div>
            </div>
          `;
        }).join('');
      }
    }

    if (uniqueEl) {
      if (this.blitzLastEval.uniqueList.length === 0) {
        uniqueEl.innerHTML = '<div class="text-xs text-emerald-100/70 italic py-2">Ninguna palabra única válida en este reto.</div>';
      } else {
        const medals = ['🥇', '🥈', '🥉'];
        uniqueEl.innerHTML = this.blitzLastEval.uniqueList.map((r, idx) => {
          const p = this.app.players[r.playerId] || { name: 'Jugador', avatar: '🐑' };
          const safePid = r.playerId.replace(/'/g, "\\'");
          const clickable = !this.blitzPointsCommitted;
          const kbBadge = r.reason === 'APPROVED' && r.kbStatus === 'SUSPECT'
            ? '<span class="bg-cyan-300 text-slate-950 font-black px-1.5 py-0.5 rounded text-[10px]">✓ Validada</span>'
            : (r.kbStatus === 'VERIFIED'
              ? '<span class="bg-emerald-300/25 border border-emerald-200/50 text-emerald-100 font-bold px-1.5 py-0.5 rounded text-[10px]">✓ En base</span>'
              : '');
          return `
            <button type="button" ${clickable ? `onclick="app.stopGames.toggleBlitzPlayerValidity('${safePid}')"` : 'disabled'} class="w-full text-left bg-emerald-500/25 hover:bg-emerald-500/35 border-2 border-emerald-300/80 rounded-2xl p-3 flex items-center justify-between gap-2 text-white shadow-lg transition" title="${clickable ? 'Tocar para anular' : ''}">
              <div class="flex items-center gap-2.5 min-w-0">
                <span class="text-xl shrink-0">${medals[idx] || `${idx + 1}°`}</span>
                <span class="text-xl shrink-0">${p.avatar || '🐑'}</span>
                <div class="min-w-0">
                  <div class="font-black text-base text-white truncate">"${this.app.escapeHtml(r.word)}"</div>
                  <div class="text-[11px] text-emerald-100 flex items-center gap-1.5 flex-wrap">
                    <span class="font-bold">${this.app.escapeHtml(p.name)}</span>
                    ${r.responseTime !== null ? `<span>• ⏱️ ${formatResponseTime(r.responseTime)}</span>` : ''}
                    ${r.speedBonus > 0 ? `<span class="bg-amber-400 text-slate-950 font-black px-1.5 py-0.5 rounded text-[10px]">+${r.speedBonus} ⚡</span>` : ''}
                    ${kbBadge}
                  </div>
                </div>
              </div>
              <div class="font-black text-lg text-emerald-300 shrink-0">+${r.pointsEarned}</div>
            </button>
          `;
        }).join('');
      }
    }

    if (clashEl) {
      if (this.blitzLastEval.clashGroups.length === 0) {
        clashEl.innerHTML = '<div class="text-xs text-amber-100/70 italic py-2">¡Sin choques de mentes esta ronda! Todos pensaron distinto.</div>';
      } else {
        clashEl.innerHTML = this.blitzLastEval.clashGroups.map(group => `
          <div class="bg-amber-500/20 border-2 border-amber-300/70 rounded-2xl p-3 space-y-2 shadow-lg">
            <div class="flex items-center justify-between gap-2">
              <span class="font-black text-base text-amber-200">💥 "${this.app.escapeHtml(group.displayWord)}"</span>
              <span class="text-[11px] font-black bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full">Repetida ×${group.players.length} • +${BLITZ_SCORING.REPEATED_POINTS} c/u</span>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${group.players.map(r => {
                const p = this.app.players[r.playerId] || { name: 'Jugador', avatar: '🐑' };
                const safePid = r.playerId.replace(/'/g, "\\'");
                const clickable = !this.blitzPointsCommitted;
                return `
                  <button type="button" ${clickable ? `onclick="app.stopGames.toggleBlitzPlayerValidity('${safePid}')"` : 'disabled'} class="px-2.5 py-1 rounded-xl bg-white/15 hover:bg-rose-500/40 border border-white/30 text-white text-xs font-bold flex items-center gap-1 transition" title="Tocar para anular">
                    <span>${p.avatar || '🐑'}</span>
                    <span>${this.app.escapeHtml(p.name)}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `).join('');
      }
    }

    if (invalidEl) {
      if (this.blitzLastEval.invalidList.length === 0) {
        invalidEl.innerHTML = '<div class="text-xs text-indigo-100/70 italic py-1">¡Todos enviaron palabras válidas!</div>';
      } else {
        invalidEl.innerHTML = this.blitzLastEval.invalidList.map(r => {
          const p = this.app.players[r.playerId] || { name: 'Jugador', avatar: '🐑' };
          const safePid = r.playerId.replace(/'/g, "\\'");
          const clickable = Boolean(r.word) && !this.blitzPointsCommitted;
          return `
            <button type="button" ${clickable ? `onclick="app.stopGames.toggleBlitzPlayerValidity('${safePid}')"` : 'disabled'} class="px-3 py-2 rounded-2xl bg-rose-500/20 ${clickable ? 'hover:bg-emerald-500/25 cursor-pointer' : 'opacity-65 cursor-default'} border border-rose-300/50 text-rose-100 text-xs flex items-center gap-2 transition">
              <span>${p.avatar || '🐑'}</span>
              <span class="font-bold">${this.app.escapeHtml(p.name)}:</span>
              <span class="${r.word ? 'line-through' : 'italic'}">${r.word ? this.app.escapeHtml(r.word) : 'Sin respuesta'}</span>
              <span class="font-black text-rose-300">0 pts</span>
            </button>
          `;
        }).join('');
      }
    }
  }

  commitBlitzRoundPoints() {
    if (!this.app.isHost || this.blitzPointsCommitted) return;
    this.blitzPointsCommitted = true;
    sounds.playFanfare();
    if (window.confetti) {
      window.confetti({ particleCount: 90, spread: 70, origin: { y: 0.65 } });
    }

    const promptId = this.blitzCurrentPrompt?.id || null;
    const evalRes = this.blitzLastEval || evaluateWordBlitzRound({
      submissions: this.blitzSubmissions,
      letter: this.blitzCurrentLetter,
      timeLimit: this.blitzTimeLimit,
      overrides: this.blitzOverrides,
      playerIds: Object.keys(this.app.players),
      validateAnswer: (word, letter) => validateBlitzAnswer(word, promptId, letter)
    });

    const roundResults = {};

    Object.entries(this.app.players).forEach(([pid, p]) => {
      const r = evalRes.resultsByPlayer[pid];
      const earned = r ? r.pointsEarned : 0;
      const isValid = Boolean(r && r.isValid);

      p.score = (p.score || 0) + earned;
      if (isValid) {
        p.streak = (p.streak || 0) + 1;
        p.correctCount = (p.correctCount || 0) + 1;
        if (r.responseTime !== null) {
          p.totalCorrectTime = Number(((p.totalCorrectTime || 0) + r.responseTime).toFixed(2));
        }
      } else {
        p.streak = 0;
        p.incorrectCount = (p.incorrectCount || 0) + 1;
      }
      p.lastPointsEarned = earned;
      p.lastResponseTime = r?.responseTime ?? null;
      p.lastSpeedRank = r?.speedRank ?? null;
      p.matchId = this.app.matchId || p.matchId;
      p.statsVersion = (p.statsVersion || 0) + 1;
      roomSync.registerPlayer(this.app.roomPin, pid, p);

      roundResults[pid] = {
        word: r?.word || '',
        status: r?.status || 'EMPTY',
        pointsEarned: earned,
        responseTime: r?.responseTime ?? null,
        speedRank: r?.speedRank ?? null,
        speedBonus: r?.speedBonus || 0,
        duplicateCount: r?.duplicateCount || 0
      };
    });

    const sorted = this.app.getSortedLeaderboard();
    const isLastRound = this.blitzRoundIndex + 1 >= this.blitzTotalRounds;

    document.getElementById('btn-host-blitz-commit')?.classList.add('hidden');
    document.getElementById('host-blitz-post-commit-controls')?.classList.remove('hidden');

    const nextBtn = document.getElementById('btn-host-blitz-next');
    if (nextBtn) {
      nextBtn.innerHTML = isLastRound
        ? '<span>🏆 Ver Gran Podio Final</span> <span>👑</span>'
        : `<span>⚡ Siguiente Reto (${this.blitzRoundIndex + 2}/${this.blitzTotalRounds})</span> <span>➡️</span>`;
    }

    this.renderBlitzReviewBoard();

    this.app.roomStatus = 'BLITZ_ROUND_RESULT';
    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'BLITZ_ROUND_RESULT',
      module: 'WORD_BLITZ',
      blitzRoundToken: this.blitzRoundToken,
      blitzLetter: this.blitzCurrentLetter,
      blitzPrompt: this.blitzCurrentPrompt?.prompt || '',
      blitzRoundResults: roundResults,
      leaderboard: sorted
    });
  }

  // Navegación común desde Leaderboard o botones Siguiente
  nextRoundOrPodium() {
    sounds.playClick();
    if (this.app.activeModule === 'STOP') {
      if (this.stopRoundIndex + 1 >= this.stopTotalRounds) {
        this.app.showFinalPodium();
      } else {
        this.startStopRound(this.stopRoundIndex + 1);
      }
      return;
    }
    if (this.app.activeModule === 'WORD_BLITZ') {
      if (this.blitzRoundIndex + 1 >= this.blitzTotalRounds) {
        this.app.showFinalPodium();
      } else {
        this.startBlitzRound(this.blitzRoundIndex + 1);
      }
    }
  }

  getLeaderboardLabels() {
    if (this.app.activeModule === 'STOP') {
      const done = this.stopRoundIndex + 1;
      const isLast = done >= this.stopTotalRounds;
      return {
        title: isLast ? `<span>🏆</span> TABLA FINAL ¡STOP! (${this.stopTotalRounds} Letras)` : `<span>🛑</span> POSICIONES TRAS LETRA "${this.stopCurrentLetter}" (${done}/${this.stopTotalRounds})`,
        subtitle: isLast ? '¡Todas las letras completadas! Mira quién domina el tablero.' : 'Puntajes acumulados en la partida de ¡STOP!',
        nextBtn: isLast ? '<span>🏆 Ver Gran Podio Final</span> <span>👑</span>' : `<span>🎲 Siguiente Letra (${done + 1}/${this.stopTotalRounds})</span> <span>➡️</span>`
      };
    }
    if (this.app.activeModule === 'WORD_BLITZ') {
      const done = this.blitzRoundIndex + 1;
      const isLast = done >= this.blitzTotalRounds;
      return {
        title: isLast ? `<span>🏆</span> TABLA FINAL BASTA RELÁMPAGO` : `<span>⚡</span> POSICIONES (Reto ${done} de ${this.blitzTotalRounds})`,
        subtitle: isLast ? '¡Todos los retos relámpago completados!' : 'Las palabras únicas rápidas suman hasta 1,000 pts',
        nextBtn: isLast ? '<span>🏆 Ver Gran Podio Final</span> <span>👑</span>' : `<span>⚡ Siguiente Reto (${done + 1}/${this.blitzTotalRounds})</span> <span>➡️</span>`
      };
    }
    return null;
  }

  handlePlayerKicked(playerId) {
    delete this.stopSubmissions[playerId];
    delete this.blitzSubmissions[playerId];
    if (this.app.roomStatus === 'STOP_PLAYING' || this.app.roomStatus === 'STOP_COLLECTING') {
      this.renderHostStopLivePlayers();
      const total = Object.keys(this.app.players).length;
      const subs = Object.keys(this.app.players).filter(pid => Boolean(this.stopSubmissions[pid])).length;
      if (total > 0 && subs >= total) this.openStopReview();
    } else if (this.app.roomStatus === 'STOP_REVIEW') {
      this.renderStopReviewBoard();
    } else if (this.app.roomStatus === 'BLITZ_PLAYING' || this.app.roomStatus === 'BLITZ_COLLECTING') {
      this.renderHostBlitzLivePlayers();
      const total = Object.keys(this.app.players).length;
      const subs = Object.keys(this.app.players).filter(pid => Boolean(this.blitzSubmissions[pid])).length;
      if (total > 0 && subs >= total) this.openBlitzReview();
    } else if (this.app.roomStatus === 'BLITZ_REVIEW') {
      this.renderBlitzReviewBoard();
    }
  }

  // =========================================================================
  // 📱 CELULAR DEL JUGADOR — MANEJADOR DE ESTADOS STOP Y BLITZ
  // =========================================================================

  handlePlayerRoomUpdate(roomData) {
    const status = roomData?.status;
    if (!status) return false;

    // ---- 🛑 ¡STOP! EN EL CELULAR ----
    if (status === 'STOP_SPINNING') {
      this.app.switchView('view-player-stop');
      this.syncPlayerStopHeader(roomData);
      document.getElementById('player-stop-spinning-box')?.classList.remove('hidden');
      document.getElementById('player-stop-form-box')?.classList.add('hidden');
      document.getElementById('player-stop-wait-box')?.classList.add('hidden');
      document.getElementById('player-stop-result-box')?.classList.add('hidden');
      return true;
    }

    if (status === 'STOP_PLAYING') {
      const token = roomData.stopRoundToken;
      const isNewRound = this.playerStopRoundToken !== token;

      if ((roomData.stopRoundIndex ?? 0) === 0 && isNewRound) {
        this.app.myScore = 0;
        this.app.myStreak = 0;
        this.app.maxStreak = 0;
        this.app.myCorrectCount = 0;
        this.app.myIncorrectCount = 0;
        this.app.savePlayerSession();
      }

      this.app.switchView('view-player-stop');
      this.syncPlayerStopHeader(roomData);

      if (isNewRound) {
        this.playerStopRoundToken = token;
        this.playerStopSubmitted = false;
        this.playerStopLetter = roomData.stopLetter || 'A';
        this.playerStopCategories = Array.isArray(roomData.stopCategories) ? roomData.stopCategories : [];
        this.app.playerQStartPerf = performance.now();
        this.renderPlayerStopForm();
      }

      document.getElementById('player-stop-spinning-box')?.classList.add('hidden');
      document.getElementById('player-stop-result-box')?.classList.add('hidden');
      if (this.playerStopSubmitted) {
        document.getElementById('player-stop-form-box')?.classList.add('hidden');
        document.getElementById('player-stop-wait-box')?.classList.remove('hidden');
      } else {
        document.getElementById('player-stop-wait-box')?.classList.add('hidden');
        document.getElementById('player-stop-form-box')?.classList.remove('hidden');
      }
      return true;
    }

    if (status === 'STOP_COLLECTING') {
      this.app.switchView('view-player-stop');
      this.syncPlayerStopHeader(roomData);

      // Enviar automáticamente lo que el jugador llevaba escrito si aún no había enviado
      if (!this.playerStopSubmitted && this.playerStopRoundToken === roomData.stopRoundToken) {
        this.submitPlayerStopAnswers(false, true);
      }

      document.getElementById('player-stop-spinning-box')?.classList.add('hidden');
      document.getElementById('player-stop-form-box')?.classList.add('hidden');
      document.getElementById('player-stop-result-box')?.classList.add('hidden');
      document.getElementById('player-stop-wait-box')?.classList.remove('hidden');

      const waitTitle = document.getElementById('player-stop-wait-title');
      const waitDesc = document.getElementById('player-stop-wait-desc');
      if (waitTitle && waitDesc) {
        if (roomData.stopCallerName) {
          waitTitle.innerText = `🛑 ¡${roomData.stopCallerName} gritó STOP!`;
          waitDesc.innerText = 'Tus palabras escritas se enviaron automáticamente. Prepárate para la revisión en pantalla...';
        } else {
          waitTitle.innerText = '⏰ ¡Ronda Finalizada!';
          waitDesc.innerText = 'Tus palabras se enviaron automáticamente para revisión...';
        }
      }
      return true;
    }

    if (status === 'STOP_REVIEW') {
      this.app.switchView('view-player-stop');
      this.syncPlayerStopHeader(roomData);
      document.getElementById('player-stop-spinning-box')?.classList.add('hidden');
      document.getElementById('player-stop-form-box')?.classList.add('hidden');
      document.getElementById('player-stop-result-box')?.classList.add('hidden');
      document.getElementById('player-stop-wait-box')?.classList.remove('hidden');

      const waitTitle = document.getElementById('player-stop-wait-title');
      const waitDesc = document.getElementById('player-stop-wait-desc');
      if (waitTitle) waitTitle.innerText = `🔍 Revisando Letra "${roomData.stopLetter || this.playerStopLetter}"`;
      if (waitDesc) waitDesc.innerText = 'Mira la pantalla principal mientras el anfitrión valida las palabras de todos...';
      return true;
    }

    if (status === 'STOP_ROUND_RESULT') {
      this.app.switchView('view-player-stop');
      const myEntry = Array.isArray(roomData.leaderboard)
        ? roomData.leaderboard.find(p => p.id === this.app.myPlayerId)
        : null;
      if (myEntry) {
        this.app.myScore = myEntry.score || 0;
        this.app.myStreak = myEntry.streak || 0;
        if (this.app.myStreak > this.app.maxStreak) this.app.maxStreak = this.app.myStreak;
        if (typeof myEntry.correctCount === 'number') this.app.myCorrectCount = myEntry.correctCount;
        if (typeof myEntry.incorrectCount === 'number') this.app.myIncorrectCount = myEntry.incorrectCount;
        this.app.savePlayerSession();
      }
      this.syncPlayerStopHeader(roomData);

      document.getElementById('player-stop-spinning-box')?.classList.add('hidden');
      document.getElementById('player-stop-form-box')?.classList.add('hidden');
      document.getElementById('player-stop-wait-box')?.classList.add('hidden');
      document.getElementById('player-stop-result-box')?.classList.remove('hidden');

      const mySummary = roomData.stopRoundSummary?.[this.app.myPlayerId];
      const isFirst = this.playerStopResultToken !== roomData.stopRoundToken;
      if (isFirst) {
        this.playerStopResultToken = roomData.stopRoundToken;
        if ((mySummary?.totalPoints || 0) > 0) sounds.playCorrect();
        else sounds.playWrong();
      }

      const ptsEl = document.getElementById('player-stop-result-points');
      const metaEl = document.getElementById('player-stop-result-meta');
      const listEl = document.getElementById('player-stop-result-items');

      if (ptsEl) ptsEl.innerText = `+${(mySummary?.totalPoints || 0).toLocaleString()} puntos`;
      if (metaEl) {
        const bits = [
          `🟢 ${mySummary?.uniqueCount || 0} únicas`,
          `🟡 ${mySummary?.repeatedCount || 0} repetidas`
        ];
        if (mySummary?.stopBonus > 0) bits.push(`🛑 +${mySummary.stopBonus} bono STOP`);
        metaEl.innerText = bits.join(' • ');
      }
      if (listEl) {
        const items = mySummary?.items || [];
        listEl.innerHTML = items.map(it => {
          const badge = it.status === 'UNIQUE'
            ? '<span class="bg-emerald-400 text-slate-950 font-black px-2 py-0.5 rounded-lg text-[11px]">+100</span>'
            : it.status === 'REPEATED'
              ? '<span class="bg-amber-400 text-slate-950 font-black px-2 py-0.5 rounded-lg text-[11px]">+50</span>'
              : '<span class="bg-rose-500 text-white font-black px-2 py-0.5 rounded-lg text-[11px]">0</span>';
          return `
            <div class="bg-white/10 border border-white/15 rounded-xl px-2.5 py-1.5 sm:px-3 sm:py-2 flex items-center justify-between gap-1.5 sm:gap-2 text-xs">
              <div class="min-w-0 text-left">
                <div class="text-[10px] text-indigo-200 font-bold truncate">${it.icon} ${this.app.escapeHtml(it.category)}</div>
                <div class="font-extrabold text-white truncate">${it.word ? this.app.escapeHtml(it.word) : '— vacío —'}</div>
              </div>
              ${badge}
            </div>
          `;
        }).join('');
      }
      return true;
    }

    // ---- ⚡ ¡BASTA RELÁMPAGO! EN EL CELULAR ----
    if (status === 'BLITZ_PLAYING') {
      const token = roomData.blitzRoundToken;
      const isNewRound = this.playerBlitzRoundToken !== token;

      if ((roomData.blitzRoundIndex ?? 0) === 0 && isNewRound) {
        this.app.myScore = 0;
        this.app.myStreak = 0;
        this.app.maxStreak = 0;
        this.app.myCorrectCount = 0;
        this.app.myIncorrectCount = 0;
        this.app.savePlayerSession();
      }

      this.app.switchView('view-player-blitz');
      this.syncPlayerBlitzHeader(roomData);

      if (isNewRound) {
        this.playerBlitzRoundToken = token;
        this.playerBlitzSubmitted = false;
        this.playerBlitzLetter = roomData.blitzLetter || 'A';
        this.playerBlitzStartPerf = performance.now();

        const pIcon = document.getElementById('player-blitz-prompt-icon');
        const pText = document.getElementById('player-blitz-prompt-text');
        const pLetter = document.getElementById('player-blitz-letter-badge');
        const input = document.getElementById('player-blitz-input');
        if (pIcon) pIcon.innerText = roomData.blitzPromptIcon || '⚡';
        if (pText) pText.innerText = roomData.blitzPrompt || '';
        if (pLetter) pLetter.innerText = this.playerBlitzLetter;
        if (input) {
          input.value = '';
          input.placeholder = `Escribe una palabra con "${this.playerBlitzLetter}"...`;
          setTimeout(() => input.focus(), 120);
        }
        this.onPlayerBlitzInput();
      }

      document.getElementById('player-blitz-result-box')?.classList.add('hidden');
      if (this.playerBlitzSubmitted) {
        document.getElementById('player-blitz-form-box')?.classList.add('hidden');
        document.getElementById('player-blitz-wait-box')?.classList.remove('hidden');
      } else {
        document.getElementById('player-blitz-wait-box')?.classList.add('hidden');
        document.getElementById('player-blitz-form-box')?.classList.remove('hidden');
      }
      return true;
    }

    if (status === 'BLITZ_COLLECTING') {
      this.app.switchView('view-player-blitz');
      this.syncPlayerBlitzHeader(roomData);
      if (!this.playerBlitzSubmitted && this.playerBlitzRoundToken === roomData.blitzRoundToken) {
        const val = (document.getElementById('player-blitz-input')?.value || '').trim();
        if (val) {
          this.submitPlayerBlitzWord(true);
        } else {
          this.playerBlitzSubmitted = true;
        }
      }
      document.getElementById('player-blitz-form-box')?.classList.add('hidden');
      document.getElementById('player-blitz-result-box')?.classList.add('hidden');
      document.getElementById('player-blitz-wait-box')?.classList.remove('hidden');
      const wTitle = document.getElementById('player-blitz-wait-title');
      if (wTitle) wTitle.innerText = '⏰ ¡Tiempo! Recolectando palabras...';
      return true;
    }

    if (status === 'BLITZ_REVIEW') {
      this.app.switchView('view-player-blitz');
      this.syncPlayerBlitzHeader(roomData);
      document.getElementById('player-blitz-form-box')?.classList.add('hidden');
      document.getElementById('player-blitz-result-box')?.classList.add('hidden');
      document.getElementById('player-blitz-wait-box')?.classList.remove('hidden');
      const wTitle = document.getElementById('player-blitz-wait-title');
      const wDesc = document.getElementById('player-blitz-wait-desc');
      if (wTitle) wTitle.innerText = '🔍 ¡Descubre si tu palabra fue ÚNICA!';
      if (wDesc) wDesc.innerText = 'Mira la pantalla principal para ver si hubo choques de mentes...';
      return true;
    }

    if (status === 'BLITZ_ROUND_RESULT') {
      this.app.switchView('view-player-blitz');
      const myEntry = Array.isArray(roomData.leaderboard)
        ? roomData.leaderboard.find(p => p.id === this.app.myPlayerId)
        : null;
      if (myEntry) {
        this.app.myScore = myEntry.score || 0;
        this.app.myStreak = myEntry.streak || 0;
        if (this.app.myStreak > this.app.maxStreak) this.app.maxStreak = this.app.myStreak;
        if (typeof myEntry.correctCount === 'number') this.app.myCorrectCount = myEntry.correctCount;
        if (typeof myEntry.incorrectCount === 'number') this.app.myIncorrectCount = myEntry.incorrectCount;
        this.app.savePlayerSession();
      }
      this.syncPlayerBlitzHeader(roomData);

      document.getElementById('player-blitz-form-box')?.classList.add('hidden');
      document.getElementById('player-blitz-wait-box')?.classList.add('hidden');
      const resBox = document.getElementById('player-blitz-result-box');
      resBox?.classList.remove('hidden');

      const myRes = roomData.blitzRoundResults?.[this.app.myPlayerId];
      const isFirst = this.playerBlitzResultToken !== roomData.blitzRoundToken;
      if (isFirst) {
        this.playerBlitzResultToken = roomData.blitzRoundToken;
        if ((myRes?.pointsEarned || 0) > 0) sounds.playCorrect();
        else sounds.playWrong();
      }

      const iconEl = document.getElementById('player-blitz-res-icon');
      const titleEl = document.getElementById('player-blitz-res-title');
      const wordEl = document.getElementById('player-blitz-res-word');
      const ptsEl = document.getElementById('player-blitz-res-points');
      const metaEl = document.getElementById('player-blitz-res-meta');

      if (myRes?.status === 'UNIQUE') {
        if (iconEl) iconEl.innerText = myRes.speedRank === 1 ? '🥇' : '✨';
        if (titleEl) titleEl.innerText = myRes.speedRank === 1 ? '¡PALABRA ÚNICA Y LA MÁS RÁPIDA!' : '¡PALABRA ÚNICA! 🎉';
        if (resBox) resBox.className = 'flex-1 min-h-0 flex flex-col items-center justify-center text-center p-4 sm:p-6 rounded-2xl sm:rounded-3xl border-2 border-emerald-300 bg-emerald-600/35 text-white shadow-2xl';
      } else if (myRes?.status === 'REPEATED') {
        if (iconEl) iconEl.innerText = '💥';
        if (titleEl) titleEl.innerText = '¡CHOQUE DE MENTES! (Repetida)';
        if (resBox) resBox.className = 'flex-1 min-h-0 flex flex-col items-center justify-center text-center p-4 sm:p-6 rounded-2xl sm:rounded-3xl border-2 border-amber-300 bg-amber-500/30 text-white shadow-2xl';
      } else {
        if (iconEl) iconEl.innerText = '😅';
        if (titleEl) titleEl.innerText = myRes?.word ? 'Palabra No Válida' : 'Sin Respuesta';
        if (resBox) resBox.className = 'flex-1 min-h-0 flex flex-col items-center justify-center text-center p-4 sm:p-6 rounded-2xl sm:rounded-3xl border-2 border-rose-300 bg-rose-600/30 text-white shadow-2xl';
      }

      if (wordEl) wordEl.innerText = myRes?.word ? `"${myRes.word}"` : '—';
      if (ptsEl) ptsEl.innerText = `+${(myRes?.pointsEarned || 0).toLocaleString()} puntos`;
      if (metaEl) {
        const bits = [];
        if (myRes?.responseTime !== null && myRes?.responseTime !== undefined) {
          bits.push(`⏱️ ${formatResponseTime(myRes.responseTime)}`);
        }
        if (myRes?.speedRank) bits.push(`${myRes.speedRank}° en velocidad`);
        if (myRes?.speedBonus > 0) bits.push(`+${myRes.speedBonus} bono ⚡`);
        if (myRes?.status === 'REPEATED') bits.push(`Pensada por ${myRes.duplicateCount} jugadores`);
        metaEl.innerText = bits.join(' • ');
      }
      return true;
    }

    return false;
  }

  syncPlayerStopHeader(roomData) {
    const setEl = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.innerText = val;
    };
    setEl('player-stop-avatar', this.app.myAvatar || '🐑');
    setEl('player-stop-name', this.app.myPlayerName || 'Jugador');
    setEl('player-stop-score', (this.app.myScore || 0).toLocaleString());
    const rIdx = (roomData.stopRoundIndex ?? 0) + 1;
    const rTot = roomData.stopTotalRounds || 5;
    setEl('player-stop-round-badge', `Letra ${rIdx}/${rTot}`);
    setEl('player-stop-letter-badge', roomData.stopLetter || this.playerStopLetter || '?');
  }

  renderPlayerStopForm() {
    const listEl = document.getElementById('player-stop-inputs-list');
    if (!listEl) return;
    const letter = this.playerStopLetter || 'A';

    listEl.innerHTML = this.playerStopCategories.map((cat, idx) => `
      <div class="bg-white/15 border-2 border-white/25 rounded-xl sm:rounded-2xl p-2 sm:p-3 shadow-md transition" id="pstop-card-${idx}">
        <div class="flex items-center justify-between gap-1 mb-1 sm:mb-1.5">
          <label for="pstop-input-${idx}" class="text-[11px] sm:text-xs font-extrabold text-white flex items-center gap-1 min-w-0">
            <span class="text-sm sm:text-lg shrink-0">${cat.icon || '🏷️'}</span>
            <span class="truncate">${this.app.escapeHtml(cat.name)}</span>
          </label>
          <span id="pstop-status-${idx}" class="text-[10px] sm:text-[11px] font-bold text-indigo-100/70 shrink-0">"${letter}"</span>
        </div>
        <input
          type="text"
          id="pstop-input-${idx}"
          autocomplete="off"
          autocapitalize="words"
          maxlength="40"
          oninput="app.stopGames.onPlayerStopInput(${idx})"
          placeholder="${this.app.escapeHtml(cat.placeholder || `Con ${letter}...`)}"
          class="w-full bg-white text-slate-900 placeholder:text-slate-400 font-bold text-sm sm:text-base px-2.5 py-1.5 sm:px-3.5 sm:py-2.5 rounded-lg sm:rounded-xl border-2 border-transparent focus:border-amber-400 outline-none shadow-inner"
        />
      </div>
    `).join('');

    this.updatePlayerStopProgress();
  }

  onPlayerStopInput(idx) {
    const input = document.getElementById(`pstop-input-${idx}`);
    const statusEl = document.getElementById(`pstop-status-${idx}`);
    const cardEl = document.getElementById(`pstop-card-${idx}`);
    const val = (input?.value || '').trim();
    const letter = this.playerStopLetter || 'A';

    if (!val) {
      if (statusEl) {
        statusEl.innerText = `"${letter}"`;
        statusEl.className = 'text-[10px] sm:text-[11px] font-bold text-indigo-100/70 shrink-0';
      }
      if (cardEl) cardEl.className = 'bg-white/15 border-2 border-white/25 rounded-xl sm:rounded-2xl p-2 sm:p-3 shadow-md transition';
    } else if (startsWithLetter(val, letter)) {
      if (statusEl) {
        statusEl.innerText = '✅';
        statusEl.className = 'text-[11px] font-black text-emerald-300 shrink-0';
      }
      if (cardEl) cardEl.className = 'bg-emerald-500/25 border-2 border-emerald-300 rounded-xl sm:rounded-2xl p-2 sm:p-3 shadow-md transition';
    } else {
      if (statusEl) {
        statusEl.innerText = `⚠️${letter}`;
        statusEl.className = 'text-[10px] sm:text-[11px] font-black text-amber-300 shrink-0';
      }
      if (cardEl) cardEl.className = 'bg-amber-500/20 border-2 border-amber-300/80 rounded-xl sm:rounded-2xl p-2 sm:p-3 shadow-md transition';
    }

    this.updatePlayerStopProgress();
  }

  collectPlayerStopInputs() {
    return this.playerStopCategories.map((_, idx) => {
      const el = document.getElementById(`pstop-input-${idx}`);
      return (el?.value || '').trim();
    });
  }

  updatePlayerStopProgress() {
    const letter = this.playerStopLetter || 'A';
    const values = this.collectPlayerStopInputs();
    const total = values.length;
    const validCount = values.filter(v => startsWithLetter(v, letter)).length;
    const filledCount = values.filter(v => v.length > 0).length;

    const progEl = document.getElementById('player-stop-progress');
    if (progEl) progEl.innerText = `${validCount} / ${total} válidas`;

    const stopBtn = document.getElementById('btn-player-call-stop');
    const stopBtnLabel = document.getElementById('btn-player-call-stop-label');
    const canCallStop = total > 0 && validCount === total;

    if (stopBtn && stopBtnLabel) {
      stopBtn.disabled = !canCallStop;
      if (canCallStop) {
        stopBtn.className = 'btn-3d w-full py-2.5 sm:py-4 rounded-xl sm:rounded-2xl font-black text-base sm:text-lg text-white bg-gradient-to-r from-red-500 via-rose-500 to-orange-500 hover:from-red-400 hover:to-orange-400 border-2 border-yellow-200 shadow-2xl animate-pulse flex items-center justify-center gap-2';
        stopBtnLabel.innerText = '🛑 ¡GRITAR STOP! (+50 BONO)';
      } else {
        stopBtn.className = 'w-full py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl font-black text-xs sm:text-sm text-indigo-200/70 bg-white/10 border-2 border-white/15 cursor-not-allowed flex items-center justify-center gap-2';
        const left = total - validCount;
        stopBtnLabel.innerText = left === 1
          ? 'Te falta 1 palabra válida para ¡STOP!'
          : `Completa ${left} palabras con "${letter}" para ¡STOP!`;
      }
    }

    const sendEarlyBtn = document.getElementById('btn-player-stop-send-early');
    if (sendEarlyBtn) {
      sendEarlyBtn.disabled = filledCount === 0;
      sendEarlyBtn.classList.toggle('opacity-40', filledCount === 0);
    }
  }

  async submitPlayerStopAnswers(calledStop = false, autoSubmitted = false) {
    if (this.playerStopSubmitted) return;
    const answers = this.collectPlayerStopInputs();
    if (calledStop) {
      const allValid = answers.length > 0 && answers.every(a => startsWithLetter(a, this.playerStopLetter));
      if (!allValid) return;
    }

    this.playerStopSubmitted = true;
    if (!autoSubmitted) sounds.playClick();

    const clientTimeTaken = this.app.playerQStartPerf > 0
      ? Number(Math.max(0.1, (performance.now() - this.app.playerQStartPerf) / 1000).toFixed(3))
      : null;

    document.getElementById('player-stop-form-box')?.classList.add('hidden');
    document.getElementById('player-stop-wait-box')?.classList.remove('hidden');

    const waitTitle = document.getElementById('player-stop-wait-title');
    const waitDesc = document.getElementById('player-stop-wait-desc');
    if (waitTitle && waitDesc) {
      if (calledStop) {
        waitTitle.innerText = '🛑 ¡GRITASTE STOP!';
        waitDesc.innerText = '¡Excelente velocidad! Recolectando respuestas de los demás jugadores...';
      } else if (autoSubmitted) {
        waitTitle.innerText = '📤 ¡Respuestas Enviadas!';
        waitDesc.innerText = 'Se enviaron automáticamente las palabras que llevabas escritas.';
      } else {
        waitTitle.innerText = '✅ ¡Palabras Enviadas!';
        waitDesc.innerText = 'Esperando a los demás jugadores o a que alguien grite ¡STOP!...';
      }
    }

    await roomSync.submitAnswer(this.app.roomPin, this.app.myPlayerId, {
      gameType: 'STOP',
      roundToken: this.playerStopRoundToken,
      answers,
      calledStop,
      autoSubmitted,
      clientTimeTaken
    });
  }

  // ---- ⚡ ¡BASTA RELÁMPAGO! EN EL CELULAR ----

  syncPlayerBlitzHeader(roomData) {
    const setEl = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.innerText = val;
    };
    setEl('player-blitz-avatar', this.app.myAvatar || '🐑');
    setEl('player-blitz-name', this.app.myPlayerName || 'Jugador');
    setEl('player-blitz-score', (this.app.myScore || 0).toLocaleString());
    const rIdx = (roomData.blitzRoundIndex ?? 0) + 1;
    const rTot = roomData.blitzTotalRounds || 8;
    setEl('player-blitz-round-badge', `Reto ${rIdx}/${rTot}`);
  }

  onPlayerBlitzInput() {
    const input = document.getElementById('player-blitz-input');
    const hintEl = document.getElementById('player-blitz-input-hint');
    const btn = document.getElementById('btn-player-blitz-submit');
    const val = (input?.value || '').trim();
    const letter = this.playerBlitzLetter || 'A';

    if (!val) {
      if (hintEl) {
        hintEl.innerText = `Tu palabra debe empezar con la letra "${letter}"`;
        hintEl.className = 'text-[11px] sm:text-xs font-bold text-indigo-100/80 text-center';
      }
      if (btn) {
        btn.disabled = true;
        btn.className = 'w-full py-3 sm:py-4 rounded-xl sm:rounded-2xl font-black text-sm sm:text-base text-indigo-200/70 bg-white/10 border-2 border-white/15 cursor-not-allowed';
      }
      return;
    }

    const ok = startsWithLetter(val, letter);
    if (hintEl) {
      if (ok) {
        hintEl.innerText = `✅ ¡Perfecto! Empieza con "${letter}" — ¡Envíala rápido!`;
        hintEl.className = 'text-[11px] sm:text-xs font-black text-emerald-300 text-center';
      } else {
        hintEl.innerText = `⚠️ Debe empezar con la letra "${letter}" (mínimo 2 letras)`;
        hintEl.className = 'text-[11px] sm:text-xs font-black text-amber-300 text-center';
      }
    }

    if (btn) {
      btn.disabled = !ok;
      if (ok) {
        btn.className = 'btn-3d w-full py-3 sm:py-4 rounded-xl sm:rounded-2xl font-black text-base sm:text-lg text-slate-950 bg-gradient-to-r from-amber-300 via-yellow-400 to-orange-400 hover:from-amber-200 hover:to-orange-300 border-2 border-white shadow-2xl';
      } else {
        btn.className = 'w-full py-3 sm:py-4 rounded-xl sm:rounded-2xl font-black text-sm sm:text-base text-indigo-200/70 bg-white/10 border-2 border-white/15 cursor-not-allowed';
      }
    }
  }

  async submitPlayerBlitzWord(autoSubmitted = false) {
    if (this.playerBlitzSubmitted) return;
    const input = document.getElementById('player-blitz-input');
    const word = (input?.value || '').trim();
    if (!word) return;
    if (!autoSubmitted && !startsWithLetter(word, this.playerBlitzLetter)) return;

    this.playerBlitzSubmitted = true;
    if (!autoSubmitted) sounds.playClick();

    const clientTimeTaken = this.playerBlitzStartPerf > 0
      ? Number(Math.max(0.1, (performance.now() - this.playerBlitzStartPerf) / 1000).toFixed(3))
      : null;

    document.getElementById('player-blitz-form-box')?.classList.add('hidden');
    document.getElementById('player-blitz-wait-box')?.classList.remove('hidden');

    const wTitle = document.getElementById('player-blitz-wait-title');
    const wDesc = document.getElementById('player-blitz-wait-desc');
    if (wTitle) wTitle.innerText = `⚡ ¡Enviaste "${word}"!`;
    if (wDesc) {
      wDesc.innerText = clientTimeTaken
        ? `Enviada en ${formatResponseTime(clientTimeTaken)} • ¡Ojalá nadie más la haya pensado!`
        : '¡Ojalá nadie más haya pensado la misma palabra!';
    }

    await roomSync.submitAnswer(this.app.roomPin, this.app.myPlayerId, {
      gameType: 'WORD_BLITZ',
      roundToken: this.playerBlitzRoundToken,
      word,
      autoSubmitted,
      clientTimeTaken
    });
  }
}
