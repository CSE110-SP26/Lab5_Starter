// explore.js
// explore.js

window.addEventListener('DOMContentLoaded', init);

function init() {
  const face = document.querySelector('#explore img');
  const textToSpeak = document.getElementById('text-to-speak');
  const voiceSelect = document.getElementById('voice-select');
  const talkButton = document.querySelector('#explore button');

  let voices = [];

  function loadVoices() {
    voices = speechSynthesis.getVoices();

    voiceSelect.innerHTML = '';

    voices.forEach(function (voice, index) {
      const option = document.createElement('option');
      option.value = index;
      option.textContent = `${voice.name} (${voice.lang})`;
      voiceSelect.appendChild(option);
    });
  }

  loadVoices();

  if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = loadVoices;
  }

  talkButton.addEventListener('click', function () {
    const text = textToSpeak.value;

    if (text.trim() === '') {
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    const selectedVoice = voices[voiceSelect.value];

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    utterance.addEventListener('start', function () {
      face.src = 'assets/images/smiling-open.png';
      face.alt = 'Smiling face with open mouth';
    });

    utterance.addEventListener('end', function () {
      face.src = 'assets/images/smiling.png';
      face.alt = 'Smiling face';
    });

    speechSynthesis.speak(utterance);
  });
}