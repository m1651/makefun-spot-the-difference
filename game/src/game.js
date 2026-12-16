// game.js — Twin Lanterns: state, input, timer, scoring and rendering.
// The two pictures are painted by scenes.js; this file rings the
// differences the player finds, on both pictures at once.

import { SCENES, PANEL_W, PANEL_H } from './scenes.js';
import {
  playFound, playMiss, playHint, playClick, playClear, playTimeUp,
  playVictory, playTick, setMuted, isMuted,
} from './audio.js';

const DIFFICULTIES = {
  relaxed: { name: 'Relaxed', timeMult: 1.35, hints: 5, tolerance: 1.3, missSeconds: 3, missScore: 25 },
  classic: { name: 'Classic', timeMult: 1.0, hints: 3, tolerance: 1.0, missSeconds: 5, missScore: 50 },
  sharp: { name: 'Sharp-eye', timeMult: 0.7, hints: 1, tolerance: 0.8, missSeconds: 8, missScore: 100 },
};

// Screenshot presets (?shot=1..4): mid-hunt scenes with some differences
// already ringed, several still hiding, and the clock held still.
const SHOT_PRESETS = {
  1: { level: 0, found: [0, 2, 4], score: 1250, timeLeft: 142, mistakes: 1, hints: 2,
       panel: 1, cursor: [472, 352], toast: 'Found — the butterfly changed colour!' },
  2: { level: 1, found: [0, 1, 4], score: 2680, timeLeft: 118, mistakes: 2, hints: 2,
       panel: 0, cursor: [364, 332], hint: 2, toast: 'Hint lit — look inside the dashed ring' },
  3: { level: 2, found: [1, 3, 5, 7], score: 4120, timeLeft: 96, mistakes: 1, hints: 1,
       panel: 1, cursor: [150, 196], toast: 'Found — the toast popped down!' },
  4: { level: 4, found: [0, 4, 7, 9], score: 7350, timeLeft: 164, mistakes: 3, hints: 1,
       panel: 0, cursor: [312, 326], toast: 'Found — the sign arrow flipped!' },
};

const els = {};
for (const id of [
  'level-name', 'level-count', 'remaining-count', 'found-dots', 'found-count',
  'mistake-count', 'score-count', 'best-count', 'time-count', 'time-bar',
  'panel-left', 'panel-right', 'wrap-left', 'wrap-right', 'overlay',
  'overlay-kicker', 'overlay-title', 'overlay-text', 'overlay-action',
  'toast', 'scene-chips', 'btn-hint', 'hint-count', 'btn-pause',
  'btn-restart', 'btn-sound', 'btn-menu',
]) {
  els[id] = document.getElementById(id);
}
const canvases = [els['panel-left'], els['panel-right']];
const contexts = canvases.map((canvas) => canvas.getContext('2d'));
const wraps = [els['wrap-left'], els['wrap-right']];

