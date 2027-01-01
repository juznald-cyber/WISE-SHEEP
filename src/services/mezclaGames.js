// WISE SHEEP - Controlador Multijugador en Vivo de 🎨 ¡MEZCLA!
// Convierte los celulares en la mesa en un tablero interactivo compartido (inspirado en mescla.com)
// Sincronización simultánea por reloj calibrado contra Firestore + distribución estrictamente equitativa.

import {
  MEZCLA_COLORS,
  MEZCLA_MODES,
  MEZCLA_PACES,
  MEZCLA_SCORING,
  assignPlayerColors,
  calculateRushTapPoints,
  buildRushWave,
  buildLastRoundBoard,
  resolveLastRound,
  pickNextBombTarget,
  buildHoldWave,
  generateDuelMatchups
} from './mezclaEngine.js';
import { sounds } from './sound.js';
import { roomSync } from './firebase.js';

export class MezclaGameController {
  constructor(app) {
    this.app = app;

    // Configuración en Host Setup
    this.selectedMode = 'RUSH'; // 'RUSH' | 'LAST' | 'BOMB' | 'HOLD' | 'DUEL'
    this.selectedPace = 'NORMAL'; // 'CALM' | 'NORMAL' | 'CHAOS'
    this.durationSec = 60; // Rush & Hold
    this.totalRounds = 6;  // Bomb & Duel
    this.includeTraps = true;

    // Estado activo del Host
    this.matchToken = null;
    this.playerColors = {};
    this.board = {};
    this.spawnCounts = {}; // Equidad estricta de apariciones por jugador
    this.processedSpawnIds = new Set();
    this.recentlyExpiredTiles = new Map(); // spawnId -> { tile, expiredAtMs } para aceptar toques en tránsito
    this.seqRef = { value: 0 };
    this.boardSeq = 0;
    this.timeLeft = 60;
    this.matchStartTime = 0;
    this.eventFeed = []; // últimos eventos para mostrar en TV

    // Cola de envío serializado a Firestore (evita saturación y desorden entre teléfonos)
    this.broadcastInFlight = false;
    this.pendingBroadcast = null;
    this.broadcastCoalesceTimer = null;
    this.hostUiRefreshTimer = null;
    this.scoreFlushTimer = null;

    // Estado específico de sub-modos
    this.lastAliveIds = [];
    this.lastRoundNum = 0;
    this.lastSafeOrder = [];
    this.lastReactionMap = {};
    this.lastPhase = 'WAIT';
    this.lastGraceTimeout = null;

    this.bombRoundNum = 0;
    this.bombHolderId = null;
    this.bombDeviceId = null;
    this.bombSpawnId = null;
    this.bombPasses = 0;
    this.lastBombVictimId = null;

    this.duelMatchups = [];
    this.duelRoundNum = 0;
    this.duelPair = [];
    this.duelPhase = 'WAIT';
    this.duelResolved = false;
    this.duelTaps = {};
    this.duelGraceTimeout = null;

    // Timers del Host
    this.mainTimer = null;
    this.waveTimer = null;
    this.phaseTimeout = null;
    this.bombTickTimer = null;

    // Estado del Jugador (Celular)
    this.playerMatchToken = null;
    this.playerLastBoardSeq = -1;
    this.playerColorsCache = {};
    this.playerMyColor = null;
    this.playerActiveTile = null;
    this.playerTileRevealed = false;
    this.playerTileRevealedAtPerf = 0;
    this.playerRenderedKey = null;
    this.playerRevealTimeout = null;
    this.playerRevealScheduledForKey = null;
    this.playerLocalFlashUntil = 0;
    this.playerLocalFlashTimeout = null;
    this.playerTappedSpawnIds = new Set();
    this.playerHoldRaf = null;
    this.playerHoldStart = 0;
    this.playerHoldSpawnId = null;
    this.playerHoldPointerId = null;
    this.playerLastTileCueSpawnId = null;
  }

  stopAllTimers() {
    if (this.mainTimer) { clearInterval(this.mainTimer); this.mainTimer = null; }
    if (this.waveTimer) { clearInterval(this.waveTimer); this.waveTimer = null; }
    if (this.phaseTimeout) { clearTimeout(this.phaseTimeout); this.phaseTimeout = null; }
    if (this.bombTickTimer) { clearInterval(this.bombTickTimer); this.bombTickTimer = null; }
    if (this.lastGraceTimeout) { clearTimeout(this.lastGraceTimeout); this.lastGraceTimeout = null; }
    if (this.duelGraceTimeout) { clearTimeout(this.duelGraceTimeout); this.duelGraceTimeout = null; }
    if (this.broadcastCoalesceTimer) { clearTimeout(this.broadcastCoalesceTimer); this.broadcastCoalesceTimer = null; }
    if (this.hostUiRefreshTimer) { clearTimeout(this.hostUiRefreshTimer); this.hostUiRefreshTimer = null; }
    if (this.scoreFlushTimer) { clearInterval(this.scoreFlushTimer); this.scoreFlushTimer = null; }
    this.clearPlayerTimers();
    this.cancelPlayerHold();
    sounds.stopTensionMusic();
  }

  clearPlayerTimers() {
    if (this.playerRevealTimeout) { clearTimeout(this.playerRevealTimeout); this.playerRevealTimeout = null; }
    if (this.playerLocalFlashTimeout) { clearTimeout(this.playerLocalFlashTimeout); this.playerLocalFlashTimeout = null; }
    this.playerRevealScheduledForKey = null;
  }

  // =========================================================================
  // CONFIGURACIÓN EN VIEW-HOST-SETUP
  // =========================================================================

  selectMode(modeKey) {
    if (!MEZCLA_MODES[modeKey]) return;
    sounds.playClick();
    this.selectedMode = modeKey;
    this.renderSetupUI();
  }

  selectPace(paceKey) {
    if (!MEZCLA_PACES[paceKey]) return;
    sounds.playClick();
    this.selectedPace = paceKey;
    this.renderSetupUI();
  }

  renderSetupUI() {
    Object.keys(MEZCLA_MODES).forEach(key => {
      const btn = document.getElementById(`mezcla-mode-btn-${key}`);
      if (!btn) return;
      if (key === this.selectedMode) {
        btn.className = 'p-3 rounded-2xl border-2 border-yellow-300 bg-gradient-to-br from-fuchsia-500/50 via-cyan-500/40 to-amber-500/40 text-white font-bold text-xs text-left shadow-xl scale-[1.01] transition';
      } else {
        btn.className = 'p-3 rounded-2xl border-2 border-white/15 bg-white/10 hover:bg-white/15 text-indigo-100 font-bold text-xs text-left transition';
      }
    });

    Object.keys(MEZCLA_PACES).forEach(key => {
      const btn = document.getElementById(`mezcla-pace-btn-${key}`);
      if (!btn) return;
      if (key === this.selectedPace) {
        btn.className = 'px-3 py-2 rounded-xl border-2 border-cyan-300 bg-cyan-400/35 text-white font-black text-xs transition shadow';
      } else {
        btn.className = 'px-3 py-2 rounded-xl border-2 border-white/15 bg-white/10 hover:bg-white/15 text-indigo-100 font-bold text-xs transition';
      }
    });

    const ruleEl = document.getElementById('setup-mezcla-rule-preview');
    if (ruleEl && MEZCLA_MODES[this.selectedMode]) {
      const m = MEZCLA_MODES[this.selectedMode];
      ruleEl.innerHTML = `<span class="text-lg shrink-0">${m.icon}</span><span><strong>${m.name}:</strong> ${m.rulesText}</span>`;
    }

    const durBox = document.getElementById('setup-mezcla-duration-box');
    const roundsBox = document.getElementById('setup-mezcla-rounds-box');
    const trapsBox = document.getElementById('setup-mezcla-traps-box');
    const isTimed = this.selectedMode === 'RUSH' || this.selectedMode === 'HOLD';
    const isRoundBased = this.selectedMode === 'BOMB' || this.selectedMode === 'DUEL';

    if (durBox) durBox.classList.toggle('hidden', !isTimed);
    if (roundsBox) roundsBox.classList.toggle('hidden', !isRoundBased);
    if (trapsBox) trapsBox.classList.toggle('hidden', this.selectedMode !== 'RUSH');
  }

  readSetupConfigFromDom() {
    this.durationSec = Math.max(30, Math.min(180, parseInt(document.getElementById('setup-mezcla-duration')?.value || '60') || 60));
    this.totalRounds = Math.max(3, Math.min(20, parseInt(document.getElementById('setup-mezcla-rounds')?.value || '6') || 6));
    this.includeTraps = document.getElementById('setup-mezcla-traps')?.checked ?? true;
  }

  // =========================================================================
  // INICIO DE PARTIDA: FASE DE PREPARAR LA MESA (MEZCLA_PREP)
  // =========================================================================

  startMezclaMatch() {
    this.stopAllTimers();
    this.readSetupConfigFromDom();

    const playerIds = Object.keys(this.app.players || {});
    this.matchToken = `mezcla_${this.app.matchId || this.app.roomPin}_${Date.now()}`;
    this.playerColors = assignPlayerColors(playerIds);
    this.board = {};
    this.spawnCounts = {};
    playerIds.forEach(pid => { this.spawnCounts[pid] = 0; });
    this.processedSpawnIds = new Set();
    this.recentlyExpiredTiles = new Map();
    this.seqRef = { value: 0 };
    this.boardSeq = 0;
    this.pendingBroadcast = null;
    this.broadcastInFlight = false;
    this.eventFeed = [];

    this.app.roomStatus = 'MEZCLA_PREP';
    this.app.switchView('view-host-mezcla');

    // Calibrar reloj del anfitrión contra Firestore mientras los jugadores ponen los celulares en la mesa
    roomSync.syncServerClockOffset(this.app.roomPin, 'host', { force: true });

    const modeInfo = MEZCLA_MODES[this.selectedMode] || MEZCLA_MODES.RUSH;
    const setEl = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.innerText = val;
    };
    setEl('host-mezcla-mode-badge', `${modeInfo.icon} MEZCLA • ${modeInfo.name.toUpperCase()}`);
    setEl('host-mezcla-status-badge', '📱 Prepara la Mesa');
    setEl('host-mezcla-timer-circle', this.selectedMode === 'RUSH' || this.selectedMode === 'HOLD' ? `${this.durationSec}s` : 'LISTO');
    setEl('host-mezcla-prep-title', `${modeInfo.icon} ¡Coloquen los celulares en la mesa!`);
    setEl('host-mezcla-prep-rules', modeInfo.rulesText);

    document.getElementById('host-mezcla-prep-panel')?.classList.remove('hidden');
    document.getElementById('host-mezcla-live-panel')?.classList.add('hidden');
    document.getElementById('host-mezcla-finished-banner')?.classList.add('hidden');

    this.renderHostPrepColors();

