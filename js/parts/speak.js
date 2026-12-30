// speak.js
// Reads words out loud with the voices that are already on the device
// (the Web Speech API). Any button with data-say speaks when it is tapped.

import { state } from "../state.js";

const speech = window.speechSynthesis;

// Browsers load their voices slowly, so ask for them early.
speech?.getVoices();

// Lukas is a man, so a man's voice is used when the device has one.
const MEN = /conrad|killian|florian|stefan|markus|yannick|viktor|martin|(^|[^e])male/i;

function say(text) {
  const voices = speech?.getVoices() ?? [];
  const all = voices.filter((voice) => voice.lang.toLowerCase().startsWith("de"));
  const german = all.find((voice) => MEN.test(voice.name)) ?? all[0];
  if (!german) return false;
  const words = new SpeechSynthesisUtterance(text.replaceAll(" /", ","));
  words.voice = german;
  words.lang = german.lang;
  words.rate = 0.85;                 // a little slower, for learners
  speech.cancel();
  speech.speak(words);
  return true;
}

// Kai's questions in the mock interview. Without an English voice he stays quiet.
export function speakEnglish(text) {
  const all = speech?.getVoices().filter((voice) => voice.lang.toLowerCase().startsWith("en")) ?? [];
  const english = all.find((voice) => /david|mark|guy|ryan|daniel|prabhat|ravi|(^|[^e])male/i.test(voice.name)) ?? all[0];
  if (!english || !state.sound) return;
  const words = new SpeechSynthesisUtterance(text);
  words.voice = english;
  words.lang = english.lang;
  words.rate = 0.95;
  speech.cancel();
  speech.speak(words);
}

export function listenForWords() {
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-say]");
    if (!button || say(button.dataset.say)) return;
    const list = button.parentElement;
    if (!list.querySelector(".no-voice")) {
      list.insertAdjacentHTML("beforeend", '<p class="no-voice small" role="status">This browser has no German voice, so it can\'t read the words out loud. Chrome and Edge usually have one.</p>');
    }
  });
}
