// speak.js
// Reads German out loud with the voices that are already on the device
// (the Web Speech API). Any button with data-say speaks when it is tapped.

const speech = window.speechSynthesis;

// Browsers load their voices slowly, so ask for them early.
speech?.getVoices();

function say(text) {
  const voices = speech?.getVoices() ?? [];
  const german = voices.find((voice) => voice.lang.toLowerCase().startsWith("de"));
  if (!german) return false;
  const words = new SpeechSynthesisUtterance(text.replaceAll(" /", ","));
  words.voice = german;
  words.lang = german.lang;
  words.rate = 0.85;                 // a little slower, for learners
  speech.cancel();
  speech.speak(words);
  return true;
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