const state = {
  screen: 'menu', // menu | playing | paused | clearing | complete | over | victory
  difficulty: 'classic',
  level: 0,
  found: new Set(),
  foundAt: new Map(),
  score: 0,
  scoreAtLevelStart: 0,
  best: loadBest(),
  timeLeft: 0,
  timeTotal: 1,
  mistakes: 0,
  hints: 3,
  streak: 0,
  hintIndex: -1,
  hintUntil: 0,
  cursor: { panel: 0, x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
  misses: [],
  particles: [],
  cleared: new Set(),
  demo: false,
  lastTickSecond: -1,
};

function loadBest() {
  try { return Number(window.localStorage.getItem('twin-lanterns-best')) || 0; }
  catch { return 0; }
}

function saveBest() {
  if (state.score <= state.best) return;
  state.best = state.score;
  try { window.localStorage.setItem('twin-lanterns-best', String(state.best)); }
  catch { /* private mode: the best score simply is not kept */ }
}

function scene() { return SCENES[state.level]; }
function difficulty() { return DIFFICULTIES[state.difficulty]; }
function remaining() { return scene().diffs.length - state.found.size; }

function formatTime(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

let toastTimer = 0;
function showToast(message, sticky) {
  els.toast.textContent = message;
  els.toast.classList.add('show');
  window.clearTimeout(toastTimer);
  if (!sticky) {
    toastTimer = window.setTimeout(() => els.toast.classList.remove('show'), 2400);
  }
}

function buildChips() {
  els['scene-chips'].innerHTML = '';
  SCENES.forEach((item, index) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip'
      + (index === state.level ? ' current' : '')
      + (state.cleared.has(index) ? ' cleared' : '');
    chip.textContent = `${index + 1}. ${item.name}`;
    chip.addEventListener('click', () => { playClick(); startTour(index); });
    els['scene-chips'].appendChild(chip);
  });
}

function updateHud() {
  const current = scene();
  els['level-name'].textContent = current.name;
  els['level-count'].textContent = `${state.level + 1} of ${SCENES.length} · ${difficulty().name}`;
  els['remaining-count'].textContent = String(remaining());
  els['found-count'].textContent = `${state.found.size} / ${current.diffs.length}`;
  els['mistake-count'].textContent = state.mistakes === 1
    ? '1 mistake' : `${state.mistakes} mistakes`;
  els['score-count'].textContent = state.score.toLocaleString('en-US');
  els['best-count'].textContent = `best ${state.best.toLocaleString('en-US')}`;
  els['time-count'].textContent = formatTime(state.timeLeft);
  const share = Math.max(0, Math.min(1, state.timeLeft / state.timeTotal));
  els['time-bar'].style.width = `${share * 100}%`;
  els['time-bar'].classList.toggle('low', state.timeLeft <= 30);
  els['hint-count'].textContent = `×${state.hints}`;
  els['found-dots'].innerHTML = current.diffs
    .map((_, i) => `<i class="${state.found.has(i) ? 'on' : ''}"></i>`)
    .join('');
  buildChips();
}

function showOverlay(kicker, title, text, action) {
  els['overlay-kicker'].textContent = kicker;
  els['overlay-title'].innerHTML = title;
  els['overlay-text'].textContent = text;
  els['overlay-action'].textContent = action;
  els.overlay.classList.remove('hidden');
}

function hideOverlay() {
  els.overlay.classList.add('hidden');
}

function prepareLevel(index, keepScore) {
  state.level = index;
  state.found = new Set();
  state.foundAt = new Map();
  state.mistakes = 0;
  state.streak = 0;
  state.hintIndex = -1;
  state.misses = [];
  state.particles = [];
  state.hints = difficulty().hints;
  state.timeTotal = Math.round(scene().seconds * difficulty().timeMult);
  state.timeLeft = state.timeTotal;
  state.lastTickSecond = -1;
  if (!keepScore) state.score = 0;
  state.scoreAtLevelStart = state.score;
  state.cursor = { panel: 0, x: PANEL_W / 2, y: PANEL_H / 2, visible: false };
}

function startTour(index) {
  state.demo = false;
  prepareLevel(index, false);
  state.screen = 'playing';
  hideOverlay();
  showToast(`${scene().name} — ${scene().diffs.length} differences hiding`);
  updateHud();
}

function startNextLevel() {
  prepareLevel(state.level + 1, true);
  state.screen = 'playing';
  hideOverlay();
  showToast(`${scene().name} — ${scene().tagline}`);
  updateHud();
}

function restartLevel() {
  state.demo = false;
  state.score = state.scoreAtLevelStart;
  prepareLevel(state.level, true);
  state.screen = 'playing';
  hideOverlay();
  showToast(`${scene().name} again — ${scene().diffs.length} to find`);
  updateHud();
}

function goToMenu() {
  state.screen = 'menu';
  state.demo = false;
  prepareLevel(state.level, false);
  showOverlay(
    'A quiet little hunt',
    'Two pictures.<br>One is lying.',
    'Study both lanterns\u2019 pictures side by side and ring every difference '
      + 'you can find — a missing cloud, a recoloured sail, a bell that vanished. '
      + 'Wrong guesses cost time, so look twice, click once.',
    `Start: ${scene().name}`,
  );
  updateHud();
}

function pauseGame() {
  if (state.screen !== 'playing') return;
  state.screen = 'paused';
  showOverlay(
    'Lanterns dimmed',
    'Paused',
    `${remaining()} difference${remaining() === 1 ? '' : 's'} still hiding in `
      + `${scene().name}, with ${formatTime(state.timeLeft)} of lantern time left.`,
    'Keep hunting',
  );
  els['btn-pause'].textContent = 'Resume';
}

function resumeGame() {
  if (state.screen !== 'paused') return;
  state.screen = 'playing';
  hideOverlay();
  els['btn-pause'].textContent = 'Pause';
}

function burst(panel, x, y) {
  const colours = ['#ffb340', '#37c978', '#fff3c4', '#ef5d60', '#7fd4e8'];
  for (let i = 0; i < 22; i++) {
    const angle = (i / 22) * Math.PI * 2 + Math.random() * 0.3;
    const speed = 42 + Math.random() * 95;
    state.particles.push({
      panel, x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 34,
      life: 0.85,
      colour: colours[i % colours.length],
    });
  }
}

function markAt(panel, x, y) {
  if (state.screen !== 'playing') return;
  const diffs = scene().diffs;
  let nearest = -1;
  let nearestDist = Infinity;
  diffs.forEach((diff, i) => {
    const dist = Math.hypot(x - diff.x, y - diff.y);
    const reach = Math.max(diff.r, 27) * difficulty().tolerance;
    if (dist <= reach && dist < nearestDist) {
      nearest = i;
      nearestDist = dist;
    }
  });

  if (nearest >= 0 && state.found.has(nearest)) {
    showToast('That one is already ringed');
    playClick();
    return;
  }

  if (nearest >= 0) {
    const diff = diffs[nearest];
    state.found.add(nearest);
    state.foundAt.set(nearest, performance.now());
    if (state.hintIndex === nearest) state.hintIndex = -1;
    const gained = 150 + state.streak * 25;
    state.streak += 1;
    state.score += gained;
    burst(0, diff.x, diff.y);
    burst(1, diff.x, diff.y);
    playFound(state.streak);
    if (remaining() === 0) {
      finishLevel();
    } else {
      showToast(`Found — ${diff.label}!  +${gained} · ${remaining()} left`);
    }
  } else {
    state.mistakes += 1;
    state.streak = 0;
    state.score = Math.max(0, state.score - difficulty().missScore);
    if (!state.demo) state.timeLeft = Math.max(0, state.timeLeft - difficulty().missSeconds);
    state.misses.push({ panel, x, y, until: performance.now() + 750 });
    wraps[panel].classList.remove('shake');
    void wraps[panel].offsetWidth;
    wraps[panel].classList.add('shake');
    playMiss();
    showToast(`Not there — minus ${difficulty().missSeconds}s of lantern time`);
    if (state.timeLeft <= 0) timeUp();
  }
  updateHud();
}

function finishLevel() {
  const bonus = Math.round(state.timeLeft) * 5;
  state.score += bonus;
  state.cleared.add(state.level);
  saveBest();
  state.screen = 'clearing';
  showToast(`Scene clear! Time bonus +${bonus}`, true);
  const last = state.level === SCENES.length - 1;
  if (last) playVictory(); else playClear();
  window.setTimeout(() => {
    if (state.screen !== 'clearing') return;
    if (last) {
      state.screen = 'victory';
      showOverlay(
        'The tour is complete',
        'Every lantern<br>agrees at last.',
        `You cleared all ${SCENES.length} scenes and scored `
          + `${state.score.toLocaleString('en-US')} points on ${difficulty().name}. `
          + 'Sharp eyes — the pictures never stood a chance.',
        'Play the tour again',
      );
    } else {
      state.screen = 'complete';
      showOverlay(
        `${scene().name} — clear`,
        'Nothing left<br>hiding here.',
        `Every difference ringed, with ${formatTime(state.timeLeft)} to spare `
          + `(+${bonus} bonus). Next: ${SCENES[state.level + 1].name} — `
          + SCENES[state.level + 1].tagline,
        `Next scene: ${SCENES[state.level + 1].name}`,
      );
    }
    updateHud();
  }, 1100);
  updateHud();
}

function timeUp() {
  if (state.screen !== 'playing') return;
  state.screen = 'over';
  playTimeUp();
  showOverlay(
    'The lantern went out',
    'Out of time',
    `${remaining()} difference${remaining() === 1 ? ' was' : 's were'} still hiding in `
      + `${scene().name} — the coral rings show where. Score so far: `
      + `${state.score.toLocaleString('en-US')}.`,
    `Retry ${scene().name}`,
  );
  updateHud();
}

function useHint() {
  if (state.screen !== 'playing') return;
  const hiding = scene().diffs
    .map((_, i) => i)
    .filter((i) => !state.found.has(i));
  if (hiding.length === 0) return;
  if (state.hints <= 0) {
    showToast('No hints left — trust your eyes');
    playMiss();
    return;
  }
  state.hints -= 1;
  state.score = Math.max(0, state.score - 75);
  state.hintIndex = hiding[Math.floor(Math.random() * hiding.length)];
  state.hintUntil = performance.now() + 2800;
  playHint();
  showToast('Hint lit — look inside the dashed ring (−75)');
  updateHud();
}

/* ------------------------------ drawing ------------------------------ */

function drawFoundRing(ctx, diff, now, index) {
  const born = state.foundAt.get(index) || 0;
  const age = Math.min(1, (now - born) / 320);
  const pop = 1 + (1 - age) * 0.55;
  const r = Math.max(diff.r, 27) * pop;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r + 3, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.92)';
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r + 3, 0, Math.PI * 2);
  ctx.strokeStyle = '#37c978';
  ctx.lineWidth = 4;
  ctx.stroke();
  // Check badge on the ring's shoulder.
  const bx = diff.x + (r + 3) * 0.72;
  const by = diff.y - (r + 3) * 0.72;
  ctx.beginPath();
  ctx.arc(bx, by, 11, 0, Math.PI * 2);
  ctx.fillStyle = '#37c978';
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(bx - 5, by);
  ctx.lineTo(bx - 1.4, by + 4);
  ctx.lineTo(bx + 5.4, by - 4.4);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
}

