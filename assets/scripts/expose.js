// expose.js

window.addEventListener('DOMContentLoaded', init);

function init() {
  const hornSelect = document.getElementById('horn-select');
  const imageDisplay = document.querySelector('#expose img');
  const audioPlayer = document.querySelector('audio');
  
  const volumeSlider = document.getElementById('volume');
  const volumeIcon = document.querySelector('#volume-controls img');
  
  const playButton = document.querySelector('button');

  const jsConfetti = new JS_Confetti(); 

  hornSelect.addEventListener('change', (event) => {
    const selectedHorn = event.target.value;
    
    imageDisplay.src = `assets/images/${selectedHorn}.svg`;
    imageDisplay.alt = `${selectedHorn} selected`;
    audioPlayer.src = `assets/audio/${selectedHorn}.mp3`;
  });

  volumeSlider.addEventListener('input', (event) => {
    const volumeValue = event.target.value;
    
    audioPlayer.volume = volumeValue / 100;

    if (volumeValue == 0) {
      volumeIcon.src = 'assets/icons/volume-level-0.svg';
      volumeIcon.alt = 'Mute';
    } else if (volumeValue < 33) {
      volumeIcon.src = 'assets/icons/volume-level-1.svg';
      volumeIcon.alt = 'Volume Level 1';
    } else if (volumeValue < 67) {
      volumeIcon.src = 'assets/icons/volume-level-2.svg';
      volumeIcon.alt = 'Volume Level 2';
    } else {
      volumeIcon.src = 'assets/icons/volume-level-3.svg';
      volumeIcon.alt = 'Volume Level 3';
    }
  });

  playButton.addEventListener('click', () => {
    // Play the audio sound
    audioPlayer.play();

    if (hornSelect.value === 'party-horn') {
      jsConfetti.addConfetti();
    }
  });
}