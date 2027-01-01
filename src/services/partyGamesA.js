// WISE SHEEP - Controladores Multijugador (Grupo A)
// 1) 🕵️ ¡El Impostor! (IMPOSTOR)
// 2) 🖌️ ¡Dibuja y Adivina! (DRAW_GUESS)
// 3) 📞 ¡Teléfono Dibujado! (GARTIC_PHONE)

import {
  PARTY_THEMES,
  IMPOSTOR_WORDS,
  DRAW_WORDS,
  PHONE_CHAIN_IDEAS
} from '../data/partyGamesData.js';
import {
  filterBankByTheme,
  shuffleList,
  assignImpostorRoles,
  tallyImpostorVotes,
  evaluateImpostorOutcome,
  isWordMatch,
  isWordClose,
  calculateDrawGuessScore,
  maskSecretWord,
  buildPhoneChainSteps
} from './partyEngine.js';
import { sounds } from './sound.js';
import { roomSync } from './firebase.js';

const DRAW_PALETTE = ['#0F172A', '#EF4444', '#F97316', '#FACC15', '#10B981', '#06B6D4', '#2563EB', '#9333EA', '#EC4899', '#92400E', '#FFFFFF'];

export class PartyGamesAController {
  constructor(app) {
    this.app = app;

    // Configuración compartida en Setup
    this.theme = 'MIXED';
    this.rounds = 5;
    this.impostorCount = 1;
    this.impostorShowHint = true;
    this.drawTimeLimit = 60;
    this.phoneStepTime = 50;

    // Timers del Host
    this.timer = null;
    this.hintTimer = null;
    this.timeLeft = 0;

    // Estado activo común
    this.matchToken = null;
    this.roundIndex = 0;
    this.deck = [];

    // Estado 🕵️ IMPOSTOR
    this.impWordObj = null;
    this.impImpostorIds = [];
    this.impClues = {};
    this.impVotes = {};
    this.impAccusedId = null;
    this.impOutcome = null;

    // Estado 🖌️ DRAW_GUESS
    this.drawArtistOrder = [];
    this.drawArtistId = null;
    this.drawChoices = [];
    this.drawSecretWord = '';
    this.drawStrokes = [];
    this.drawCorrectIds = [];
    this.drawFeed = [];
    this.drawRevealLevel = 0;
    this.drawRoundStartPerf = 0;

    // Estado 📞 GARTIC_PHONE
    this.phoneSteps = [];
    this.phoneStepIdx = 0;
    this.phoneBooks = {}; // { [ownerId]: [{ type, authorId, content }] }
    this.phoneStepSubmissions = {};
    this.phoneGalleryBookIdx = 0;
    this.phoneGallerySlideIdx = 0;
    this.phoneBookOrder = [];

    // Estado del Celular (Player)
    this.playerRenderKey = null;
    this.playerCanvas = null;
    this.playerCtx = null;
    this.playerStrokes = [];
    this.playerCurrentStroke = null;
    this.playerBrushColor = '#0F172A';
    this.playerBrushSize = 5;
    this.playerIsDrawing = false;
    this.playerLastBroadcastAt = 0;
    this.playerBroadcastTimer = null;
    this.playerHasSubmitted = false;
    this.playerDrawSolved = false;
  }

  stopAllTimers() {
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    if (this.hintTimer) { clearTimeout(this.hintTimer); this.hintTimer = null; }
    if (this.playerBroadcastTimer) { clearTimeout(this.playerBroadcastTimer); this.playerBroadcastTimer = null; }
    sounds.stopTensionMusic();
  }

  // =========================================================================
  // SETUP UI (Renderizado en #setup-party-options)
  // =========================================================================

  renderSetupUI(mod) {
    const container = document.getElementById('setup-party-options');
    if (!container) return;

    const themeButtons = Object.values(PARTY_THEMES).map(t => `
      <button type="button" onclick="app.partyA.setTheme('${t.id}', '${mod}')" class="px-3 py-2 rounded-xl border-2 text-xs font-extrabold transition ${
        this.theme === t.id
          ? 'border-yellow-300 bg-gradient-to-r from-amber-400/45 to-fuchsia-500/45 text-white shadow-lg'
          : 'border-white/15 bg-white/10 hover:bg-white/15 text-indigo-100'
      }">${t.icon} ${t.name}</button>
    `).join('');

    if (mod === 'IMPOSTOR') {
      container.innerHTML = `
        <div class="space-y-4 bg-gradient-to-br from-rose-500/20 via-purple-600/25 to-indigo-700/25 border-2 border-rose-300/60 rounded-3xl p-4 sm:p-5">
          <div class="border-b border-white/15 pb-3">
            <h4 class="font-display font-bold text-lg text-white flex items-center gap-2"><span>🕵️</span> Configuración de ¡El Impostor!</h4>
            <p class="text-xs text-rose-100">Todos reciben la misma palabra secreta en su celular, excepto el Impostor. ¡Descúbranlo votando!</p>
          </div>
          <div>
            <label class="block text-xs font-extrabold text-yellow-200 mb-1.5">🎭 Temática de Palabras Secretas:</label>
            <div class="flex flex-wrap gap-2">${themeButtons}</div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-extrabold text-yellow-200 mb-1">🔄 Rondas:</label>
              <select id="setup-party-rounds" onchange="app.partyA.rounds = parseInt(this.value)||4" class="w-full bg-indigo-950 border-2 border-white/25 rounded-xl px-3 py-2 text-white font-bold text-sm outline-none">
                <option value="3" ${this.rounds === 3 ? 'selected' : ''}>3 Rondas (Rápido)</option>
                <option value="5" ${this.rounds === 5 ? 'selected' : ''}>5 Rondas (Recomendado)</option>
                <option value="8" ${this.rounds === 8 ? 'selected' : ''}>8 Rondas (Fiesta)</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-extrabold text-yellow-200 mb-1">🕵️ Cantidad de Impostores:</label>
              <select id="setup-imp-count" onchange="app.partyA.impostorCount = parseInt(this.value)||1" class="w-full bg-indigo-950 border-2 border-white/25 rounded-xl px-3 py-2 text-white font-bold text-sm outline-none">
                <option value="1" ${this.impostorCount === 1 ? 'selected' : ''}>1 Impostor (Ideal 3–7 jugadores)</option>
                <option value="2" ${this.impostorCount === 2 ? 'selected' : ''}>2 Impostores (Grupos de 6+)</option>
              </select>
            </div>
          </div>
          <label class="flex items-center justify-between gap-3 bg-white/10 border border-white/20 rounded-2xl p-3 cursor-pointer">
            <div>
              <div class="font-bold text-xs sm:text-sm text-white">💡 Dar pista de categoría al Impostor</div>
              <div class="text-[11px] text-rose-100/80">Le muestra solo la categoría (ej. "Comida venezolana") para que pueda disimular mejor.</div>
            </div>
            <input type="checkbox" id="setup-imp-hint" ${this.impostorShowHint ? 'checked' : ''} onchange="app.partyA.impostorShowHint = this.checked" class="w-5 h-5 accent-rose-400 rounded cursor-pointer shrink-0" />
          </label>
        </div>
      `;
    } else if (mod === 'DRAW_GUESS') {
      container.innerHTML = `
        <div class="space-y-4 bg-gradient-to-br from-sky-500/20 via-indigo-600/25 to-fuchsia-600/20 border-2 border-sky-300/60 rounded-3xl p-4 sm:p-5">
          <div class="border-b border-white/15 pb-3">
            <h4 class="font-display font-bold text-lg text-white flex items-center gap-2"><span>🖌️</span> Configuración de ¡Dibuja y Adivina!</h4>
            <p class="text-xs text-sky-100">Cada turno un jugador dibuja en su celular, la TV proyecta el trazo en vivo y los demás adivinan rápido.</p>
          </div>
          <div>
            <label class="block text-xs font-extrabold text-yellow-200 mb-1.5">🎨 Temática de Dibujos (200 palabras):</label>
            <div class="flex flex-wrap gap-2">${themeButtons}</div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-extrabold text-yellow-200 mb-1">🔄 Turnos de Dibujo:</label>
              <select id="setup-party-rounds" onchange="app.partyA.rounds = parseInt(this.value)||6" class="w-full bg-indigo-950 border-2 border-white/25 rounded-xl px-3 py-2 text-white font-bold text-sm outline-none">
                <option value="4" ${this.rounds === 4 ? 'selected' : ''}>4 Turnos</option>
                <option value="6" ${this.rounds === 6 ? 'selected' : ''}>6 Turnos (Recomendado)</option>
                <option value="10" ${this.rounds === 10 ? 'selected' : ''}>10 Turnos</option>
                <option value="15" ${this.rounds === 15 ? 'selected' : ''}>15 Turnos</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-extrabold text-yellow-200 mb-1">⏱️ Tiempo para Dibujar:</label>
              <select id="setup-draw-time" onchange="app.partyA.drawTimeLimit = parseInt(this.value)||60" class="w-full bg-indigo-950 border-2 border-white/25 rounded-xl px-3 py-2 text-white font-bold text-sm outline-none">
                <option value="45" ${this.drawTimeLimit === 45 ? 'selected' : ''}>45 Segundos (Rápido)</option>
                <option value="60" ${this.drawTimeLimit === 60 ? 'selected' : ''}>60 Segundos (Ideal)</option>
                <option value="90" ${this.drawTimeLimit === 90 ? 'selected' : ''}>90 Segundos (Artístico)</option>
              </select>
            </div>
          </div>
        </div>
      `;
    } else if (mod === 'GARTIC_PHONE') {
      container.innerHTML = `
        <div class="space-y-4 bg-gradient-to-br from-fuchsia-500/25 via-purple-600/25 to-amber-500/20 border-2 border-fuchsia-300/70 rounded-3xl p-4 sm:p-5">
          <div class="border-b border-white/15 pb-3">
            <h4 class="font-display font-bold text-lg text-white flex items-center gap-2"><span>📞</span> Configuración de ¡Teléfono Dibujado!</h4>
            <p class="text-xs text-fuchsia-100">Cada jugador escribe una frase graciosa → otro la dibuja → otro describe el dibujo → ¡Gran Galería final en TV!</p>
          </div>
          <div>
            <label class="block text-xs font-extrabold text-yellow-200 mb-1">⏱️ Tiempo por Paso (Escribir / Dibujar):</label>
            <select id="setup-phone-time" onchange="app.partyA.phoneStepTime = parseInt(this.value)||50" class="w-full bg-indigo-950 border-2 border-white/25 rounded-xl px-3 py-2 text-white font-bold text-sm outline-none">
              <option value="40" ${this.phoneStepTime === 40 ? 'selected' : ''}>40 Segundos (Dinámico)</option>
              <option value="50" ${this.phoneStepTime === 50 ? 'selected' : ''}>50 Segundos (Recomendado)</option>
              <option value="75" ${this.phoneStepTime === 75 ? 'selected' : ''}>75 Segundos (Dibujos detallados)</option>
            </select>
          </div>
          <div class="bg-white/10 border border-white/20 rounded-2xl p-3 text-xs text-indigo-100">
            ✨ <strong>Adaptable a cualquier grupo:</strong> Con 2–3 jugadores hace 3 pasos (Frase → Dibujo → Descripción). Con 5+ jugadores hace cadenas de hasta 5 pasos llenas de risas.
          </div>
        </div>
      `;
    }
  }

