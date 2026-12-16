// audio.js — every sound is a WebAudio oscillator; no audio files.
// The context is created lazily on the first user gesture, as browsers
// require, and each effect is a tiny composed phrase of notes.

let context = null;
let muted = false;

function ensureContext() {
  if (!context) {
    const Factory = window.AudioContext || window.webkitAudioContext;
    if (!Factory) return null;
    context = new Factory();
  }
  if (context.state === 'suspended') context.resume();
  return context;
}

function tone(freq, start, length, type, volume, glideTo) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const at = ctx.currentTime + start;
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, at);
  if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, at + length);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(volume || 0.16, at + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(at);
  osc.stop(at + length + 0.05);
}

export function setMuted(value) {
  muted = value;
  return muted;
}

export function isMuted() {
  return muted;
}

// A bright two-note chime, rising a little with each consecutive find.
export function playFound(streak) {
  const lift = Math.min(streak || 0, 8) * 28;
  tone(660 + lift, 0, 0.16, 'sine', 0.18);
  tone(990 + lift, 0.09, 0.24, 'sine', 0.16);
  tone(1320 + lift, 0.09, 0.18, 'triangle', 0.07);
}

// A soft low thud for a wrong guess — disappointing, not punishing.
export function playMiss() {
  tone(196, 0, 0.22, 'triangle', 0.16, 147);
  tone(98, 0.02, 0.24, 'sine', 0.12);
}

// A gentle shimmer when a hint lantern lights up.
export function playHint() {
  tone(880, 0, 0.3, 'sine', 0.1, 1175);
  tone(1175, 0.14, 0.34, 'sine', 0.09, 1568);
}

export function playClick() {
  tone(520, 0, 0.07, 'triangle', 0.08);
}

// Scene cleared: a small major arpeggio.
export function playClear() {
  [523, 659, 784, 1047].forEach((freq, i) => tone(freq, i * 0.11, 0.34, 'sine', 0.15));
  tone(1319, 0.46, 0.5, 'triangle', 0.1);
}

// Time up: two descending notes, lantern going out.
export function playTimeUp() {
  tone(392, 0, 0.34, 'triangle', 0.15);
  tone(262, 0.26, 0.55, 'triangle', 0.15, 196);
}

// Whole tour finished: the clear arpeggio plus a final chord.
export function playVictory() {
  [523, 659, 784, 1047, 784, 1047].forEach((freq, i) => tone(freq, i * 0.13, 0.36, 'sine', 0.15));
  [523, 659, 784].forEach((freq) => tone(freq, 0.85, 0.9, 'triangle', 0.1));
}

// Last-seconds tick, quiet enough to feel rather than hear.
export function playTick() {
  tone(1180, 0, 0.05, 'square', 0.035);
}
