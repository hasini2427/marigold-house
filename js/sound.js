// sound.js
// All sounds are made with the Web Audio API, so there are no audio files.

import { save, state } from "./state.js";

let context;
let output;
let timer;

const note = (steps) => 261.63 * 2 ** (steps / 12);   // steps above middle C

// Browsers only allow sound after a click, so this is called on the first one.
export function startSound() {
  if (!context) {
    context = new AudioContext();
    output = context.createGain();
    output.connect(context.destination);
  }
  context.resume();
  output.gain.value = state.sound ? 0.5 : 0;
  if (!timer) playMusic();
}

export function toggleSound() {
  state.sound = !state.sound;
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

// A quiet, cheerful tune: four chords, picked one note at a time.
function playMusic() {
  const chords = [[0, 4, 7, 12], [-3, 0, 4, 9], [5, 9, 12, 17], [-5, 2, 7, 11]];
  const pattern = [0, 2, 1, 3, 2, 1, 3, 2];
  let beat = 0;
  timer = setInterval(() => {
    if (document.hidden) return;
    const chord = chords[Math.floor(beat / 8) % 4];
    tone(note(chord[pattern[beat % 8]]), { length: 0.5, volume: 0.045, type: "triangle" });
    if (beat % 8 === 0) tone(note(chord[0] - 12), { length: 1.4, volume: 0.07 });
    if (beat % 16 === 6 || beat % 16 === 11) tone(note(chord[2] + 12), { length: 0.6, volume: 0.03 });
    beat += 1;
  }, 270);
}
