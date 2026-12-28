// WISE SHEEP - Controlador Multijugador en Vivo de 🎨 ¡MEZCLA!
// Convierte los celulares en la mesa en un tablero interactivo compartido (inspirado en mescla.com)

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
    this.processedSpawnIds = new Set();
    this.seqRef = { value: 0 };
    this.timeLeft = 60;
    this.matchStartTime = 0;
    this.eventFeed = []; // últimos eventos para mostrar en TV

    // Estado específico de sub-modos
    this.lastAliveIds = [];
    this.lastRoundNum = 0;
    this.lastSafeOrder = [];
    this.lastPhase = 'WAIT';

    this.bombRoundNum = 0;
    this.bombHolderId = null;
    this.bombDeviceId = null;
    this.bombSpawnId = null;
    this.bombPasses = 0;

    this.duelMatchups = [];
    this.duelRoundNum = 0;
    this.duelPair = [];
    this.duelResolved = false;

    // Timers del Host
    this.mainTimer = null;
    this.waveTimer = null;
    this.phaseTimeout = null;
    this.bombTickTimer = null;

    // Estado del Jugador (Celular)
    this.playerMatchToken = null;
    this.playerMyColor = null;
    this.playerActiveTile = null;
    this.playerTappedSpawnIds = new Set();
    this.playerHoldRaf = null;
    this.playerHoldStart = 0;
    this.playerHoldSpawnId = null;
    this.playerLastTileCueSpawnId = null;
  }

  stopAllTimers() {
    if (this.mainTimer) { clearInterval(this.mainTimer); this.mainTimer = null; }
    if (this.waveTimer) { clearInterval(this.waveTimer); this.waveTimer = null; }
    if (this.phaseTimeout) { clearTimeout(this.phaseTimeout); this.phaseTimeout = null; }
    if (this.bombTickTimer) { clearInterval(this.bombTickTimer); this.bombTickTimer = null; }
    this.cancelPlayerHold();
    sounds.stopTensionMusic();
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
    this.processedSpawnIds = new Set();
    this.seqRef = { value: 0 };
    this.eventFeed = [];

    this.app.roomStatus = 'MEZCLA_PREP';
    this.app.switchView('view-host-mezcla');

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

    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'MEZCLA_PREP',
      module: 'MEZCLA',
      mezclaMatchToken: this.matchToken,
      mezclaMode: this.selectedMode,
      mezclaModeName: modeInfo.name,
      mezclaModeIcon: modeInfo.icon,
      mezclaPlayerColors: this.playerColors,
      mezclaBoard: {},
      mezclaBanner: '📱 Pon tu celular boca arriba sobre la mesa y memoriza tu color'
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

  launchActiveModeFromPrep() {
    if (!this.app.isHost) return;
    // Re-asignar colores si alguien entró tarde en prep
    const playerIds = Object.keys(this.app.players || {});
    if (playerIds.length === 0) {
      alert('Conecta al menos un celular con el PIN de la sala para jugar ¡MEZCLA!.');
      return;
    }
    this.playerColors = assignPlayerColors(playerIds);

    sounds.playGo();
    document.getElementById('host-mezcla-prep-panel')?.classList.add('hidden');
    document.getElementById('host-mezcla-live-panel')?.classList.remove('hidden');
    document.getElementById('host-mezcla-finished-banner')?.classList.add('hidden');

    this.app.roomStatus = 'MEZCLA_PLAYING';
    this.matchStartTime = Date.now();
    this.eventFeed = [];
    this.pushFeed('🚀 ¡Partida iniciada! ¡Ojos en la mesa!');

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
  // MODO 1: ⚡ RUSH (VELOCIDAD TOTAL)
  // =========================================================================

  startRushMode() {
    this.timeLeft = this.durationSec;
    this.board = {};
    this.syncHostTimerDisplay(`${this.timeLeft}s`, 100);
    this.setHostStatusBadge('⚡ ¡TOCA TU COLOR EN LA MESA!');

    this.stepRushWave(true);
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
      this.stepRushWave(false);
    }, 450);
  }

  stepRushWave(forceSync = false) {
    const deviceIds = Object.keys(this.app.players || {});
    const progress = Math.max(0, Math.min(1, (this.durationSec - this.timeLeft) / Math.max(1, this.durationSec)));
    const prevKey = JSON.stringify(Object.values(this.board).map(t => t?.spawnId || 'IDLE'));

    this.board = buildRushWave({
      deviceIds,
      playerColors: this.playerColors,
      progressRatio: progress,
      pace: this.selectedPace,
      includeTraps: this.includeTraps,
      existingBoard: this.board,
      nowMs: Date.now(),
      seqRef: this.seqRef
    });

    const nextKey = JSON.stringify(Object.values(this.board).map(t => t?.spawnId || 'IDLE'));
    if (forceSync || prevKey !== nextKey) {
      this.broadcastBoardState('⚡ ¡Toca tu color en cualquier celular!');
    }
  }

  // =========================================================================
  // MODO 2: 🔥 LAST (EL ÚLTIMO QUEDA ELIMINADO — SILLAS MUSICALES)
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
        this.awardPlayerPoints(champId, 500, true);
        this.pushFeed(`👑 ¡${this.app.players[champId].name} es el ÚLTIMO SOBREVIVIENTE (+500 pts)!`);
      }
      this.finishMezclaMatch('👑 ¡TENEMOS ÚLTIMO SOBREVIVIENTE!');
      return;
    }

    this.lastRoundNum += 1;
    this.lastSafeOrder = [];
    this.lastPhase = 'WAIT';
    this.board = {};
    Object.keys(this.app.players).forEach(pid => {
      this.board[pid] = { kind: 'WAIT', deviceId: pid, message: '🤫 ¡Espera la señal!' };
    });

    this.setHostStatusBadge(`🔥 Ronda ${this.lastRoundNum} • ${this.lastAliveIds.length} en juego`);
    this.syncHostTimerDisplay('🤫', 100);
    this.pushFeed(`🔥 Ronda ${this.lastRoundNum}: ¡Manos listas! Esperando señal sorpresa...`);
    this.broadcastBoardState(`🤫 Ronda ${this.lastRoundNum}: ¡Espera en silencio el destello!`);
    sounds.startTensionMusic();

    const waitMs = 2000 + Math.floor(Math.random() * 2600);
    this.phaseTimeout = setTimeout(() => {
      if (this.app.roomStatus !== 'MEZCLA_PLAYING') return;
      this.triggerLastFlash();
    }, waitMs);
  }

  triggerLastFlash() {
    sounds.stopTensionMusic();
    sounds.playGo();
    this.lastPhase = 'FLASH';
    const deviceIds = Object.keys(this.app.players || {});
    this.board = buildLastRoundBoard({
      deviceIds,
      aliveIds: this.lastAliveIds,
      playerColors: this.playerColors,
      roundNumber: this.lastRoundNum,
      nowMs: Date.now()
    });

    this.setHostStatusBadge(`⚡ ¡AHORA! ¡TOCA TU COLOR!`);
    this.timeLeft = 10;
    this.syncHostTimerDisplay('10s', 100);
    this.broadcastBoardState('⚡ ¡AHORA! ¡Encuentra y toca TU color en la mesa!');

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
      safeOrder: this.lastSafeOrder
    });

    Object.entries(res.pointsByPlayer).forEach(([pid, pts]) => {
      if (pts > 0) this.awardPlayerPoints(pid, pts, true);
    });
    res.eliminatedIds.forEach(pid => {
      if (this.app.players[pid]) {
        this.app.players[pid].incorrectCount = (this.app.players[pid].incorrectCount || 0) + 1;
      }
    });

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
      this.pushFeed(`⚡ ¡Ronda completada!`);
    }

    this.board = {};
    Object.keys(this.app.players).forEach(pid => {
      const wasElim = res.eliminatedIds.includes(pid);
      const isOut = !this.lastAliveIds.includes(pid);
      this.board[pid] = {
        kind: wasElim ? 'ELIMINATED' : 'IDLE',
        deviceId: pid,
        message: wasElim ? '💥 ¡ELIMINADO! Deja tu celular en la mesa' : (isOut ? '👀 Tu celular sigue como tablero' : '✅ ¡A SALVO! Prepárate...')
      };
    });
    this.broadcastBoardState(elimNames ? `💥 ¡${elimNames} fue el último y queda eliminado!` : '✅ ¡Ronda completada!');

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
  // MODO 3: 💣 BOMBA (PAPA CALIENTE EN LA MESA)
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
    this.bombHolderId = null;
    this.bombDeviceId = null;
    this.bombPasses = 0;

    const factor = MEZCLA_PACES[this.selectedPace]?.factor || 1.0;
    const fuseSec = Math.max(6, Math.round((8 + Math.floor(Math.random() * 7)) * factor));
    this.timeLeft = fuseSec;

    this.setHostStatusBadge(`💣 Bomba ${this.bombRoundNum} de ${this.totalRounds}`);
    this.syncHostTimerDisplay('💣', 100);
    this.pushFeed(`💣 ¡Bomba #${this.bombRoundNum} encendida! ¡Pásala antes del KABOOM!`);

    this.passBombToNext();

    this.bombTickTimer = setInterval(() => {
      this.timeLeft--;
      sounds.playUrgentTick(this.timeLeft <= 3);
      if (this.timeLeft <= 0) {
        this.explodeCurrentBomb();
      }
    }, 1000);
  }

  passBombToNext() {
    const playerIds = Object.keys(this.app.players || {});
    const pick = pickNextBombTarget({
      playerIds,
      deviceIds: playerIds,
      currentHolderId: this.bombHolderId,
      currentDeviceId: this.bombDeviceId,
      nowMs: Date.now(),
      seqRef: this.seqRef
    });
    if (!pick) return;

    this.bombHolderId = pick.holderId;
    this.bombDeviceId = pick.deviceId;
    this.bombSpawnId = pick.spawnId;

    this.board = {};
    playerIds.forEach(pid => {
      this.board[pid] = { kind: 'IDLE', deviceId: pid };
    });

    const holderColor = this.playerColors[pick.holderId] || MEZCLA_COLORS[0];
    this.board[pick.deviceId] = {
      kind: 'BOMB',
      deviceId: pick.deviceId,
      spawnId: pick.spawnId,
      targetPlayerId: pick.holderId,
      color: holderColor,
      passes: this.bombPasses,
      spawnedAt: Date.now()
    };

    const holderName = this.app.players[pick.holderId]?.name || 'Jugador';
    this.broadcastBoardState(`💣 ¡La bomba tiene el color de ${holderName} (${holderColor.name} ${holderColor.symbol})! ¡Tócala!`);
  }

  explodeCurrentBomb() {
    this.stopAllTimers();
    sounds.playBombExplosion();

    const victimId = this.bombHolderId;
    const victimName = this.app.players[victimId]?.name || 'Jugador';

    Object.keys(this.app.players).forEach(pid => {
      if (pid === victimId) {
        this.awardPlayerPoints(pid, MEZCLA_SCORING.BOMB_EXPLODE_PENALTY, false);
      } else {
        this.awardPlayerPoints(pid, MEZCLA_SCORING.BOMB_SURVIVOR_POINTS, true);
      }
    });

    this.pushFeed(`💥 ¡KABOOM! Explotó a ${victimName} (${MEZCLA_SCORING.BOMB_EXPLODE_PENALTY} pts) • Demás +${MEZCLA_SCORING.BOMB_SURVIVOR_POINTS}`);
    this.setHostStatusBadge(`💥 ¡KABOOM! (${victimName})`);
    this.syncHostTimerDisplay('💥', 0);

    this.board = {};
    Object.keys(this.app.players).forEach(pid => {
      this.board[pid] = {
        kind: pid === this.bombDeviceId ? 'EXPLODED' : 'IDLE',
        deviceId: pid,
        message: pid === this.bombDeviceId ? `💥 ¡KABOOM! (${victimName})` : `✅ ¡Sobreviviste! +${MEZCLA_SCORING.BOMB_SURVIVOR_POINTS} pts`
      };
    });
    this.broadcastBoardState(`💥 ¡KABOOM! La bomba explotó en el color de ${victimName}`);

    this.phaseTimeout = setTimeout(() => {
      if (this.app.roomStatus !== 'MEZCLA_PLAYING') return;
      this.startNextBombRound();
    }, 3200);
  }

  // =========================================================================
  // MODO 4: 🤝 HOLD (MANTÉN PRESIONADO EL ANILLO)
  // =========================================================================

  startHoldMode() {
    this.timeLeft = this.durationSec;
    this.board = {};
    this.syncHostTimerDisplay(`${this.timeLeft}s`, 100);
    this.setHostStatusBadge('🤝 ¡MANTÉN PRESIONADO TU COLOR!');

    this.stepHoldWave(true);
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
      this.stepHoldWave(false);
    }, 900);
  }

  stepHoldWave(forceSync = false) {
    const deviceIds = Object.keys(this.app.players || {});
    const progress = Math.max(0, Math.min(1, (this.durationSec - this.timeLeft) / Math.max(1, this.durationSec)));
    const prevKey = JSON.stringify(Object.values(this.board).map(t => t?.spawnId || 'IDLE'));

    this.board = buildHoldWave({
      deviceIds,
      playerColors: this.playerColors,
      progressRatio: progress,
      pace: this.selectedPace,
      existingBoard: this.board,
      nowMs: Date.now(),
      seqRef: this.seqRef
    });

    const nextKey = JSON.stringify(Object.values(this.board).map(t => t?.spawnId || 'IDLE'));
    if (forceSync || prevKey !== nextKey) {
      this.broadcastBoardState('🤝 ¡Mantén presionado tu color hasta llenar el anillo! (+150 pts)');
    }
  }

  // =========================================================================
  // MODO 5: ⚔️ DUEL (DUELO 1 VS 1 RELÁMPAGO)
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
    this.duelResolved = false;

    const pA = this.app.players[this.duelPair[0]];
    const pB = this.duelPair[1] ? this.app.players[this.duelPair[1]] : null;
    const cA = this.playerColors[this.duelPair[0]];
    const cB = this.duelPair[1] ? this.playerColors[this.duelPair[1]] : null;

    const vsLabel = pB
      ? `${cA?.symbol || ''} ${pA?.name} vs ${cB?.symbol || ''} ${pB?.name}`
      : `${cA?.symbol || ''} ${pA?.name} vs Reloj`;

    this.board = {};
    Object.keys(this.app.players).forEach(pid => {
      this.board[pid] = { kind: 'WAIT', deviceId: pid, message: `⚔️ DUELO: ${vsLabel}` };
    });

    this.setHostStatusBadge(`⚔️ Duelo ${this.duelRoundNum}/${this.duelMatchups.length}: ${vsLabel}`);
    this.syncHostTimerDisplay('⚔️', 100);
    this.pushFeed(`⚔️ Duelo ${this.duelRoundNum}: ${vsLabel} — ¡Manos listas!`);
    this.broadcastBoardState(`⚔️ DUELO ${this.duelRoundNum}: ${vsLabel} — ¡Espera el destello!`);
    sounds.startTensionMusic();

    const waitMs = 2000 + Math.floor(Math.random() * 2500);
    this.phaseTimeout = setTimeout(() => {
      if (this.app.roomStatus !== 'MEZCLA_PLAYING') return;
      this.triggerDuelFlash(vsLabel);
    }, waitMs);
  }

  triggerDuelFlash(vsLabel) {
    sounds.stopTensionMusic();
    sounds.playGo();

    const deviceIds = Object.keys(this.app.players || {});
    this.board = buildLastRoundBoard({
      deviceIds,
      aliveIds: this.duelPair,
      playerColors: this.playerColors,
      roundNumber: this.duelRoundNum,
      nowMs: Date.now()
    });

    this.timeLeft = 8;
    this.syncHostTimerDisplay('⚡', 100);
    this.broadcastBoardState(`⚡ ¡YA! ${vsLabel} — ¡El primero en tocar su color gana!`);

    this.mainTimer = setInterval(() => {
      this.timeLeft--;
      if (this.timeLeft <= 0 && !this.duelResolved) {
        this.duelResolved = true;
        this.stopAllTimers();
        this.pushFeed(`⏱️ Duelo ${this.duelRoundNum}: nadie tocó a tiempo.`);
        this.phaseTimeout = setTimeout(() => this.startNextDuelRound(), 2000);
      }
    }, 1000);
  }

  // =========================================================================
  // RECEPCIÓN DE TOQUES / HOLDS DESDE LOS TELÉFONOS (HOST)
  // =========================================================================

  handleHostEvent(deviceId, data) {
    if (!this.app.isHost || this.app.roomStatus !== 'MEZCLA_PLAYING') return;
    if (!data || data.matchToken !== this.matchToken) return;
    const spawnId = data.spawnId;
    if (!spawnId || this.processedSpawnIds.has(spawnId)) return;

    const tile = this.board[deviceId];
    if (!tile || tile.spawnId !== spawnId) return;

    this.processedSpawnIds.add(spawnId);

    // 1. MODO RUSH
    if (this.selectedMode === 'RUSH') {
      if (tile.kind === 'TRAP') {
        sounds.playWrong();
        this.awardPlayerPoints(deviceId, MEZCLA_SCORING.RUSH_TRAP_PENALTY, false);
        const ownerName = this.app.players[deviceId]?.name || 'Jugador';
        this.pushFeed(`☠️ ¡TRAMPA tocada en celular de ${ownerName}! (${MEZCLA_SCORING.RUSH_TRAP_PENALTY} pts)`);
      } else if (tile.kind === 'COLOR' && tile.targetPlayerId) {
        const reactionMs = Math.max(100, Date.now() - (tile.spawnedAt || Date.now()));
        const windowMs = Math.max(800, (tile.expiresAt || Date.now()) - (tile.spawnedAt || Date.now()));
        const pts = calculateRushTapPoints(reactionMs, windowMs);
        this.awardPlayerPoints(tile.targetPlayerId, pts, true);
        sounds.playMezclaNote(tile.color?.pitch || 587.33);
        const pName = this.app.players[tile.targetPlayerId]?.name || 'Jugador';
        this.pushFeed(`${tile.color?.symbol || '⚡'} ${pName} +${pts} pts (${(reactionMs / 1000).toFixed(2)}s)`);
      }
      this.board[deviceId] = { kind: 'IDLE', deviceId };
      this.stepRushWave(true);
      return;
    }

    // 2. MODO LAST
    if (this.selectedMode === 'LAST' && this.lastPhase === 'FLASH') {
      const targetId = tile.targetPlayerId;
      if (targetId && this.lastAliveIds.includes(targetId) && !this.lastSafeOrder.includes(targetId)) {
        this.lastSafeOrder.push(targetId);
        sounds.playMezclaNote(tile.color?.pitch || 659.25);
        const pName = this.app.players[targetId]?.name || 'Jugador';
        this.pushFeed(`✅ #${this.lastSafeOrder.length} ${pName} ¡A SALVO!`);
        this.board[deviceId] = { kind: 'SAFE', deviceId, message: `✅ ¡${pName} A SALVO!` };
        this.broadcastBoardState(`✅ ¡${pName} está a salvo!`);

        const neededToEnd = this.lastAliveIds.length <= 1 ? 1 : (this.lastAliveIds.length - 1);
        if (this.lastSafeOrder.length >= neededToEnd) {
          this.finishLastRound();
        }
      }
      return;
    }

    // 3. MODO BOMBA
    if (this.selectedMode === 'BOMB' && tile.kind === 'BOMB') {
      const passerId = tile.targetPlayerId;
      this.bombPasses += 1;
      if (passerId) {
        this.awardPlayerPoints(passerId, MEZCLA_SCORING.BOMB_PASS_POINTS, true);
        const pName = this.app.players[passerId]?.name || 'Jugador';
        sounds.playMezclaNote(tile.color?.pitch || 783.99);
        this.pushFeed(`💣➡️ ${pName} pasó la bomba (+${MEZCLA_SCORING.BOMB_PASS_POINTS} pts)`);
      }
      this.passBombToNext();
      return;
    }

    // 4. MODO HOLD
    if (this.selectedMode === 'HOLD' && tile.kind === 'HOLD' && data.action === 'HOLD_COMPLETE') {
      const targetId = tile.targetPlayerId;
      if (targetId) {
        this.awardPlayerPoints(targetId, MEZCLA_SCORING.HOLD_COMPLETE_POINTS, true);
        const pName = this.app.players[targetId]?.name || 'Jugador';
        sounds.playCorrect();
        this.pushFeed(`🤝 ${tile.color?.symbol || ''} ${pName} completó anillo (+${MEZCLA_SCORING.HOLD_COMPLETE_POINTS} pts)`);
      }
      this.board[deviceId] = { kind: 'IDLE', deviceId };
      this.stepHoldWave(true);
      return;
    }

    // 5. MODO DUEL
    if (this.selectedMode === 'DUEL' && !this.duelResolved && tile.kind === 'COLOR' && tile.targetPlayerId) {
      this.duelResolved = true;
      this.stopAllTimers();
      const winnerId = tile.targetPlayerId;
      const reactionMs = Math.max(100, Date.now() - (tile.spawnedAt || Date.now()));
      this.awardPlayerPoints(winnerId, MEZCLA_SCORING.DUEL_WIN_POINTS, true);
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
          message: `🏆 ¡${wColor?.symbol || ''} ${wName} ganó el duelo!`
        };
      });
      this.broadcastBoardState(`🏆 ¡${wName} ganó el Duelo ${this.duelRoundNum} (+${MEZCLA_SCORING.DUEL_WIN_POINTS} pts)!`);

      this.phaseTimeout = setTimeout(() => {
        if (this.app.roomStatus !== 'MEZCLA_PLAYING') return;
        this.startNextDuelRound();
      }, 2800);
    }
  }

  awardPlayerPoints(playerId, delta, isPositive) {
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
    roomSync.registerPlayer(this.app.roomPin, playerId, p);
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

  broadcastBoardState(bannerText) {
    this.renderHostTableAndScores();
    const sorted = this.app.getSortedLeaderboard();
    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'MEZCLA_PLAYING',
      module: 'MEZCLA',
      mezclaMatchToken: this.matchToken,
      mezclaMode: this.selectedMode,
      mezclaPlayerColors: this.playerColors,
      mezclaBoard: this.board,
      mezclaBanner: bannerText || '',
      leaderboard: sorted
    });
  }

  renderHostTableAndScores() {
    // 1. Mesa virtual en vivo (cada tarjeta representa 1 celular sobre la mesa)
    const tableEl = document.getElementById('host-mezcla-virtual-table');
    if (tableEl) {
      const entries = Object.entries(this.app.players || {});
      tableEl.innerHTML = entries.map(([devId, owner]) => {
        const tile = this.board[devId] || { kind: 'IDLE' };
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
            <div class="text-2xl opacity-60">${tile.kind === 'SAFE' ? '✅' : '📱'}</div>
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
      this.board[pid] = { kind: 'SAFE', deviceId: pid, message: '🏆 ¡Partida Terminada! Mira el Podio' };
    });
    this.renderHostTableAndScores();

    const sorted = this.app.getSortedLeaderboard();
    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'MEZCLA_FINISHED',
      module: 'MEZCLA',
      mezclaMatchToken: this.matchToken,
      mezclaBoard: this.board,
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
    this.lastAliveIds = this.lastAliveIds.filter(id => id !== playerId);
    if (this.app.roomStatus === 'MEZCLA_PREP') {
      this.renderHostPrepColors();
    } else if (this.app.roomStatus === 'MEZCLA_PLAYING') {
      this.renderHostTableAndScores();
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
    if (token && this.playerMatchToken !== token) {
      this.playerMatchToken = token;
      this.playerTappedSpawnIds = new Set();
      this.playerLastTileCueSpawnId = null;
      this.cancelPlayerHold();
      this.app.myScore = 0;
      this.app.myStreak = 0;
      this.app.maxStreak = 0;
      this.app.myCorrectCount = 0;
      this.app.myIncorrectCount = 0;
    }

    const myColor = roomData.mezclaPlayerColors?.[this.app.myPlayerId] || MEZCLA_COLORS[0];
    this.playerMyColor = myColor;

    // Actualizar puntaje si viene en el leaderboard
    const myEntry = Array.isArray(roomData.leaderboard)
      ? roomData.leaderboard.find(p => p.id === this.app.myPlayerId)
      : null;
    if (myEntry) {
      this.app.myScore = myEntry.score || 0;
      if (typeof myEntry.correctCount === 'number') this.app.myCorrectCount = myEntry.correctCount;
      if (typeof myEntry.incorrectCount === 'number') this.app.myIncorrectCount = myEntry.incorrectCount;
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
      this.cancelPlayerHold();
      this.playerActiveTile = null;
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
      this.cancelPlayerHold();
      this.playerActiveTile = null;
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
    const tile = roomData.mezclaBoard?.[this.app.myPlayerId] || { kind: 'IDLE' };
    this.playerActiveTile = tile;

    // Si cambió el spawnId, cancelar cualquier hold anterior y reproducir señal suave si apareció color/bomba
    if (tile.spawnId && this.playerHoldSpawnId && this.playerHoldSpawnId !== tile.spawnId) {
      this.cancelPlayerHold();
    }
    if (tile.spawnId && tile.spawnId !== this.playerLastTileCueSpawnId && !this.playerTappedSpawnIds.has(tile.spawnId)) {
      this.playerLastTileCueSpawnId = tile.spawnId;
      if (tile.kind === 'BOMB') {
        sounds.playUrgentTick(true);
        try { navigator.vibrate?.([40, 40, 40]); } catch (e) {}
      } else if (tile.kind === 'COLOR' || tile.kind === 'HOLD') {
        sounds.playMezclaNote(tile.color?.pitch || 523.25, 0.14);
      }
    }

    // Si este teléfono ya fue tocado por alguien para este spawnId, mostrar destello rápido local
    if (tile.spawnId && this.playerTappedSpawnIds.has(tile.spawnId)) {
      return true;
    }

    this.renderPlayerPadTile(padEl, tile, myColor);
    return true;
  }

  renderPlayerPadTile(padEl, tile, myColor) {
    if (tile.kind === 'COLOR') {
      const c = tile.color || MEZCLA_COLORS[0];
      padEl.style.backgroundColor = c.hex;
      padEl.className = `flex-1 rounded-[2rem] border-4 ${c.borderClass} ${c.textClass} flex flex-col items-center justify-center text-center p-6 shadow-2xl select-none cursor-pointer active:scale-95 transition-transform`;
      padEl.innerHTML = `
        <div class="text-xs font-black uppercase tracking-widest px-3.5 py-1 rounded-full bg-black/25 text-white mb-4">
          ⚡ ¡TOCA SI ES TU COLOR!
        </div>
        <div class="text-[8rem] leading-none font-black drop-shadow-xl">${c.symbol}</div>
        <div class="font-display font-bold text-3xl mt-4 tracking-wide uppercase">${c.name}</div>
      `;
      return;
    }

    if (tile.kind === 'BOMB') {
      const c = tile.color || MEZCLA_COLORS[0];
      padEl.style.backgroundColor = c.hex;
      padEl.className = `flex-1 rounded-[2rem] border-4 border-yellow-200 ${c.textClass} flex flex-col items-center justify-center text-center p-6 shadow-2xl select-none cursor-pointer animate-pulse`;
      padEl.innerHTML = `
        <div class="text-xs font-black uppercase tracking-widest px-3.5 py-1 rounded-full bg-black/35 text-yellow-200 mb-3">
          💣 ¡PASA LA BOMBA! (${c.name})
        </div>
        <div class="text-8xl drop-shadow-xl">💣</div>
        <div class="text-6xl font-black mt-2 drop-shadow">${c.symbol}</div>
        <div class="font-display font-bold text-2xl mt-3 bg-black/25 text-white px-4 py-1.5 rounded-2xl">¡TOCA RÁPIDO!</div>
      `;
      return;
    }

    if (tile.kind === 'TRAP') {
      padEl.style.backgroundColor = '#0f0a2c';
      padEl.className = 'flex-1 rounded-[2rem] border-4 border-rose-500 text-rose-300 flex flex-col items-center justify-center text-center p-6 shadow-2xl select-none cursor-pointer';
      padEl.innerHTML = `
        <div class="text-8xl animate-bounce">☠️</div>
        <div class="font-display font-bold text-3xl text-rose-400 mt-3">¡TRAMPA!</div>
        <div class="text-sm font-black text-rose-200 mt-1">¡NO TOQUES ESTE CELULAR! (-50 pts)</div>
      `;
      return;
    }

    if (tile.kind === 'HOLD') {
      const c = tile.color || MEZCLA_COLORS[0];
      padEl.style.backgroundColor = c.hex;
      padEl.className = `flex-1 rounded-[2rem] border-4 ${c.borderClass} ${c.textClass} flex flex-col items-center justify-center text-center p-6 shadow-2xl select-none cursor-pointer relative overflow-hidden`;
      padEl.innerHTML = `
        <div class="text-xs font-black uppercase tracking-widest px-3.5 py-1 rounded-full bg-black/25 text-white mb-4">
          🤝 ¡MANTÉN PRESIONADO SIN SOLTAR!
        </div>
        <div class="relative w-48 h-48 flex items-center justify-center">
          <svg class="w-48 h-48 -rotate-90" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(0,0,0,0.22)" stroke-width="10" />
            <circle id="player-mezcla-hold-ring" cx="60" cy="60" r="52" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" stroke-dasharray="326.7" stroke-dashoffset="326.7" />
          </svg>
          <div class="absolute inset-0 flex flex-col items-center justify-center">
            <span class="text-7xl font-black drop-shadow">${c.symbol}</span>
          </div>
        </div>
        <div class="font-display font-bold text-2xl mt-3 uppercase">${c.name}</div>
        <div id="player-mezcla-hold-pct" class="text-xs font-black bg-black/25 text-white px-3 py-1 rounded-full mt-2">Mantén el dedo aquí...</div>
      `;
      return;
    }

    if (tile.kind === 'EXPLODED' || tile.kind === 'ELIMINATED') {
      padEl.style.backgroundColor = '#b91c1c';
      padEl.className = 'flex-1 rounded-[2rem] border-4 border-yellow-300 text-white flex flex-col items-center justify-center text-center p-6 shadow-2xl select-none';
      padEl.innerHTML = `
        <div class="text-8xl mb-2">💥</div>
        <div class="font-display font-bold text-2xl sm:text-3xl">${this.app.escapeHtml(tile.message || '¡BOOM!')}</div>
      `;
      return;
    }

    if (tile.kind === 'SAFE') {
      padEl.style.backgroundColor = '#047857';
      padEl.className = 'flex-1 rounded-[2rem] border-4 border-emerald-200 text-white flex flex-col items-center justify-center text-center p-6 shadow-2xl select-none';
      padEl.innerHTML = `
        <div class="text-7xl mb-2">✅</div>
        <div class="font-display font-bold text-2xl">${this.app.escapeHtml(tile.message || '¡Listo!')}</div>
      `;
      return;
    }

    // IDLE o WAIT
    padEl.style.backgroundColor = '';
    padEl.className = 'flex-1 rounded-[2rem] border-4 border-white/20 bg-indigo-950/85 text-indigo-100 flex flex-col items-center justify-center text-center p-6 shadow-2xl select-none';
    padEl.innerHTML = `
      <div class="text-6xl opacity-45 mb-3">${tile.kind === 'WAIT' ? '🤫' : '👀'}</div>
      <div class="font-display font-bold text-xl sm:text-2xl text-white">
        ${this.app.escapeHtml(tile.message || 'Mira todos los celulares en la mesa...')}
      </div>
      <div class="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full ${myColor.bgClass} ${myColor.textClass} font-black text-xs border-2 ${myColor.borderClass}">
        <span>Busca:</span> <span>${myColor.symbol} ${myColor.name}</span>
      </div>
    `;
  }

  onPlayerPadPointerDown(event) {
    if (event) event.preventDefault();
    const tile = this.playerActiveTile;
    if (!tile || !tile.spawnId) return;
    if (this.playerTappedSpawnIds.has(tile.spawnId)) return;

    // 1. MODO HOLD -> iniciar llenado del anillo
    if (tile.kind === 'HOLD') {
      this.startPlayerHold(tile);
      return;
    }

    // 2. TOQUE INSTANTÁNEO (COLOR, BOMB o TRAP)
    if (tile.kind === 'COLOR' || tile.kind === 'BOMB' || tile.kind === 'TRAP') {
      this.playerTappedSpawnIds.add(tile.spawnId);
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
        tapAt: Date.now()
      });
    }
  }

  startPlayerHold(tile) {
    this.cancelPlayerHold();
    this.playerHoldSpawnId = tile.spawnId;
    this.playerHoldStart = performance.now();
    const durationMs = Math.max(800, Number(tile.holdDurationMs) || 1800);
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

  onPlayerPadPointerUp() {
    if (this.playerHoldRaf) {
      this.cancelPlayerHold();
      const ring = document.getElementById('player-mezcla-hold-ring');
      const pctEl = document.getElementById('player-mezcla-hold-pct');
      if (ring) ring.style.strokeDashoffset = '326.7';
      if (pctEl) pctEl.innerText = '¡Soltaste antes! Mantén presionado...';
    }
  }

  cancelPlayerHold() {
    if (this.playerHoldRaf) {
      cancelAnimationFrame(this.playerHoldRaf);
      this.playerHoldRaf = null;
    }
    this.playerHoldSpawnId = null;
  }
}
