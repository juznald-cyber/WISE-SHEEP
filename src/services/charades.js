// WISE SHEEP — Motor de Juego Grupal "¡Adivina en Equipo!" (Mímica y Pistas por Tiempo)
import {
  CHARADES_CATEGORIES,
  CHARADES_CARDS,
  CHARADES_STYLES,
  CHARADES_ROULETTE_MODES,
  CHARADES_DIFFICULTIES
} from '../data/charadesWords.js';
import { shuffleArray } from '../data/questions.js';
import { sounds } from './sound.js';

const CHARADES_DEFAULT_TEAMS = [
  { id: 'CT1', name: 'Hombres', icon: '🦁', color: 'from-blue-600 to-indigo-700', border: 'border-blue-500', bg: 'bg-blue-600/30', text: 'text-blue-200', barBg: 'bg-blue-500' },
  { id: 'CT2', name: 'Mujeres', icon: '👑', color: 'from-pink-600 to-rose-700', border: 'border-pink-500', bg: 'bg-pink-600/30', text: 'text-pink-200', barBg: 'bg-pink-500' },
  { id: 'CT3', name: 'Águilas', icon: '🦅', color: 'from-amber-500 to-yellow-600', border: 'border-amber-500', bg: 'bg-amber-600/30', text: 'text-amber-200', barBg: 'bg-amber-500' },
  { id: 'CT4', name: 'Corderos', icon: '🐑', color: 'from-emerald-500 to-teal-600', border: 'border-emerald-500', bg: 'bg-emerald-600/30', text: 'text-emerald-200', barBg: 'bg-emerald-500' },
  { id: 'CT5', name: 'Valientes', icon: '🔥', color: 'from-red-600 to-orange-600', border: 'border-red-500', bg: 'bg-red-600/30', text: 'text-red-200', barBg: 'bg-red-500' },
  { id: 'CT6', name: 'Vencedores', icon: '⚓', color: 'from-purple-600 to-indigo-600', border: 'border-purple-500', bg: 'bg-purple-600/30', text: 'text-purple-200', barBg: 'bg-purple-500' },
  { id: 'CT7', name: 'Mensajeros', icon: '🕊️', color: 'from-cyan-500 to-teal-600', border: 'border-cyan-500', bg: 'bg-cyan-600/30', text: 'text-cyan-200', barBg: 'bg-cyan-500' }
];

const CATEGORY_MAP = Object.fromEntries(CHARADES_CATEGORIES.map(c => [c.id, c]));

export class CharadesGame {
  constructor(app) {
    this.app = app;

    // Configuración
    this.teams = CHARADES_DEFAULT_TEAMS.slice(0, 2).map(t => ({ ...t }));
    this.selectedCategories = new Set(CHARADES_CATEGORIES.map(c => c.id));
    this.style = 'MIME'; // 'MIME' | 'WORDS' | 'FREE' | 'ROULETTE'
    this.difficulty = 'EASY_MEDIUM'; // 'EASY' | 'EASY_MEDIUM' | 'MEDIUM' | 'HARD' | 'ALL'
    this.turnDuration = 60;
    this.totalRounds = 3;
    this.passMode = 'UNLIMITED'; // 'UNLIMITED' | 'LIMIT_3' | 'PENALTY_1'
    this.customWordsRaw = '';

    // Historial de cartas usadas para evitar repeticiones
    this.usedCardIds = new Set();

    // Estado de partida activa
    this.turnHistory = [];
    this.activeTeamIndices = [0, 1];
    this.currentRound = 1;
    this.currentTurnOrderIdx = 0;
    this.isTiebreaker = false;
    this.activeRule = CHARADES_STYLES.MIME;

    // Estado de turno activo
    this.turnDeck = [];
    this.currentCard = null;
    this.currentTurnRecord = null;
    this.timeLeft = 60;
    this.turnTimer = null;
    this.countdownTimer = null;
    this.isPaused = false;
    this.isCountingDown = false;
    this.lastActionAt = 0;

    this.bindKeyboardShortcuts();
  }

  escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  getTotalCardsCount() {
    return CHARADES_CARDS.length;
  }

  getCategoriesCount() {
    return CHARADES_CATEGORIES.length;
  }

