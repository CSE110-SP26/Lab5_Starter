// explore.js

window.addEventListener('DOMContentLoaded', init);

function init() {
  const voiceSelect = document.querySelector('#voice-select');
  const talkButton  = document.querySelector('button');
  const textarea    = document.querySelector('#text-to-speak');
  const face        = document.querySelector('#explore img');

  let voices = [];

  function getVoices() {
    voices = speechSynthesis.getVoices();
    voices.forEach(function (voice, index) {
      const option = document.createElement('option');
      option.value = index;
      option.textContent = `${voice.name} (${voice.lang})`;
      voiceSelect.appendChild(option);
    });
  }

  getVoices();
  speechSynthesis.addEventListener('voiceschanged', getVoices);

  talkButton.addEventListener('click', function () {
    const text = textarea.value.trim();
    if (!text) return;

    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    const selectedIndex = voiceSelect.value;
    if (selectedIndex !== 'select') {
      utterance.voice = voices[selectedIndex];
    }

    utterance.addEventListener('start', function () {
      face.src = 'assets/images/smiling-open.png';
    });

    utterance.addEventListener('end', function () {
      face.src = 'assets/images/smiling.png';
    });

    speechSynthesis.speak(utterance);
  });
}