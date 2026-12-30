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
    musicOut = softEcho();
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

// ---- the music: slow, soft chords with a few quiet notes on top ----

// Takes the sharp edge off the sound and adds a gentle echo.
function softEcho() {
  const input = context.createGain();
  const soft = context.createBiquadFilter();
  const echo = context.createDelay();
  const again = context.createGain();
  soft.type = "lowpass";
  soft.frequency.value = 900;
  echo.delayTime.value = 0.55;
  again.gain.value = 0.35;
  input.connect(soft).connect(output);
  soft.connect(echo).connect(again).connect(output);
  again.connect(echo);
  return input;
}

// One long note that fades in and out slowly.
function softNote(step, at, length, volume, fadeIn) {
  const start = context.currentTime + at;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.frequency.value = note(step);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + fadeIn);
  gain.gain.linearRampToValueAtTime(0, start + length);
  oscillator.connect(gain).connect(musicOut);
  oscillator.start(start);
  oscillator.stop(start + length);
}

function playMusic() {
  const chords = [[-7, 0, 4, 9], [-12, -1, 4, 7], [-10, 0, 5, 9], [-5, -1, 2, 9], [-7, -3, 4, 7], [-3, 0, 4, 7]];
  const melody = [7, 9, 12, 14, 16];      // these notes fit with every chord
  const SECONDS = 7;
  let turn = 0;
  function playChord() {
    if (document.hidden || !state.sound || !state.music) return;
    chords[turn % chords.length].forEach((step) => softNote(step, 0, SECONDS + 2, 0.05, 2.5));
    // Up to three single notes, never in the same places, and sometimes none.
    for (let at = 1; at < SECONDS && turn % 4 !== 3; at += 2) {
      if (Math.random() < 0.6) softNote(melody[Math.floor(Math.random() * melody.length)], at + Math.random() * 0.4, 2.6, 0.045, 0.06);
    }
    turn += 1;
  }
  playChord();
  timer = setInterval(playChord, SECONDS * 1000);
}