  bindKeyboardShortcuts() {
    window.addEventListener('keydown', (e) => {
      if (this.app.currentView !== 'view-charades-play') return;
      const tag = (e.target?.tagName || '').toUpperCase();
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.code === 'Escape') {
        e.preventDefault();
        this.togglePause();
        return;
      }

      if (this.isPaused || this.isCountingDown) return;

      if (e.code === 'ArrowRight' || e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        this.markCorrect();
      } else if (e.code === 'ArrowLeft' || e.code === 'ArrowDown' || e.code === 'KeyP') {
        e.preventDefault();
        this.markPass();
      }
    });
  }

  stopAllTimers() {
    if (this.turnTimer) {
      clearInterval(this.turnTimer);
      this.turnTimer = null;
    }
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer);
      this.countdownTimer = null;
    }
    this.isCountingDown = false;
    this.isPaused = false;
  }

  // ==============================================================
  // PANTALLA DE CONFIGURACIÓN
  // ==============================================================

  openSetup() {
    sounds.playClick();
    this.stopAllTimers();
    this.app.switchView('view-charades-setup');
    this.renderSetupTeams();
    this.selectStyle(this.style, true);
    this.selectDifficulty(this.difficulty, true);
    this.renderCategoryGrid();
    this.updateSetupSummary();
  }

  renderSetupTeams() {
    const list = document.getElementById('ch-setup-teams-list');
    const countLabel = document.getElementById('ch-setup-teams-count');
    const btnAdd = document.getElementById('ch-btn-add-team');
    if (countLabel) countLabel.innerText = this.teams.length;
    if (btnAdd) {
      btnAdd.disabled = this.teams.length >= 7;
      btnAdd.classList.toggle('opacity-50', this.teams.length >= 7);
      btnAdd.classList.toggle('cursor-not-allowed', this.teams.length >= 7);
    }
    if (!list) return;

    list.innerHTML = this.teams.map((team, idx) => `
      <div class="bg-slate-900 border ${team.border || 'border-slate-700'} rounded-2xl p-3 flex items-center justify-between gap-2.5 shadow-md">
        <div class="flex items-center gap-2 flex-1 min-w-0">
          <span class="text-2xl w-8 text-center shrink-0">${team.icon}</span>
          <div class="flex-1 min-w-0">
            <label class="text-[10px] text-slate-400 uppercase font-bold block">Equipo ${idx + 1}:</label>
            <input type="text" value="${this.escapeHtml(team.name)}" maxlength="20" placeholder="Nombre del equipo" oninput="app.charades.updateTeamName('${team.id}', this.value)" class="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-white font-bold outline-none focus:border-pink-400" />
          </div>
        </div>
        ${this.teams.length > 2 ? `
          <button type="button" onclick="app.charades.removeTeam('${team.id}')" class="text-slate-500 hover:text-red-400 text-sm p-1 transition shrink-0" title="Eliminar equipo">✕</button>
        ` : ''}
      </div>
    `).join('');
  }

  setTeamsPreset(count) {
    sounds.playClick();
    const clamped = Math.max(2, Math.min(7, count));
    this.teams = CHARADES_DEFAULT_TEAMS.slice(0, clamped).map(t => ({ ...t }));
    this.renderSetupTeams();
    this.updateSetupSummary();
  }

  addTeam() {
    if (this.teams.length >= 7) return;
    sounds.playClick();
    const nextIdx = this.teams.length;
    const tpl = CHARADES_DEFAULT_TEAMS[nextIdx] || {
      id: 'CT' + (nextIdx + 1),
      name: 'Equipo ' + (nextIdx + 1),
      icon: '⭐',
      color: 'from-slate-600 to-slate-800',
      border: 'border-slate-500',
      bg: 'bg-slate-800/40',
      text: 'text-slate-200',
      barBg: 'bg-slate-500'
    };
    this.teams.push({ ...tpl });
    this.renderSetupTeams();
    this.updateSetupSummary();
  }

  removeTeam(teamId) {
    if (this.teams.length <= 2) return;
    sounds.playClick();
    this.teams = this.teams.filter(t => t.id !== teamId);
    this.renderSetupTeams();
    this.updateSetupSummary();
  }

  updateTeamName(teamId, val) {
    const team = this.teams.find(t => t.id === teamId);
    if (team) {
      team.name = (val || '').trim() || ('Equipo ' + teamId);
    }
  }

  selectStyle(styleId, silent = false) {
    if (!silent) sounds.playClick();
    this.style = CHARADES_STYLES[styleId] ? styleId : 'MIME';
    Object.keys(CHARADES_STYLES).forEach((key) => {
      const btn = document.getElementById(`ch-style-${key}`);
      if (!btn) return;
      if (key === this.style) {
        btn.className = 'p-3 rounded-2xl border-2 border-pink-400 bg-pink-600/25 text-white font-bold text-xs text-left transition shadow-lg';
      } else {
        btn.className = 'p-3 rounded-2xl border border-slate-800 bg-slate-900 hover:border-slate-600 text-slate-300 font-bold text-xs text-left transition';
      }
    });
    const descEl = document.getElementById('ch-style-rule-preview');
    if (descEl) {
      const info = CHARADES_STYLES[this.style];
      descEl.innerHTML = `<span class="text-base">${info.icon}</span> <span><strong>${info.name}:</strong> ${info.shortRule}</span>`;
    }
  }

  selectDifficulty(diffId, silent = false) {
    if (!silent) sounds.playClick();
    this.difficulty = CHARADES_DIFFICULTIES[diffId] ? diffId : 'EASY_MEDIUM';

    Object.keys(CHARADES_DIFFICULTIES).forEach((key) => {
      const btn = document.getElementById(`ch-diff-${key}`);
      if (!btn) return;
      const extraCol = key === 'ALL' ? ' col-span-2 sm:col-span-1' : '';
      if (key === this.difficulty) {
        btn.className = `p-2.5 rounded-2xl border-2 border-emerald-400 bg-emerald-600/25 text-white font-bold text-xs text-center transition shadow-lg${extraCol}`;
      } else {
        btn.className = `p-2.5 rounded-2xl border border-slate-800 bg-slate-900 hover:border-slate-600 text-slate-300 font-bold text-xs text-center transition${extraCol}`;
      }
    });

    const preview = document.getElementById('ch-diff-desc-preview');
    if (preview) {
      const info = CHARADES_DIFFICULTIES[this.difficulty];
      preview.innerHTML = `<span class="text-base">${info.icon}</span> <span><strong>Nivel ${info.name}:</strong> ${info.shortDesc}</span>`;
    }

    if (!silent) {
      this.renderCategoryGrid();
      this.updateSetupSummary();
    }
  }

  applyCategoryPreset(preset) {
    sounds.playClick();
    if (preset === 'ALL') {
      this.selectedCategories = new Set(CHARADES_CATEGORIES.map(c => c.id));
    } else if (preset === 'NAVIDAD') {
      this.selectedCategories = new Set(['NAVIDAD']);
    } else if (preset === 'CLASSIC') {
      this.selectedCategories = new Set(['MUSICA', 'TRABAJO', 'DEPORTES', 'CINE', 'ACCIONES', 'SITUACIONES']);
    } else if (preset === 'BIBLIA') {
      this.selectedCategories = new Set(['BIBLIA']);
    } else if (preset === 'VENEZUELA') {
      this.selectedCategories = new Set(['VENEZUELA']);
    } else if (preset === 'CHILE') {
      this.selectedCategories = new Set(['CHILE']);
    } else if (preset === 'FAMILY') {
      this.selectedCategories = new Set(['NAVIDAD', 'ANIMALES', 'COMIDA', 'OBJETOS', 'LUGARES', 'TRANSPORTES', 'FIESTAS', 'EMOCIONES', 'PERSONAJES']);
    } else if (preset === 'NONE') {
      this.selectedCategories.clear();
    }
    this.renderCategoryGrid();
    this.updateSetupSummary();
  }

  toggleCategory(catId) {
    sounds.playClick();
    if (this.selectedCategories.has(catId)) {
      this.selectedCategories.delete(catId);
    } else {
      this.selectedCategories.add(catId);
    }
    this.renderCategoryGrid();
    this.updateSetupSummary();
  }

  renderCategoryGrid() {
    const grid = document.getElementById('ch-categories-grid');
    if (!grid) return;

    const allowedLevels = (CHARADES_DIFFICULTIES[this.difficulty] || CHARADES_DIFFICULTIES.EASY_MEDIUM).levels;

    grid.innerHTML = CHARADES_CATEGORIES.map((cat) => {
      const active = this.selectedCategories.has(cat.id);
      const filteredCount = cat.counts
        ? allowedLevels.reduce((sum, lvl) => sum + (cat.counts[lvl] || 0), 0)
        : cat.count;
      return `
        <button type="button" onclick="app.charades.toggleCategory('${cat.id}')" class="p-3 rounded-2xl border-2 text-left transition flex items-start gap-2.5 ${
          active
            ? `bg-gradient-to-br ${cat.color} bg-opacity-30 ${cat.border} text-white shadow-md scale-[1.01]`
            : 'bg-slate-900/90 border-slate-800 text-slate-400 hover:border-slate-700 opacity-70'
        }">
          <span class="text-2xl shrink-0 leading-none mt-0.5">${cat.icon}</span>
          <div class="min-w-0 flex-1">
            <div class="font-extrabold text-xs leading-tight flex items-center justify-between gap-1">
              <span class="truncate ${active ? 'text-white' : 'text-slate-300'}">${cat.name}</span>
              <span class="shrink-0 text-[10px] px-1.5 py-0.5 rounded-full ${active ? 'bg-black/30 text-white font-black' : 'bg-slate-800 text-slate-400'}">${filteredCount}</span>
            </div>
            <div class="text-[10px] mt-0.5 leading-snug ${active ? 'text-white/90' : 'text-slate-500'} line-clamp-2">${cat.desc}</div>
          </div>
        </button>
      `;
    }).join('');
  }

  parseCustomWords() {
    const raw = document.getElementById('ch-custom-words-input')?.value ?? this.customWordsRaw ?? '';
    this.customWordsRaw = raw;
    return raw
      .split(/[\n,;]+/)
      .map(w => w.trim())
      .filter(w => w.length >= 2)
      .map((word, idx) => ({
        id: `ch_custom_${idx}_${word.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12)}`,
        category: 'PERSONAL',
        word,
        kind: 'GRUPO',
        difficulty: 'CUSTOM'
      }));
  }

  getSelectedPool() {
    const allowedLevels = (CHARADES_DIFFICULTIES[this.difficulty] || CHARADES_DIFFICULTIES.EASY_MEDIUM).levels;
    const fromCats = CHARADES_CARDS.filter(
      c => this.selectedCategories.has(c.category) && allowedLevels.includes(c.difficulty)
    );
    const custom = this.parseCustomWords();
    return [...fromCats, ...custom];
  }

  handleTimeSelectChange(val) {
    const box = document.getElementById('ch-custom-time-box');
    if (box) box.classList.toggle('hidden', val !== 'CUSTOM');
    this.updateSetupSummary();
  }

  handleRoundsSelectChange(val) {
    const box = document.getElementById('ch-custom-rounds-box');
    if (box) box.classList.toggle('hidden', val !== 'CUSTOM');
    this.updateSetupSummary();
  }

  getConfiguredDuration() {
    const sel = document.getElementById('ch-setup-time')?.value || '60';
    if (sel === 'CUSTOM') {
      const v = parseInt(document.getElementById('ch-custom-time-input')?.value || '60', 10);
      return Math.max(15, Math.min(300, isNaN(v) ? 60 : v));
    }
    return Math.max(15, parseInt(sel, 10) || 60);
  }

  getConfiguredRounds() {
    const sel = document.getElementById('ch-setup-rounds')?.value || '3';
    if (sel === 'CUSTOM') {
      const v = parseInt(document.getElementById('ch-custom-rounds-input')?.value || '3', 10);
      return Math.max(1, Math.min(20, isNaN(v) ? 3 : v));
    }
    return Math.max(1, parseInt(sel, 10) || 3);
  }

  updateSetupSummary() {
    this.turnDuration = this.getConfiguredDuration();
    this.totalRounds = this.getConfiguredRounds();
    this.passMode = document.getElementById('ch-setup-pass-mode')?.value || 'UNLIMITED';

    const pool = this.getSelectedPool();
    const customCount = this.parseCustomWords().length;
    const catCount = this.selectedCategories.size;

    const badge = document.getElementById('ch-selected-cats-badge');
    if (badge) {
      const customStr = customCount > 0 ? ` + ${customCount} propias` : '';
      badge.innerText = `${catCount} de ${CHARADES_CATEGORIES.length} categorías • ${pool.length} tarjetas${customStr}`;
    }

    const summary = document.getElementById('ch-setup-summary-text');
    if (summary) {
      const totalTurns = this.teams.length * this.totalRounds;
      const diffInfo = CHARADES_DIFFICULTIES[this.difficulty] || CHARADES_DIFFICULTIES.EASY_MEDIUM;
      summary.innerHTML = `<strong>${this.teams.length} equipos</strong> jugarán <strong>${this.totalRounds} ${this.totalRounds === 1 ? 'ronda' : 'rondas'}</strong> (${totalTurns} turnos de <strong class="text-amber-300">${this.turnDuration} seg</strong>) en nivel <strong class="text-emerald-300">${diffInfo.icon} ${diffInfo.name}</strong> con <strong class="text-cyan-300">${pool.length} tarjetas cortas</strong>.`;
    }
  }

  // ==============================================================
  // INICIO DE PARTIDA Y TURNOS
  // ==============================================================

  startMatch() {
    this.updateSetupSummary();
    const pool = this.getSelectedPool();
    if (pool.length < 5) {
      alert('Selecciona al menos una categoría (o agrega mínimo 5 palabras propias) para comenzar.');
      return;
    }

    sounds.playClick();
    this.turnHistory = [];
    this.isTiebreaker = false;
    this.activeTeamIndices = this.teams.map((_, idx) => idx);
    this.currentRound = 1;
    this.currentTurnOrderIdx = 0;

    this.prepareNextTurnReady();
  }

  startTiebreaker(tiedTeamIds) {
    sounds.playClick();
    this.isTiebreaker = true;
    this.activeTeamIndices = this.teams
      .map((t, idx) => (tiedTeamIds.includes(t.id) ? idx : -1))
      .filter(idx => idx !== -1);
    this.currentTurnOrderIdx = 0;
    this.prepareNextTurnReady();
  }

  getActiveTeam() {
    const teamIdx = this.activeTeamIndices[this.currentTurnOrderIdx] ?? 0;
    return this.teams[teamIdx] || this.teams[0];
  }

  pickRuleForTurn() {
    if (this.style === 'ROULETTE') {
      const idx = Math.floor(Math.random() * CHARADES_ROULETTE_MODES.length);
      return CHARADES_ROULETTE_MODES[idx];
    }
    return CHARADES_STYLES[this.style] || CHARADES_STYLES.MIME;
  }

  computeTeamStats() {
    const statsMap = {};
    this.teams.forEach((team) => {
      statsMap[team.id] = {
        ...team,
        score: 0,
        totalCorrect: 0,
        totalPasses: 0,
        bestTurn: 0,
        turnsPlayed: 0
      };
    });

    this.turnHistory.forEach((turn) => {
      const st = statsMap[turn.teamId];
      if (!st) return;
      const calc = this.calculateTurnPoints(turn);
      st.score += calc.points;
      st.totalCorrect += calc.correct;
      st.totalPasses += calc.passes;
      st.turnsPlayed += 1;
      if (calc.points > st.bestTurn) st.bestTurn = calc.points;
    });

    return Object.values(statsMap).sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (b.totalCorrect !== a.totalCorrect) return b.totalCorrect - a.totalCorrect;
      return a.totalPasses - b.totalPasses;
    });
  }

  calculateTurnPoints(turn) {
    let correct = 0;
    let passes = 0;
    (turn.log || []).forEach((item) => {
      if (item.result === 'CORRECT') correct++;
      else passes++;
    });
    if (turn.lastCard && turn.lastCardAwarded) {
      correct++;
    }
    const rawPoints = turn.passMode === 'PENALTY_1' ? Math.max(0, correct - passes) : correct;
    return { correct, passes, points: rawPoints };
  }

  renderMiniScoreboard(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const stats = this.computeTeamStats();
    const activeTeam = this.getActiveTeam();
    el.innerHTML = stats.map((t, idx) => {
      const isActive = activeTeam && t.id === activeTeam.id;
      const medal = idx === 0 && t.score > 0 ? '🥇' : idx === 1 && t.score > 0 ? '🥈' : idx === 2 && t.score > 0 ? '🥉' : `${idx + 1}°`;
      return `
        <div class="px-3 py-2 rounded-2xl border ${isActive ? 'border-amber-400 bg-amber-500/15 ring-2 ring-amber-400/50' : `${t.border || 'border-slate-700'} bg-slate-900/90`} flex items-center justify-between gap-2 text-xs shadow">
          <div class="flex items-center gap-1.5 min-w-0">
            <span class="font-black text-amber-400 shrink-0">${medal}</span>
            <span class="text-base shrink-0">${t.icon}</span>
            <span class="font-bold text-white truncate">${this.escapeHtml(t.name)}</span>
          </div>
          <span class="font-black text-sm text-cyan-300 shrink-0">${t.score} <span class="text-[10px] text-slate-400 font-semibold">pts</span></span>
        </div>
      `;
    }).join('');
  }

  prepareNextTurnReady() {
    this.stopAllTimers();
    this.app.switchView('view-charades-ready');

    const team = this.getActiveTeam();
    this.activeRule = this.pickRuleForTurn();
    const duration = this.isTiebreaker ? 30 : this.turnDuration;

    const roundLabel = document.getElementById('ch-ready-round-badge');
    if (roundLabel) {
      roundLabel.innerText = this.isTiebreaker
        ? `⚡ DESEMPATE SÚBITO • ${duration}s`
        : `Ronda ${this.currentRound} de ${this.totalRounds} • Turno ${this.currentTurnOrderIdx + 1}/${this.activeTeamIndices.length}`;
    }

    const card = document.getElementById('ch-ready-team-card');
    if (card) {
      card.className = `bg-gradient-to-br ${team.color} border-2 border-white/30 rounded-3xl p-6 sm:p-8 text-center shadow-2xl mb-5`;
    }

    const iconEl = document.getElementById('ch-ready-team-icon');
    const nameEl = document.getElementById('ch-ready-team-name');
    const ruleIconEl = document.getElementById('ch-ready-rule-icon');
    const ruleNameEl = document.getElementById('ch-ready-rule-name');
    const ruleDescEl = document.getElementById('ch-ready-rule-desc');
    const timeBadge = document.getElementById('ch-ready-time-badge');

    if (iconEl) iconEl.innerText = team.icon;
    if (nameEl) nameEl.innerText = team.name;
    if (ruleIconEl) ruleIconEl.innerText = this.activeRule.icon;
    if (ruleNameEl) ruleNameEl.innerText = this.activeRule.name;
    if (ruleDescEl) ruleDescEl.innerText = this.activeRule.shortRule;
    if (timeBadge) timeBadge.innerText = `${duration} segundos`;

    const rerollBtn = document.getElementById('ch-btn-reroll-rule');
    if (rerollBtn) rerollBtn.classList.toggle('hidden', this.style !== 'ROULETTE');

    const countdownOverlay = document.getElementById('ch-countdown-overlay');
    if (countdownOverlay) countdownOverlay.classList.add('hidden');

    this.renderMiniScoreboard('ch-ready-scoreboard');
  }

  rerollRouletteRule() {
    if (this.style !== 'ROULETTE') return;
    sounds.playClick();
    this.activeRule = this.pickRuleForTurn();
    document.getElementById('ch-ready-rule-icon').innerText = this.activeRule.icon;
    document.getElementById('ch-ready-rule-name').innerText = this.activeRule.name;
    document.getElementById('ch-ready-rule-desc').innerText = this.activeRule.shortRule;
  }

  startTurnCountdown() {
    if (this.isCountingDown) return;
    this.isCountingDown = true;
    sounds.playUrgentTick(false);

    const overlay = document.getElementById('ch-countdown-overlay');
    const numEl = document.getElementById('ch-countdown-number');
    let count = 3;

    if (overlay) overlay.classList.remove('hidden');
    if (numEl) numEl.innerText = count;

    this.countdownTimer = setInterval(() => {
      count--;
      if (count > 0) {
        sounds.playUrgentTick(false);
        if (numEl) numEl.innerText = count;
      } else {
        clearInterval(this.countdownTimer);
        this.countdownTimer = null;
        this.isCountingDown = false;
        if (overlay) overlay.classList.add('hidden');
        sounds.playGo();
        this.beginActiveTurn();
      }
    }, 800);
  }

  buildTurnDeck() {
    const pool = this.getSelectedPool();
    let fresh = pool.filter(c => !this.usedCardIds.has(c.id));
    if (fresh.length < 25) {
      // Reiniciar mazo si ya salieron casi todas las tarjetas
      this.usedCardIds.clear();
      fresh = [...pool];
    }
    this.turnDeck = shuffleArray(fresh);
  }

  drawNextCard() {
    if (this.turnDeck.length === 0) {
      this.buildTurnDeck();
    }
    const card = this.turnDeck.shift();
    if (card) {
      this.usedCardIds.add(card.id);
    }
    return card;
  }

  beginActiveTurn() {
    const team = this.getActiveTeam();
    const duration = this.isTiebreaker ? 30 : this.turnDuration;

    this.buildTurnDeck();
    this.timeLeft = duration;
    this.isPaused = false;

    this.currentTurnRecord = {
      round: this.isTiebreaker ? 'DESEMPATE' : this.currentRound,
      teamId: team.id,
      teamName: team.name,
      teamIcon: team.icon,
      rule: this.activeRule,
      duration,
      passMode: this.passMode,
      log: [],
      lastCard: null,
      lastCardAwarded: false
    };

    this.app.switchView('view-charades-play');
    document.getElementById('ch-pause-overlay')?.classList.add('hidden');

    const teamPill = document.getElementById('ch-play-team-pill');
    if (teamPill) {
      teamPill.className = `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold border ${team.border} ${team.bg} text-white`;
      teamPill.innerText = `${team.icon} ${team.name} • ${this.isTiebreaker ? '⚡ Desempate' : `R${this.currentRound}/${this.totalRounds}`}`;
    }

    const rulePill = document.getElementById('ch-play-rule-pill');
    if (rulePill) {
      rulePill.innerText = `${this.activeRule.icon} ${this.activeRule.name}`;
    }

    this.currentCard = this.drawNextCard();
    this.renderPlayScreen();
    this.updateTimerDisplay(duration);

    this.turnTimer = setInterval(() => {
      if (this.isPaused) return;
      this.timeLeft--;
      this.updateTimerDisplay(duration);

      if (this.timeLeft <= 10 && this.timeLeft > 0) {
        sounds.playUrgentTick(this.timeLeft <= 3);
      }

      if (this.timeLeft <= 0) {
        this.finishTurn();
      }
    }, 1000);
  }

  renderPlayScreen(flash = null) {
    const card = this.currentCard;
    const catInfo = CATEGORY_MAP[card?.category] || {
      name: 'Personalizada del Grupo',
      icon: '⭐',
      color: 'from-purple-600 to-indigo-600'
    };

    const wordEl = document.getElementById('ch-play-word');
    const catEl = document.getElementById('ch-play-category');
    const kindEl = document.getElementById('ch-play-kind');
    const diffEl = document.getElementById('ch-play-diff');
    const cardBox = document.getElementById('ch-play-card-box');

    if (wordEl && card) wordEl.innerText = card.word;
    if (catEl) catEl.innerText = `${catInfo.icon} ${catInfo.name}`;
    if (kindEl && card) kindEl.innerText = card.kind || 'PALABRA';
    if (diffEl && card) {
      if (card.difficulty === 'EASY') {
        diffEl.innerText = '🌱 Fácil';
        diffEl.className = 'px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-[11px] font-black uppercase tracking-wider';
      } else if (card.difficulty === 'MEDIUM') {
        diffEl.innerText = '🔥 Medio';
        diffEl.className = 'px-2.5 py-1 rounded-full bg-orange-500/20 border border-orange-400/50 text-orange-300 text-[11px] font-black uppercase tracking-wider';
      } else if (card.difficulty === 'HARD') {
        diffEl.innerText = '👑 Difícil';
        diffEl.className = 'px-2.5 py-1 rounded-full bg-purple-500/25 border border-purple-400/50 text-purple-200 text-[11px] font-black uppercase tracking-wider';
      } else {
        diffEl.innerText = '⭐ Grupo';
        diffEl.className = 'px-2.5 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 text-[11px] font-black uppercase tracking-wider';
      }
    }

    if (cardBox && flash) {
      cardBox.classList.remove('ring-4', 'ring-emerald-400', 'ring-amber-400');
      void cardBox.offsetWidth;
      cardBox.classList.add('ring-4', flash === 'CORRECT' ? 'ring-emerald-400' : 'ring-amber-400');
      setTimeout(() => {
        cardBox.classList.remove('ring-4', 'ring-emerald-400', 'ring-amber-400');
      }, 240);
    }

    const calc = this.calculateTurnPoints(this.currentTurnRecord);
    const correctEl = document.getElementById('ch-play-correct-count');
    const passEl = document.getElementById('ch-play-pass-count');
    if (correctEl) correctEl.innerText = calc.correct;
    if (passEl) passEl.innerText = calc.passes;

    // Estado del botón PASAR según reglas de pases
    const passBtn = document.getElementById('ch-btn-pass');
    const passSub = document.getElementById('ch-btn-pass-sub');
    if (passBtn && passSub) {
      if (this.passMode === 'LIMIT_3') {
        const left = Math.max(0, 3 - calc.passes);
        passBtn.disabled = left === 0;
        passBtn.classList.toggle('opacity-40', left === 0);
        passBtn.classList.toggle('cursor-not-allowed', left === 0);
        passSub.innerText = left > 0 ? `Te quedan ${left} pases (← / P)` : 'Sin pases disponibles';
      } else if (this.passMode === 'PENALTY_1') {
        passBtn.disabled = false;
        passBtn.classList.remove('opacity-40', 'cursor-not-allowed');
        passSub.innerText = 'Resta -1 punto (← / P)';
      } else {
        passBtn.disabled = false;
        passBtn.classList.remove('opacity-40', 'cursor-not-allowed');
        passSub.innerText = 'Siguiente tarjeta (← / P)';
      }
    }
  }

  updateTimerDisplay(totalDuration) {
    const circle = document.getElementById('ch-play-timer');
    const bar = document.getElementById('ch-play-timer-bar');
    if (circle) {
      circle.innerText = `${Math.max(0, this.timeLeft)}s`;
      if (this.timeLeft <= 10) {
        circle.className = 'px-4 py-1.5 rounded-2xl border-2 border-red-400 bg-red-600/30 font-black text-2xl sm:text-3xl text-red-200 animate-pulse tabular-nums shadow-lg';
      } else if (this.timeLeft <= 20) {
        circle.className = 'px-4 py-1.5 rounded-2xl border-2 border-amber-400 bg-amber-500/20 font-black text-2xl sm:text-3xl text-amber-200 tabular-nums shadow-lg';
      } else {
        circle.className = 'px-4 py-1.5 rounded-2xl border-2 border-cyan-400 bg-slate-900 font-black text-2xl sm:text-3xl text-white tabular-nums shadow-lg';
      }
    }
    if (bar) {
      const pct = Math.max(0, Math.min(100, (this.timeLeft / Math.max(1, totalDuration)) * 100));
      bar.style.width = `${pct}%`;
      if (this.timeLeft <= 10) {
        bar.className = 'h-full bg-gradient-to-r from-red-500 to-rose-400 transition-all duration-300';
      } else if (this.timeLeft <= 20) {
        bar.className = 'h-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-300';
      } else {
        bar.className = 'h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 transition-all duration-300';
      }
    }
  }

  markCorrect() {
    if (this.isPaused || this.isCountingDown || !this.currentCard) return;
    const now = Date.now();
    if (now - this.lastActionAt < 220) return;
    this.lastActionAt = now;

    sounds.playCorrect();
    this.currentTurnRecord.log.push({
      card: this.currentCard,
      result: 'CORRECT'
    });
    this.currentCard = this.drawNextCard();
    this.renderPlayScreen('CORRECT');
  }

  markPass() {
    if (this.isPaused || this.isCountingDown || !this.currentCard) return;
    const now = Date.now();
    if (now - this.lastActionAt < 220) return;

    if (this.passMode === 'LIMIT_3') {
      const passesUsed = this.currentTurnRecord.log.filter(x => x.result === 'PASS').length;
      if (passesUsed >= 3) {
        sounds.playWrong();
        return;
      }
    }

    this.lastActionAt = now;
    sounds.playPass();
    this.currentTurnRecord.log.push({
      card: this.currentCard,
      result: 'PASS'
    });
    this.currentCard = this.drawNextCard();
    this.renderPlayScreen('PASS');
  }

  togglePause() {
    if (this.isCountingDown) return;
    sounds.playClick();
    this.isPaused = !this.isPaused;
    const overlay = document.getElementById('ch-pause-overlay');
    if (overlay) overlay.classList.toggle('hidden', !this.isPaused);
  }

  finishTurnEarly() {
    sounds.playClick();
    this.isPaused = false;
    document.getElementById('ch-pause-overlay')?.classList.add('hidden');
    this.finishTurn();
  }

  // ==============================================================
  // RESUMEN DEL TURNO (CON CORRECCIÓN RÁPIDA EN 1 TOQUE)
  // ==============================================================

  finishTurn() {
    this.stopAllTimers();
    sounds.playBuzzer();

    if (this.currentTurnRecord) {
      this.currentTurnRecord.lastCard = this.currentCard;
      this.turnHistory.push(this.currentTurnRecord);
    }

    this.app.switchView('view-charades-summary');
    this.renderTurnSummary();
  }

  toggleLogEntry(idx) {
    if (!this.currentTurnRecord || !this.currentTurnRecord.log[idx]) return;
    sounds.playClick();
    const entry = this.currentTurnRecord.log[idx];
    entry.result = entry.result === 'CORRECT' ? 'PASS' : 'CORRECT';
    this.renderTurnSummary();
  }

  toggleLastCardAward() {
    if (!this.currentTurnRecord || !this.currentTurnRecord.lastCard) return;
    sounds.playClick();
    this.currentTurnRecord.lastCardAwarded = !this.currentTurnRecord.lastCardAwarded;
    this.renderTurnSummary();
  }

  renderTurnSummary() {
    const rec = this.currentTurnRecord;
    if (!rec) return;

    const calc = this.calculateTurnPoints(rec);

    const titleEl = document.getElementById('ch-summary-title');
    const scoreEl = document.getElementById('ch-summary-score');
    const metaEl = document.getElementById('ch-summary-meta');
    if (titleEl) titleEl.innerText = `¡Tiempo! Turno de ${rec.teamIcon} ${rec.teamName}`;
    if (scoreEl) scoreEl.innerText = `+${calc.points} ${calc.points === 1 ? 'punto' : 'puntos'}`;
    if (metaEl) {
      const penaltyNote = rec.passMode === 'PENALTY_1' && calc.passes > 0 ? ' (con -1 por pase)' : '';
      metaEl.innerText = `✅ ${calc.correct} aciertos • ⏭️ ${calc.passes} pases${penaltyNote}`;
    }

    const logEl = document.getElementById('ch-summary-log');
    if (logEl) {
      const itemsHtml = rec.log.map((entry, idx) => {
        const isOk = entry.result === 'CORRECT';
        const cat = CATEGORY_MAP[entry.card.category];
        return `
          <button type="button" onclick="app.charades.toggleLogEntry(${idx})" class="w-full p-2.5 rounded-xl border text-left flex items-center justify-between gap-2 transition ${
            isOk
              ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-100 hover:bg-emerald-900/60'
              : 'bg-slate-800/70 border-slate-700 text-slate-300 hover:bg-slate-800'
          }" title="Toca para corregir entre Acertó y Pasó">
            <div class="flex items-center gap-2 min-w-0">
              <span class="text-base shrink-0">${isOk ? '✅' : '⏭️'}</span>
              <span class="font-bold text-xs sm:text-sm truncate">${this.escapeHtml(entry.card.word)}</span>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <span class="text-[10px] text-slate-400 hidden sm:inline">${cat ? cat.icon : '⭐'}</span>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-lg ${isOk ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-300'}">${isOk ? 'Acertó' : 'Pasó'}</span>
            </div>
          </button>
        `;
      }).join('');

      const lastCardHtml = rec.lastCard ? `
        <button type="button" onclick="app.charades.toggleLastCardAward()" class="w-full p-2.5 rounded-xl border text-left flex items-center justify-between gap-2 transition mt-2 ${
          rec.lastCardAwarded
            ? 'bg-emerald-950/70 border-emerald-400 text-emerald-100'
            : 'bg-amber-950/30 border-amber-500/40 text-amber-200 hover:bg-amber-950/50'
        }">
          <div class="flex items-center gap-2 min-w-0">
            <span class="text-base shrink-0">${rec.lastCardAwarded ? '✅' : '⏰'}</span>
            <div class="min-w-0">
              <div class="font-bold text-xs sm:text-sm truncate">${this.escapeHtml(rec.lastCard.word)}</div>
              <div class="text-[10px] opacity-80">Tarjeta en pantalla al sonar el tiempo (toca si acertaron justo al final)</div>
            </div>
          </div>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-lg shrink-0 ${rec.lastCardAwarded ? 'bg-emerald-600 text-white' : 'bg-amber-500/20 text-amber-200 border border-amber-400/40'}">
            ${rec.lastCardAwarded ? '+1 Válida' : 'No sumó'}
          </span>
        </button>
      ` : '';

      logEl.innerHTML = (itemsHtml || '<p class="text-center text-xs text-slate-400 py-3">No se marcaron tarjetas durante este turno.</p>') + lastCardHtml;
    }

    this.renderMiniScoreboard('ch-summary-scoreboard');

    // Botón siguiente turno o podio final
    const nextBtn = document.getElementById('ch-btn-next-turn');
    if (nextBtn) {
      const hasMoreTeamsInRound = this.currentTurnOrderIdx + 1 < this.activeTeamIndices.length;
      const hasMoreRounds = !this.isTiebreaker && (this.currentRound < this.totalRounds);

      if (hasMoreTeamsInRound) {
        const nextTeam = this.teams[this.activeTeamIndices[this.currentTurnOrderIdx + 1]];
        nextBtn.innerHTML = `<span>Siguiente Turno: ${nextTeam.icon} ${this.escapeHtml(nextTeam.name)}</span> <span>➡️</span>`;
      } else if (hasMoreRounds) {
        const firstTeam = this.teams[this.activeTeamIndices[0]];
        nextBtn.innerHTML = `<span>Iniciar Ronda ${this.currentRound + 1} (${firstTeam.icon} ${this.escapeHtml(firstTeam.name)})</span> <span>🚀</span>`;
      } else {
        nextBtn.innerHTML = '<span>🏆 ¡VER GRAN PODIO FINAL!</span> <span>👑</span>';
      }
    }
  }

  advanceAfterSummary() {
    sounds.playClick();
    if (this.currentTurnOrderIdx + 1 < this.activeTeamIndices.length) {
      this.currentTurnOrderIdx++;
      this.prepareNextTurnReady();
      return;
    }

    if (!this.isTiebreaker && this.currentRound < this.totalRounds) {
      this.currentRound++;
      this.currentTurnOrderIdx = 0;
      this.prepareNextTurnReady();
      return;
    }

    this.showPodium();
  }

  // ==============================================================
  // PODIO FINAL Y DESEMPATE
  // ==============================================================

  showPodium() {
    this.stopAllTimers();
    sounds.playFanfare();
    this.app.switchView('view-charades-podium');

    if (window.confetti) {
      window.confetti({ particleCount: 160, spread: 90, origin: { y: 0.55 } });
      setTimeout(() => {
        window.confetti({ particleCount: 100, angle: 60, spread: 55, origin: { x: 0 } });
        window.confetti({ particleCount: 100, angle: 120, spread: 55, origin: { x: 1 } });
      }, 650);
    }

    const ranked = this.computeTeamStats();
    const topScore = ranked[0]?.score ?? 0;
    const tiedTop = ranked.filter(t => t.score === topScore);
    const isTie = tiedTop.length > 1;

    const headlineEl = document.getElementById('ch-podium-headline');
    const subEl = document.getElementById('ch-podium-subtitle');
    const tieBox = document.getElementById('ch-podium-tie-box');
    const tieBtn = document.getElementById('ch-btn-tiebreaker');

    if (isTie) {
      const names = tiedTop.map(t => `${t.icon} ${t.name}`).join(' y ');
      if (headlineEl) headlineEl.innerText = '⚡ ¡EMPATE HISTÓRICO EN EL 1er LUGAR!';
      if (subEl) subEl.innerText = `${names} empataron con ${topScore} ${topScore === 1 ? 'punto' : 'puntos'} cada uno.`;
      if (tieBox) tieBox.classList.remove('hidden');
      if (tieBtn) {
        const idsJson = JSON.stringify(tiedTop.map(t => t.id));
        tieBtn.onclick = () => this.startTiebreaker(JSON.parse(idsJson));
      }
    } else if (ranked[0]) {
      if (headlineEl) headlineEl.innerText = `🏆 ¡CAMPEONES: ${ranked[0].icon} ${ranked[0].name.toUpperCase()}!`;
      if (subEl) subEl.innerText = `Ganaron con ${ranked[0].score} ${ranked[0].score === 1 ? 'punto' : 'puntos'} (${ranked[0].totalCorrect} palabras/acciones acertadas).`;
      if (tieBox) tieBox.classList.add('hidden');
    }

    const listEl = document.getElementById('ch-podium-ranking');
    if (listEl) {
      const maxScore = Math.max(1, topScore);
      listEl.innerHTML = ranked.map((team, idx) => {
        const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `${idx + 1}°`;
        const pct = Math.max(10, Math.round((team.score / maxScore) * 100));
        return `
          <div class="bg-slate-900 border-2 ${idx === 0 ? 'border-amber-400 shadow-xl' : (team.border || 'border-slate-800')} rounded-2xl p-4">
            <div class="flex items-center justify-between gap-3 mb-2">
              <div class="flex items-center gap-2.5 min-w-0">
                <span class="text-2xl font-black text-amber-400 w-8 text-center shrink-0">${medal}</span>
                <span class="text-3xl shrink-0">${team.icon}</span>
                <div class="min-w-0 text-left">
                  <div class="font-black text-base sm:text-lg text-white truncate">${this.escapeHtml(team.name)}</div>
                  <div class="text-[11px] text-slate-400">
                    ✅ ${team.totalCorrect} aciertos • ⏭️ ${team.totalPasses} pases • 🔥 Mejor turno: ${team.bestTurn}
                  </div>
                </div>
              </div>
              <div class="text-right shrink-0">
                <div class="font-black text-2xl sm:text-3xl text-cyan-400">${team.score}</div>
                <div class="text-[10px] uppercase tracking-wider text-slate-400 font-bold">puntos</div>
              </div>
            </div>
            <div class="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
              <div class="${team.barBg || 'bg-cyan-500'} h-full rounded-full transition-all duration-700" style="width: ${pct}%;"></div>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  replaySameSettings() {
    sounds.playClick();
    this.startMatch();
  }
}