function drawMissedRing(ctx, diff) {
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, Math.max(diff.r, 27), 0, Math.PI * 2);
  ctx.setLineDash([8, 7]);
  ctx.strokeStyle = '#ef5d60';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawHintRing(ctx, diff, now) {
  const pulse = 1 + Math.sin(now / 160) * 0.08;
  const r = Math.max(diff.r, 28) * 1.18 * pulse;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.setLineDash([11, 8]);
  ctx.lineDashOffset = -now / 40;
  ctx.strokeStyle = '#ffb340';
  ctx.lineWidth = 4.5;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r + 7, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,179,64,0.35)';
  ctx.lineWidth = 7;
  ctx.stroke();
}

function drawCursor(ctx, now) {
  const { x, y } = state.cursor;
  const r = 21 + Math.sin(now / 240) * 1.6;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 5.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#e07b1f';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.strokeStyle = '#e07b1f';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * (r + 3), y + dy * (r + 3));
    ctx.lineTo(x + dx * (r + 11), y + dy * (r + 11));
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(x, y, 2.6, 0, Math.PI * 2);
  ctx.fillStyle = '#e07b1f';
  ctx.fill();
}

function drawPanel(panel, now, t) {
  const ctx = contexts[panel];
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  scene().paint(ctx, panel === 1, t);

  if (state.hintIndex >= 0 && now < state.hintUntil) {
    drawHintRing(ctx, scene().diffs[state.hintIndex], now);
  }
  scene().diffs.forEach((diff, i) => {
    if (state.found.has(i)) drawFoundRing(ctx, diff, now, i);
    else if (state.screen === 'over') drawMissedRing(ctx, diff);
  });

  for (const miss of state.misses) {
    if (miss.panel !== panel || now > miss.until) continue;
    const fade = (miss.until - now) / 750;
    ctx.strokeStyle = `rgba(239,93,96,${fade})`;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    for (const [dx, dy] of [[-11, -11], [11, 11], [11, -11], [-11, 11]]) {
      ctx.beginPath();
      ctx.moveTo(miss.x + (dx < 0 ? -11 : 11), miss.y + (dy < 0 ? -11 : 11));
      ctx.lineTo(miss.x + (dx < 0 ? 11 : -11), miss.y + (dy < 0 ? 11 : -11));
      ctx.stroke();
    }
  }

  for (const p of state.particles) {
    if (p.panel !== panel) continue;
    ctx.globalAlpha = Math.max(0, p.life / 0.85);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3.6, 0, Math.PI * 2);
    ctx.fillStyle = p.colour;
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  if (state.cursor.visible && state.cursor.panel === panel
      && (state.screen === 'playing' || state.screen === 'paused')) {
    drawCursor(ctx, now);
  }
}