    const sorted = this.app.getSortedLeaderboard();
    roomSync.updateRoomFields(this.app.roomPin, {
      status: 'MEZCLA_PREP',
      module: 'MEZCLA',
      mezclaMatchToken: this.matchToken,
      mezclaBoardSeq: 0,
      mezclaMode: this.selectedMode,
      mezclaModeName: modeInfo.name,
      mezclaModeIcon: modeInfo.icon,
      mezclaPlayerColors: this.playerColors,
      mezclaBoard: {},
      mezclaScores: this.buildCompactScores(),
      mezclaBanner: '📱 Pon tu celular boca arriba sobre la mesa y memoriza tu color',
      leaderboard: sorted
    });
  }

  /**
   * Si algún jugador se une durante MEZCLA_PREP, asignarle color al instante.
   */
  handlePlayersUpdatedInPrep() {
    if (!this.app.isHost || this.app.roomStatus !== 'MEZCLA_PREP') return;
    const playerIds = Object.keys(this.app.players || {});
    const missing = playerIds.some(pid => !this.playerColors[pid]);
    const extra = Object.keys(this.playerColors).some(pid => !this.app.players[pid]);
    if (!missing && !extra) return;

    this.playerColors = assignPlayerColors(playerIds);
    playerIds.forEach(pid => {
      if (typeof this.spawnCounts[pid] !== 'number') this.spawnCounts[pid] = 0;
    });
    this.renderHostPrepColors();
    roomSync.updateRoomFields(this.app.roomPin, {
      mezclaPlayerColors: this.playerColors,
      mezclaScores: this.buildCompactScores()
    });
  }

  renderHostPrepColors() {
    const grid = document.getElementById('host-mezcla-prep-colors');
    if (!grid) return;
    const entries = Object.entries(this.app.players || {});
    if (entries.length === 0) {
      grid.innerHTML = '<div class="col-span-full text-center text-sm text-indigo-100/80 py-4 italic">Conecta al menos 1 celular con el PIN para ver los colores asignados.</div>';
      return;
    }

    grid.innerHTML = entries.map(([pid, p]) => {
      const c = this.playerColors[pid] || MEZCLA_COLORS[0];
      return `
        <div class="${c.bgClass} ${c.textClass} border-4 ${c.borderClass} rounded-3xl p-4 flex items-center justify-between gap-3 shadow-xl">
          <div class="flex items-center gap-2.5 min-w-0">
            <span class="text-3xl shrink-0">${p.avatar || '🐑'}</span>
            <div class="min-w-0">
              <div class="font-black text-base sm:text-lg truncate">${this.app.escapeHtml(p.name)}</div>
              <div class="text-xs font-extrabold opacity-90">${c.name}</div>
            </div>
          </div>
          <span class="text-4xl font-black shrink-0 drop-shadow">${c.symbol}</span>
        </div>
      `;
    }).join('');
  }

  async launchActiveModeFromPrep() {
    if (!this.app.isHost) return;
    // Re-asignar colores si alguien entró tarde en prep
    const playerIds = Object.keys(this.app.players || {});
    if (playerIds.length === 0) {
      alert('Conecta al menos un celular con el PIN de la sala para jugar ¡MEZCLA!.');
      return;
    }

    this.stopAllTimers();
    // Si la calibración del reloj del anfitrión aún estaba en curso, esperar hasta 600ms antes de iniciar
    // para que el offset de reloj nunca salte en mitad de la partida
    if (!roomSync.clockSynced && this.app.roomPin) {
      try {
        await Promise.race([
          roomSync.syncServerClockOffset(this.app.roomPin, 'host'),
          new Promise(r => setTimeout(r, 600))
        ]);
      } catch (e) {}
    }

    this.playerColors = assignPlayerColors(playerIds);
    this.spawnCounts = {};
    playerIds.forEach(pid => { this.spawnCounts[pid] = 0; });
    this.processedSpawnIds = new Set();
    this.recentlyExpiredTiles = new Map();
    this.boardSeq = 0;
    this.lastBombVictimId = null;

    sounds.playGo();
    document.getElementById('host-mezcla-prep-panel')?.classList.add('hidden');
    document.getElementById('host-mezcla-live-panel')?.classList.remove('hidden');
    document.getElementById('host-mezcla-finished-banner')?.classList.add('hidden');

    this.app.roomStatus = 'MEZCLA_PLAYING';
    this.matchStartTime = Date.now();
    this.eventFeed = [];
    this.pushFeed('🚀 ¡Partida iniciada! ¡Todos sincronizados en la mesa!');

    if (this.selectedMode === 'RUSH') {
      this.startRushMode();
    } else if (this.selectedMode === 'LAST') {
      this.startLastMode();
    } else if (this.selectedMode === 'BOMB') {
      this.startBombMode();
    } else if (this.selectedMode === 'HOLD') {
      this.startHoldMode();
    } else if (this.selectedMode === 'DUEL') {
      this.startDuelMode();
    }
  }

  // =========================================================================
  // MODO 1: ⚡ RUSH (VELOCIDAD TOTAL — EQUITATIVO Y SINCRONIZADO)
  // =========================================================================

  startRushMode() {
    this.timeLeft = this.durationSec;
    this.board = {};
    this.syncHostTimerDisplay(`${this.timeLeft}s`, 100);
    this.setHostStatusBadge('⚡ ¡TOCA TU COLOR EN LA MESA!');

    this.stepRushWave(true, true);
    sounds.startTensionMusic();

    this.mainTimer = setInterval(() => {
      this.timeLeft--;
      const pct = Math.max(0, (this.timeLeft / this.durationSec) * 100);
      this.syncHostTimerDisplay(`${Math.max(0, this.timeLeft)}s`, pct);
      if (this.timeLeft <= 10 && this.timeLeft > 0) sounds.playUrgentTick(this.timeLeft <= 3);
      if (this.timeLeft <= 0) {
        this.finishMezclaMatch('⏰ ¡TIEMPO COMPLETADO EN RUSH!');
      }
    }, 1000);

    this.waveTimer = setInterval(() => {
      if (this.app.roomStatus !== 'MEZCLA_PLAYING') return;
      this.stepRushWave(false, false);
    }, 550);

    // Sincronizar documentos de jugadores cada 5s en lugar de saturar en cada toque
    this.scoreFlushTimer = setInterval(() => this.flushAllPlayersToFirestore(), 5000);
  }

  stepRushWave(forceSync = false, includeColors = false) {
    const deviceIds = Object.keys(this.app.players || {});
    const nowServer = roomSync.getServerNowMs();
    const progress = Math.max(0, Math.min(1, (this.durationSec - this.timeLeft) / Math.max(1, this.durationSec)));
    const prevKey = this.computeBoardSignature(deviceIds, this.board);

    // Guardar en buffer de gracia los objetivos que acaban de expirar (por si un toque iba en tránsito)
    this.recordExpiringTiles(deviceIds, nowServer, 1600);

    // 260ms de buffer sincronizado para que los teléfonos nuevos de la oleada se enciendan juntos
    const revealDelayMs = deviceIds.length >= 2 ? 260 : 80;

    this.board = buildRushWave({
      deviceIds,
      playerColors: this.playerColors,
      progressRatio: progress,
      pace: this.selectedPace,
      includeTraps: this.includeTraps,
      existingBoard: this.board,
      nowMs: nowServer,
      revealDelayMs,
      hostClockSynced: roomSync.clockSynced,
      spawnCounts: this.spawnCounts,
      seqRef: this.seqRef
    });

    const nextKey = this.computeBoardSignature(deviceIds, this.board);
    if (forceSync || prevKey !== nextKey) {
      this.broadcastBoardState('⚡ ¡Toca tu color en cualquier celular!', {
        includeColors,
        immediate: includeColors
      });
      this.scheduleHostUiRefresh(revealDelayMs + 40);
    }
  }

  // =========================================================================
  // MODO 2: 🔥 LAST (EL ÚLTIMO QUEDA ELIMINADO — REVELACIÓN SIMULTÁNEA)
  // =========================================================================

  startLastMode() {
    this.lastAliveIds = Object.keys(this.app.players || {});
    this.lastRoundNum = 0;
    this.startNextLastRound();
  }

  startNextLastRound() {
    this.stopAllTimers();
    if (this.lastAliveIds.length <= 1 && Object.keys(this.app.players).length > 1) {
      const champId = this.lastAliveIds[0];
      if (champId && this.app.players[champId]) {
        this.awardPlayerPoints(champId, 500, true, false);
        this.pushFeed(`👑 ¡${this.app.players[champId].name} es el ÚLTIMO SOBREVIVIENTE (+500 pts)!`);
      }
      this.flushAllPlayersToFirestore();
      this.finishMezclaMatch('👑 ¡TENEMOS ÚLTIMO SOBREVIVIENTE!');
      return;
    }

    this.lastRoundNum += 1;
    this.lastSafeOrder = [];
    this.lastReactionMap = {};
    this.lastPhase = 'WAIT';

    const deviceIds = Object.keys(this.app.players || {});
    const nowServer = roomSync.getServerNowMs();
    const waitMs = 2400 + Math.floor(Math.random() * 2100); // 2.4s .. 4.5s
    const revealAtServerMs = nowServer + waitMs;

    // Pre-enviar el tablero ARMADO con marca de tiempo sincronizada: todos los teléfonos se iluminarán al mismo milisegundo
    this.board = buildLastRoundBoard({
      deviceIds,
      aliveIds: this.lastAliveIds,
      playerColors: this.playerColors,
      roundNumber: this.lastRoundNum,
      nowMs: nowServer,
      revealAtServerMs,
      waitMs,
      hostClockSynced: roomSync.clockSynced,
      waitMessage: `🤫 Ronda ${this.lastRoundNum}: ¡Espera la señal!`
    });

    this.setHostStatusBadge(`🔥 Ronda ${this.lastRoundNum} • ${this.lastAliveIds.length} en juego`);
    this.syncHostTimerDisplay('🤫', 100);
    this.pushFeed(`🔥 Ronda ${this.lastRoundNum}: ¡Manos listas! Señal sincronizada en camino...`);
    this.broadcastBoardState(`🤫 Ronda ${this.lastRoundNum}: ¡Espera en silencio el destello simultáneo!`, {
      includeColors: this.lastRoundNum === 1,
      immediate: true
    });
    sounds.startTensionMusic();

    this.phaseTimeout = setTimeout(() => {
      this.phaseTimeout = null;
      if (this.app.roomStatus !== 'MEZCLA_PLAYING') return;
      this.onLastRevealInstant();
    }, waitMs);
  }

  onLastRevealInstant() {
    if (this.lastPhase !== 'WAIT') return;
    this.lastPhase = 'FLASH';
    if (this.mainTimer) { clearInterval(this.mainTimer); this.mainTimer = null; }
    sounds.stopTensionMusic();
    sounds.playGo();

    this.setHostStatusBadge('⚡ ¡AHORA! ¡TOCA TU COLOR!');
    this.timeLeft = 10;
    this.syncHostTimerDisplay('10s', 100);
    // Refrescar la TV del anfitrión en el instante exacto de revelación (los teléfonos ya revelan solos a la vez)
    this.renderHostTableAndScores();

    this.mainTimer = setInterval(() => {
      this.timeLeft--;
      this.syncHostTimerDisplay(`${Math.max(0, this.timeLeft)}s`, Math.max(0, (this.timeLeft / 10) * 100));
      if (this.timeLeft <= 0) {
        this.finishLastRound();
      }
    }, 1000);
  }

  finishLastRound() {
    if (this.lastPhase !== 'FLASH') return;
    this.lastPhase = 'RESULT';
    this.stopAllTimers();

    const res = resolveLastRound({
      aliveIds: this.lastAliveIds,
      safeOrder: this.lastSafeOrder,
      reactionMap: this.lastReactionMap
    });

    Object.entries(res.pointsByPlayer).forEach(([pid, pts]) => {
      if (pts > 0) this.awardPlayerPoints(pid, pts, true, false);
    });
    res.eliminatedIds.forEach(pid => {
      if (this.app.players[pid]) {
        this.app.players[pid].incorrectCount = (this.app.players[pid].incorrectCount || 0) + 1;
        this.app.players[pid].statsVersion = (this.app.players[pid].statsVersion || 0) + 1;
      }
    });
    this.flushAllPlayersToFirestore();

    this.lastAliveIds = res.survivors;

    const elimNames = res.eliminatedIds
      .map(id => this.app.players[id]?.name || 'Jugador')
      .join(', ');

    if (res.eliminatedIds.length > 0) {
      sounds.playBuzzer();
      this.pushFeed(`💥 Eliminado(s): ${elimNames} — Quedan ${this.lastAliveIds.length} vivos`);
      this.setHostStatusBadge(`💥 Eliminado: ${elimNames}`);
    } else {
      sounds.playCorrect();
      this.pushFeed('⚡ ¡Ronda completada!');
    }

    this.board = {};
    Object.keys(this.app.players).forEach(pid => {
      const wasElim = res.eliminatedIds.includes(pid);
      const isOut = !this.lastAliveIds.includes(pid);
      this.board[pid] = {
        kind: wasElim ? 'ELIMINATED' : 'IDLE',
        deviceId: pid,
        spawnId: null,
        message: wasElim
          ? '💥 ¡ELIMINADO! Deja tu celular en la mesa'
          : (isOut ? '👀 Tu celular sigue como tablero' : '✅ ¡A SALVO! Prepárate...')
      };
    });
    this.broadcastBoardState(
      elimNames ? `💥 ¡${elimNames} fue el último y queda eliminado!` : '✅ ¡Ronda completada!',
      { immediate: true, includeLeaderboard: true }
    );

    // Si era solo 1 jugador en modo prueba, terminar después de 3 rondas
    if (Object.keys(this.app.players).length === 1 && this.lastRoundNum >= 3) {
      this.phaseTimeout = setTimeout(() => this.finishMezclaMatch('⚡ ¡Prueba Last Completada!'), 2200);
      return;
    }

    this.phaseTimeout = setTimeout(() => {
      if (this.app.roomStatus !== 'MEZCLA_PLAYING') return;
      this.startNextLastRound();
    }, 3200);
  }

  // =========================================================================
  // MODO 3: 💣 BOMBA (PAPA CALIENTE EN LA MESA — EQUITATIVO)
  // =========================================================================

  startBombMode() {
    this.bombRoundNum = 0;
    this.startNextBombRound();
  }

  startNextBombRound() {
    this.stopAllTimers();
    if (this.bombRoundNum >= this.totalRounds) {
      this.finishMezclaMatch(`💣 ¡COMPLETADAS LAS ${this.totalRounds} BOMBAS!`);
      return;
    }

    this.bombRoundNum += 1;
    // Evitar empezar la nueva ronda con la misma víctima de la ronda anterior
    this.bombHolderId = this.lastBombVictimId;
    this.bombDeviceId = null;
    this.bombPasses = 0;

    const factor = MEZCLA_PACES[this.selectedPace]?.factor || 1.0;
    const fuseSec = Math.max(6, Math.round((8 + Math.floor(Math.random() * 7)) * factor));
    this.timeLeft = fuseSec;

    this.setHostStatusBadge(`💣 Bomba ${this.bombRoundNum} de ${this.totalRounds}`);
    this.syncHostTimerDisplay('💣', 100);
    this.pushFeed(`💣 ¡Bomba #${this.bombRoundNum} encendida! ¡Pásala antes del KABOOM!`);

    this.passBombToNext(this.bombRoundNum === 1);

    this.bombTickTimer = setInterval(() => {
      this.timeLeft--;
      sounds.playUrgentTick(this.timeLeft <= 3);
      if (this.timeLeft <= 0) {
        this.explodeCurrentBomb();
      }
    }, 1000);
  }

  passBombToNext(includeColors = false) {
    const playerIds = Object.keys(this.app.players || {});
    const nowServer = roomSync.getServerNowMs();
    const pick = pickNextBombTarget({
      playerIds,
      deviceIds: playerIds,
      currentHolderId: this.bombHolderId,
      currentDeviceId: this.bombDeviceId,
      targetCounts: this.spawnCounts,
      nowMs: nowServer,
      seqRef: this.seqRef
    });
    if (!pick) return;

    this.bombHolderId = pick.holderId;
    this.bombDeviceId = pick.deviceId;
    this.bombSpawnId = pick.spawnId;

    this.board = {};
    playerIds.forEach(pid => {
      this.board[pid] = { kind: 'IDLE', deviceId: pid, spawnId: null };
    });

    const holderColor = this.playerColors[pick.holderId] || MEZCLA_COLORS[0];
    this.board[pick.deviceId] = {
      kind: 'BOMB',
      deviceId: pick.deviceId,
      spawnId: pick.spawnId,
      targetPlayerId: pick.holderId,
      color: holderColor,
      passes: this.bombPasses,
      revealAtServerMs: null, // En Bomba aparece instantáneamente en el siguiente teléfono
      spawnedAt: nowServer
    };

    const holderName = this.app.players[pick.holderId]?.name || 'Jugador';
    this.broadcastBoardState(
      `💣 ¡La bomba tiene el color de ${holderName} (${holderColor.name} ${holderColor.symbol})! ¡Tócala!`,
      { includeColors, immediate: true }
    );
  }

  explodeCurrentBomb() {
    this.stopAllTimers();
    sounds.playBombExplosion();

    const victimId = this.bombHolderId;
    this.lastBombVictimId = victimId;
    const victimName = this.app.players[victimId]?.name || 'Jugador';

    Object.keys(this.app.players).forEach(pid => {
      if (pid === victimId) {
        this.awardPlayerPoints(pid, MEZCLA_SCORING.BOMB_EXPLODE_PENALTY, false, false);
      } else {
        this.awardPlayerPoints(pid, MEZCLA_SCORING.BOMB_SURVIVOR_POINTS, true, false);
      }
    });
    this.flushAllPlayersToFirestore();

    this.pushFeed(`💥 ¡KABOOM! Explotó a ${victimName} (${MEZCLA_SCORING.BOMB_EXPLODE_PENALTY} pts) • Demás +${MEZCLA_SCORING.BOMB_SURVIVOR_POINTS}`);
    this.setHostStatusBadge(`💥 ¡KABOOM! (${victimName})`);
    this.syncHostTimerDisplay('💥', 0);

    this.board = {};
    Object.keys(this.app.players).forEach(pid => {
      this.board[pid] = {
        kind: pid === this.bombDeviceId ? 'EXPLODED' : 'IDLE',
        deviceId: pid,
        spawnId: null,
        message: pid === this.bombDeviceId
          ? `💥 ¡KABOOM! (${victimName})`
          : `✅ ¡Sobreviviste! +${MEZCLA_SCORING.BOMB_SURVIVOR_POINTS} pts`
      };
    });
    this.broadcastBoardState(`💥 ¡KABOOM! La bomba explotó en el color de ${victimName}`, {
      immediate: true,
      includeLeaderboard: true
    });

    this.phaseTimeout = setTimeout(() => {
      if (this.app.roomStatus !== 'MEZCLA_PLAYING') return;
      this.startNextBombRound();
    }, 3200);
  }

  // =========================================================================
  // MODO 4: 🤝 HOLD (MANTÉN PRESIONADO EL ANILLO — EQUIDAD ESTRICTA)
  // =========================================================================

  startHoldMode() {
    this.timeLeft = this.durationSec;
    this.board = {};
    this.syncHostTimerDisplay(`${this.timeLeft}s`, 100);
    this.setHostStatusBadge('🤝 ¡MANTÉN PRESIONADO TU COLOR!');

    this.stepHoldWave(true, true);
    sounds.startTensionMusic();

    this.mainTimer = setInterval(() => {
      this.timeLeft--;
      const pct = Math.max(0, (this.timeLeft / this.durationSec) * 100);
      this.syncHostTimerDisplay(`${Math.max(0, this.timeLeft)}s`, pct);
      if (this.timeLeft <= 10 && this.timeLeft > 0) sounds.playUrgentTick(this.timeLeft <= 3);
      if (this.timeLeft <= 0) {
        this.finishMezclaMatch('🤝 ¡TIEMPO COMPLETADO EN HOLD!');
      }
    }, 1000);

    this.waveTimer = setInterval(() => {
      if (this.app.roomStatus !== 'MEZCLA_PLAYING') return;
      this.stepHoldWave(false, false);
    }, 900);

    this.scoreFlushTimer = setInterval(() => this.flushAllPlayersToFirestore(), 5000);
  }

  stepHoldWave(forceSync = false, includeColors = false) {
    const deviceIds = Object.keys(this.app.players || {});
    const nowServer = roomSync.getServerNowMs();
    const progress = Math.max(0, Math.min(1, (this.durationSec - this.timeLeft) / Math.max(1, this.durationSec)));
    const prevKey = this.computeBoardSignature(deviceIds, this.board);

    // 2500ms de gracia para holds completados justo al borde de expiración
    this.recordExpiringTiles(deviceIds, nowServer, 2500);

    const revealDelayMs = deviceIds.length >= 2 ? 240 : 60;

    this.board = buildHoldWave({
      deviceIds,
      playerColors: this.playerColors,
      progressRatio: progress,
      pace: this.selectedPace,
      existingBoard: this.board,
      nowMs: nowServer,
      revealDelayMs,
      hostClockSynced: roomSync.clockSynced,
      spawnCounts: this.spawnCounts,
      seqRef: this.seqRef
    });

    const nextKey = this.computeBoardSignature(deviceIds, this.board);
    if (forceSync || prevKey !== nextKey) {
      this.broadcastBoardState('🤝 ¡Mantén presionado tu color hasta llenar el anillo! (+150 pts)', {
        includeColors,
        immediate: includeColors
      });
      this.scheduleHostUiRefresh(revealDelayMs + 40);
    }
  }

  // =========================================================================
  // MODO 5: ⚔️ DUEL (DUELO 1 VS 1 RELÁMPAGO — SIMULTÁNEO Y EQUILIBRADO)
  // =========================================================================

  startDuelMode() {
    const playerIds = Object.keys(this.app.players || {});
    this.duelMatchups = generateDuelMatchups(playerIds, this.totalRounds);
    this.duelRoundNum = 0;
    this.startNextDuelRound();
  }

  startNextDuelRound() {
    this.stopAllTimers();
    if (this.duelRoundNum >= this.duelMatchups.length) {
      this.finishMezclaMatch(`⚔️ ¡COMPLETADOS LOS ${this.duelMatchups.length} DUELOS!`);
      return;
    }

    this.duelPair = this.duelMatchups[this.duelRoundNum];
    this.duelRoundNum += 1;
    this.duelPhase = 'WAIT';
    this.duelResolved = false;
    this.duelTaps = {};
    this.timeLeft = 10;

    const pA = this.app.players[this.duelPair[0]];
    const pB = this.duelPair[1] ? this.app.players[this.duelPair[1]] : null;
    const cA = this.playerColors[this.duelPair[0]];
    const cB = this.duelPair[1] ? this.playerColors[this.duelPair[1]] : null;

    const vsLabel = pB
      ? `${cA?.symbol || ''} ${pA?.name} vs ${cB?.symbol || ''} ${pB?.name}`
      : `${cA?.symbol || ''} ${pA?.name} vs Reloj`;

    const deviceIds = Object.keys(this.app.players || {});
    const nowServer = roomSync.getServerNowMs();
    const waitMs = 2200 + Math.floor(Math.random() * 2100); // 2.2s .. 4.3s
    const revealAtServerMs = nowServer + waitMs;

    // Pre-enviar el tablero armado con revelación simultánea exacta para ambos duelistas
    this.board = buildLastRoundBoard({
      deviceIds,
      aliveIds: this.duelPair,
      playerColors: this.playerColors,
      roundNumber: this.duelRoundNum,
      nowMs: nowServer,
      revealAtServerMs,
      waitMs,
      hostClockSynced: roomSync.clockSynced,
      waitMessage: `⚔️ DUELO: ${vsLabel} — ¡Espera!`
    });

    this.setHostStatusBadge(`⚔️ Duelo ${this.duelRoundNum}/${this.duelMatchups.length}: ${vsLabel}`);
    this.syncHostTimerDisplay('⚔️', 100);
    this.pushFeed(`⚔️ Duelo ${this.duelRoundNum}: ${vsLabel} — ¡Manos listas!`);
    this.broadcastBoardState(`⚔️ DUELO ${this.duelRoundNum}: ${vsLabel} — ¡Espera el destello simultáneo!`, {
      includeColors: this.duelRoundNum === 1,
      immediate: true
    });
    sounds.startTensionMusic();

    this.phaseTimeout = setTimeout(() => {
      this.phaseTimeout = null;
      if (this.app.roomStatus !== 'MEZCLA_PLAYING') return;
      this.onDuelRevealInstant();
    }, waitMs);
  }

  onDuelRevealInstant() {
    if (this.duelPhase !== 'WAIT' || this.duelResolved) return;
    this.duelPhase = 'FLASH';
    if (this.mainTimer) { clearInterval(this.mainTimer); this.mainTimer = null; }
    sounds.stopTensionMusic();
    sounds.playGo();

    this.timeLeft = 10;
    this.syncHostTimerDisplay('⚡', 100);
    this.renderHostTableAndScores();

    this.mainTimer = setInterval(() => {
      if (this.duelResolved || this.duelPhase !== 'FLASH') {
        if (this.mainTimer) { clearInterval(this.mainTimer); this.mainTimer = null; }
        return;
      }
      this.timeLeft--;
      if (this.timeLeft <= 0) {
        if (Object.keys(this.duelTaps).length > 0) {
          this.resolveCurrentDuel();
          return;
        }
        this.duelResolved = true;
        this.duelPhase = 'RESULT';
        this.stopAllTimers();
        this.pushFeed(`⏱️ Duelo ${this.duelRoundNum}: nadie tocó a tiempo.`);
        this.board = {};
        Object.keys(this.app.players).forEach(pid => {
          this.board[pid] = {
            kind: 'IDLE',
            deviceId: pid,
            spawnId: null,
            message: '⏱️ ¡Tiempo agotado! Preparando siguiente duelo...'
          };
        });
        this.broadcastBoardState(`⏱️ Duelo ${this.duelRoundNum}: nadie tocó a tiempo.`, { immediate: true });
        this.phaseTimeout = setTimeout(() => {
          this.phaseTimeout = null;
          if (this.app.roomStatus !== 'MEZCLA_PLAYING') return;
          this.startNextDuelRound();
        }, 2200);
      }
    }, 1000);
  }

  resolveCurrentDuel() {
    if (this.duelResolved) return;
    const entries = Object.values(this.duelTaps);
    if (entries.length === 0) return;

    this.duelResolved = true;
    this.duelPhase = 'RESULT';
    this.stopAllTimers();

    // Elegir el ganador por menor tiempo de reacción real (verificado tras revelación simultánea)
    entries.sort((a, b) => {
      if (a.reactionMs !== b.reactionMs) return a.reactionMs - b.reactionMs;
      return a.arrivedAt - b.arrivedAt;
    });
    const best = entries[0];
    const winnerId = best.winnerId;
    const reactionMs = best.reactionMs;

    this.awardPlayerPoints(winnerId, MEZCLA_SCORING.DUEL_WIN_POINTS, true, false);
    this.flushAllPlayersToFirestore();

    sounds.playFanfare();
    const wName = this.app.players[winnerId]?.name || 'Jugador';
    const wColor = this.playerColors[winnerId];
    this.pushFeed(`🏆 ¡${wName} ganó el Duelo ${this.duelRoundNum} en ${(reactionMs / 1000).toFixed(2)}s (+${MEZCLA_SCORING.DUEL_WIN_POINTS} pts)!`);
    this.setHostStatusBadge(`🏆 Ganador: ${wName}`);

    this.board = {};
    Object.keys(this.app.players).forEach(pid => {
      this.board[pid] = {
        kind: 'SAFE',
        deviceId: pid,
        spawnId: null,
        message: `🏆 ¡${wColor?.symbol || ''} ${wName} ganó el duelo!`
      };
    });
    this.broadcastBoardState(
      `🏆 ¡${wName} ganó el Duelo ${this.duelRoundNum} (+${MEZCLA_SCORING.DUEL_WIN_POINTS} pts)!`,
      { immediate: true, includeLeaderboard: true }
    );

    this.phaseTimeout = setTimeout(() => {
      if (this.app.roomStatus !== 'MEZCLA_PLAYING') return;
      this.startNextDuelRound();
    }, 2800);
  }

  // =========================================================================
  // RECEPCIÓN DE TOQUES / HOLDS DESDE LOS TELÉFONOS (HOST)
  // =========================================================================

  handleHostEvent(deviceId, data) {
    if (!this.app.isHost || this.app.roomStatus !== 'MEZCLA_PLAYING') return;
    if (!data || data.matchToken !== this.matchToken) return;
    const spawnId = data.spawnId;
    if (!spawnId || this.processedSpawnIds.has(spawnId)) return;

    const nowServer = roomSync.getServerNowMs();

    // Buscar tile activo o en buffer de gracia reciente (por latencia de red)
    let tile = this.board[deviceId];
    let matchedFromGrace = false;
    if (!tile || tile.spawnId !== spawnId) {
      const grace = this.recentlyExpiredTiles.get(spawnId);
      if (grace && grace.tile && grace.tile.deviceId === deviceId && nowServer <= grace.graceUntilMs) {
        tile = grace.tile;
        matchedFromGrace = true;
      } else {
        return;
      }
    }

    // Rechazar solo toques imposibles muy anteriores a la revelación en WAIT de LAST/DUEL
    const isWaitPhase = (this.selectedMode === 'LAST' && this.lastPhase === 'WAIT')
      || (this.selectedMode === 'DUEL' && this.duelPhase === 'WAIT');
    if (isWaitPhase && tile.revealAtServerMs && nowServer < (tile.revealAtServerMs - 650)) {
      return;
    }

    this.processedSpawnIds.add(spawnId);
    if (matchedFromGrace) {
      this.recentlyExpiredTiles.delete(spawnId);
    }

    // 1. MODO RUSH
    if (this.selectedMode === 'RUSH') {
      if (tile.kind === 'TRAP') {
        sounds.playWrong();
        this.awardPlayerPoints(deviceId, MEZCLA_SCORING.RUSH_TRAP_PENALTY, false, false);
        const ownerName = this.app.players[deviceId]?.name || 'Jugador';
        this.pushFeed(`☠️ ¡TRAMPA tocada en celular de ${ownerName}! (${MEZCLA_SCORING.RUSH_TRAP_PENALTY} pts)`);
      } else if (tile.kind === 'COLOR' && tile.targetPlayerId) {
        const hostReactionMs = Math.max(100, nowServer - (tile.spawnedAt || nowServer));
        const clientReactionMs = Number.isFinite(data.reactionMs) && data.reactionMs >= 60 && data.reactionMs <= hostReactionMs + 600
          ? data.reactionMs
          : hostReactionMs;
        const windowMs = Math.max(800, (tile.expiresAt || nowServer) - (tile.spawnedAt || nowServer));
        const pts = calculateRushTapPoints(clientReactionMs, windowMs);
        this.awardPlayerPoints(tile.targetPlayerId, pts, true, false);
        sounds.playMezclaNote(tile.color?.pitch || 587.33);
        const pName = this.app.players[tile.targetPlayerId]?.name || 'Jugador';
        this.pushFeed(`${tile.color?.symbol || '⚡'} ${pName} +${pts} pts (${(clientReactionMs / 1000).toFixed(2)}s)`);
      }
      if (!matchedFromGrace && this.board[deviceId]?.spawnId === spawnId) {
        this.board[deviceId] = { kind: 'IDLE', deviceId, spawnId: null };
      }
      this.stepRushWave(true, false);
      return;
    }

    // 2. MODO LAST
    if (this.selectedMode === 'LAST' && (this.lastPhase === 'FLASH' || (tile.revealAtServerMs && nowServer >= tile.revealAtServerMs - 150))) {
      // Si el primer toque llegó justo al borde de reveal antes del setTimeout del Host, activar FLASH ya
      if (this.lastPhase === 'WAIT') {
        if (this.phaseTimeout) { clearTimeout(this.phaseTimeout); this.phaseTimeout = null; }
        this.onLastRevealInstant();
      }
      const targetId = tile.targetPlayerId;
      if (targetId && this.lastAliveIds.includes(targetId) && !this.lastSafeOrder.includes(targetId)) {
        const hostReactionMs = Math.max(60, nowServer - (tile.revealAtServerMs || tile.spawnedAt || nowServer));
        const reactionMs = (Number.isFinite(data.reactionMs) && data.reactionMs >= 60 && data.reactionMs <= hostReactionMs + 800)
          ? data.reactionMs
          : hostReactionMs;

        this.lastSafeOrder.push(targetId);
        this.lastReactionMap[targetId] = reactionMs;
        sounds.playMezclaNote(tile.color?.pitch || 659.25);
        const pName = this.app.players[targetId]?.name || 'Jugador';
        this.pushFeed(`✅ #${this.lastSafeOrder.length} ${pName} ¡A SALVO! (${(reactionMs / 1000).toFixed(2)}s)`);
        this.board[deviceId] = { kind: 'SAFE', deviceId, spawnId: null, message: `✅ ¡${pName} A SALVO!` };
        this.broadcastBoardState(`✅ ¡${pName} está a salvo!`, { immediate: false });

        // Si ya tocaron TODOS los vivos, cerrar al instante
        if (this.lastSafeOrder.length >= this.lastAliveIds.length) {
          if (this.lastGraceTimeout) { clearTimeout(this.lastGraceTimeout); this.lastGraceTimeout = null; }
          this.finishLastRound();
          return;
        }

        // Si faltan solo 1 por tocar (n-1 salvados), esperar una ventana breve de 450ms
        // por si otro teléfono tocó más rápido pero tuvo mayor latencia de subida
        const neededToEnd = this.lastAliveIds.length <= 1 ? 1 : (this.lastAliveIds.length - 1);
        if (this.lastSafeOrder.length >= neededToEnd && !this.lastGraceTimeout) {
          this.lastGraceTimeout = setTimeout(() => {
            this.lastGraceTimeout = null;
            this.finishLastRound();
          }, 450);
        }
      }
      return;
    }

    // 3. MODO BOMBA
    if (this.selectedMode === 'BOMB' && tile.kind === 'BOMB') {
      const passerId = tile.targetPlayerId;
      this.bombPasses += 1;
      if (passerId) {
        this.awardPlayerPoints(passerId, MEZCLA_SCORING.BOMB_PASS_POINTS, true, false);
        const pName = this.app.players[passerId]?.name || 'Jugador';
        sounds.playMezclaNote(tile.color?.pitch || 783.99);
        this.pushFeed(`💣➡️ ${pName} pasó la bomba (+${MEZCLA_SCORING.BOMB_PASS_POINTS} pts)`);
      }
      this.passBombToNext(false);
      return;
    }

    // 4. MODO HOLD
    if (this.selectedMode === 'HOLD' && tile.kind === 'HOLD' && data.action === 'HOLD_COMPLETE') {
      const targetId = tile.targetPlayerId;
      if (targetId) {
        this.awardPlayerPoints(targetId, MEZCLA_SCORING.HOLD_COMPLETE_POINTS, true, false);
        const pName = this.app.players[targetId]?.name || 'Jugador';
        sounds.playCorrect();
        this.pushFeed(`🤝 ${tile.color?.symbol || ''} ${pName} completó anillo (+${MEZCLA_SCORING.HOLD_COMPLETE_POINTS} pts)`);
      }
      if (!matchedFromGrace && this.board[deviceId]?.spawnId === spawnId) {
        this.board[deviceId] = { kind: 'IDLE', deviceId, spawnId: null };
      }
      this.stepHoldWave(true, false);
      return;
    }

    // 5. MODO DUEL
    if (this.selectedMode === 'DUEL' && !this.duelResolved && tile.kind === 'COLOR' && tile.targetPlayerId) {
      if (this.duelPhase === 'WAIT') {
        if (this.phaseTimeout) {
          clearTimeout(this.phaseTimeout);
          this.phaseTimeout = null;
        }
        this.onDuelRevealInstant();
      }

      const winnerId = tile.targetPlayerId;
      const hostReactionMs = Math.max(60, nowServer - (tile.revealAtServerMs || tile.spawnedAt || nowServer));
      const reactionMs = (Number.isFinite(data.reactionMs) && data.reactionMs >= 60 && data.reactionMs <= hostReactionMs + 800)
        ? data.reactionMs
        : hostReactionMs;

      if (!this.duelTaps[winnerId]) {
        this.duelTaps[winnerId] = { winnerId, reactionMs, arrivedAt: Date.now() };
      }

      // Si es duelo solitario o ambos duelistas ya tocaron, resolver al instante
      const expectedTaps = Math.max(1, this.duelPair.length);
      if (Object.keys(this.duelTaps).length >= expectedTaps) {
        if (this.duelGraceTimeout) { clearTimeout(this.duelGraceTimeout); this.duelGraceTimeout = null; }
        this.resolveCurrentDuel();
      } else if (!this.duelGraceTimeout) {
        // Ventana de desempate de 380ms para compensar diferencias de latencia entre ambos teléfonos
        this.duelGraceTimeout = setTimeout(() => {
          this.duelGraceTimeout = null;
          this.resolveCurrentDuel();
        }, 380);
      }
    }
  }

  recordExpiringTiles(deviceIds, nowServer, graceMs) {
    // Limpiar entradas antiguas del mapa de gracia
    for (const [sid, entry] of this.recentlyExpiredTiles.entries()) {
      if (nowServer > entry.graceUntilMs) {
        this.recentlyExpiredTiles.delete(sid);
      }
    }
    for (const devId of deviceIds) {
      const tile = this.board[devId];
      if (tile && tile.spawnId && tile.kind !== 'IDLE' && tile.expiresAt <= nowServer) {
        if (!this.processedSpawnIds.has(tile.spawnId)) {
          this.recentlyExpiredTiles.set(tile.spawnId, {
            tile,
            graceUntilMs: nowServer + graceMs
          });
        }
      }
    }
  }

  computeBoardSignature(deviceIds, board) {
    return deviceIds
      .map(d => {
        const t = board?.[d];
        return `${d}:${t?.kind || 'IDLE'}:${t?.spawnId || ''}:${t?.message || ''}`;
      })
      .join('|');
  }

  scheduleHostUiRefresh(delayMs) {
    if (this.hostUiRefreshTimer) clearTimeout(this.hostUiRefreshTimer);
    this.hostUiRefreshTimer = setTimeout(() => {
      this.hostUiRefreshTimer = null;
      if (this.app.roomStatus === 'MEZCLA_PLAYING') {
        this.renderHostTableAndScores();
      }
    }, Math.max(40, delayMs));
  }

  awardPlayerPoints(playerId, delta, isPositive, persistNow = true) {
    const p = this.app.players[playerId];
    if (!p) return;
    p.score = Math.max(0, (p.score || 0) + delta);
    if (isPositive) {
      p.correctCount = (p.correctCount || 0) + 1;
      p.streak = (p.streak || 0) + 1;
    } else {
      p.incorrectCount = (p.incorrectCount || 0) + 1;
      p.streak = 0;
    }
    p.lastPointsEarned = delta;
    p.matchId = this.app.matchId || p.matchId;
    p.statsVersion = (p.statsVersion || 0) + 1;
    if (persistNow) {
      roomSync.registerPlayer(this.app.roomPin, playerId, p);
    }
  }

  flushAllPlayersToFirestore() {
    if (!this.app.isHost || !this.app.roomPin) return;
    Object.entries(this.app.players || {}).forEach(([pid, p]) => {
      if (p) roomSync.registerPlayer(this.app.roomPin, pid, p);
    });
  }

  buildCompactScores() {
    const scores = {};
    Object.entries(this.app.players || {}).forEach(([pid, p]) => {
      scores[pid] = p?.score || 0;
    });
    return scores;
  }

  pushFeed(msg) {
    this.eventFeed.unshift(msg);
    if (this.eventFeed.length > 6) this.eventFeed.pop();
  }

  setHostStatusBadge(text) {
    const el = document.getElementById('host-mezcla-status-badge');
    if (el) el.innerText = text;
  }

  syncHostTimerDisplay(label, pct) {
    const circle = document.getElementById('host-mezcla-timer-circle');
    const bar = document.getElementById('host-mezcla-timer-bar');
    if (circle) circle.innerText = label;
    if (bar) bar.style.width = `${Math.max(0, Math.min(100, pct))}%`;
  }

  /**
   * Envía el estado del tablero a Firestore de forma serializada y sin deep-merge.
   * Evita contención de escritura en Firestore y garantiza orden estricto entre teléfonos.
   */
  broadcastBoardState(bannerText, options = {}) {
    const { includeColors = false, includeLeaderboard = false, immediate = false } = options;
    this.renderHostTableAndScores();

    const nextPending = {
      bannerText: bannerText || '',
      includeColors: includeColors || Boolean(this.pendingBroadcast?.includeColors),
      includeLeaderboard: includeLeaderboard || Boolean(this.pendingBroadcast?.includeLeaderboard)
    };
    this.pendingBroadcast = nextPending;

    if (immediate) {
      if (this.broadcastCoalesceTimer) {
        clearTimeout(this.broadcastCoalesceTimer);
        this.broadcastCoalesceTimer = null;
      }
      if (!this.broadcastInFlight) {
        this.flushPendingBroadcast();
      }
      return;
    }

    if (this.broadcastInFlight || this.broadcastCoalesceTimer) return;
    // Pequeña ventana de coalescencia (90ms) para fusionar toques simultáneos en una sola escritura atómica
    this.broadcastCoalesceTimer = setTimeout(() => {
      this.broadcastCoalesceTimer = null;
      this.flushPendingBroadcast();
    }, 90);
  }

  async flushPendingBroadcast() {
    if (this.broadcastInFlight || !this.pendingBroadcast) return;
    if (this.app.roomStatus !== 'MEZCLA_PLAYING') {
      this.pendingBroadcast = null;
      return;
    }

    const req = this.pendingBroadcast;
    this.pendingBroadcast = null;
    this.broadcastInFlight = true;
    this.boardSeq += 1;

    const payload = {
      status: 'MEZCLA_PLAYING',
      module: 'MEZCLA',
      mezclaMatchToken: this.matchToken,
      mezclaBoardSeq: this.boardSeq,
      mezclaMode: this.selectedMode,
      mezclaBoard: this.board,
      mezclaScores: this.buildCompactScores(),
      mezclaBanner: req.bannerText
    };

    if (req.includeColors) {
      payload.mezclaPlayerColors = this.playerColors;
    }
    if (req.includeLeaderboard) {
      payload.leaderboard = this.app.getSortedLeaderboard();
    }

    try {
      await roomSync.updateRoomFields(this.app.roomPin, payload);
    } catch (err) {
      console.warn('Error enviando actualización de tablero MEZCLA:', err);
    } finally {
      this.broadcastInFlight = false;
      if (this.pendingBroadcast && this.app.roomStatus === 'MEZCLA_PLAYING') {
        this.flushPendingBroadcast();
      }
    }
  }

  renderHostTableAndScores() {
    const nowServer = roomSync.getServerNowMs();

    // 1. Mesa virtual en vivo (cada tarjeta representa 1 celular sobre la mesa)
    const tableEl = document.getElementById('host-mezcla-virtual-table');
    if (tableEl) {
      const entries = Object.entries(this.app.players || {});
      tableEl.innerHTML = entries.map(([devId, owner]) => {
        const rawTile = this.board[devId] || { kind: 'IDLE' };
        // Si el objetivo está armado para revelación futura, mostrar WAIT en TV para no revelar antes que los teléfonos
        const isWaitingReveal = Boolean(rawTile.revealAtServerMs && nowServer < rawTile.revealAtServerMs);
        const tile = isWaitingReveal
          ? { kind: 'WAIT', deviceId: devId, message: rawTile.waitMessage || '🤫 ¡Espera la señal!' }
          : rawTile;
        const ownerColor = this.playerColors[devId] || MEZCLA_COLORS[0];

        if (tile.kind === 'COLOR' || tile.kind === 'HOLD') {
          const c = tile.color || MEZCLA_COLORS[0];
          const targetName = this.app.players[tile.targetPlayerId]?.name || '';
          const modeChip = tile.kind === 'HOLD' ? '🤝 MANTÉN' : '⚡ ¡TOCA!';
          return `
            <div class="${c.bgClass} ${c.textClass} border-4 ${c.borderClass} rounded-3xl p-4 flex flex-col items-center justify-center text-center shadow-2xl min-h-[135px] transition-all scale-[1.03]">
              <span class="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-black/25 text-white mb-1">${modeChip}</span>
              <div class="text-4xl font-black drop-shadow">${c.symbol}</div>
              <div class="font-black text-sm mt-1 truncate max-w-full">${this.app.escapeHtml(targetName)}</div>
              <div class="text-[10px] opacity-80 font-bold mt-1">📱 Celular de ${this.app.escapeHtml(owner.name)}</div>
            </div>
          `;
        }

        if (tile.kind === 'BOMB') {
          const c = tile.color || MEZCLA_COLORS[0];
          const targetName = this.app.players[tile.targetPlayerId]?.name || '';
          return `
            <div class="${c.bgClass} ${c.textClass} border-4 border-yellow-200 rounded-3xl p-4 flex flex-col items-center justify-center text-center shadow-2xl min-h-[135px] animate-pulse">
              <div class="text-4xl">💣</div>
              <div class="font-black text-sm mt-1">${c.symbol} ${this.app.escapeHtml(targetName)}</div>
              <div class="text-[10px] opacity-85 font-bold mt-1">📱 Celular de ${this.app.escapeHtml(owner.name)}</div>
            </div>
          `;
        }

        if (tile.kind === 'TRAP') {
          return `
            <div class="bg-slate-950 text-rose-300 border-4 border-rose-500 rounded-3xl p-4 flex flex-col items-center justify-center text-center shadow-2xl min-h-[135px] animate-pulse">
              <div class="text-4xl">☠️</div>
              <div class="font-black text-xs mt-1">¡NO TOQUES! (-50)</div>
              <div class="text-[10px] text-rose-200/75 mt-1">📱 Celular de ${this.app.escapeHtml(owner.name)}</div>
            </div>
          `;
        }

        if (tile.kind === 'EXPLODED' || tile.kind === 'ELIMINATED') {
          return `
            <div class="bg-red-700 text-white border-4 border-amber-300 rounded-3xl p-4 flex flex-col items-center justify-center text-center shadow-xl min-h-[135px]">
              <div class="text-4xl">💥</div>
              <div class="font-black text-xs mt-1">${this.app.escapeHtml(tile.message || '¡BOOM!')}</div>
            </div>
          `;
        }

        return `
          <div class="bg-indigo-950/75 border-2 border-white/20 rounded-3xl p-4 flex flex-col items-center justify-center text-center min-h-[135px] text-indigo-200">
            <div class="text-2xl opacity-60">${tile.kind === 'SAFE' ? '✅' : (tile.kind === 'WAIT' ? '🤫' : '📱')}</div>
            <div class="font-bold text-xs mt-1 truncate max-w-full">${this.app.escapeHtml(owner.name)}</div>
            <span class="mt-1 inline-flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded-full ${ownerColor.bgClass} ${ownerColor.textClass}">
              ${ownerColor.symbol} ${ownerColor.name}
            </span>
          </div>
        `;
      }).join('');
    }

    // 2. Marcador en vivo
    const scoreEl = document.getElementById('host-mezcla-live-scores');
    if (scoreEl) {
      const sorted = this.app.getSortedLeaderboard();
      scoreEl.innerHTML = sorted.map((p, idx) => {
        const c = this.playerColors[p.id] || MEZCLA_COLORS[0];
        const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `${idx + 1}°`;
        return `
          <div class="bg-white/15 border border-white/25 rounded-2xl px-3 py-2 flex items-center justify-between gap-2 text-white">
            <div class="flex items-center gap-2 min-w-0">
              <span class="font-black text-amber-300 text-xs w-5 text-center shrink-0">${medal}</span>
              <span class="w-6 h-6 rounded-lg ${c.bgClass} ${c.textClass} font-black text-xs flex items-center justify-center shrink-0 border border-white/50">${c.symbol}</span>
              <span class="font-bold text-xs sm:text-sm truncate">${this.app.escapeHtml(p.name)}</span>
            </div>
            <span class="font-black text-sm text-cyan-300 shrink-0">${(p.score || 0).toLocaleString()}</span>
          </div>
        `;
      }).join('');
    }

    // 3. Feed en vivo
    const feedEl = document.getElementById('host-mezcla-event-feed');
    if (feedEl) {
      feedEl.innerHTML = this.eventFeed.map((msg, i) => `
        <div class="text-xs px-3 py-1.5 rounded-xl ${i === 0 ? 'bg-amber-400/25 border border-amber-300/60 text-white font-extrabold' : 'bg-white/10 text-indigo-100/85 font-semibold'}">
          ${this.app.escapeHtml(msg)}
        </div>
      `).join('');
    }
  }

  finishMezclaMatch(headline = '🎉 ¡PARTIDA DE MEZCLA COMPLETADA!') {
    this.stopAllTimers();
    this.pendingBroadcast = null;
    this.flushAllPlayersToFirestore();
    sounds.playFanfare();
    if (window.confetti) {
      window.confetti({ particleCount: 130, spread: 80, origin: { y: 0.6 } });
    }

    this.app.roomStatus = 'MEZCLA_FINISHED';
    this.setHostStatusBadge('🏁 ¡Terminado!');
    this.syncHostTimerDisplay('🏆', 0);

    const banner = document.getElementById('host-mezcla-finished-banner');
    const title = document.getElementById('host-mezcla-finished-title');
    if (title) title.innerText = headline;
    if (banner) banner.classList.remove('hidden');

    this.board = {};
    Object.keys(this.app.players).forEach(pid => {
      this.board[pid] = { kind: 'SAFE', deviceId: pid, spawnId: null, message: '🏆 ¡Partida Terminada! Mira el Podio' };
    });
    this.renderHostTableAndScores();

    this.boardSeq += 1;
    const sorted = this.app.getSortedLeaderboard();
    roomSync.updateRoomFields(this.app.roomPin, {
      status: 'MEZCLA_FINISHED',
      module: 'MEZCLA',
      mezclaMatchToken: this.matchToken,
      mezclaBoardSeq: this.boardSeq,
      mezclaBoard: this.board,
      mezclaScores: this.buildCompactScores(),
      mezclaBanner: headline,
      leaderboard: sorted
    });
  }

  stopMatchEarly() {
    if (!this.app.isHost) return;
    sounds.playClick();
    this.finishMezclaMatch('🏁 ¡Partida Finalizada por el Anfitrión!');
  }

  handlePlayerKicked(playerId) {
    delete this.board[playerId];
    delete this.playerColors[playerId];
    delete this.spawnCounts[playerId];
    this.lastAliveIds = this.lastAliveIds.filter(id => id !== playerId);

    // Limpiar cualquier objetivo en otros celulares dirigido al jugador expulsado
    Object.keys(this.board).forEach(devId => {
      if (this.board[devId]?.targetPlayerId === playerId) {
        this.board[devId] = { kind: 'IDLE', deviceId: devId, spawnId: null };
      }
    });

    if (this.app.roomStatus === 'MEZCLA_PREP') {
      this.renderHostPrepColors();
      roomSync.updateRoomFields(this.app.roomPin, {
        mezclaPlayerColors: this.playerColors
      });
    } else if (this.app.roomStatus === 'MEZCLA_PLAYING') {
      if (this.selectedMode === 'BOMB' && (this.bombHolderId === playerId || this.bombDeviceId === playerId)) {
        this.passBombToNext(false);
      } else if (this.selectedMode === 'RUSH') {
        this.stepRushWave(true, false);
      } else if (this.selectedMode === 'HOLD') {
        this.stepHoldWave(true, false);
      } else {
        this.broadcastBoardState('🔄 Tablero actualizado', { immediate: true });
      }
    }
  }

  // =========================================================================
  // 📱 CELULAR DEL JUGADOR — TABLERO INTERACTIVO A PANTALLA COMPLETA
  // =========================================================================

  handlePlayerRoomUpdate(roomData) {
    const status = roomData?.status;
    if (!status) return false;
    if (status !== 'MEZCLA_PREP' && status !== 'MEZCLA_PLAYING' && status !== 'MEZCLA_FINISHED') {
      return false;
    }

    this.app.switchView('view-player-mezcla');

    const token = roomData.mezclaMatchToken;
    const isNewMatch = Boolean(token && this.playerMatchToken !== token);
    if (isNewMatch) {
      this.playerMatchToken = token;
      this.playerLastBoardSeq = -1;
      this.playerTappedSpawnIds = new Set();
      this.playerLastTileCueSpawnId = null;
      this.playerRenderedKey = null;
      this.playerLocalFlashUntil = 0;
      this.clearPlayerTimers();
      this.cancelPlayerHold();
      this.app.myStreak = 0;
      this.app.maxStreak = 0;
      this.app.myCorrectCount = 0;
      this.app.myIncorrectCount = 0;
    }

    // Calibrar reloj contra Firestore en PREP (no saltar offset en mitad de MEZCLA_PLAYING)
    if (this.app.roomPin && this.app.myPlayerId) {
      if (status === 'MEZCLA_PREP' && isNewMatch) {
        roomSync.syncServerClockOffset(this.app.roomPin, this.app.myPlayerId, { force: true });
      } else if (!roomSync.clockSynced) {
        roomSync.syncServerClockOffset(this.app.roomPin, this.app.myPlayerId);
      }
    }

    // Ignorar snapshots fuera de orden dentro de la misma partida
    const incomingSeq = typeof roomData.mezclaBoardSeq === 'number' ? roomData.mezclaBoardSeq : null;
    if (!isNewMatch && status === 'MEZCLA_PLAYING' && incomingSeq !== null && incomingSeq < this.playerLastBoardSeq) {
      return true;
    }
    if (incomingSeq !== null) {
      this.playerLastBoardSeq = incomingSeq;
    }

    // Cachear colores de jugadores (para que broadcasts compactos sin mezclaPlayerColors sigan funcionando)
    if (roomData.mezclaPlayerColors && Object.keys(roomData.mezclaPlayerColors).length > 0) {
      this.playerColorsCache = roomData.mezclaPlayerColors;
    }
    const myColor = this.playerColorsCache?.[this.app.myPlayerId]
      || roomData.mezclaPlayerColors?.[this.app.myPlayerId]
      || MEZCLA_COLORS[0];
    this.playerMyColor = myColor;

    // Actualizar puntaje desde mezclaScores (compacto) o leaderboard (completo)
    if (roomData.mezclaScores && typeof roomData.mezclaScores[this.app.myPlayerId] === 'number') {
      this.app.myScore = roomData.mezclaScores[this.app.myPlayerId];
    } else if (Array.isArray(roomData.leaderboard)) {
      const myEntry = roomData.leaderboard.find(p => p.id === this.app.myPlayerId);
      if (myEntry) {
        this.app.myScore = myEntry.score || 0;
        if (typeof myEntry.correctCount === 'number') this.app.myCorrectCount = myEntry.correctCount;
        if (typeof myEntry.incorrectCount === 'number') this.app.myIncorrectCount = myEntry.incorrectCount;
      }
    }

    // Header mini del celular (siempre recuerda TU color propio)
    const myBadge = document.getElementById('player-mezcla-my-color-pill');
    if (myBadge) {
      myBadge.className = `inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 ${myColor.bgClass} ${myColor.textClass} ${myColor.borderClass} font-black text-xs shadow`;
      myBadge.innerText = `Tu color: ${myColor.symbol} ${myColor.name}`;
    }
    const scoreEl = document.getElementById('player-mezcla-score');
    if (scoreEl) scoreEl.innerText = (this.app.myScore || 0).toLocaleString();

    const padEl = document.getElementById('player-mezcla-pad');
    if (!padEl) return true;

    // 1. FASE PREP: Mostrar a pantalla completa TU color propio para memorizar y poner en la mesa
    if (status === 'MEZCLA_PREP') {
      this.clearPlayerTimers();
      this.cancelPlayerHold();
      this.playerActiveTile = null;
      this.playerTileRevealed = false;
      const prepKey = `PREP:${myColor.id}:${roomData.mezclaMode || ''}`;
      if (this.playerRenderedKey === prepKey) return true;
      this.playerRenderedKey = prepKey;

      padEl.style.backgroundColor = myColor.hex;
      padEl.className = `flex-1 rounded-[2rem] border-4 ${myColor.borderClass} ${myColor.textClass} flex flex-col items-center justify-center text-center p-6 shadow-2xl select-none transition-all`;
      padEl.innerHTML = `
        <div class="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full bg-black/25 text-white mb-4">
          ${this.app.escapeHtml(roomData.mezclaModeIcon || '🎨')} ${this.app.escapeHtml(roomData.mezclaModeName || '¡MEZCLA!')}
        </div>
        <div class="text-8xl sm:text-9xl font-black drop-shadow-lg animate-bounce-slow">${myColor.symbol}</div>
        <h3 class="font-display font-bold text-3xl sm:text-4xl mt-4">¡Tu color es ${myColor.name.toUpperCase()}!</h3>
        <p class="text-sm font-bold opacity-90 max-w-xs mt-3 bg-black/20 text-white rounded-2xl px-4 py-3">
          📱 Pon tu teléfono <strong>boca arriba sobre la mesa</strong> junto a los demás. ¡Cuando inicie, busca y toca <strong>${myColor.symbol} ${myColor.name}</strong> en cualquier celular!
        </p>
      `;
      return true;
    }

    // 2. FASE TERMINADA
    if (status === 'MEZCLA_FINISHED') {
      this.clearPlayerTimers();
      this.cancelPlayerHold();
      this.playerActiveTile = null;
      this.playerTileRevealed = false;
      const finKey = `FINISHED:${this.app.myScore || 0}`;
      if (this.playerRenderedKey === finKey) return true;
      this.playerRenderedKey = finKey;

      padEl.style.backgroundColor = '';
      padEl.className = 'flex-1 rounded-[2rem] border-4 border-yellow-300 bg-gradient-to-br from-indigo-900 via-purple-900 to-fuchsia-900 text-white flex flex-col items-center justify-center text-center p-6 shadow-2xl select-none';
      padEl.innerHTML = `
        <div class="text-7xl mb-3 animate-bounce-slow">🏆</div>
        <h3 class="font-display font-bold text-3xl text-yellow-300">¡Partida Terminada!</h3>
        <div class="text-2xl font-black text-cyan-300 mt-2">${(this.app.myScore || 0).toLocaleString()} puntos</div>
        <p class="text-xs text-indigo-100 mt-3">Mira la pantalla principal para ver el Podio Final...</p>
      `;
      return true;
    }

    // 3. FASE ACTIVA (MEZCLA_PLAYING)
    const tile = roomData.mezclaBoard?.[this.app.myPlayerId] || { kind: 'IDLE', spawnId: null };
    this.playerActiveTile = tile;

    // Si cambió el spawnId o el tile dejó de ser HOLD, cancelar cualquier hold en curso
    if (this.playerHoldSpawnId && (tile.kind !== 'HOLD' || tile.spawnId !== this.playerHoldSpawnId)) {
      this.cancelPlayerHold();
    }

    const isInteractiveTile = tile.kind === 'COLOR' || tile.kind === 'BOMB' || tile.kind === 'TRAP' || tile.kind === 'HOLD';

    // Si este tile interactivo ya fue tocado/completado localmente por el jugador, mantener su destello sin sobrescribir
    if (isInteractiveTile && tile.spawnId && this.playerTappedSpawnIds.has(tile.spawnId)) {
      return true;
    }

    // Si acaba de completarse un toque/hold local y el host mandó IDLE inmediatamente, dejar ver el destello ~380ms
    const nowLocal = Date.now();
    if (!isInteractiveTile && tile.kind === 'IDLE' && nowLocal < this.playerLocalFlashUntil) {
      if (!this.playerLocalFlashTimeout) {
        const remainingFlash = Math.max(40, this.playerLocalFlashUntil - nowLocal);
        this.playerLocalFlashTimeout = setTimeout(() => {
          this.playerLocalFlashTimeout = null;
          if (this.playerActiveTile && this.playerActiveTile.kind === 'IDLE') {
            this.applyPlayerTileVisual(padEl, this.playerActiveTile, this.playerMyColor || myColor);
          }
        }, remainingFlash);
      }
      return true;
    }

    // Si llegó un tile nuevo interactivo o un cambio de estado importante, cancelar el flash anterior
    if (this.playerLocalFlashTimeout) {
      clearTimeout(this.playerLocalFlashTimeout);
      this.playerLocalFlashTimeout = null;
    }
    this.playerLocalFlashUntil = 0;

    this.applyPlayerTileVisual(padEl, tile, myColor);
    return true;
  }

  /**
   * Controla la revelación sincronizada (`revealAtServerMs`) y evita re-renderizados innecesarios del DOM
   * (crítico para que HOLD nunca se corte cuando otro celular en la mesa cambia de estado).
   */
  applyPlayerTileVisual(padEl, tile, myColor) {
    // Si esta misma tarjeta ya fue revelada en este teléfono, jamás volver a ocultarla en WAIT ni re-renderizarla
    const shownKey = `SHOWN:${tile.kind}:${tile.spawnId || ''}:${tile.color?.id || ''}:${tile.message || ''}`;
    if (this.playerRenderedKey === shownKey) {
      this.playerTileRevealed = true;
      return;
    }

    const nowServer = roomSync.getServerNowMs();
    const maxAllowedWait = Number.isFinite(tile.waitMs) && tile.waitMs > 0 ? tile.waitMs : 4600;
    let delayMs = 0;

    if (tile.revealAtServerMs) {
      if (tile.hostClockSynced && roomSync.clockSynced) {
        // Ambos dispositivos están calibrados contra Firestore: usar marca de tiempo exacta
        const rawDelay = tile.revealAtServerMs - nowServer;
        delayMs = Math.max(0, Math.min(maxAllowedWait, rawDelay));
      } else if (Number.isFinite(tile.waitMs) && tile.waitMs > 180) {
        // Fallback seguro cuando algún reloj aún no calibró: usar espera relativa menos latencia de red
        delayMs = Math.max(0, Math.min(maxAllowedWait, tile.waitMs - 160));
      } else {
        // Compatibilidad si viene solo revealAtServerMs sin waitMs
        const rawDelay = tile.revealAtServerMs - nowServer;
        delayMs = rawDelay > 0 && rawDelay <= 4600 ? rawDelay : 0;
      }
    }

    // Si la revelación está programada para un instante futuro, mostrar ESPERA y programar timer exacto
    if (delayMs > 30) {
      const waitKey = `WAIT_REVEAL:${tile.spawnId || tile.kind}:${tile.revealAtServerMs}:${tile.waitMessage || ''}`;
      this.playerTileRevealed = false;

      if (this.playerRevealScheduledForKey !== waitKey) {
        if (this.playerRevealTimeout) clearTimeout(this.playerRevealTimeout);
        this.playerRevealScheduledForKey = waitKey;
        const targetTile = tile;
        this.playerRevealTimeout = setTimeout(() => {
          this.playerRevealTimeout = null;
          this.playerRevealScheduledForKey = null;
          // Verificar que el tile siga siendo el actual antes de revelarlo (soporta COLOR e IDLE)
          const stillSame = this.playerActiveTile === targetTile
            || (targetTile.spawnId && this.playerActiveTile?.spawnId === targetTile.spawnId)
            || (!targetTile.spawnId && this.playerActiveTile?.revealAtServerMs === targetTile.revealAtServerMs);
          if (stillSame) {
            const currentPad = document.getElementById('player-mezcla-pad');
            if (currentPad) {
              this.revealTileNow(currentPad, targetTile, this.playerMyColor || myColor);
            }
          }
        }, delayMs);
      }

      if (this.playerRenderedKey !== waitKey) {
        this.playerRenderedKey = waitKey;
        this.renderPlayerPadTile(
          padEl,
          { kind: 'WAIT', message: tile.waitMessage || '🤫 ¡Espera la señal!' },
          myColor
        );
      }
      return;
    }

    // Ya es momento de revelar (o es un objetivo inmediato como Bomba / IDLE)
    if (this.playerRevealTimeout) {
      clearTimeout(this.playerRevealTimeout);
      this.playerRevealTimeout = null;
      this.playerRevealScheduledForKey = null;
    }
    this.revealTileNow(padEl, tile, myColor);
  }

  revealTileNow(padEl, tile, myColor) {
    const shownKey = `SHOWN:${tile.kind}:${tile.spawnId || ''}:${tile.color?.id || ''}:${tile.message || ''}`;
    const isNewShownTile = this.playerRenderedKey !== shownKey;

    this.playerTileRevealed = true;
    if (isNewShownTile) {
      this.playerTileRevealedAtPerf = performance.now();
      this.playerRenderedKey = shownKey;
      this.renderPlayerPadTile(padEl, tile, myColor);
    }

    // Señal sonora / vibración una sola vez por spawnId cuando se revela realmente
    if (tile.spawnId && tile.spawnId !== this.playerLastTileCueSpawnId && !this.playerTappedSpawnIds.has(tile.spawnId)) {
      this.playerLastTileCueSpawnId = tile.spawnId;
      if (tile.kind === 'BOMB') {
        sounds.playUrgentTick(true);
        try { navigator.vibrate?.([40, 40, 40]); } catch (e) {}
      } else if (tile.kind === 'COLOR' || tile.kind === 'HOLD') {
        sounds.playMezclaNote(tile.color?.pitch || 523.25, 0.14);
      }
    }
  }

  renderPlayerPadTile(padEl, tile, myColor) {
    if (tile.kind === 'COLOR') {
      const c = tile.color || MEZCLA_COLORS[0];
      padEl.style.backgroundColor = c.hex;
      padEl.className = `flex-1 min-h-0 rounded-[1.5rem] sm:rounded-[2rem] border-4 ${c.borderClass} ${c.textClass} flex flex-col items-center justify-center text-center p-3 sm:p-6 shadow-2xl select-none cursor-pointer active:scale-95 transition-transform`;
      padEl.innerHTML = `
        <div class="text-[11px] sm:text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full bg-black/25 text-white mb-2 sm:mb-4">
          ⚡ ¡TOCA SI ES TU COLOR!
        </div>
        <div class="text-7xl sm:text-[8rem] leading-none font-black drop-shadow-xl">${c.symbol}</div>
        <div class="font-display font-bold text-2xl sm:text-3xl mt-2 sm:mt-4 tracking-wide uppercase">${c.name}</div>
      `;
      return;
    }

    if (tile.kind === 'BOMB') {
      const c = tile.color || MEZCLA_COLORS[0];
      padEl.style.backgroundColor = c.hex;
      padEl.className = `flex-1 min-h-0 rounded-[1.5rem] sm:rounded-[2rem] border-4 border-yellow-200 ${c.textClass} flex flex-col items-center justify-center text-center p-3 sm:p-6 shadow-2xl select-none cursor-pointer animate-pulse`;
      padEl.innerHTML = `
        <div class="text-[11px] sm:text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full bg-black/35 text-yellow-200 mb-2 sm:mb-3">
          💣 ¡PASA LA BOMBA! (${c.name})
        </div>
        <div class="text-6xl sm:text-8xl drop-shadow-xl">💣</div>
        <div class="text-5xl sm:text-6xl font-black mt-1 sm:mt-2 drop-shadow">${c.symbol}</div>
        <div class="font-display font-bold text-xl sm:text-2xl mt-2 sm:mt-3 bg-black/25 text-white px-4 py-1 rounded-2xl">¡TOCA RÁPIDO!</div>
      `;
      return;
    }

    if (tile.kind === 'TRAP') {
      padEl.style.backgroundColor = '#0f0a2c';
      padEl.className = 'flex-1 min-h-0 rounded-[1.5rem] sm:rounded-[2rem] border-4 border-rose-500 text-rose-300 flex flex-col items-center justify-center text-center p-3 sm:p-6 shadow-2xl select-none cursor-pointer';
      padEl.innerHTML = `
        <div class="text-6xl sm:text-8xl animate-bounce">☠️</div>
        <div class="font-display font-bold text-2xl sm:text-3xl text-rose-400 mt-2 sm:mt-3">¡TRAMPA!</div>
        <div class="text-xs sm:text-sm font-black text-rose-200 mt-1">¡NO TOQUES ESTE CELULAR! (-50 pts)</div>
      `;
      return;
    }

    if (tile.kind === 'HOLD') {
      const c = tile.color || MEZCLA_COLORS[0];
      padEl.style.backgroundColor = c.hex;
      padEl.className = `flex-1 min-h-0 rounded-[1.5rem] sm:rounded-[2rem] border-4 ${c.borderClass} ${c.textClass} flex flex-col items-center justify-center text-center p-3 sm:p-6 shadow-2xl select-none cursor-pointer relative overflow-hidden`;
      padEl.innerHTML = `
        <div class="text-[11px] sm:text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full bg-black/25 text-white mb-2 sm:mb-4">
          🤝 ¡MANTÉN PRESIONADO SIN SOLTAR!
        </div>
        <div class="relative w-36 h-36 sm:w-48 sm:h-48 flex items-center justify-center">
          <svg class="w-36 h-36 sm:w-48 sm:h-48 -rotate-90" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(0,0,0,0.22)" stroke-width="10" />
            <circle id="player-mezcla-hold-ring" cx="60" cy="60" r="52" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" stroke-dasharray="326.7" stroke-dashoffset="326.7" />
          </svg>
          <div class="absolute inset-0 flex flex-col items-center justify-center">
            <span class="text-5xl sm:text-7xl font-black drop-shadow">${c.symbol}</span>
          </div>
        </div>
        <div class="font-display font-bold text-xl sm:text-2xl mt-2 sm:mt-3 uppercase">${c.name}</div>
        <div id="player-mezcla-hold-pct" class="text-xs font-black bg-black/25 text-white px-3 py-1 rounded-full mt-1.5 sm:mt-2">Mantén el dedo aquí...</div>
      `;
      return;
    }

    if (tile.kind === 'EXPLODED' || tile.kind === 'ELIMINATED') {
      padEl.style.backgroundColor = '#b91c1c';
      padEl.className = 'flex-1 min-h-0 rounded-[1.5rem] sm:rounded-[2rem] border-4 border-yellow-300 text-white flex flex-col items-center justify-center text-center p-3 sm:p-6 shadow-2xl select-none';
      padEl.innerHTML = `
        <div class="text-6xl sm:text-8xl mb-2">💥</div>
        <div class="font-display font-bold text-xl sm:text-3xl">${this.app.escapeHtml(tile.message || '¡BOOM!')}</div>
      `;
      return;
    }

    if (tile.kind === 'SAFE') {
      padEl.style.backgroundColor = '#047857';
      padEl.className = 'flex-1 min-h-0 rounded-[1.5rem] sm:rounded-[2rem] border-4 border-emerald-200 text-white flex flex-col items-center justify-center text-center p-3 sm:p-6 shadow-2xl select-none';
      padEl.innerHTML = `
        <div class="text-5xl sm:text-7xl mb-2">✅</div>
        <div class="font-display font-bold text-xl sm:text-2xl">${this.app.escapeHtml(tile.message || '¡Listo!')}</div>
      `;
      return;
    }

    // IDLE o WAIT
    padEl.style.backgroundColor = '';
    padEl.className = 'flex-1 min-h-0 rounded-[1.5rem] sm:rounded-[2rem] border-4 border-white/20 bg-indigo-950/85 text-indigo-100 flex flex-col items-center justify-center text-center p-3 sm:p-6 shadow-2xl select-none';
    padEl.innerHTML = `
      <div class="text-5xl sm:text-6xl opacity-45 mb-2 sm:mb-3">${tile.kind === 'WAIT' ? '🤫' : '👀'}</div>
      <div class="font-display font-bold text-lg sm:text-2xl text-white">
        ${this.app.escapeHtml(tile.message || 'Mira todos los celulares en la mesa...')}
      </div>
      <div class="mt-3 sm:mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full ${myColor.bgClass} ${myColor.textClass} font-black text-xs border-2 ${myColor.borderClass}">
        <span>Busca:</span> <span>${myColor.symbol} ${myColor.name}</span>
      </div>
    `;
  }

  onPlayerPadPointerDown(event) {
    if (event) event.preventDefault();
    const tile = this.playerActiveTile;
    if (!tile || !tile.spawnId || !this.playerTileRevealed) return;
    if (this.playerTappedSpawnIds.has(tile.spawnId)) return;

    // 1. MODO HOLD -> iniciar llenado del anillo con captura de puntero dedicada
    if (tile.kind === 'HOLD') {
      // Si ya hay un dedo sosteniendo este mismo anillo, ignorar toques accidentales secundarios
      if (this.playerHoldRaf && this.playerHoldSpawnId === tile.spawnId) return;
      const padEl = document.getElementById('player-mezcla-pad');
      if (padEl && event && typeof event.pointerId === 'number') {
        try { padEl.setPointerCapture?.(event.pointerId); } catch (e) {}
      }
      this.startPlayerHold(tile, event?.pointerId ?? null);
      return;
    }

    // 2. TOQUE INSTANTÁNEO (COLOR, BOMB o TRAP)
    if (tile.kind === 'COLOR' || tile.kind === 'BOMB' || tile.kind === 'TRAP') {
      const reactionMs = Math.max(60, Math.round(performance.now() - (this.playerTileRevealedAtPerf || performance.now())));
      this.playerTappedSpawnIds.add(tile.spawnId);
      this.playerLocalFlashUntil = Date.now() + 380;
      const padEl = document.getElementById('player-mezcla-pad');

      if (tile.kind === 'TRAP') {
        sounds.playWrong();
        try { navigator.vibrate?.([80, 40, 80]); } catch (e) {}
        if (padEl) {
          padEl.style.backgroundColor = '#991b1b';
          padEl.innerHTML = '<div class="text-7xl">☠️</div><div class="font-display font-bold text-3xl text-white mt-2">¡TRAMPA! -50</div>';
        }
      } else {
        sounds.playMezclaNote(tile.color?.pitch || 659.25, 0.25);
        try { navigator.vibrate?.(35); } catch (e) {}
        if (padEl) {
          padEl.innerHTML = `<div class="text-7xl animate-ping">✨</div><div class="font-display font-bold text-3xl mt-2">${tile.kind === 'BOMB' ? '💣➡️ ¡PASADA!' : '⚡ ¡TOQUE!'}</div>`;
        }
      }

      roomSync.submitAnswer(this.app.roomPin, this.app.myPlayerId, {
        gameType: 'MEZCLA',
        matchToken: this.playerMatchToken,
        action: 'TAP',
        spawnId: tile.spawnId,
        targetPlayerId: tile.targetPlayerId || null,
        kind: tile.kind,
        reactionMs,
        tapAt: Date.now()
      });
    }
  }

  startPlayerHold(tile, pointerId = null) {
    this.cancelPlayerHold();
    this.playerHoldSpawnId = tile.spawnId;
    this.playerHoldPointerId = pointerId;
    this.playerHoldStart = performance.now();
    const durationMs = Math.max(800, Number(tile.holdDurationMs) || 1750);
    const circumference = 326.7;

    sounds.playClick();
    try { navigator.vibrate?.(20); } catch (e) {}

    const step = () => {
      if (this.playerHoldSpawnId !== tile.spawnId) return;
      const elapsed = performance.now() - this.playerHoldStart;
      const ratio = Math.max(0, Math.min(1, elapsed / durationMs));
      const ring = document.getElementById('player-mezcla-hold-ring');
      const pctEl = document.getElementById('player-mezcla-hold-pct');
      if (ring) {
        ring.style.strokeDashoffset = String(circumference * (1 - ratio));
      }
      if (pctEl) {
        pctEl.innerText = `${Math.round(ratio * 100)}% — ¡No sueltes!`;
      }

      if (ratio >= 1) {
        this.playerTappedSpawnIds.add(tile.spawnId);
        this.playerLocalFlashUntil = Date.now() + 450;
        this.cancelPlayerHold();
        sounds.playCorrect();
        try { navigator.vibrate?.([35, 30, 60]); } catch (e) {}

        const padEl = document.getElementById('player-mezcla-pad');
        if (padEl) {
          padEl.innerHTML = '<div class="text-7xl">✅</div><div class="font-display font-bold text-3xl mt-2">¡COMPLETADO! +150</div>';
        }

        roomSync.submitAnswer(this.app.roomPin, this.app.myPlayerId, {
          gameType: 'MEZCLA',
          matchToken: this.playerMatchToken,
          action: 'HOLD_COMPLETE',
          spawnId: tile.spawnId,
          targetPlayerId: tile.targetPlayerId || null,
          kind: 'HOLD',
          tapAt: Date.now()
        });
        return;
      }

      this.playerHoldRaf = requestAnimationFrame(step);
    };

    this.playerHoldRaf = requestAnimationFrame(step);
  }

  onPlayerPadPointerUp(event = null) {
    if (!this.playerHoldRaf) return;
    // Ignorar el levantamiento de otro dedo distinto al que está sosteniendo el anillo
    if (event && typeof event.pointerId === 'number' && this.playerHoldPointerId !== null && event.pointerId !== this.playerHoldPointerId) {
      return;
    }

    this.cancelPlayerHold();
    const ring = document.getElementById('player-mezcla-hold-ring');
    const pctEl = document.getElementById('player-mezcla-hold-pct');
    if (ring) ring.style.strokeDashoffset = '326.7';
    if (pctEl) pctEl.innerText = '¡Soltaste antes! Mantén presionado...';
  }

  cancelPlayerHold() {
    if (this.playerHoldRaf) {
      cancelAnimationFrame(this.playerHoldRaf);
      this.playerHoldRaf = null;
    }
    this.playerHoldSpawnId = null;
    this.playerHoldPointerId = null;
  }
}
