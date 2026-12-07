// Small sounds, made with the Web Audio API and nothing else: a click, a
// pickup chime, a page turn for dialogue, and a warm chord for the lit lamp.
// Silent until the player's first gesture, and silent in shot mode.

let audioContext = null;

/** Create (or reuse) the audio context, only after a user gesture. */
export function ensureAudio() {
  if (audioContext) return audioContext;
  try {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    audioContext = new Ctor();
  } catch {
    return null;
  }
  return audioContext;
}

/** Play one short tone: frequency, seconds, kind, and volume. */
function playTone(freq, seconds, kind, volume, when = 0) {
  const ctx = audioContext;
  if (!ctx || ctx.state === 'suspended') return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = kind;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, ctx.currentTime + when);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + when + seconds);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + when);
    osc.stop(ctx.currentTime + when + seconds);
  } catch {
    // Sound is garnish; a failure here never stops the game.
  }
}

/** A soft click for walking and selecting. */
export function playClick() {
  playTone(660, 0.07, 'triangle', 0.08);
}

/** A two-note chime for picking something up. */
export function playPickup() {
  playTone(523, 0.12, 'sine', 0.1);
  playTone(784, 0.18, 'sine', 0.1, 0.09);
}

/** A low page-turn rustle for advancing dialogue. */
export function playDialogue() {
  playTone(392, 0.09, 'triangle', 0.06);
}

/** A warm three-note chord for the lamp lighting. */
export function playLampLit() {
  playTone(262, 0.6, 'sine', 0.12);
  playTone(330, 0.6, 'sine', 0.12, 0.05);
  playTone(392, 0.9, 'sine', 0.12, 0.1);
}