/* ------------------------------ main loop ---------------------------- */

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;

  if (state.screen === 'playing' && !state.demo) {
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole <= 10 && whole > 0 && whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      playTick();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      timeUp();
    }
    updateHud();
  }
  if (state.hintIndex >= 0 && now > state.hintUntil) state.hintIndex = -1;
  state.misses = state.misses.filter((miss) => now <= miss.until);
  for (const p of state.particles) {
    p.life -= dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 190 * dt;
  }
  state.particles = state.particles.filter((p) => p.life > 0);

  const t = now / 1000;
  drawPanel(0, now, t);
  drawPanel(1, now, t);
  requestAnimationFrame(frame);
}

/* ------------------------------ input -------------------------------- */

function panelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
    y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
  };
}

canvases.forEach((canvas, panel) => {
  canvas.addEventListener('mousemove', (event) => {
    const point = panelPoint(canvas, event);
    state.cursor = { panel, x: point.x, y: point.y, visible: true };
  });
  canvas.addEventListener('mouseleave', () => {
    if (state.cursor.panel === panel) state.cursor.visible = false;
  });
  canvas.addEventListener('click', (event) => {
    const point = panelPoint(canvas, event);
    state.cursor = { panel, x: point.x, y: point.y, visible: true };
    markAt(panel, point.x, point.y);
  });
});

