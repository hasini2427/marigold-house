// sound.js
// All sounds are made with the Web Audio API, so there are no audio files.

import { save, state } from "./state.js";

let context;
let output;      // everything goes through here
let musicOut;    // the music goes through its own, softer way
let timer;

const note = (steps) => 261.63 * 2 ** (steps / 12);   // steps above middle C

// Browsers only allow sound after a click, so this is called on the first one.
export function startSound() {
  if (!context) {
    context = new AudioContext();
    output = context.createGain();
    output.connect(context.destination);
    musicOut = softPiano();
  }
  context.resume();
  output.gain.value = state.sound ? 0.5 : 0;
  musicOut.gain.setTargetAtTime(state.music ? 1 : 0, context.currentTime, 0.3);
  if (!timer) playMusic();
}

export function toggleSound() {
  state.sound = !state.sound;
  save();
  startSound();
}

export function toggleMusic() {
  state.music = !state.music;
  save();
  startSound();
}

function tone(frequency, { at = 0, length = 0.2, type = "sine", volume = 0.3, slide = 1 } = {}) {
  if (!context || !state.sound) return;
  const start = context.currentTime + at;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  oscillator.frequency.exponentialRampToValueAtTime(frequency * slide, start + length);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  oscillator.connect(gain).connect(output);
  oscillator.start(start);
  oscillator.stop(start + length + 0.02);
}

const melody = (steps, gap, options) => steps.forEach((step, i) => tone(note(step), { at: i * gap, ...options }));
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];

export const sounds = {
  swap: () => tone(note(7), { length: 0.09, volume: 0.12, slide: 1.3 }),
  no: () => tone(note(-5), { length: 0.16, volume: 0.15, type: "triangle", slide: 0.8 }),
  match: (combo) => {
    const step = SCALE[Math.min(combo, SCALE.length - 1)];
    tone(note(step), { length: 0.22, type: "triangle" });
    tone(note(step + 7), { at: 0.05, length: 0.25, volume: 0.16 });
  },
  made: () => melody([12, 16, 19, 24], 0.05, { length: 0.18, volume: 0.18 }),
  blast: () => tone(170, { length: 0.35, volume: 0.35, type: "triangle", slide: 0.3 }),
  tap: () => tone(note(12), { length: 0.07, volume: 0.12 }),
  right: () => melody([7, 12, 16], 0.09, { length: 0.28, type: "triangle" }),
  wrong: () => melody([4, 0], 0.14, { length: 0.26, volume: 0.2, type: "triangle" }),
  place: () => melody([0, 7, 12, 19, 24], 0.07, { length: 0.35, volume: 0.2 }),
  win: () => melody([0, 4, 7, 12, 7, 12, 16, 19], 0.11, { length: 0.35, type: "triangle", volume: 0.25 }),
};

// ---- the music: a soft piano version of Pachelbel's Canon (about 1680) ----

// The same eight chords go round and round: D A Bm F#m G D G A.
// The numbers are steps above middle C, so 2 is D.
const CHORDS = [[-10, 2, 6, 9], [-15, 1, 4, 9], [-13, 2, 6, 11], [-18, 1, 6, 9], [-17, 2, 7, 11], [-22, 2, 6, 9], [-17, 2, 7, 11], [-15, 1, 4, 9]];

// Each round has its own melody: the notes over each of the eight chords.
const ROUNDS = [
  [[18], [16], [14], [13], [11], [9], [11], [13]],
  [[18, 14], [16, 13], [14, 11], [13, 9], [11, 7], [9, 6], [11, 7], [13, 9]],
  [[14, 18], [21, 19], [18, 14], [18, 16], [14, 11], [14, 21], [19, 23], [21, 16]],
  [[18, 21, 18, 14], [16, 13, 16, 21], [14, 18, 14, 11], [13, 9, 13, 18], [11, 14, 19, 14], [18, 14, 9, 14], [11, 14, 16, 19], [16, 13, 16, 13]],
  [[26, 25], [25, 21], [23, 21], [21, 18], [19, 18], [18, 14], [19, 21], [21, 25]],
  [[18], [16], [14], [13], [11], [9], [11, 14], [13]],
];
const CHORD_TIME = 2.2;      // seconds for one chord

// Takes the sharp edge off the notes.
function softPiano() {
  const input = context.createGain();
  const soft = context.createBiquadFilter();
  soft.type = "lowpass";
  soft.frequency.value = 2200;
  input.connect(soft).connect(output);
  return input;
}

// A piano note is a few pure tones together. The high ones fade first.
function pianoNote(step, start, volume, length) {
  [[1, 1], [2, 0.32], [3, 0.1], [4, 0.04]].forEach(([times, share]) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const end = start + length / Math.sqrt(times);
    oscillator.frequency.value = note(step) * times;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume * share, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, end);
    oscillator.connect(gain).connect(musicOut);
    oscillator.start(start);
    oscillator.stop(end);
  });
}

function playMusic() {
  let count = 0;
  let next = context.currentTime + 0.3;
  // Look often, and write down the next chord just before it is needed.
  timer = setInterval(() => {
    if (document.hidden || !state.sound || !state.music) {
      next = Math.max(next, context.currentTime + 0.3);
      return;
    }
    if (next > context.currentTime + 0.5) return;
    next = Math.max(next, context.currentTime + 0.05);
    const place = count % CHORDS.length;
    const melody = ROUNDS[Math.floor(count / CHORDS.length) % ROUNDS.length][place];
    const [bass, ...hand] = CHORDS[place];
    pianoNote(bass, next, 0.13, 3.2);
    hand.forEach((step, i) => pianoNote(step, next + ((i + 1) * CHORD_TIME) / 4, 0.05, 2));
    melody.forEach((step, i) => pianoNote(step, next + (i * CHORD_TIME) / melody.length, 0.15, 2.6));
    next += CHORD_TIME;
    count += 1;
  }, 100);
}