  setTheme(themeId, mod) {
    sounds.playClick();
    this.theme = themeId;
    this.renderSetupUI(mod);
  }

  // =========================================================================
  // 1. 🕵️ ¡EL IMPOSTOR! — HOST (TV)
  // =========================================================================

  startImpostorMatch() {
    this.stopAllTimers();
    this.rounds = parseInt(document.getElementById('setup-party-rounds')?.value || this.rounds) || 5;
    this.impostorCount = parseInt(document.getElementById('setup-imp-count')?.value || this.impostorCount) || 1;
    this.impostorShowHint = document.getElementById('setup-imp-hint')?.checked ?? this.impostorShowHint;
    this.matchToken = `imp_${this.app.matchId || this.app.roomPin}_${Date.now()}`;
    this.deck = shuffleList(filterBankByTheme(IMPOSTOR_WORDS, this.theme));
    this.roundIndex = 0;
    this.startImpostorRound(0);
  }

  startImpostorRound(idx) {
    this.stopAllTimers();
    if (idx >= this.rounds) {
      this.app.showFinalPodium();
      return;
    }
    this.roundIndex = idx;
    const playerIds = Object.keys(this.app.players || {});
    this.impWordObj = this.deck[idx % this.deck.length] || IMPOSTOR_WORDS[0];
    const { impostorIds } = assignImpostorRoles(playerIds, this.impostorCount);
    this.impImpostorIds = impostorIds;
    this.impClues = {};
    this.impVotes = {};
    this.impAccusedId = null;
    this.impOutcome = null;

    this.app.roomStatus = 'IMP_CLUES';
    this.app.switchView('view-host-party');
    sounds.playFanfare();

    this.renderHostImpostorClues();
    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'IMP_CLUES',
      module: 'IMPOSTOR',
      partyToken: `${this.matchToken}_r${idx}`,
      impRound: idx + 1,
      impTotalRounds: this.rounds,
      impWord: this.impWordObj.word,
      impHint: this.impostorShowHint ? this.impWordObj.hint : null,
      impImpostorIds: this.impImpostorIds,
      impClues: {}
    });
  }

  renderHostImpostorClues() {
    const root = document.getElementById('host-party-root');
    if (!root) return;
    const players = Object.entries(this.app.players || {});
    const cluesCount = Object.keys(this.impClues).length;

    root.innerHTML = `
      <div class="flex flex-col gap-4 flex-1">
        <div class="glass-card rounded-3xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <span class="bg-gradient-to-r from-rose-500 to-purple-600 border border-rose-200 px-3.5 py-1.5 rounded-2xl font-display font-bold text-white shadow">🕵️ ¡EL IMPOSTOR!</span>
            <span class="bg-yellow-300 text-slate-950 px-3 py-1 rounded-xl font-black text-xs">Ronda ${this.roundIndex + 1} de ${this.rounds}</span>
          </div>
          <span class="text-xs font-extrabold text-rose-200 bg-white/10 px-3 py-1.5 rounded-full border border-white/20">
            🕵️ ${this.impImpostorIds.length} ${this.impImpostorIds.length === 1 ? 'Impostor oculto' : 'Impostores ocultos'}
          </span>
        </div>

        <div class="glass-card rounded-3xl p-6 sm:p-8 text-center space-y-3">
          <div class="text-5xl">🤫</div>
          <h3 class="font-display font-bold text-2xl sm:text-4xl text-yellow-300">¡Miren su palabra secreta en el celular!</h3>
          <p class="text-sm sm:text-base text-indigo-100 max-w-2xl mx-auto">
            Cada jugador envía <strong>1 pista corta</strong> desde su teléfono (o la dice en voz alta por turnos) sin regalar la palabra secreta. ¡El Impostor debe disimular!
          </p>
          ${this.impostorShowHint ? `<div class="inline-block bg-white/15 border border-white/30 px-4 py-1.5 rounded-full text-xs font-extrabold text-cyan-200">💡 Categoría visible: ${this.app.escapeHtml(this.impWordObj.hint)}</div>` : ''}
        </div>

        <div class="glass-card rounded-3xl p-5 flex-1 flex flex-col gap-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h4 class="text-xs uppercase tracking-wider font-black text-yellow-200">💬 Pistas enviadas (${cluesCount} / ${players.length}):</h4>
            <button type="button" onclick="app.partyA.startImpostorVoting()" class="btn-3d px-5 py-2.5 bg-gradient-to-r from-amber-300 to-orange-400 text-slate-950 font-black text-xs sm:text-sm rounded-xl border-2 border-white">
              🗳️ Pasar a Votación del Impostor ➡️
            </button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 content-start">
            ${players.map(([pid, p]) => {
              const clue = this.impClues[pid];
              return `
                <div class="border-2 ${clue ? 'bg-emerald-500/20 border-emerald-300/70' : 'bg-white/10 border-white/20'} rounded-2xl p-3.5 text-white shadow">
                  <div class="flex items-center gap-2 mb-1">
                    <span class="text-2xl">${p.avatar || '🐑'}</span>
                    <span class="font-extrabold text-sm truncate">${this.app.escapeHtml(p.name)}</span>
                  </div>
                  <div class="text-sm font-black ${clue ? 'text-yellow-200' : 'text-indigo-200/60 italic'}">
                    ${clue ? `"${this.app.escapeHtml(clue)}"` : 'Pensando pista...'}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  startImpostorVoting() {
    sounds.playClick();
    this.app.roomStatus = 'IMP_VOTE';
    this.impVotes = {};
    this.renderHostImpostorVote();

    const candidates = Object.entries(this.app.players || {}).map(([id, p]) => ({
      id, name: p.name, avatar: p.avatar || '🐑'
    }));

    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'IMP_VOTE',
      module: 'IMPOSTOR',
      partyToken: `${this.matchToken}_r${this.roundIndex}`,
      impRound: this.roundIndex + 1,
      impTotalRounds: this.rounds,
      impCandidates: candidates,
      impClues: this.impClues
    });
  }

  renderHostImpostorVote() {
    const root = document.getElementById('host-party-root');
    if (!root) return;
    const playerIds = Object.keys(this.app.players || {});
    const tally = tallyImpostorVotes(this.impVotes, playerIds);
    const totalVotes = Object.keys(this.impVotes).length;

    root.innerHTML = `
      <div class="flex flex-col gap-4 flex-1">
        <div class="glass-card rounded-3xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <span class="bg-gradient-to-r from-rose-500 to-amber-500 px-3.5 py-1.5 rounded-2xl font-display font-bold text-white">🗳️ ¡VOTEN POR EL IMPOSTOR!</span>
          <span class="text-sm font-black text-yellow-300">Votos: ${totalVotes} / ${playerIds.length}</span>
        </div>

        <div class="glass-card rounded-3xl p-5 text-center">
          <h3 class="font-display font-bold text-2xl sm:text-3xl text-white">¿Quién está mintiendo sobre la palabra secreta?</h3>
          <p class="text-xs text-indigo-200 mt-1">Elijan a su sospechoso en el celular. ¡Si descubren al Impostor, aún tendrá 1 intento de adivinar la palabra!</p>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 flex-1 content-start">
          ${playerIds.map(pid => {
            const p = this.app.players[pid];
            const v = tally.counts[pid] || 0;
            const clue = this.impClues[pid];
            return `
              <div class="glass-card rounded-2xl p-4 flex flex-col justify-between gap-2 text-center">
                <div class="text-3xl">${p.avatar || '🐑'}</div>
                <div class="font-black text-base text-white truncate">${this.app.escapeHtml(p.name)}</div>
                ${clue ? `<div class="text-[11px] text-cyan-200 italic truncate">"${this.app.escapeHtml(clue)}"</div>` : ''}
                <div class="bg-rose-500/30 border border-rose-300/60 rounded-xl py-1 font-black text-sm text-yellow-200">
                  ${v} ${v === 1 ? 'voto' : 'votos'}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <button type="button" onclick="app.partyA.resolveImpostorVote()" class="btn-3d w-full py-4 bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white font-black text-lg rounded-2xl border-2 border-white">
          🔍 REVELAR AL SOSPECHOSO MÁS VOTADO
        </button>
      </div>
    `;
  }

  resolveImpostorVote() {
    const playerIds = Object.keys(this.app.players || {});
    const tally = tallyImpostorVotes(this.impVotes, playerIds);
    this.impAccusedId = tally.accusedId;
    const caught = Boolean(tally.accusedId && this.impImpostorIds.includes(tally.accusedId));

    if (caught) {
      // Dar al impostor atrapado 1 último intento desde su celular para robar la victoria
      sounds.playUrgentTick(true);
      this.app.roomStatus = 'IMP_LAST_GUESS';
      const caughtName = this.app.players[tally.accusedId]?.name || 'El Impostor';
      const root = document.getElementById('host-party-root');
      if (root) {
        root.innerHTML = `
          <div class="glass-card rounded-3xl p-8 flex-1 flex flex-col items-center justify-center text-center gap-4">
            <div class="text-7xl animate-bounce">🚨</div>
            <h3 class="font-display font-bold text-3xl sm:text-5xl text-yellow-300">¡ATRAPARON A ${this.app.escapeHtml(caughtName).toUpperCase()}!</h3>
            <p class="text-base sm:text-lg text-indigo-100 max-w-xl">
              ¡Era el Impostor! Pero tiene <strong>UNA ÚLTIMA OPORTUNIDAD</strong> en su celular: si adivina cuál era la palabra secreta, ¡roba la victoria!
            </p>
            <button type="button" onclick="app.partyA.finalizeImpostorRound('')" class="btn-3d mt-4 px-6 py-3 bg-white/15 hover:bg-white/25 text-white font-bold text-sm rounded-2xl border border-white/30">
              ⏭️ Cerrar sin esperar intento
            </button>
          </div>
        `;
      }
      roomSync.createOrUpdateRoom(this.app.roomPin, {
        status: 'IMP_LAST_GUESS',
        module: 'IMPOSTOR',
        partyToken: `${this.matchToken}_r${this.roundIndex}`,
        impCaughtId: tally.accusedId,
        impCaughtName: caughtName
      });
      return;
    }

    this.finalizeImpostorRound(null);
  }

  finalizeImpostorRound(impostorGuess) {
    if (this.app.roomStatus === 'IMP_RESULT') return;
    this.app.roomStatus = 'IMP_RESULT';
    sounds.playFanfare();
    if (window.confetti) window.confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });

    const playerIds = Object.keys(this.app.players || {});
    const outcome = evaluateImpostorOutcome({
      playerIds,
      impostorIds: this.impImpostorIds,
      votes: this.impVotes,
      secretWord: this.impWordObj.word,
      impostorGuess
    });
    this.impOutcome = outcome;

    Object.entries(outcome.pointsByPlayer).forEach(([pid, pts]) => {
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

    const impNames = this.impImpostorIds.map(id => `${this.app.players[id]?.avatar || '🕵️'} ${this.app.players[id]?.name || 'Impostor'}`).join(', ');
    const headline = outcome.winnerSide === 'CITIZENS'
      ? '🎉 ¡GANÓ EL GRUPO! ¡DESCUBRIERON AL IMPOSTOR!'
      : (outcome.guessHit
        ? `🤯 ¡ROBO ÉPICO! EL IMPOSTOR ADIVINÓ "${this.impWordObj.word.toUpperCase()}"`
        : '🕵️ ¡GANÓ EL IMPOSTOR! NADIE LO DESCUBRIÓ');

    const isLast = this.roundIndex + 1 >= this.rounds;
    const root = document.getElementById('host-party-root');
    if (root) {
      root.innerHTML = `
        <div class="glass-card rounded-3xl p-6 sm:p-8 flex-1 flex flex-col items-center justify-center text-center gap-4">
          <div class="text-6xl">${outcome.winnerSide === 'CITIZENS' ? '🎉' : '🕵️'}</div>
          <h3 class="font-display font-bold text-2xl sm:text-4xl text-yellow-300">${this.app.escapeHtml(headline)}</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-xl">
            <div class="bg-white/15 border-2 border-emerald-300/70 rounded-2xl p-4">
              <div class="text-xs uppercase font-bold text-emerald-200">Palabra Secreta:</div>
              <div class="font-display font-bold text-2xl text-white mt-1">${this.app.escapeHtml(this.impWordObj.word)}</div>
            </div>
            <div class="bg-rose-500/25 border-2 border-rose-300/70 rounded-2xl p-4">
              <div class="text-xs uppercase font-bold text-rose-200">Impostor(es):</div>
              <div class="font-display font-bold text-xl text-white mt-1">${this.app.escapeHtml(impNames)}</div>
              ${impostorGuess ? `<div class="text-xs text-yellow-200 mt-1">Intento: "${this.app.escapeHtml(impostorGuess)}"</div>` : ''}
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-center gap-3 pt-3">
            <button type="button" onclick="app.showLeaderboard()" class="btn-3d px-5 py-3 bg-white/20 hover:bg-white/30 text-white font-extrabold rounded-2xl border border-white/40">
              📊 Ver Posiciones
            </button>
            <button type="button" onclick="app.partyA.nextRoundOrPodium()" class="btn-3d px-7 py-3.5 bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-black text-base rounded-2xl border-2 border-white glow-gold">
              ${isLast ? '🏆 Ver Gran Podio Final 👑' : `🕵️ Siguiente Ronda (${this.roundIndex + 2}/${this.rounds}) ➡️`}
            </button>
          </div>
        </div>
      `;
    }

    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'IMP_RESULT',
      module: 'IMPOSTOR',
      partyToken: `${this.matchToken}_r${this.roundIndex}`,
      impHeadline: headline,
      impWord: this.impWordObj.word,
      impImpostorNames: impNames,
      impPointsByPlayer: outcome.pointsByPlayer,
      leaderboard: this.app.getSortedLeaderboard()
    });
  }

  // =========================================================================
  // 2. 🖌️ ¡DIBUJA Y ADIVINA! — HOST (TV)
  // =========================================================================

  startDrawGuessMatch() {
    this.stopAllTimers();
    this.rounds = parseInt(document.getElementById('setup-party-rounds')?.value || this.rounds) || 6;
    this.drawTimeLimit = parseInt(document.getElementById('setup-draw-time')?.value || this.drawTimeLimit) || 60;
    this.matchToken = `draw_${this.app.matchId || this.app.roomPin}_${Date.now()}`;
    this.deck = shuffleList(filterBankByTheme(DRAW_WORDS, this.theme));
    this.drawArtistOrder = shuffleList(Object.keys(this.app.players || {}));
    this.roundIndex = 0;
    this.startDrawTurn(0);
  }

  startDrawTurn(idx) {
    this.stopAllTimers();
    if (idx >= this.rounds || this.drawArtistOrder.length === 0) {
      this.app.showFinalPodium();
      return;
    }

    this.roundIndex = idx;
    const activeIds = Object.keys(this.app.players || {});
    const artistId = activeIds.length > 0 ? activeIds[idx % activeIds.length] : null;
    this.drawArtistId = artistId;
    this.drawStrokes = [];
    this.drawCorrectIds = [];
    this.drawFeed = [];
    this.drawRevealLevel = 0;

    // 3 palabras a elegir para el artista
    const base = (idx * 3) % this.deck.length;
    this.drawChoices = [
      this.deck[base % this.deck.length].word,
      this.deck[(base + 1) % this.deck.length].word,
      this.deck[(base + 2) % this.deck.length].word
    ];
    this.drawSecretWord = this.drawChoices[0];

    this.app.roomStatus = 'DRAW_PICK';
    this.app.switchView('view-host-party');
    const artist = this.app.players[artistId] || { name: 'Artista', avatar: '🖌️' };

    const root = document.getElementById('host-party-root');
    if (root) {
      root.innerHTML = `
        <div class="glass-card rounded-3xl p-8 flex-1 flex flex-col items-center justify-center text-center gap-4">
          <span class="bg-yellow-300 text-slate-950 font-black text-xs px-3 py-1 rounded-full">Turno ${idx + 1} de ${this.rounds}</span>
          <div class="text-7xl animate-bounce-slow">${artist.avatar || '🖌️'}</div>
          <h3 class="font-display font-bold text-3xl sm:text-5xl text-white">¡Es el turno de ${this.app.escapeHtml(artist.name)}!</h3>
          <p class="text-sm sm:text-base text-sky-100">Está eligiendo en su celular qué palabra va a dibujar en vivo...</p>
          <button type="button" onclick="app.partyA.beginDrawingWord(app.partyA.drawChoices[0])" class="btn-3d mt-2 px-5 py-2.5 bg-white/15 hover:bg-white/25 text-white font-bold text-xs rounded-xl border border-white/30">
            ⚡ Elegir automáticamente ahora
          </button>
        </div>
      `;
    }

    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'DRAW_PICK',
      module: 'DRAW_GUESS',
      partyToken: `${this.matchToken}_t${idx}`,
      drawRound: idx + 1,
      drawTotalRounds: this.rounds,
      drawArtistId: artistId,
      drawArtistName: artist.name,
      drawChoices: this.drawChoices
    });
  }

  beginDrawingWord(chosenWord) {
    if (this.app.roomStatus !== 'DRAW_PICK') return;
    this.stopAllTimers();
    this.drawSecretWord = chosenWord || this.drawChoices[0] || 'Casa';
    this.drawStrokes = [];
    this.drawCorrectIds = [];
    this.drawFeed = [];
    this.drawRevealLevel = 0;
    this.timeLeft = this.drawTimeLimit;
    this.drawRoundStartPerf = performance.now();
    this.app.roomStatus = 'DRAW_PLAYING';

    sounds.playGo();
    this.renderHostDrawCanvasView();
    this.syncDrawRoomState();

    this.timer = setInterval(() => {
      this.timeLeft--;
      const timerEl = document.getElementById('host-draw-timer');
      if (timerEl) timerEl.innerText = `${Math.max(0, this.timeLeft)}s`;

      // Revelar letras pista progresivamente a la mitad y en los últimos 15s
      const newReveal = this.timeLeft <= 15 ? 2 : (this.timeLeft <= Math.floor(this.drawTimeLimit * 0.5) ? 1 : 0);
      if (newReveal > this.drawRevealLevel) {
        this.drawRevealLevel = newReveal;
        const maskEl = document.getElementById('host-draw-masked-word');
        if (maskEl) maskEl.innerText = maskSecretWord(this.drawSecretWord, this.drawRevealLevel);
        this.syncDrawRoomState();
      }

      if (this.timeLeft <= 10 && this.timeLeft > 0) sounds.playTick();
      if (this.timeLeft <= 0) {
        this.finishDrawTurn();
      }
    }, 1000);
  }

  renderHostDrawCanvasView() {
    const root = document.getElementById('host-party-root');
    if (!root) return;
    const artist = this.app.players[this.drawArtistId] || { name: 'Artista', avatar: '🖌️' };

    root.innerHTML = `
      <div class="flex flex-col gap-3 flex-1">
        <div class="glass-card rounded-3xl px-5 py-3 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2.5 flex-wrap">
            <span class="bg-gradient-to-r from-sky-500 to-fuchsia-600 px-3.5 py-1.5 rounded-2xl font-display font-bold text-white">🖌️ DIBUJA Y ADIVINA</span>
            <span class="bg-white/15 border border-white/25 px-3 py-1 rounded-xl text-xs font-extrabold text-white">
              ${artist.avatar || '🖌️'} Dibuja: ${this.app.escapeHtml(artist.name)}
            </span>
          </div>
          <div class="flex items-center gap-3">
            <span id="host-draw-masked-word" class="font-mono font-black text-lg sm:text-2xl tracking-widest text-yellow-300 bg-indigo-950/80 px-4 py-1.5 rounded-2xl border border-yellow-300/50">
              ${this.app.escapeHtml(maskSecretWord(this.drawSecretWord, this.drawRevealLevel))}
            </span>
            <div id="host-draw-timer" class="w-14 h-14 rounded-full border-4 border-cyan-300 bg-indigo-950 flex items-center justify-center font-display font-bold text-lg text-white">
              ${this.timeLeft}s
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
          <!-- Lienzo en Vivo TV -->
          <div class="lg:col-span-2 bg-white rounded-3xl border-4 border-yellow-300 shadow-2xl p-2 flex items-center justify-center relative overflow-hidden min-h-[340px]">
            <canvas id="host-draw-canvas" width="600" height="420" class="w-full h-full max-h-[520px] object-contain rounded-2xl bg-white"></canvas>
          </div>

          <!-- Chat de Intentos y Aciertos en Vivo -->
          <div class="glass-card rounded-3xl p-4 flex flex-col gap-3">
            <div class="flex items-center justify-between">
              <h4 class="text-xs uppercase tracking-wider font-black text-cyan-200">💬 Adivinanzas en Vivo:</h4>
              <button type="button" onclick="app.partyA.finishDrawTurn()" class="px-3 py-1 rounded-xl bg-rose-500/80 hover:bg-rose-500 text-white font-bold text-xs">
                ⏭️ Revelar
              </button>
            </div>
            <div id="host-draw-feed" class="space-y-1.5 flex-1 overflow-y-auto max-h-[360px]">
              <div class="text-xs text-indigo-200/70 italic">Esperando respuestas desde los celulares...</div>
            </div>
          </div>
        </div>
      </div>
    `;
    this.redrawHostCanvas();
  }

  redrawHostCanvas() {
    const canvas = document.getElementById('host-draw-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const scaleX = canvas.width / 400;
    const scaleY = canvas.height / 280;

    (this.drawStrokes || []).forEach(st => {
      const pts = st.points || [];
      if (pts.length === 0) return;
      ctx.strokeStyle = st.color || '#0F172A';
      ctx.lineWidth = (st.size || 5) * scaleX;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(pts[0][0] * scaleX, pts[0][1] * scaleY);
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i][0] * scaleX, pts[i][1] * scaleY);
      }
      if (pts.length === 1) {
        ctx.lineTo(pts[0][0] * scaleX + 0.5, pts[0][1] * scaleY + 0.5);
      }
      ctx.stroke();
    });
  }

  syncDrawRoomState() {
    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'DRAW_PLAYING',
      module: 'DRAW_GUESS',
      partyToken: `${this.matchToken}_t${this.roundIndex}`,
      drawRound: this.roundIndex + 1,
      drawTotalRounds: this.rounds,
      drawArtistId: this.drawArtistId,
      drawArtistName: this.app.players[this.drawArtistId]?.name || 'Artista',
      drawArtistWord: this.drawSecretWord,
      drawMaskedWord: maskSecretWord(this.drawSecretWord, this.drawRevealLevel),
      drawWordLength: this.drawSecretWord.length,
      drawCorrectIds: this.drawCorrectIds,
      drawTimeLimit: this.drawTimeLimit
    });
  }

  finishDrawTurn() {
    if (this.app.roomStatus !== 'DRAW_PLAYING') return;
    this.stopAllTimers();
    this.app.roomStatus = 'DRAW_RESULT';
    sounds.playFanfare();

    const isLast = this.roundIndex + 1 >= this.rounds;
    const root = document.getElementById('host-party-root');
    if (root) {
      root.innerHTML = `
        <div class="glass-card rounded-3xl p-6 sm:p-8 flex-1 flex flex-col items-center justify-center text-center gap-4">
          <div class="text-5xl">🖌️</div>
          <div class="text-xs uppercase tracking-widest font-black text-cyan-200">La palabra secreta era:</div>
          <h3 class="font-display font-bold text-4xl sm:text-6xl text-yellow-300">${this.app.escapeHtml(this.drawSecretWord)}</h3>
          <div class="bg-white rounded-3xl border-4 border-white shadow-xl p-2 w-full max-w-md">
            <canvas id="host-draw-canvas" width="600" height="420" class="w-full rounded-2xl bg-white"></canvas>
          </div>
          <div class="text-sm font-bold text-emerald-200">
            ✅ Acertaron ${this.drawCorrectIds.length} ${this.drawCorrectIds.length === 1 ? 'jugador' : 'jugadores'}
          </div>
          <div class="flex flex-wrap items-center justify-center gap-3">
            <button type="button" onclick="app.showLeaderboard()" class="btn-3d px-5 py-3 bg-white/20 hover:bg-white/30 text-white font-extrabold rounded-2xl border border-white/40">
              📊 Ver Posiciones
            </button>
            <button type="button" onclick="app.partyA.nextRoundOrPodium()" class="btn-3d px-7 py-3.5 bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-black rounded-2xl border-2 border-white glow-gold">
              ${isLast ? '🏆 Ver Gran Podio Final 👑' : `🖌️ Siguiente Artista (${this.roundIndex + 2}/${this.rounds}) ➡️`}
            </button>
          </div>
        </div>
      `;
      this.redrawHostCanvas();
    }

    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'DRAW_RESULT',
      module: 'DRAW_GUESS',
      partyToken: `${this.matchToken}_t${this.roundIndex}`,
      drawSecretWord: this.drawSecretWord,
      drawCorrectIds: this.drawCorrectIds,
      leaderboard: this.app.getSortedLeaderboard()
    });
  }

  // =========================================================================
  // 3. 📞 ¡TELÉFONO DIBUJADO! (Gartic Phone) — HOST (TV)
  // =========================================================================

  startGarticPhoneMatch() {
    this.stopAllTimers();
    this.phoneStepTime = parseInt(document.getElementById('setup-phone-time')?.value || this.phoneStepTime) || 50;
    this.matchToken = `phone_${this.app.matchId || this.app.roomPin}_${Date.now()}`;
    const playerIds = shuffleList(Object.keys(this.app.players || {}));
    if (playerIds.length === 0) {
      alert('Conecta al menos 1 celular con el PIN para jugar ¡Teléfono Dibujado!.');
      return;
    }

    this.phoneBookOrder = playerIds;
    this.phoneSteps = buildPhoneChainSteps(playerIds);
    this.phoneBooks = {};
    playerIds.forEach(pid => { this.phoneBooks[pid] = []; });
    this.phoneStepIdx = 0;

    this.startPhoneStep(0);
  }

  startPhoneStep(stepIdx) {
    this.stopAllTimers();
    if (stepIdx >= this.phoneSteps.length) {
      this.startPhoneGallery();
      return;
    }

    this.phoneStepIdx = stepIdx;
    this.phoneStepSubmissions = {};
    const step = this.phoneSteps[stepIdx];
    this.timeLeft = step.type === 'DRAW' ? this.phoneStepTime + 15 : this.phoneStepTime;
    this.app.roomStatus = 'PHONE_STEP';
    this.app.switchView('view-host-party');
    sounds.playGo();

    // Preparar tarea privada para cada jugador según el paso anterior del libro asignado
    const tasksByPlayer = {};
    Object.entries(step.assignments).forEach(([pid, bookOwnerId]) => {
      const book = this.phoneBooks[bookOwnerId] || [];
      const prevItem = book[book.length - 1] || null;
      tasksByPlayer[pid] = {
        bookOwnerId,
        type: step.type,
        prevContent: prevItem?.content || (step.type === 'DRAW' ? 'Una oveja feliz en la playa' : ''),
        prevType: prevItem?.type || null
      };
    });

    this.renderHostPhoneStep();

    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'PHONE_STEP',
      module: 'GARTIC_PHONE',
      partyToken: `${this.matchToken}_s${stepIdx}`,
      phoneStepIdx: stepIdx,
      phoneTotalSteps: this.phoneSteps.length,
      phoneStepType: step.type,
      phoneTasksByPlayer: tasksByPlayer
    });

    this.timer = setInterval(() => {
      this.timeLeft--;
      const tEl = document.getElementById('host-phone-timer');
      if (tEl) tEl.innerText = `${Math.max(0, this.timeLeft)}s`;
      if (this.timeLeft <= 0) {
        this.advancePhoneStep();
      }
    }, 1000);
  }

  renderHostPhoneStep() {
    const root = document.getElementById('host-party-root');
    if (!root) return;
    const step = this.phoneSteps[this.phoneStepIdx];
    const players = Object.entries(this.app.players || {});
    const doneCount = Object.keys(this.phoneStepSubmissions).length;

    const titleMap = {
      WRITE: '✍️ ¡Inventen una frase graciosa en su celular!',
      DRAW: '🖌️ ¡Dibujen la frase secreta que les llegó!',
      DESCRIBE: '👀 ¡Describan qué creen que muestra ese dibujo!'
    };

    root.innerHTML = `
      <div class="flex flex-col gap-4 flex-1">
        <div class="glass-card rounded-3xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <span class="bg-gradient-to-r from-fuchsia-500 to-amber-500 px-3.5 py-1.5 rounded-2xl font-display font-bold text-white">📞 TELÉFONO DIBUJADO</span>
            <span class="bg-yellow-300 text-slate-950 px-3 py-1 rounded-xl font-black text-xs">Paso ${this.phoneStepIdx + 1} de ${this.phoneSteps.length}</span>
          </div>
          <div class="flex items-center gap-3">
            <span class="text-xs font-black text-cyan-200">Listos: ${doneCount} / ${players.length}</span>
            <div id="host-phone-timer" class="w-14 h-14 rounded-full border-4 border-yellow-300 bg-indigo-950 flex items-center justify-center font-display font-bold text-lg text-white">
              ${this.timeLeft}s
            </div>
          </div>
        </div>

        <div class="glass-card rounded-3xl p-6 text-center space-y-2">
          <h3 class="font-display font-bold text-2xl sm:text-4xl text-yellow-300">${titleMap[step.type] || ''}</h3>
          <p class="text-xs sm:text-sm text-indigo-100">¡Al final veremos todas las historias transformadas paso a paso en pantalla gigante!</p>
        </div>

        <div class="glass-card rounded-3xl p-5 flex-1 flex flex-col gap-3">
          <div class="flex items-center justify-between">
            <span class="text-xs uppercase tracking-wider font-black text-yellow-200">👥 Progreso en vivo:</span>
            <button type="button" onclick="app.partyA.advancePhoneStep()" class="btn-3d px-4 py-2 bg-amber-300 text-slate-950 font-black text-xs rounded-xl">
              ⏭️ Siguiente Paso Ahora
            </button>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 content-start">
            ${players.map(([pid, p]) => {
              const done = Boolean(this.phoneStepSubmissions[pid]);
              return `
                <div class="border-2 ${done ? 'bg-emerald-500/25 border-emerald-300' : 'bg-white/10 border-white/20'} rounded-2xl p-3 flex items-center justify-between gap-2 text-white">
                  <span class="flex items-center gap-2 truncate"><span class="text-xl">${p.avatar || '🐑'}</span><span class="font-bold text-xs sm:text-sm truncate">${this.app.escapeHtml(p.name)}</span></span>
                  <span class="text-[10px] font-black px-2 py-0.5 rounded-full ${done ? 'bg-emerald-400 text-slate-950' : 'bg-white/15 text-amber-200'}">${done ? '✅ Listo' : '⏳'}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  advancePhoneStep() {
    this.stopAllTimers();
    const step = this.phoneSteps[this.phoneStepIdx];
    Object.entries(step.assignments).forEach(([pid, bookOwnerId]) => {
      const sub = this.phoneStepSubmissions[pid];
      const fallback = step.type === 'DRAW'
        ? ''
        : (step.type === 'WRITE' ? PHONE_CHAIN_IDEAS[Math.floor(Math.random() * PHONE_CHAIN_IDEAS.length)] : '(Sin descripción)');
      this.phoneBooks[bookOwnerId].push({
        type: step.type,
        authorId: pid,
        authorName: this.app.players[pid]?.name || 'Jugador',
        authorAvatar: this.app.players[pid]?.avatar || '🐑',
        content: sub?.content || fallback
      });
      if (sub && this.app.players[pid]) {
        this.app.players[pid].score = (this.app.players[pid].score || 0) + 150;
        this.app.players[pid].correctCount = (this.app.players[pid].correctCount || 0) + 1;
        this.app.players[pid].statsVersion = (this.app.players[pid].statsVersion || 0) + 1;
        roomSync.registerPlayer(this.app.roomPin, pid, this.app.players[pid]);
      }
    });

    this.startPhoneStep(this.phoneStepIdx + 1);
  }

  startPhoneGallery() {
    this.stopAllTimers();
    this.app.roomStatus = 'PHONE_GALLERY';
    this.phoneGalleryBookIdx = 0;
    this.phoneGallerySlideIdx = 0;
    sounds.playFanfare();
    if (window.confetti) window.confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
    this.renderPhoneGallery();
  }

  stepPhoneGallery(delta) {
    sounds.playClick();
    const bookOwnerId = this.phoneBookOrder[this.phoneGalleryBookIdx];
    const items = this.phoneBooks[bookOwnerId] || [];
    const nextSlide = this.phoneGallerySlideIdx + delta;

    if (nextSlide >= 0 && nextSlide < items.length) {
      this.phoneGallerySlideIdx = nextSlide;
    } else if (nextSlide >= items.length && this.phoneGalleryBookIdx + 1 < this.phoneBookOrder.length) {
      this.phoneGalleryBookIdx += 1;
      this.phoneGallerySlideIdx = 0;
    } else if (nextSlide < 0 && this.phoneGalleryBookIdx > 0) {
      this.phoneGalleryBookIdx -= 1;
      const prevBook = this.phoneBooks[this.phoneBookOrder[this.phoneGalleryBookIdx]] || [];
      this.phoneGallerySlideIdx = Math.max(0, prevBook.length - 1);
    }
    this.renderPhoneGallery();
  }

  renderPhoneGallery() {
    const root = document.getElementById('host-party-root');
    if (!root) return;
    const ownerId = this.phoneBookOrder[this.phoneGalleryBookIdx];
    const owner = this.app.players[ownerId] || { name: 'Jugador', avatar: '📖' };
    const book = this.phoneBooks[ownerId] || [];
    const visibleItems = book.slice(0, this.phoneGallerySlideIdx + 1);
    const isVeryEnd = this.phoneGalleryBookIdx === this.phoneBookOrder.length - 1 && this.phoneGallerySlideIdx >= book.length - 1;

    root.innerHTML = `
      <div class="flex flex-col gap-4 flex-1">
        <div class="glass-card rounded-3xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2">
            <span class="bg-gradient-to-r from-fuchsia-500 to-amber-500 px-3.5 py-1.5 rounded-2xl font-display font-bold text-white">🎬 GALERÍA DEL TELÉFONO DIBUJADO</span>
            <span class="bg-yellow-300 text-slate-950 px-3 py-1 rounded-xl font-black text-xs">Historia ${this.phoneGalleryBookIdx + 1} de ${this.phoneBookOrder.length} • ${owner.avatar} ${this.app.escapeHtml(owner.name)}</span>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" onclick="app.partyA.stepPhoneGallery(-1)" class="btn-3d px-4 py-2 bg-white/15 hover:bg-white/25 text-white font-bold text-xs rounded-xl border border-white/30">◀️ Anterior</button>
            ${isVeryEnd
              ? '<button type="button" onclick="app.showFinalPodium()" class="btn-3d px-5 py-2 bg-gradient-to-r from-yellow-300 to-amber-400 text-slate-950 font-black text-xs sm:text-sm rounded-xl border-2 border-white">🏆 Ir al Podio Final 👑</button>'
              : '<button type="button" onclick="app.partyA.stepPhoneGallery(1)" class="btn-3d px-5 py-2 bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-black text-xs sm:text-sm rounded-xl border-2 border-white">Revelar Siguiente ➡️</button>'
            }
          </div>
        </div>

        <div class="space-y-3 flex-1 overflow-y-auto">
          ${visibleItems.map((it, idx) => `
            <div class="glass-card rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 border-2 ${it.type === 'DRAW' ? 'border-cyan-300/60' : 'border-amber-300/60'}">
              <div class="flex items-center gap-2 sm:w-44 shrink-0">
                <span class="w-8 h-8 rounded-xl bg-yellow-300 text-slate-950 font-black text-xs flex items-center justify-center">#${idx + 1}</span>
                <span class="text-2xl">${it.authorAvatar}</span>
                <div class="min-w-0">
                  <div class="font-extrabold text-sm text-white truncate">${this.app.escapeHtml(it.authorName)}</div>
                  <div class="text-[10px] uppercase font-bold text-cyan-200">${it.type === 'WRITE' ? '✍️ Escribió' : (it.type === 'DRAW' ? '🖌️ Dibujó' : '👀 Describió')}</div>
                </div>
              </div>
              <div class="flex-1 w-full text-center sm:text-left">
                ${it.type === 'DRAW' && it.content
                  ? `<img src="${it.content}" alt="Dibujo" class="max-h-64 mx-auto sm:mx-0 rounded-2xl border-4 border-white bg-white shadow-xl" />`
                  : `<div class="font-display font-bold text-xl sm:text-3xl text-yellow-200">"${this.app.escapeHtml(it.content || '(En blanco)')}"</div>`
                }
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    roomSync.createOrUpdateRoom(this.app.roomPin, {
      status: 'PHONE_GALLERY',
      module: 'GARTIC_PHONE',
      partyToken: `${this.matchToken}_gal_${this.phoneGalleryBookIdx}_${this.phoneGallerySlideIdx}`,
      phoneGalleryCaption: `🎬 Viendo historia ${this.phoneGalleryBookIdx + 1} de ${this.phoneBookOrder.length} en la pantalla principal`,
      leaderboard: this.app.getSortedLeaderboard()
    });
  }

  // =========================================================================
  // RECEPCIÓN DE EVENTOS EN HOST (IMPOSTOR / DRAW / PHONE)
  // =========================================================================

  handleHostSubmission(playerId, data) {
    if (!this.app.isHost || !data) return;

    // 1. IMPOSTOR
    if (data.gameType === 'IMPOSTOR') {
      if (data.action === 'CLUE' && this.app.roomStatus === 'IMP_CLUES') {
        this.impClues[playerId] = String(data.clue || '').trim().slice(0, 60);
        sounds.playClick();
        this.renderHostImpostorClues();
      } else if (data.action === 'VOTE' && this.app.roomStatus === 'IMP_VOTE') {
        this.impVotes[playerId] = data.targetId;
        sounds.playClick();
        this.renderHostImpostorVote();
        const total = Object.keys(this.app.players).length;
        if (total > 0 && Object.keys(this.impVotes).length >= total) {
          this.resolveImpostorVote();
        }
      } else if (data.action === 'LAST_GUESS' && this.app.roomStatus === 'IMP_LAST_GUESS' && playerId === this.impAccusedId) {
        this.finalizeImpostorRound(String(data.guess || '').trim());
      }
      return;
    }

    // 2. DRAW_GUESS
    if (data.gameType === 'DRAW_GUESS') {
      if (data.action === 'PICK_WORD' && this.app.roomStatus === 'DRAW_PICK' && playerId === this.drawArtistId) {
        this.beginDrawingWord(data.word);
      } else if (data.action === 'STROKES' && this.app.roomStatus === 'DRAW_PLAYING' && playerId === this.drawArtistId) {
        if (Array.isArray(data.strokes)) {
          this.drawStrokes = data.strokes;
          this.redrawHostCanvas();
        }
      } else if (data.action === 'GUESS' && this.app.roomStatus === 'DRAW_PLAYING' && playerId !== this.drawArtistId) {
        if (this.drawCorrectIds.includes(playerId)) return;
        const guess = String(data.guess || '').trim();
        if (!guess) return;
        const p = this.app.players[playerId];
        const pName = p?.name || 'Jugador';

        if (isWordMatch(guess, this.drawSecretWord)) {
          this.drawCorrectIds.push(playerId);
          const elapsedSec = Math.max(0.5, (performance.now() - this.drawRoundStartPerf) / 1000);
          const { guesserPoints, artistBonus } = calculateDrawGuessScore(elapsedSec, this.drawTimeLimit, this.drawCorrectIds.length);
          sounds.playCorrect();

          if (p) {
            p.score = (p.score || 0) + guesserPoints;
            p.correctCount = (p.correctCount || 0) + 1;
            p.lastPointsEarned = guesserPoints;
            p.matchId = this.app.matchId || p.matchId;
            p.statsVersion = (p.statsVersion || 0) + 1;
            roomSync.registerPlayer(this.app.roomPin, playerId, p);
          }
          const artist = this.app.players[this.drawArtistId];
          if (artist) {
            artist.score = (artist.score || 0) + artistBonus;
            artist.statsVersion = (artist.statsVersion || 0) + 1;
            roomSync.registerPlayer(this.app.roomPin, this.drawArtistId, artist);
          }

          this.drawFeed.unshift({ kind: 'HIT', text: `🎉 ¡${pName} ADIVINÓ! (+${guesserPoints} pts)` });
          this.renderHostDrawFeed();
          this.syncDrawRoomState();

          const guessersTotal = Math.max(0, Object.keys(this.app.players).length - 1);
          if (guessersTotal > 0 && this.drawCorrectIds.length >= guessersTotal) {
            this.finishDrawTurn();
          }
        } else {
          const close = isWordClose(guess, this.drawSecretWord);
          this.drawFeed.unshift({
            kind: close ? 'CLOSE' : 'MISS',
            text: close ? `🔥 ${pName}: "${guess}" — ¡MUY CERCA!` : `💬 ${pName}: ${guess}`
          });
          if (this.drawFeed.length > 14) this.drawFeed.pop();
          this.renderHostDrawFeed();
        }
      }
      return;
    }

    // 3. GARTIC_PHONE
    if (data.gameType === 'GARTIC_PHONE' && this.app.roomStatus === 'PHONE_STEP') {
      if (data.stepIdx !== this.phoneStepIdx) return;
      this.phoneStepSubmissions[playerId] = { content: data.content || '' };
      sounds.playClick();
      this.renderHostPhoneStep();

      const total = Object.keys(this.app.players).length;
      if (total > 0 && Object.keys(this.phoneStepSubmissions).length >= total) {
        this.advancePhoneStep();
      }
    }
  }

  renderHostDrawFeed() {
    const feedEl = document.getElementById('host-draw-feed');
    if (!feedEl) return;
    feedEl.innerHTML = this.drawFeed.map(item => `
      <div class="text-xs px-3 py-2 rounded-xl font-bold ${
        item.kind === 'HIT'
          ? 'bg-emerald-500/35 border border-emerald-300 text-white'
          : item.kind === 'CLOSE'
            ? 'bg-amber-400/30 border border-amber-300 text-yellow-100'
            : 'bg-white/10 text-indigo-100'
      }">${this.app.escapeHtml(item.text)}</div>
    `).join('');
  }

  nextRoundOrPodium() {
    sounds.playClick();
    if (this.app.activeModule === 'IMPOSTOR') {
      this.startImpostorRound(this.roundIndex + 1);
    } else if (this.app.activeModule === 'DRAW_GUESS') {
      this.startDrawTurn(this.roundIndex + 1);
    } else if (this.app.activeModule === 'GARTIC_PHONE') {
      this.app.showFinalPodium();
    }
  }

  getLeaderboardLabels() {
    if (this.app.activeModule === 'IMPOSTOR') {
      const isLast = this.roundIndex + 1 >= this.rounds;
      return {
        title: `<span>🕵️</span> POSICIONES ¡EL IMPOSTOR! (${this.roundIndex + 1}/${this.rounds})`,
        subtitle: 'Puntos por atrapar impostores o engañar al grupo',
        nextBtn: isLast ? '<span>🏆 Ver Gran Podio Final</span> <span>👑</span>' : `<span>🕵️ Siguiente Ronda (${this.roundIndex + 2}/${this.rounds})</span> <span>➡️</span>`
      };
    }
    if (this.app.activeModule === 'DRAW_GUESS') {
      const isLast = this.roundIndex + 1 >= this.rounds;
      return {
        title: `<span>🖌️</span> POSICIONES ¡DIBUJA Y ADIVINA! (${this.roundIndex + 1}/${this.rounds})`,
        subtitle: 'Artistas y adivinadores más rápidos de la sala',
        nextBtn: isLast ? '<span>🏆 Ver Gran Podio Final</span> <span>👑</span>' : `<span>🖌️ Siguiente Artista (${this.roundIndex + 2}/${this.rounds})</span> <span>➡️</span>`
      };
    }
    if (this.app.activeModule === 'GARTIC_PHONE') {
      return {
        title: '<span>📞</span> POSICIONES ¡TELÉFONO DIBUJADO!',
        subtitle: '¡Gracias por crear las historias más graciosas!',
        nextBtn: '<span>🏆 Ver Gran Podio Final</span> <span>👑</span>'
      };
    }
    return null;
  }

  // =========================================================================
  // 📱 CELULAR DEL JUGADOR (IMPOSTOR / DRAW_GUESS / GARTIC_PHONE)
  // =========================================================================

  handlePlayerRoomUpdate(roomData) {
    const st = roomData?.status;
    if (!st) return false;
    const handledStatuses = [
      'IMP_CLUES', 'IMP_VOTE', 'IMP_LAST_GUESS', 'IMP_RESULT',
      'DRAW_PICK', 'DRAW_PLAYING', 'DRAW_RESULT',
      'PHONE_STEP', 'PHONE_GALLERY'
    ];
    if (!handledStatuses.includes(st)) return false;

    this.app.switchView('view-player-party');
    const root = document.getElementById('player-party-root');
    if (!root) return true;

    const myId = this.app.myPlayerId;
    const token = roomData.partyToken || st;

    // Actualizar puntaje si viene en leaderboard
    const myLb = Array.isArray(roomData.leaderboard) ? roomData.leaderboard.find(p => p.id === myId) : null;
    if (myLb) {
      this.app.myScore = myLb.score || 0;
    }

    // Si es DRAW_PLAYING y este jugador acaba de acertar, mostrar celebración sin interrumpir a los que siguen
    if (st === 'DRAW_PLAYING' && Array.isArray(roomData.drawCorrectIds) && roomData.drawCorrectIds.includes(myId) && myId !== roomData.drawArtistId) {
      if (!this.playerDrawSolved || this.playerRenderKey !== `${st}_${token}_SOLVED`) {
        this.playerDrawSolved = true;
        this.playerRenderKey = `${st}_${token}_SOLVED`;
        sounds.playCorrect();
        root.innerHTML = `
          <div class="glass-card rounded-3xl p-8 flex-1 flex flex-col items-center justify-center text-center gap-3 border-emerald-300">
            <div class="text-7xl animate-bounce-slow">🎉</div>
            <h3 class="font-display font-bold text-3xl text-emerald-300">¡ADIVINASTE!</h3>
            <p class="text-sm text-indigo-100">¡Excelente ojo! Esperando a que los demás también descifren el dibujo...</p>
          </div>
        `;
      }
      return true;
    }

    // Actualizar pista de letras en DRAW_PLAYING sin borrar lo que escribe el jugador
    const renderKey = `${st}_${token}`;
    if (this.playerRenderKey === renderKey) {
      if (st === 'DRAW_PLAYING') {
        const mEl = document.getElementById('p-draw-mask');
        if (mEl && roomData.drawMaskedWord) mEl.innerText = roomData.drawMaskedWord;
      }
      return true;
    }

    this.playerRenderKey = renderKey;
    this.playerHasSubmitted = false;
    this.playerDrawSolved = false;

    // ---- 1. IMPOSTOR ----
    if (st === 'IMP_CLUES') {
      const isImp = Array.isArray(roomData.impImpostorIds) && roomData.impImpostorIds.includes(myId);
      root.innerHTML = `
        <div class="glass-card rounded-2xl sm:rounded-3xl p-3 sm:p-5 flex-1 min-h-0 flex flex-col justify-start sm:justify-between gap-2.5 sm:gap-4 text-center">
          <div class="space-y-2 sm:space-y-3">
            <span class="inline-block text-[11px] sm:text-xs font-black px-3 py-0.5 sm:py-1 rounded-full ${isImp ? 'bg-rose-500 text-white' : 'bg-emerald-400 text-slate-950'}">
              ${isImp ? '🕵️ ROL SECRETO: ¡ERES EL IMPOSTOR!' : '✅ ROL: CIUDADANO'}
            </span>
            <div class="rounded-2xl sm:rounded-3xl p-3 sm:p-6 border-2 sm:border-4 ${isImp ? 'bg-rose-600/35 border-rose-300' : 'bg-emerald-600/30 border-emerald-300'} shadow-xl">
              <div class="text-3xl sm:text-5xl mb-1 sm:mb-2">${isImp ? '🕵️' : '🤫'}</div>
              <div class="text-[11px] sm:text-xs uppercase font-bold opacity-85">${isImp ? 'Tu misión es disimular y adivinar:' : 'La palabra secreta es:'}</div>
              <div class="font-display font-bold text-2xl sm:text-3xl text-yellow-200 mt-0.5 sm:mt-1 leading-tight">
                ${isImp ? '??? (IMPOSTOR)' : this.app.escapeHtml(roomData.impWord || '')}
              </div>
              ${isImp && roomData.impHint ? `<div class="mt-1.5 sm:mt-2 text-[11px] sm:text-xs font-bold bg-black/25 px-3 py-0.5 sm:py-1 rounded-full inline-block text-amber-200">💡 Pista: ${this.app.escapeHtml(roomData.impHint)}</div>` : ''}
            </div>
          </div>

          <form onsubmit="event.preventDefault(); app.partyA.submitImpostorClue();" id="p-imp-clue-form" class="space-y-1.5 sm:space-y-2.5">
            <label class="block text-[11px] sm:text-xs font-extrabold text-yellow-200">✍️ Escribe tu pista de 1 o 2 palabras:</label>
            <input type="text" id="p-imp-clue-input" required maxlength="45" placeholder="Ej. Arena, gigante, dulce..." class="w-full bg-white text-slate-900 font-extrabold text-center text-base sm:text-lg px-3.5 py-2.5 sm:px-4 sm:py-3.5 rounded-xl sm:rounded-2xl outline-none shadow-inner" />
            <button type="submit" class="btn-3d w-full py-2.5 sm:py-3.5 bg-gradient-to-r from-yellow-300 to-amber-400 text-slate-950 font-black text-sm sm:text-base rounded-xl sm:rounded-2xl border-2 border-white">
              📤 ENVIAR PISTA
            </button>
          </form>
        </div>
      `;
      return true;
    }

    if (st === 'IMP_VOTE') {
      const cands = (roomData.impCandidates || []).filter(c => c.id !== myId);
      const clues = roomData.impClues || {};
      const gridCls = cands.length > 4
        ? 'grid grid-cols-2 sm:grid-cols-1 gap-1.5 sm:gap-2.5 content-start'
        : 'space-y-2 sm:space-y-2.5';
      root.innerHTML = `
        <div class="glass-card rounded-2xl sm:rounded-3xl p-3 sm:p-5 flex-1 min-h-0 flex flex-col gap-2 sm:gap-3">
          <div class="text-center shrink-0">
            <div class="text-2xl sm:text-4xl leading-none">🗳️</div>
            <h3 class="font-display font-bold text-lg sm:text-2xl text-yellow-300 mt-0.5">¿Quién es el Impostor?</h3>
            <p class="text-[11px] sm:text-xs text-indigo-100">Toca al sospechoso que crees que no sabía la palabra:</p>
          </div>
          <div id="p-imp-vote-list" class="${gridCls} flex-1 min-h-0 overflow-y-auto pr-0.5">
            ${cands.map(c => `
              <button type="button" onclick="app.partyA.submitImpostorVote('${c.id.replace(/'/g, "\\'")}')" class="btn-3d w-full p-2 sm:p-3.5 bg-white/15 hover:bg-rose-500/40 border-2 border-white/25 rounded-xl sm:rounded-2xl flex items-center justify-between gap-1.5 sm:gap-2 text-left text-white">
                <div class="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
                  <span class="text-xl sm:text-3xl shrink-0">${c.avatar}</span>
                  <div class="min-w-0">
                    <div class="font-extrabold text-xs sm:text-base truncate">${this.app.escapeHtml(c.name)}</div>
                    ${clues[c.id] ? `<div class="text-[10px] sm:text-xs text-cyan-200 truncate">"${this.app.escapeHtml(clues[c.id])}"</div>` : ''}
                  </div>
                </div>
                <span class="text-[10px] sm:text-xs font-black bg-rose-500 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg sm:rounded-xl shrink-0">Acusar</span>
              </button>
            `).join('') || '<div class="text-center text-xs text-indigo-200">Esperando resultado...</div>'}
          </div>
        </div>
      `;
      return true;
    }

    if (st === 'IMP_LAST_GUESS') {
      const amCaught = roomData.impCaughtId === myId;
      if (amCaught) {
        root.innerHTML = `
          <form onsubmit="event.preventDefault(); app.partyA.submitImpostorLastGuess();" class="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex-1 min-h-0 flex flex-col justify-start sm:justify-center text-center gap-2.5 sm:gap-4 border-rose-300">
            <div class="text-4xl sm:text-6xl animate-bounce">🚨</div>
            <h3 class="font-display font-bold text-xl sm:text-2xl text-yellow-300 leading-tight">¡Te descubrieron! Última Oportunidad</h3>
            <p class="text-[11px] sm:text-xs text-indigo-100">Si escribes la palabra secreta exacta, ¡robas la victoria (+700 pts)!</p>
            <input type="text" id="p-imp-last-guess" required maxlength="40" placeholder="¿Cuál era la palabra?" class="w-full bg-white text-slate-900 font-black text-center text-lg sm:text-xl px-3.5 py-2.5 sm:px-4 sm:py-3.5 rounded-xl sm:rounded-2xl outline-none" />
            <button type="submit" class="btn-3d w-full py-3 sm:py-4 bg-gradient-to-r from-rose-500 to-amber-400 text-white font-black text-base sm:text-lg rounded-xl sm:rounded-2xl border-2 border-white">
              🎯 ¡ARRIESGAR Y ROBAR!
            </button>
          </form>
        `;
      } else {
        root.innerHTML = `
          <div class="glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex-1 min-h-0 flex flex-col items-center justify-center text-center gap-2 sm:gap-3">
            <div class="text-4xl sm:text-6xl">🚨</div>
            <h3 class="font-display font-bold text-xl sm:text-2xl text-yellow-300">¡Atraparon a ${this.app.escapeHtml(roomData.impCaughtName || 'el Impostor')}!</h3>
            <p class="text-xs sm:text-sm text-indigo-100">Ahora tiene 1 último intento para adivinar la palabra secreta...</p>
          </div>
        `;
      }
      return true;
    }

    if (st === 'IMP_RESULT') {
      const pts = roomData.impPointsByPlayer?.[myId] || 0;
      if (pts > 0) sounds.playCorrect();
      else sounds.playWrong();
      root.innerHTML = `
        <div class="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex-1 min-h-0 flex flex-col items-center justify-center text-center gap-2 sm:gap-3">
          <div class="text-4xl sm:text-6xl">${pts > 0 ? '🏆' : '🕵️'}</div>
          <h3 class="font-display font-bold text-xl sm:text-2xl text-yellow-300">${this.app.escapeHtml(roomData.impHeadline || '')}</h3>
          <div class="bg-white/15 border border-white/25 rounded-2xl px-4 py-2 sm:px-5 sm:py-3">
            <div class="text-[11px] sm:text-xs text-cyan-200 font-bold">La palabra era:</div>
            <div class="font-display font-bold text-xl sm:text-2xl text-white">${this.app.escapeHtml(roomData.impWord || '')}</div>
          </div>
          <div class="font-display font-bold text-2xl sm:text-3xl ${pts > 0 ? 'text-emerald-300' : 'text-rose-300'}">+${pts} puntos</div>
        </div>
      `;
      return true;
    }

    // ---- 2. DRAW_GUESS ----
    if (st === 'DRAW_PICK') {
      if (roomData.drawArtistId === myId) {
        const choices = roomData.drawChoices || [];
        root.innerHTML = `
          <div class="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex-1 min-h-0 flex flex-col justify-center text-center gap-2.5 sm:gap-4">
            <div class="text-4xl sm:text-6xl">🖌️</div>
            <h3 class="font-display font-bold text-xl sm:text-2xl text-yellow-300">¡Te toca dibujar!</h3>
            <p class="text-[11px] sm:text-xs text-indigo-100">Elige una palabra secreta para dibujar en vivo en la pantalla principal:</p>
            <div class="space-y-2 sm:space-y-3">
              ${choices.map(w => `
                <button type="button" onclick="app.partyA.pickDrawWord('${w.replace(/'/g, "\\'")}')" class="btn-3d w-full py-3 sm:py-4 bg-gradient-to-r from-cyan-400 to-indigo-500 text-white font-black text-base sm:text-lg rounded-xl sm:rounded-2xl border-2 border-white">
                  🎨 ${this.app.escapeHtml(w)}
                </button>
              `).join('')}
            </div>
          </div>
        `;
      } else {
        root.innerHTML = `
          <div class="glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex-1 min-h-0 flex flex-col items-center justify-center text-center gap-2 sm:gap-3">
            <div class="text-4xl sm:text-6xl animate-bounce-slow">🖌️</div>
            <h3 class="font-display font-bold text-xl sm:text-2xl text-yellow-300">Dibuja ${this.app.escapeHtml(roomData.drawArtistName || 'el artista')}</h3>
            <p class="text-xs sm:text-sm text-indigo-100">Prepárate para mirar la pantalla grande y adivinar súper rápido...</p>
          </div>
        `;
      }
      return true;
    }

    if (st === 'DRAW_PLAYING') {
      if (roomData.drawArtistId === myId) {
        const wordForArtist = roomData.drawArtistWord || this.drawSecretWord || 'Tu palabra';
        this.renderPlayerCanvasUI(root, {
          headerBadge: `🖌️ Dibuja: ${wordForArtist}`,
          mode: 'DRAW_GUESS',
          showSubmitBtn: false
        });
      } else {
        root.innerHTML = `
          <form onsubmit="event.preventDefault(); app.partyA.submitDrawGuess();" class="glass-card rounded-2xl sm:rounded-3xl p-3 sm:p-5 flex-1 min-h-0 flex flex-col justify-start sm:justify-between gap-2.5 sm:gap-4 text-center">
            <div class="space-y-1.5 sm:space-y-3">
              <span class="inline-block text-[11px] sm:text-xs font-black bg-cyan-400 text-slate-950 px-3 py-0.5 sm:py-1 rounded-full">
                🖌️ Dibuja ${this.app.escapeHtml(roomData.drawArtistName || '')}
              </span>
              <h3 class="font-display font-bold text-lg sm:text-2xl text-white">¡Mira la TV y adivina!</h3>
              <div id="p-draw-mask" class="font-mono font-black text-lg sm:text-2xl tracking-widest text-yellow-300 bg-indigo-950/70 py-2 sm:py-3 px-3 sm:px-4 rounded-xl sm:rounded-2xl border border-yellow-300/50">
                ${this.app.escapeHtml(roomData.drawMaskedWord || '_ _ _')}
              </div>
              <div id="p-draw-feedback" class="text-[11px] sm:text-xs font-bold text-indigo-200 min-h-[16px]">Escribe tantos intentos como quieras</div>
            </div>
            <div class="space-y-2 sm:space-y-3">
              <input type="text" id="p-draw-guess-input" autocomplete="off" required maxlength="40" placeholder="¿Qué está dibujando?" class="w-full bg-white text-slate-900 font-black text-center text-lg sm:text-xl px-3.5 py-2.5 sm:px-4 sm:py-4 rounded-xl sm:rounded-2xl outline-none shadow-xl" />
              <button type="submit" class="btn-3d w-full py-3 sm:py-4 bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-black text-base sm:text-lg rounded-xl sm:rounded-2xl border-2 border-white">
                ⚡ ¡ADIVINAR!
              </button>
            </div>
          </form>
        `;
      }
      return true;
    }

    if (st === 'DRAW_RESULT') {
      root.innerHTML = `
        <div class="glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex-1 min-h-0 flex flex-col items-center justify-center text-center gap-2 sm:gap-3">
          <div class="text-4xl sm:text-6xl">🎨</div>
          <div class="text-xs uppercase font-black text-cyan-200">La palabra secreta era:</div>
          <h3 class="font-display font-bold text-2xl sm:text-3xl text-yellow-300">${this.app.escapeHtml(roomData.drawSecretWord || '')}</h3>
          <p class="text-xs text-indigo-100 mt-1 sm:mt-2">Puntos acumulados: <strong class="text-cyan-300">${(this.app.myScore || 0).toLocaleString()}</strong></p>
        </div>
      `;
      return true;
    }

    // ---- 3. GARTIC_PHONE ----
    if (st === 'PHONE_STEP') {
      const task = roomData.phoneTasksByPlayer?.[myId];
      if (!task) {
        root.innerHTML = '<div class="glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 text-center flex-1 flex items-center justify-center">⏳ Esperando siguiente paso...</div>';
        return true;
      }

      if (task.type === 'WRITE') {
        root.innerHTML = `
          <form onsubmit="event.preventDefault(); app.partyA.submitPhoneText(${roomData.phoneStepIdx});" class="glass-card rounded-2xl sm:rounded-3xl p-3 sm:p-5 flex-1 min-h-0 flex flex-col justify-start sm:justify-between gap-2.5 sm:gap-4 text-center">
            <div class="space-y-1 sm:space-y-2">
              <span class="inline-block text-[11px] sm:text-xs font-black bg-yellow-300 text-slate-950 px-3 py-0.5 sm:py-1 rounded-full">📞 Paso ${roomData.phoneStepIdx + 1}/${roomData.phoneTotalSteps}</span>
              <h3 class="font-display font-bold text-lg sm:text-2xl text-white">✍️ ¡Escribe una frase graciosa!</h3>
              <p class="text-[11px] sm:text-xs text-indigo-100">¡Otro jugador tendrá que dibujar exactamente lo que inventes!</p>
            </div>
            <div class="space-y-2 sm:space-y-3">
              <textarea id="p-phone-text-input" rows="2" required maxlength="90" placeholder="Ej. Un pingüino comiendo completo en la playa..." class="w-full bg-white text-slate-900 font-extrabold text-sm sm:text-base p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl outline-none shadow-inner resize-none"></textarea>
              <button type="button" onclick="app.partyA.fillRandomPhoneIdea()" class="w-full py-1.5 sm:py-2 rounded-xl bg-white/15 hover:bg-white/25 text-yellow-200 font-bold text-xs border border-white/25">
                🎲 Darme una idea graciosa aleatoria
              </button>
              <button type="submit" class="btn-3d w-full py-3 sm:py-4 bg-gradient-to-r from-fuchsia-500 to-amber-400 text-white font-black text-base sm:text-lg rounded-xl sm:rounded-2xl border-2 border-white">
                📤 ¡ENVIAR FRASE!
              </button>
            </div>
          </form>
        `;
      } else if (task.type === 'DRAW') {
        this.renderPlayerCanvasUI(root, {
          headerBadge: `🖌️ Dibuja: "${task.prevContent}"`,
          mode: 'GARTIC_PHONE',
          stepIdx: roomData.phoneStepIdx,
          showSubmitBtn: true
        });
      } else {
        root.innerHTML = `
          <form onsubmit="event.preventDefault(); app.partyA.submitPhoneText(${roomData.phoneStepIdx});" class="glass-card rounded-2xl sm:rounded-3xl p-3 sm:p-5 flex-1 min-h-0 flex flex-col justify-start sm:justify-between gap-2 sm:gap-3 text-center">
            <div class="min-h-0 flex flex-col items-center">
              <span class="inline-block text-[11px] sm:text-xs font-black bg-cyan-400 text-slate-950 px-3 py-0.5 sm:py-1 rounded-full mb-1.5 sm:mb-2 shrink-0">👀 Paso ${roomData.phoneStepIdx + 1}/${roomData.phoneTotalSteps} • ¿Qué ves aquí?</span>
              ${task.prevContent ? `<img src="${task.prevContent}" alt="Dibujo" class="max-h-[28dvh] sm:max-h-56 w-auto object-contain mx-auto rounded-xl sm:rounded-2xl border-2 sm:border-4 border-white bg-white shadow-xl" />` : '<div class="py-4 text-xs italic">(Sin dibujo)</div>'}
            </div>
            <div class="space-y-2 sm:space-y-2.5 shrink-0">
              <input type="text" id="p-phone-text-input" required maxlength="90" placeholder="Describe qué ves en este dibujo..." class="w-full bg-white text-slate-900 font-extrabold text-center text-sm sm:text-base px-3.5 py-2.5 sm:px-4 sm:py-3.5 rounded-xl sm:rounded-2xl outline-none shadow-inner" />
              <button type="submit" class="btn-3d w-full py-2.5 sm:py-3.5 bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-black text-sm sm:text-base rounded-xl sm:rounded-2xl border-2 border-white">
                📤 ¡ENVIAR DESCRIPCIÓN!
              </button>
            </div>
          </form>
        `;
      }
      return true;
    }

    if (st === 'PHONE_GALLERY') {
      root.innerHTML = `
        <div class="glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex-1 min-h-0 flex flex-col items-center justify-center text-center gap-2 sm:gap-3">
          <div class="text-4xl sm:text-6xl animate-bounce-slow">🎬</div>
          <h3 class="font-display font-bold text-xl sm:text-2xl text-yellow-300">¡Mira la Pantalla Principal!</h3>
          <p class="text-xs sm:text-sm text-indigo-100">${this.app.escapeHtml(roomData.phoneGalleryCaption || 'Disfruta la galería de dibujos y frases transformadas...')}</p>
        </div>
      `;
      return true;
    }

    return false;
  }

  // ---- Acciones del celular ----

  submitImpostorClue() {
    const val = (document.getElementById('p-imp-clue-input')?.value || '').trim();
    if (!val || this.playerHasSubmitted) return;
    this.playerHasSubmitted = true;
    sounds.playClick();
    const form = document.getElementById('p-imp-clue-form');
    if (form) form.innerHTML = '<div class="bg-emerald-500/30 border border-emerald-300 rounded-2xl p-3 font-extrabold text-sm text-white">✅ ¡Pista enviada! Esperando a los demás...</div>';
    roomSync.submitAnswer(this.app.roomPin, this.app.myPlayerId, {
      gameType: 'IMPOSTOR',
      action: 'CLUE',
      clue: val
    });
  }

  submitImpostorVote(targetId) {
    if (this.playerHasSubmitted) return;
    this.playerHasSubmitted = true;
    sounds.playClick();
    const list = document.getElementById('p-imp-vote-list');
    if (list) list.innerHTML = '<div class="glass-soft rounded-2xl p-6 text-center font-extrabold text-yellow-200">🗳️ ¡Voto enviado! Mira la pantalla principal...</div>';
    roomSync.submitAnswer(this.app.roomPin, this.app.myPlayerId, {
      gameType: 'IMPOSTOR',
      action: 'VOTE',
      targetId
    });
  }

  submitImpostorLastGuess() {
    const val = (document.getElementById('p-imp-last-guess')?.value || '').trim();
    if (!val || this.playerHasSubmitted) return;
    this.playerHasSubmitted = true;
    sounds.playClick();
    roomSync.submitAnswer(this.app.roomPin, this.app.myPlayerId, {
      gameType: 'IMPOSTOR',
      action: 'LAST_GUESS',
      guess: val
    });
  }

  pickDrawWord(word) {
    if (this.playerHasSubmitted) return;
    this.playerHasSubmitted = true;
    this.drawSecretWord = word;
    sounds.playClick();
    roomSync.submitAnswer(this.app.roomPin, this.app.myPlayerId, {
      gameType: 'DRAW_GUESS',
      action: 'PICK_WORD',
      word
    });
  }

  submitDrawGuess() {
    const input = document.getElementById('p-draw-guess-input');
    const val = (input?.value || '').trim();
    if (!val) return;
    sounds.playClick();
    if (input) {
      input.value = '';
      input.focus();
    }
    const fb = document.getElementById('p-draw-feedback');
    if (fb) fb.innerText = `Enviaste "${val}"... ¡sigue intentando si aún no aciertas!`;
    roomSync.submitAnswer(this.app.roomPin, this.app.myPlayerId, {
      gameType: 'DRAW_GUESS',
      action: 'GUESS',
      guess: val,
      nonce: Date.now()
    });
  }

  fillRandomPhoneIdea() {
    sounds.playClick();
    const input = document.getElementById('p-phone-text-input');
    if (input) {
      input.value = PHONE_CHAIN_IDEAS[Math.floor(Math.random() * PHONE_CHAIN_IDEAS.length)];
    }
  }

  submitPhoneText(stepIdx) {
    const val = (document.getElementById('p-phone-text-input')?.value || '').trim();
    if (!val || this.playerHasSubmitted) return;
    this.playerHasSubmitted = true;
    sounds.playClick();
    const root = document.getElementById('player-party-root');
    if (root) {
      root.innerHTML = '<div class="glass-card rounded-3xl p-8 flex-1 flex flex-col items-center justify-center text-center gap-2"><div class="text-5xl">✅</div><div class="font-display font-bold text-2xl text-yellow-300">¡Enviado!</div><div class="text-xs text-indigo-100">Esperando a que los demás terminen este paso...</div></div>';
    }
    roomSync.submitAnswer(this.app.roomPin, this.app.myPlayerId, {
      gameType: 'GARTIC_PHONE',
      stepIdx,
      content: val
    });
  }

  // ---- Lienzo Táctil Compartido para 🖌️ Dibuja y Adivina y 📞 Teléfono Dibujado ----

  renderPlayerCanvasUI(root, { headerBadge, mode, stepIdx = 0, showSubmitBtn = false }) {
    this.playerStrokes = [];
    this.playerCurrentStroke = null;
    this.playerBrushColor = '#0F172A';
    this.playerBrushSize = 5;
    this.playerCanvasMode = mode;

    root.innerHTML = `
      <div class="glass-card rounded-2xl sm:rounded-3xl p-2 sm:p-3 flex-1 min-h-0 flex flex-col gap-1.5 sm:gap-2.5">
        <div class="bg-amber-300 text-slate-950 font-black text-xs sm:text-sm px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl sm:rounded-2xl text-center leading-snug shrink-0">
          ${this.app.escapeHtml(headerBadge)}
        </div>

        <div class="bg-white rounded-xl sm:rounded-2xl border-2 border-white shadow-inner overflow-hidden relative flex-1 min-h-0">
          <canvas id="p-party-canvas" width="400" height="280" style="touch-action: none;" class="w-full h-full block bg-white cursor-crosshair"></canvas>
        </div>

        <!-- Paleta de colores -->
        <div class="flex items-center justify-between gap-1 overflow-x-auto no-scrollbar py-0.5 shrink-0">
          ${DRAW_PALETTE.map(hex => `
            <button type="button" onclick="app.partyA.setBrushColor('${hex}')" class="w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 ${hex === '#FFFFFF' ? 'border-slate-400' : 'border-white'} shrink-0 shadow" style="background:${hex};" title="${hex === '#FFFFFF' ? 'Borrador' : 'Color'}"></button>
          `).join('')}
        </div>

        <!-- Controles de grosor + deshacer + limpiar -->
        <div class="flex items-center justify-between gap-1.5 shrink-0">
          <div class="flex items-center gap-1">
            <button type="button" onclick="app.partyA.setBrushSize(3)" class="px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg sm:rounded-xl bg-white/15 text-white text-[11px] sm:text-xs font-bold">Fino</button>
            <button type="button" onclick="app.partyA.setBrushSize(6)" class="px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg sm:rounded-xl bg-white/25 text-yellow-200 text-[11px] sm:text-xs font-black">Medio</button>
            <button type="button" onclick="app.partyA.setBrushSize(12)" class="px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg sm:rounded-xl bg-white/15 text-white text-[11px] sm:text-xs font-bold">Grueso</button>
          </div>
          <div class="flex items-center gap-1">
            <button type="button" onclick="app.partyA.undoStroke()" class="px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg sm:rounded-xl bg-white/15 text-white text-[11px] sm:text-xs font-bold">↩️</button>
            <button type="button" onclick="app.partyA.clearCanvas()" class="px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg sm:rounded-xl bg-rose-500/75 text-white text-[11px] sm:text-xs font-bold">🗑️</button>
          </div>
        </div>

        ${showSubmitBtn ? `
          <button type="button" onclick="app.partyA.submitPhoneDrawing(${stepIdx})" class="btn-3d w-full py-2.5 sm:py-3 bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-black text-sm sm:text-base rounded-xl sm:rounded-2xl border-2 border-white shrink-0">
            ✅ ¡LISTO! ENVIAR DIBUJO
          </button>
        ` : ''}
      </div>
    `;

    this.initPlayerCanvasEvents();
  }

  initPlayerCanvasEvents() {
    const canvas = document.getElementById('p-party-canvas');
    if (!canvas) return;
    this.playerCanvas = canvas;
    this.playerCtx = canvas.getContext('2d');
    this.redrawPlayerCanvas();

    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = Math.round(((e.clientX - rect.left) / Math.max(1, rect.width)) * canvas.width);
      const y = Math.round(((e.clientY - rect.top) / Math.max(1, rect.height)) * canvas.height);
      return [Math.max(0, Math.min(canvas.width, x)), Math.max(0, Math.min(canvas.height, y))];
    };

    canvas.onpointerdown = (e) => {
      e.preventDefault();
      canvas.setPointerCapture?.(e.pointerId);
      this.playerIsDrawing = true;
      const pt = getPos(e);
      this.playerCurrentStroke = {
        color: this.playerBrushColor,
        size: this.playerBrushSize,
        points: [pt]
      };
      this.playerStrokes.push(this.playerCurrentStroke);
      this.redrawPlayerCanvas();
    };

    canvas.onpointermove = (e) => {
      if (!this.playerIsDrawing || !this.playerCurrentStroke) return;
      e.preventDefault();
      const pt = getPos(e);
      const pts = this.playerCurrentStroke.points;
      const last = pts[pts.length - 1];
      if (!last || Math.hypot(pt[0] - last[0], pt[1] - last[1]) >= 3) {
        pts.push(pt);
        this.redrawPlayerCanvas();
        if (this.playerCanvasMode === 'DRAW_GUESS') {
          this.scheduleLiveStrokeBroadcast();
        }
      }
    };

    const finishStroke = () => {
      if (!this.playerIsDrawing) return;
      this.playerIsDrawing = false;
      this.playerCurrentStroke = null;
      if (this.playerCanvasMode === 'DRAW_GUESS') {
        this.broadcastLiveStrokesNow();
      }
    };
    canvas.onpointerup = finishStroke;
    canvas.onpointercancel = finishStroke;
  }

  redrawPlayerCanvas() {
    if (!this.playerCanvas || !this.playerCtx) return;
    const ctx = this.playerCtx;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, this.playerCanvas.width, this.playerCanvas.height);

    this.playerStrokes.forEach(st => {
      const pts = st.points || [];
      if (pts.length === 0) return;
      ctx.strokeStyle = st.color || '#0F172A';
      ctx.lineWidth = st.size || 5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i][0], pts[i][1]);
      }
      if (pts.length === 1) ctx.lineTo(pts[0][0] + 0.5, pts[0][1] + 0.5);
      ctx.stroke();
    });
  }

  setBrushColor(hex) {
    this.playerBrushColor = hex;
  }

  setBrushSize(sz) {
    this.playerBrushSize = sz;
  }

  undoStroke() {
    sounds.playClick();
    this.playerStrokes.pop();
    this.redrawPlayerCanvas();
    if (this.playerCanvasMode === 'DRAW_GUESS') this.broadcastLiveStrokesNow();
  }

  clearCanvas() {
    sounds.playClick();
    this.playerStrokes = [];
    this.redrawPlayerCanvas();
    if (this.playerCanvasMode === 'DRAW_GUESS') this.broadcastLiveStrokesNow();
  }

  scheduleLiveStrokeBroadcast() {
    const now = Date.now();
    if (now - this.playerLastBroadcastAt >= 200) {
      this.broadcastLiveStrokesNow();
    } else if (!this.playerBroadcastTimer) {
      this.playerBroadcastTimer = setTimeout(() => {
        this.playerBroadcastTimer = null;
        this.broadcastLiveStrokesNow();
      }, 200);
    }
  }

  broadcastLiveStrokesNow() {
    this.playerLastBroadcastAt = Date.now();
    // Limitar tamaño por seguridad
    const safeStrokes = this.playerStrokes.slice(-140);
    roomSync.submitAnswer(this.app.roomPin, this.app.myPlayerId, {
      gameType: 'DRAW_GUESS',
      action: 'STROKES',
      strokes: safeStrokes
    });
  }

  submitPhoneDrawing(stepIdx) {
    if (this.playerHasSubmitted || !this.playerCanvas) return;
    this.playerHasSubmitted = true;
    sounds.playClick();
    const dataUrl = this.playerCanvas.toDataURL('image/jpeg', 0.55);
    const root = document.getElementById('player-party-root');
    if (root) {
      root.innerHTML = '<div class="glass-card rounded-3xl p-8 flex-1 flex flex-col items-center justify-center text-center gap-2"><div class="text-5xl">🖌️</div><div class="font-display font-bold text-2xl text-yellow-300">¡Dibujo Enviado!</div><div class="text-xs text-indigo-100">Esperando a los demás artistas...</div></div>';
    }
    roomSync.submitAnswer(this.app.roomPin, this.app.myPlayerId, {
      gameType: 'GARTIC_PHONE',
      stepIdx,
      content: dataUrl
    });
  }
}