document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  const step = event.shiftKey ? 42 : 17;
  const moves = {
    arrowleft: [-step, 0], a: [-step, 0],
    arrowright: [step, 0], d: [step, 0],
    arrowup: [0, -step], w: [0, -step],
    arrowdown: [0, step], s: [0, step],
  };
  if (moves[key]) {
    event.preventDefault();
    state.cursor.visible = true;
    state.cursor.x = Math.max(8, Math.min(PANEL_W - 8, state.cursor.x + moves[key][0]));
    state.cursor.y = Math.max(8, Math.min(PANEL_H - 8, state.cursor.y + moves[key][1]));
  } else if (key === 'tab') {
    event.preventDefault();
    state.cursor.panel = state.cursor.panel === 0 ? 1 : 0;
    state.cursor.visible = true;
    canvases[state.cursor.panel].focus();
  } else if (key === 'enter' || key === ' ') {
    if (state.screen === 'playing') {
      event.preventDefault();
      state.cursor.visible = true;
      markAt(state.cursor.panel, state.cursor.x, state.cursor.y);
    }
  } else if (key === 'h') {
    useHint();
  } else if (key === 'p' || key === 'escape') {
    if (state.screen === 'playing') pauseGame();
    else if (state.screen === 'paused') resumeGame();
  } else if (key === 'r') {
    if (state.screen !== 'menu') restartLevel();
  } else if (key === 'm') {
    toggleSound();
  }
});

function toggleSound() {
  const nowMuted = setMuted(!isMuted());
  els['btn-sound'].textContent = nowMuted ? 'Sound off' : 'Sound on';
  if (!nowMuted) playClick();
}

els['btn-hint'].addEventListener('click', useHint);
els['btn-restart'].addEventListener('click', () => { playClick(); restartLevel(); });
els['btn-sound'].addEventListener('click', toggleSound);
els['btn-menu'].addEventListener('click', () => { playClick(); goToMenu(); });
els['btn-pause'].addEventListener('click', () => {
  playClick();
  if (state.screen === 'playing') pauseGame();
  else if (state.screen === 'paused') resumeGame();
});

els['overlay-action'].addEventListener('click', () => {
  playClick();
  if (state.screen === 'menu') startTour(state.level);
  else if (state.screen === 'paused') resumeGame();
  else if (state.screen === 'complete') startNextLevel();
  else if (state.screen === 'over') restartLevel();
  else if (state.screen === 'victory') startTour(0);
});

document.querySelectorAll('.diff-btn').forEach((button) => {
  button.addEventListener('click', () => {
    state.difficulty = button.dataset.diff;
    document.querySelectorAll('.diff-btn').forEach((other) => {
      other.classList.toggle('selected', other === button);
    });
    playClick();
    if (state.screen === 'menu') {
      prepareLevel(state.level, false);
      updateHud();
    }
  });
});

/* ------------------------------ boot --------------------------------- */

function applyShotPreset(preset) {
  state.demo = true;
  prepareLevel(preset.level, false);
  state.screen = 'playing';
  state.score = preset.score;
  state.scoreAtLevelStart = preset.score;
  state.timeLeft = preset.timeLeft;
  state.mistakes = preset.mistakes;
  state.hints = preset.hints;
  const born = performance.now() - 2000;
  for (const index of preset.found) {
    state.found.add(index);
    state.foundAt.set(index, born);
  }
  state.cursor = { panel: preset.panel, x: preset.cursor[0], y: preset.cursor[1], visible: true };
  if (preset.hint !== undefined) {
    state.hintIndex = preset.hint;
    state.hintUntil = performance.now() + 60000;
  }
  hideOverlay();
  showToast(preset.toast, true);
  updateHud();
}

const params = new URLSearchParams(window.location.search);
const shot = SHOT_PRESETS[params.get('shot')];
if (shot) {
  applyShotPreset(shot);
} else if (params.has('level')) {
  const index = Math.max(0, Math.min(SCENES.length - 1, Number(params.get('level')) || 0));
  startTour(index);
} else {
  goToMenu();
}
requestAnimationFrame(frame);
