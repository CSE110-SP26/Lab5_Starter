// expose.js

window.addEventListener('DOMContentLoaded', init);

function init() {
  const hornSelect   = document.querySelector('#horn-select');
  const hornImage    = document.querySelector('#expose img');
  const hornAudio    = document.querySelector('audio');
  const volumeSlider = document.querySelector('#volume');
  const volumeIcon   = document.querySelector('#volume-controls img');
  const playButton   = document.querySelector('button');

  hornSelect.addEventListener('change', function () {
    const selected = hornSelect.value;
    console.log(selected)
    hornImage.src = `assets/images/${selected}.svg`;
    hornAudio.src = `assets/audio/${selected}.mp3`;
  });

  volumeSlider.addEventListener('input', function () {
    const vol = parseInt(volumeSlider.value, 10); // 0 – 100

    hornAudio.volume = vol / 100;

    let iconLevel;
    if (vol === 0) {
      iconLevel = 0;
    } else if (vol < 33) {
      iconLevel = 1;
    } else if (vol < 67) {
      iconLevel = 2;
    } else {
      iconLevel = 3;
    }

    volumeIcon.src = `assets/icons/volume-level-${iconLevel}.svg`;
  });

  playButton.addEventListener('click', function () {
    hornAudio.currentTime = 0;
    hornAudio.play();

    if (hornSelect.value === 'party-horn') {
      const jsConfetti = new JSConfetti();
      jsConfetti.addConfetti();
    }
  });
}